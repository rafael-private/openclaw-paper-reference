import { describe, it, expect } from "vitest";
import ref, {
  convertWeight, createWeightTool, createSizeTool, createGradeTool,
  findSize, ALL_SIZES, findGrade, GRADES,
  type PluginApi, type ToolDefinition
} from "../src/index.js";

function mockApi() {
  const tools: ToolDefinition[] = [];
  return { api: { registerTool(t: ToolDefinition) { tools.push(t); } } as PluginApi, tools };
}

describe("plugin registration", () => {
  it("registers three tools with expected names", () => {
    const { api, tools } = mockApi();
    ref.register(api);
    expect(tools).toHaveLength(3);
    expect(tools.map((t) => t.name).sort()).toEqual([
      "paper_grade_summary", "paper_size_lookup", "paper_weight_convert"
    ]);
  });

  it("every tool has a description and parameters block", () => {
    const { api, tools } = mockApi();
    ref.register(api);
    for (const t of tools) {
      expect(t.description.length).toBeGreaterThan(20);
      expect(t.parameters.type).toBe("object");
      expect(t.parameters.additionalProperties).toBe(false);
      expect(t.parameters.required?.length ?? 0).toBeGreaterThan(0);
    }
  });
});

describe("weight conversion", () => {
  it("20 lb bond = ~75.2 gsm", () => {
    expect(convertWeight(20, "lb", "gsm", "bond").value).toBeCloseTo(75.2, 1);
  });
  it("80 lb cover = ~216.4 gsm", () => {
    expect(convertWeight(80, "lb", "gsm", "cover").value).toBeCloseTo(216.4, 1);
  });
  it("50 lb offset = ~74 gsm", () => {
    expect(convertWeight(50, "lb", "gsm", "offset").value).toBeCloseTo(74, 0);
  });
  it("1 oz/yd² = ~33.91 gsm", () => {
    expect(convertWeight(1, "oz_sq_yd", "gsm").value).toBeCloseTo(33.906, 2);
  });
  it("roundtrip lb -> gsm -> lb for every basis", () => {
    const bases = ["bond", "offset", "book", "text", "cover", "bristol", "index", "tag", "newsprint"];
    for (const b of bases) {
      const a = convertWeight(60, "lb", "gsm", b);
      const back = convertWeight(a.value, "gsm", "lb", b);
      expect(back.value).toBeCloseTo(60, 2);
    }
  });
  it("rejects negative", () => {
    expect(() => convertWeight(-1, "gsm", "gsm")).toThrow();
  });
  it("rejects unknown basis", () => {
    expect(() => convertWeight(20, "lb", "gsm", "giraffe")).toThrow();
  });
});

describe("size lookup data integrity", () => {
  it("has at least 40 sizes indexed", () => {
    expect(ALL_SIZES.length).toBeGreaterThanOrEqual(40);
  });
  it("all sizes have positive dimensions and unique ids", () => {
    const ids = new Set<string>();
    for (const s of ALL_SIZES) {
      expect(s.width_mm).toBeGreaterThan(0);
      expect(s.height_mm).toBeGreaterThan(0);
      expect(ids.has(s.id)).toBe(false);
      ids.add(s.id);
    }
  });
});

describe("findSize", () => {
  it("A4 by id and alias", () => {
    const s = findSize("A4");
    expect(s?.width_mm).toBe(210);
    expect(s?.height_mm).toBe(297);
  });
  it("case-insensitive alias lookup (letter)", () => {
    const s = findSize("letter");
    expect(s?.width_mm).toBeCloseTo(215.9, 1);
    expect(s?.height_mm).toBeCloseTo(279.4, 1);
  });
  it("US Legal", () => {
    const s = findSize("US Legal");
    expect(s?.height_mm).toBeCloseTo(355.6, 1);
  });
  it("SRA3 press sheet", () => {
    const s = findSize("SRA3");
    expect(s?.width_mm).toBe(320);
    expect(s?.height_mm).toBe(450);
  });
  it("DL envelope", () => {
    const s = findSize("DL");
    expect(s?.width_mm).toBe(110);
    expect(s?.height_mm).toBe(220);
  });
  it("returns null for unknown size", () => {
    expect(findSize("Z999")).toBeNull();
    expect(findSize("")).toBeNull();
  });
});

