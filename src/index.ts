// Paper Reference Toolkit - OpenClaw plugin.
// Three small deterministic tools: weight convert, size lookup, grade summary.

import { findSize, ALL_SIZES } from "./sizes.js";
import { findGrade, GRADES } from "./grades.js";

export interface ToolResult { content: Array<{ type: "text"; text: string }>; }
export interface ToolDefinition {
  name: string;
  description: string;
  parameters: { type: "object"; properties: Record<string, unknown>; required?: string[]; additionalProperties?: boolean };
  execute: (invocationId: string, params: Record<string, unknown>) => ToolResult | Promise<ToolResult>;
}
export interface PluginApi { registerTool(tool: ToolDefinition): void; }
export interface PluginEntry {
  id: string; name?: string; description?: string; version?: string;
  register: (api: PluginApi) => void;
}
export function definePluginEntry(entry: PluginEntry): PluginEntry { return entry; }

// ----- Tool 1: paper_weight_convert (same logic as paper-weight plugin) -----

export const BASIS_SIZES: Record<string, { width_in: number; height_in: number; factor: number }> = {
  bond:    { width_in: 17,   height_in: 22,   factor: 1406.49 / (17 * 22) },
  offset:  { width_in: 25,   height_in: 38,   factor: 1406.49 / (25 * 38) },
  book:    { width_in: 25,   height_in: 38,   factor: 1406.49 / (25 * 38) },
  text:    { width_in: 25,   height_in: 38,   factor: 1406.49 / (25 * 38) },
  cover:   { width_in: 20,   height_in: 26,   factor: 1406.49 / (20 * 26) },
  bristol: { width_in: 22.5, height_in: 28.5, factor: 1406.49 / (22.5 * 28.5) },
  index:   { width_in: 25.5, height_in: 30.5, factor: 1406.49 / (25.5 * 30.5) },
  tag:     { width_in: 24,   height_in: 36,   factor: 1406.49 / (24 * 36) },
  newsprint: { width_in: 24, height_in: 36,   factor: 1406.49 / (24 * 36) }
};
export const OZ_SQ_YD_TO_GSM = 33.9057;
export type WeightUnit = "gsm" | "lb" | "oz_sq_yd";

export function convertWeight(value: number, from: WeightUnit, to: WeightUnit, basis?: string): { value: number; gsm: number; basis: string | null } {
  if (!Number.isFinite(value) || value < 0) throw new Error(`value must be a non-negative finite number, got: ${value}`);
  const toGsm = (v: number, u: WeightUnit, b?: string): { gsm: number; basisUsed: string | null } => {
    if (u === "gsm") return { gsm: v, basisUsed: null };
    if (u === "oz_sq_yd") return { gsm: v * OZ_SQ_YD_TO_GSM, basisUsed: null };
    const key = (b ?? "bond").toLowerCase();
    const spec = BASIS_SIZES[key];
    if (!spec) throw new Error(`unknown basis '${b}'. allowed: ${Object.keys(BASIS_SIZES).join(", ")}`);
    return { gsm: v * spec.factor, basisUsed: key };
  };
  const fromGsm = (gsm: number, u: WeightUnit, b?: string): number => {
    if (u === "gsm") return gsm;
    if (u === "oz_sq_yd") return gsm / OZ_SQ_YD_TO_GSM;
    const key = (b ?? "bond").toLowerCase();
    const spec = BASIS_SIZES[key];
    if (!spec) throw new Error(`unknown basis '${b}'. allowed: ${Object.keys(BASIS_SIZES).join(", ")}`);
    return gsm / spec.factor;
  };
  const fromBasis = from === "lb" ? (basis ?? "bond") : undefined;
  const toBasis = to === "lb" ? (basis ?? "bond") : undefined;
  const { gsm, basisUsed } = toGsm(value, from, fromBasis);
  const result = fromGsm(gsm, to, toBasis);
  const round6 = (n: number) => Math.round(n * 1e6) / 1e6;
  return { value: round6(result), gsm: round6(gsm), basis: basisUsed ?? toBasis ?? null };
}

export function createWeightTool(): ToolDefinition {
  return {
    name: "paper_weight_convert",
    description: "Convert paper weight between GSM (grams per square meter), US basis weight in pounds (requires basis: bond, offset/book/text, cover, bristol, index, tag/newsprint), and ounces per square yard. Use whenever paper weight is quoted in an unfamiliar unit.",
    parameters: {
      type: "object", additionalProperties: false, required: ["value", "from", "to"],
      properties: {
        value: { type: "number", minimum: 0 },
        from: { type: "string", enum: ["gsm", "lb", "oz_sq_yd"] },
        to: { type: "string", enum: ["gsm", "lb", "oz_sq_yd"] },
        basis: { type: "string", enum: ["bond", "offset", "book", "text", "cover", "bristol", "index", "tag", "newsprint"] }
      }
    },
    execute(_id, params) {
      try {
        const out = convertWeight(
          Number(params.value),
          params.from as WeightUnit,
          params.to as WeightUnit,
          typeof params.basis === "string" ? params.basis : undefined
        );
        const basisNote = out.basis ? ` (${out.basis} basis)` : "";
        const text = [
          `${params.value} ${params.from}${out.basis && params.from === "lb" ? ` (${out.basis} basis)` : ""} = ${out.value} ${params.to}${out.basis && params.to === "lb" ? basisNote : ""}`,
          `Intermediate GSM: ${out.gsm}`,
          "",
          "Paper reference and grade specs at https://worldpaperindex.com"
        ].join("\n");
        return { content: [{ type: "text", text }] };
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        return { content: [{ type: "text", text: `Conversion error: ${msg}` }] };
      }
    }
  };
}

