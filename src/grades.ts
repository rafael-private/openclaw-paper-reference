// 25 common paper grades. Each entry has a canonical slug matching the
// /grade/<slug> URL on worldpaperindex.com, aliases for lookup, typical
// GSM ranges, fiber source, key uses, and a one-paragraph summary.
//
// GSM ranges are industry-standard ranges (not mill-specific) sourced from
// TAPPI and ISO paper standards + WPI's own grade articles.

export interface PaperGrade {
  slug: string;
  name: string;
  aliases: string[];
  gsm_min: number;
  gsm_max: number;
  fiber: string;
  uses: string[];
  summary: string;
}

export const GRADES: PaperGrade[] = [
  {
    slug: "kraftliner",
    name: "Kraftliner",
    aliases: ["kraftliner", "kraft liner", "virgin liner", "top liner"],
    gsm_min: 100, gsm_max: 440,
    fiber: "Virgin kraft softwood pulp",
    uses: ["Corrugated box outer liner", "high-strength shipping cartons"],
    summary: "Virgin kraft linerboard. The outer facing of corrugated box board. Brown by default, white-top variants available. Highest burst and tear strength of the liner grades. Common weights 125, 140, 150, 175, 200, 225 gsm."
  },
  {
    slug: "testliner",
    name: "Testliner",
    aliases: ["testliner", "test liner", "recycled liner", "recycled kraftliner"],
    gsm_min: 100, gsm_max: 280,
    fiber: "Recycled fiber, typically 100% OCC",
    uses: ["Corrugated inner liner", "economy outer liner", "e-commerce boxes"],
    summary: "Recycled-fiber linerboard. Cheaper than virgin kraftliner, adequate strength for most shipping cartons. Grades TL1 (premium), TL2 (standard), TL3 (economy). Common weights 100 to 200 gsm."
  },
  {
    slug: "fluting",
    name: "Corrugating Medium (Fluting)",
    aliases: ["fluting", "corrugating medium", "medium", "wellenstoff"],
    gsm_min: 90, gsm_max: 200,
    fiber: "Semi-chemical hardwood (SCF) or 100% recycled (Wellenstoff)",
    uses: ["The wavy inner layer of corrugated board"],
    summary: "The corrugated middle layer. Semi-chemical fluting uses NSSC pulp for maximum stiffness (CMT); recycled fluting trades strength for cost. Flute profiles A, B, C, E, F determine the board thickness and strength."
  },
  {
    slug: "newsprint",
    name: "Newsprint",
    aliases: ["newsprint", "news paper", "improved newsprint"],
    gsm_min: 40, gsm_max: 52,
    fiber: "Mechanical pulp (groundwood or TMP), 15 to 30% recycled",
    uses: ["Newspapers", "advertising inserts", "directories", "comic books"],
    summary: "Lightweight mechanical pulp paper with high lignin content, designed for short-lifespan print. Typical weights 42, 45, 48.8 gsm. Low brightness (55 to 65 ISO), yellows quickly. Machine widths 546 to 1600 mm."
  },
  {
    slug: "uncoated-woodfree",
    name: "Uncoated Woodfree (UWF)",
    aliases: ["uwf", "uncoated woodfree", "bond", "office paper", "copier paper", "book paper"],
    gsm_min: 60, gsm_max: 300,
    fiber: "Chemical pulp, less than 10% mechanical",
    uses: ["Books", "office and copier paper", "envelopes", "forms"],
    summary: "Uncoated paper made primarily of chemical pulp. The global office and book-printing workhorse. Standard copier paper is 75 to 80 gsm. Brightness 92 to 110 ISO. Common sheet sizes 640 x 880, 700 x 1000 mm."
  },
  {
    slug: "coated-woodfree",
    name: "Coated Woodfree (CWF)",
    aliases: ["cwf", "coated woodfree", "art paper", "coated paper"],
    gsm_min: 70, gsm_max: 350,
    fiber: "Chemical pulp with kaolin or calcium carbonate coating",
    uses: ["Magazines", "brochures", "catalogs", "annual reports", "art books"],
    summary: "Coated paper with chemical pulp base. Gloss, matt, and silk finishes; C1S (one side) or C2S (two sides) coated. Coating weight 5 to 30 gsm per side. Common grammages 90, 115, 150, 200, 300 gsm."
  },
  {
    slug: "lwc",
    name: "Lightweight Coated (LWC)",
    aliases: ["lwc", "lightweight coated"],
    gsm_min: 39, gsm_max: 80,
    fiber: "Mechanical and chemical pulp blend with coating",
    uses: ["Magazine inserts", "catalogs", "advertising flyers"],
    summary: "Thin coated paper for web offset and heatset web printing. Coating weight 5 to 12 gsm per side. Common grammages 48, 54, 60, 70 gsm. High-volume magazine standard."
  },
  {
    slug: "mwc",
    name: "Medium Weight Coated (MWC)",
    aliases: ["mwc", "medium weight coated"],
    gsm_min: 70, gsm_max: 100,
    fiber: "Mechanical and chemical pulp blend with heavier coating",
    uses: ["Higher-quality magazine pages", "catalogs"],
    summary: "Between LWC and full CWF in weight and coating. Coating 12 to 20 gsm per side. Used when LWC feels too thin but CWF is overkill."
  },
  {
    slug: "sc",
    name: "Supercalendered (SC)",
    aliases: ["sc", "supercalendered"],
    gsm_min: 40, gsm_max: 65,
    fiber: "Mechanical pulp with filler, no coating",
    uses: ["Gravure magazines", "catalogs", "inserts", "directories"],
    summary: "Uncoated mechanical paper with high mineral filler, smoothed on a supercalender. Types SC-A (high gloss), SC-B, SC-C. Cheaper than LWC but lower print quality."
  },
  {
    slug: "sbs",
    name: "Solid Bleached Sulphate (SBS)",
    aliases: ["sbs", "sbb", "solid bleached sulphate", "solid bleached board"],
    gsm_min: 185, gsm_max: 400,
    fiber: "100% bleached chemical pulp, pigment coated",
    uses: ["Premium packaging: chocolate", "cosmetics", "pharma", "cigarettes", "cups", "liquid packaging"],
    summary: "The premium pure-white paperboard. Bleached throughout, no taste or odor, excellent print surface. Typical grammages 200, 230, 250, 275, 300, 350 gsm. Grades CUK and FBB are closely related."
  },
  {
    slug: "fbb",
    name: "Folding Box Board (FBB)",
    aliases: ["fbb", "gc1", "gc2", "folding boxboard", "folding box board"],
    gsm_min: 200, gsm_max: 450,
    fiber: "Chemical top and back with mechanical middle ply",
    uses: ["Cereal boxes", "frozen food", "confectionery", "pharma", "cosmetics"],
    summary: "Multi-ply board with bleached chemical pulp top and back, mechanical pulp middle. Low density, high stiffness, good printability. DIN codes GC1 (coated both sides), GC2 (coated top only), UC (uncoated). Common 215 to 350 gsm."
  },
  {
    slug: "sus",
    name: "Solid Unbleached Sulphate (SUS)",
    aliases: ["sus", "sub", "solid unbleached"],
    gsm_min: 200, gsm_max: 500,
    fiber: "Unbleached chemical pulp",
    uses: ["Beverage carriers", "six-pack holders", "trays", "heavy-duty packaging"],
    summary: "Brown unbleached paperboard. Very strong, food-safe, commonly used for beer carriers and meat trays. Also called CUK-unbleached or brown kraft board."
  },
  {
    slug: "wlc",
    name: "White Lined Chipboard (WLC)",
    aliases: ["wlc", "gd", "gt", "white lined chipboard", "duplex board"],
    gsm_min: 200, gsm_max: 500,
    fiber: "Recycled fiber core, coated white top, grey back",
    uses: ["Cereal boxes (non-food-contact)", "shoe boxes", "toys", "retail packaging"],
    summary: "Economy recycled cartonboard. Grey interior visible from the unprinted side. DIN codes GD (duplex, grey back coated), GT (triplex). Not suitable for direct food contact due to mineral oil migration concerns."
  },
  {
    slug: "tissue",
    name: "Tissue",
    aliases: ["tissue", "toilet tissue", "facial tissue", "kitchen towel"],
    gsm_min: 13, gsm_max: 40,
    fiber: "Virgin or recycled pulp, crepe-creased",
    uses: ["Toilet tissue (14 to 25 gsm)", "facial (13 to 20 gsm)", "towel (18 to 40 gsm)"],
    summary: "Low-grammage creped paper for absorbency. Made on special tissue machines with Yankee dryers and crepe blades. Parent reels are very wide (2500 to 5600 mm) and converted into consumer rolls downstream."
  },
  {
    slug: "sack-kraft",
    name: "Sack Kraft",
    aliases: ["sack kraft", "sackkraft", "multiwall"],
    gsm_min: 60, gsm_max: 120,
    fiber: "Long-fiber softwood kraft, microcrepped",
    uses: ["Multiwall industrial sacks: cement", "flour", "chemicals", "animal feed"],
    summary: "High-tear, porous kraft paper with high stretch for multiwall sack manufacturing. Common 70, 80, 90, 100 gsm. Can be PE-coated or uncoated. Reel widths 600 to 1260 mm for converting."
  },
  {
    slug: "mg-kraft",
    name: "MG Kraft (Machine Glazed)",
    aliases: ["mg kraft", "mg-kraft", "machine glazed"],
    gsm_min: 25, gsm_max: 120,
    fiber: "Kraft softwood pulp, bleached or unbleached",
    uses: ["Wrapping paper", "bag paper", "food wrapping", "lamination base"],
    summary: "Kraft paper with one glossy side (Yankee cylinder) and one rough side. Used for wrapping, food bags, and as a base for lamination. Common grammages 28, 40, 60, 80 gsm."
  },
  {
    slug: "thermal",
    name: "Thermal Paper",
    aliases: ["thermal", "thermal paper", "pos thermal", "receipt paper"],
    gsm_min: 48, gsm_max: 90,
    fiber: "Uncoated woodfree base with thermosensitive coating",
    uses: ["POS receipts", "lottery tickets", "labels", "fax"],
    summary: "Paper coated with a heat-activated color-forming layer. Image forms at roughly 100 C. Common widths 57 mm (small POS), 80 mm (standard POS), 112 mm (wide receipt). No ink required in the printer."
  },
  {
    slug: "glassine",
    name: "Glassine",
    aliases: ["glassine"],
    gsm_min: 40, gsm_max: 80,
    fiber: "Super-calendered chemical pulp",
    uses: ["Food wrapping (oils and greases)", "release liner base", "interleaving"],
    summary: "Translucent, grease- and air-resistant paper made by extreme calendering. Very smooth, high density. Common release-liner base for labels and adhesives."
  },
  {
    slug: "greaseproof",
    name: "Greaseproof Paper",
    aliases: ["greaseproof", "grease proof", "baking paper", "parchment"],
    gsm_min: 30, gsm_max: 80,
    fiber: "Highly refined chemical pulp (beaten to reduce porosity)",
    uses: ["Baking paper", "food wrapping", "sandwich interleaves"],
    summary: "Hydrophobic paper made by long beating of pulp fibers to close up porosity. Non-translucent (unlike glassine). Food-safe and oil-resistant."
  },
  {
    slug: "ncr",
    name: "NCR (Carbonless)",
    aliases: ["ncr", "carbonless", "cb", "cfb", "cf"],
    gsm_min: 45, gsm_max: 100,
    fiber: "Uncoated woodfree with micro-encapsulated dye coatings",
    uses: ["Multi-part forms", "receipts", "invoices", "waybills"],
    summary: "Paper coated with dye microcapsules that rupture under pressure, transferring image to the sheet below. Three roles: CB (top, coated back), CFB (middle, coated both), CF (bottom, coated front). Eliminates carbon paper."
  },
  {
    slug: "release-liner",
    name: "Release Liner",
    aliases: ["release liner", "release paper", "silicone liner"],
    gsm_min: 40, gsm_max: 120,
    fiber: "Glassine, SCK, or PE-coated kraft base with silicone release coating",
    uses: ["Label backing", "adhesive tape backing", "composite layup"],
    summary: "The peel-off paper that adhesives are mounted on. Silicone coating prevents sticking. Most label stock in the world ships on a release liner."
  },
  {
    slug: "liquid-packaging-board",
    name: "Liquid Packaging Board (LPB)",
    aliases: ["lpb", "liquid packaging board", "beverage carton", "tetra pak board"],
    gsm_min: 200, gsm_max: 400,
    fiber: "Bleached chemical pulp base with PE and foil laminations",
    uses: ["Beverage cartons (milk", "juice", "wine)", "aseptic packaging"],
    summary: "SBS-like base laminated with polyethylene and often aluminum foil for liquid and aseptic packaging. The base is a specialty SBS grade; the carton maker (Tetra Pak, SIG, Elopak) adds the coatings."
  },
  {
    slug: "sackkraft-extensible",
    name: "Extensible Kraft (Clupak)",
    aliases: ["clupak", "extensible kraft"],
    gsm_min: 60, gsm_max: 100,
    fiber: "Kraft softwood pulp, mechanically stretched",
    uses: ["Heavy-duty multiwall sacks", "industrial bags"],
    summary: "Kraft paper given up to 10% machine-direction stretch via a Clupak unit. Absorbs shock without tearing. Used for the most demanding multiwall sack applications."
  },
  {
    slug: "bristol",
    name: "Bristol",
    aliases: ["bristol", "bristol board"],
    gsm_min: 200, gsm_max: 400,
    fiber: "Multi-ply glued woodfree paper",
    uses: ["Postcards", "invitations", "covers", "index cards"],
    summary: "Multi-ply pasted paper forming a stiff board. Thicker than cover stock, commonly 2-ply or 3-ply. Standard US basis 22.5 x 28.5 inches, 100 lb bristol = 219 gsm."
  },
  {
    slug: "cover-stock",
    name: "Cover Stock",
    aliases: ["cover stock", "cover paper", "cardstock"],
    gsm_min: 176, gsm_max: 350,
    fiber: "Chemical pulp, coated or uncoated",
    uses: ["Book covers", "business cards", "postcards", "folders"],
    summary: "Heavier printing paper for book covers and business cards. US basis 20 x 26 inches; 80 lb cover = 216 gsm, 100 lb cover = 270 gsm. Coated or uncoated."
  }
];

export function findGrade(input: string): PaperGrade | null {
  const q = input.trim().toLowerCase();
  if (!q) return null;
  // Exact slug or alias match first
  for (const g of GRADES) {
    if (g.slug === q) return g;
    if (g.aliases.some((a) => a.toLowerCase() === q)) return g;
    if (g.name.toLowerCase() === q) return g;
  }
  // Substring match on aliases (longest alias first)
  const all = GRADES.flatMap((g) => g.aliases.map((a) => ({ alias: a.toLowerCase(), grade: g })));
  all.sort((a, b) => b.alias.length - a.alias.length);
  for (const entry of all) {
    if (q.includes(entry.alias)) return entry.grade;
  }
  return null;
}