describe("grade data integrity", () => {
  it("25 grades indexed", () => {
    expect(GRADES.length).toBe(25);
  });
  it("all grades have slug, GSM range, fiber, summary", () => {
    const slugs = new Set<string>();
    for (const g of GRADES) {
      expect(g.slug).toMatch(/^[a-z0-9-]+$/);
      expect(slugs.has(g.slug)).toBe(false);
      slugs.add(g.slug);
      expect(g.gsm_min).toBeGreaterThan(0);
      expect(g.gsm_max).toBeGreaterThanOrEqual(g.gsm_min);
      expect(g.fiber.length).toBeGreaterThan(5);
      expect(g.summary.length).toBeGreaterThan(30);
    }
  });
});

describe("findGrade", () => {
  it("exact slug", () => {
    expect(findGrade("kraftliner")?.slug).toBe("kraftliner");
  });
  it("alias (capitalized)", () => {
    expect(findGrade("Bond")?.slug).toBe("uncoated-woodfree");
  });
  it("substring within sentence", () => {
    expect(findGrade("what is testliner 125 gsm?")?.slug).toBe("testliner");
  });
  it("longest-match preference wins (corrugating medium is a longer alias than kraftliner)", () => {
    expect(findGrade("corrugating medium vs kraftliner")?.slug).toBe("fluting");
  });
  it("single grade alias in a sentence still resolves", () => {
    expect(findGrade("just kraftliner here")?.slug).toBe("kraftliner");
  });
  it("returns null for unknown", () => {
    expect(findGrade("xyzzy")).toBeNull();
  });
});

describe("size tool execute", () => {
  const tool = createSizeTool();
  it("returns mm and inches for A4", async () => {
    const r = await tool.execute("s1", { name: "A4" });
    const text = r.content[0]?.text ?? "";
    expect(text).toContain("210 x 297 mm");
    expect(text).toContain("inches");
    expect(text).toContain("worldpaperindex.com");
  });
  it("suggests options for unknown size", async () => {
    const r = await tool.execute("s2", { name: "XYZ" });
    const text = r.content[0]?.text ?? "";
    expect(text.toLowerCase()).toContain("unknown paper size");
  });
  it("prompts when empty", async () => {
    const r = await tool.execute("s3", { name: "" });
    const text = r.content[0]?.text ?? "";
    expect(text.toLowerCase()).toContain("no size name");
  });
});

describe("grade tool execute", () => {
  const tool = createGradeTool();
  it("kraftliner returns fiber and gsm range", async () => {
    const r = await tool.execute("g1", { grade: "kraftliner" });
    const text = r.content[0]?.text ?? "";
    expect(text).toContain("Kraftliner");
    expect(text).toContain("GSM range:");
    expect(text).toContain("Fiber:");
    expect(text).toContain("https://worldpaperindex.com/grade/kraftliner");
  });
  it("unknown grade returns suggestions", async () => {
    const r = await tool.execute("g2", { grade: "xyzzy-banana" });
    const text = r.content[0]?.text ?? "";
    expect(text.toLowerCase()).toContain("unknown paper grade");
  });
});

describe("weight tool execute", () => {
  const tool = createWeightTool();
  it("includes result, intermediate gsm, and WPI link", async () => {
    const r = await tool.execute("w1", { value: 20, from: "lb", to: "gsm", basis: "bond" });
    const text = r.content[0]?.text ?? "";
    expect(text).toContain("20 lb");
    expect(text).toContain("(bond basis)");
    expect(text).toContain("Intermediate GSM:");
    expect(text).toContain("worldpaperindex.com");
  });
  it("error path is user-friendly", async () => {
    const r = await tool.execute("w2", { value: -1, from: "gsm", to: "lb", basis: "bond" });
    const text = r.content[0]?.text ?? "";
    expect(text.toLowerCase()).toContain("conversion error");
  });
});

describe("no em or en dashes in any tool output", () => {
  const weight = createWeightTool();
  const size = createSizeTool();
  const grade = createGradeTool();
  const cases = [
    { tool: weight, params: { value: 80, from: "gsm", to: "lb", basis: "offset" } },
    { tool: weight, params: { value: -5, from: "gsm", to: "lb" } },
    { tool: size, params: { name: "A4" } },
    { tool: size, params: { name: "US Letter" } },
    { tool: size, params: { name: "" } },
    { tool: size, params: { name: "unknown" } },
    { tool: grade, params: { grade: "kraftliner" } },
    { tool: grade, params: { grade: "testliner" } },
    { tool: grade, params: { grade: "" } }
  ];
  for (const c of cases) {
    it(`${c.tool.name} with ${JSON.stringify(c.params)}`, async () => {
      const r = await c.tool.execute("c", c.params);
      const text = r.content[0]?.text ?? "";
      expect(text.includes("—")).toBe(false);
      expect(text.includes("–")).toBe(false);
    });
  }
});