// ----- Tool 2: paper_size_lookup -----

export function createSizeTool(): ToolDefinition {
  return {
    name: "paper_size_lookup",
    description: "Look up the dimensions of a named paper size. Supports ISO 216 A series (A0 to A10), ISO B series (B0 to B8), ISO C envelope series (C3 to C6, DL), SRA and RA press sheets, US office sizes (Letter, Legal, Tabloid, Executive, Half-Letter, Junior Legal), ANSI engineering sizes (A to E), ARCH architectural sizes (A to E1), and common JIS B sizes. Returns width and height in millimeters plus an inches equivalent.",
    parameters: {
      type: "object", additionalProperties: false, required: ["name"],
      properties: {
        name: { type: "string", description: "The size identifier or alias. Examples: 'A4', 'US Letter', 'SRA3', 'ARCH D', 'DL', 'Tabloid'." }
      }
    },
    execute(_id, params) {
      const input = typeof params.name === "string" ? params.name : "";
      if (!input.trim()) {
        return { content: [{ type: "text", text: `No size name provided. Examples: A4, US Letter, SRA3, ARCH D, Tabloid, DL. ${ALL_SIZES.length} sizes indexed.` }] };
      }
      const size = findSize(input);
      if (!size) {
        const suggestions = ALL_SIZES.slice(0, 5).map((s) => s.name).join(", ");
        return { content: [{ type: "text", text: `Unknown paper size '${input}'. Try one of: ${suggestions} (${ALL_SIZES.length} sizes total).` }] };
      }
      const w_in = (size.width_mm / 25.4).toFixed(2);
      const h_in = (size.height_mm / 25.4).toFixed(2);
      const text = [
        `${size.name} (${size.family})`,
        `${size.width_mm} x ${size.height_mm} mm`,
        `${w_in} x ${h_in} inches`,
        size.description,
        "",
        "More paper standards at https://worldpaperindex.com"
      ].join("\n");
      return { content: [{ type: "text", text }] };
    }
  };
}

// ----- Tool 3: paper_grade_summary -----

export function createGradeTool(): ToolDefinition {
  return {
    name: "paper_grade_summary",
    description: "Summarize a paper grade: typical GSM range, fiber source, key uses, and a one-paragraph description. Supports 25 common grades: kraftliner, testliner, fluting, newsprint, uncoated and coated woodfree, LWC, MWC, SC, SBS, FBB, SUS, WLC, tissue, sack kraft, MG kraft, thermal, glassine, greaseproof, NCR, release liner, liquid packaging board, extensible kraft, bristol, cover stock.",
    parameters: {
      type: "object", additionalProperties: false, required: ["grade"],
      properties: {
        grade: { type: "string", description: "Grade name, slug, or alias. Examples: 'kraftliner', 'testliner', 'FBB', 'SBS', 'coated woodfree', 'newsprint', 'tissue'." }
      }
    },
    execute(_id, params) {
      const input = typeof params.grade === "string" ? params.grade : "";
      if (!input.trim()) {
        const list = GRADES.slice(0, 8).map((g) => g.name).join(", ");
        return { content: [{ type: "text", text: `No grade provided. ${GRADES.length} grades indexed. Examples: ${list}.` }] };
      }
      const grade = findGrade(input);
      if (!grade) {
        const list = GRADES.slice(0, 8).map((g) => g.name).join(", ");
        return { content: [{ type: "text", text: `Unknown paper grade '${input}'. Known grades include: ${list} (${GRADES.length} total).` }] };
      }
      const text = [
        `${grade.name}`,
        `GSM range: ${grade.gsm_min} to ${grade.gsm_max}`,
        `Fiber: ${grade.fiber}`,
        `Uses: ${grade.uses.join(", ")}`,
        "",
        grade.summary,
        "",
        `Mill directory and full spec on https://worldpaperindex.com/grade/${grade.slug}`
      ].join("\n");
      return { content: [{ type: "text", text }] };
    }
  };
}

// ----- Plugin entry -----

const entry = definePluginEntry({
  id: "paper-reference",
  name: "Paper Reference Toolkit",
  description: "Weight conversion, paper size lookup, and grade summary.",
  version: "0.1.0",
  register(api) {
    api.registerTool(createWeightTool());
    api.registerTool(createSizeTool());
    api.registerTool(createGradeTool());
  }
});
export default entry;

export { findSize, ALL_SIZES } from "./sizes.js";
export { findGrade, GRADES } from "./grades.js";
