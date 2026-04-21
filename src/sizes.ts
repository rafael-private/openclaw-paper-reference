// Paper size reference data. Dimensions are official ISO 216, ISO 217,
// ISO 269, ANSI/ASME Y14.1, and US paper industry standards.

export interface PaperSize {
  id: string;
  name: string;
  aliases: string[];
  family: "iso-a" | "iso-b" | "iso-c" | "sra" | "ra" | "us" | "ansi" | "arch" | "jis-b";
  width_mm: number;
  height_mm: number;
  description: string;
}

// ISO 216 A series (bond and general printing).
const isoA: PaperSize[] = [
  { id: "a0", name: "A0", aliases: ["a0"], family: "iso-a", width_mm: 841, height_mm: 1189, description: "ISO A0. One square meter." },
  { id: "a1", name: "A1", aliases: ["a1"], family: "iso-a", width_mm: 594, height_mm: 841, description: "ISO A1." },
  { id: "a2", name: "A2", aliases: ["a2"], family: "iso-a", width_mm: 420, height_mm: 594, description: "ISO A2." },
  { id: "a3", name: "A3", aliases: ["a3"], family: "iso-a", width_mm: 297, height_mm: 420, description: "ISO A3. Common for drawings and ledgers." },
  { id: "a4", name: "A4", aliases: ["a4"], family: "iso-a", width_mm: 210, height_mm: 297, description: "ISO A4. Global office standard outside the US." },
  { id: "a5", name: "A5", aliases: ["a5"], family: "iso-a", width_mm: 148, height_mm: 210, description: "ISO A5. Notebooks, half A4." },
  { id: "a6", name: "A6", aliases: ["a6"], family: "iso-a", width_mm: 105, height_mm: 148, description: "ISO A6. Postcards." },
  { id: "a7", name: "A7", aliases: ["a7"], family: "iso-a", width_mm: 74, height_mm: 105, description: "ISO A7." },
  { id: "a8", name: "A8", aliases: ["a8"], family: "iso-a", width_mm: 52, height_mm: 74, description: "ISO A8. Business card adjacent." },
  { id: "a9", name: "A9", aliases: ["a9"], family: "iso-a", width_mm: 37, height_mm: 52, description: "ISO A9." },
  { id: "a10", name: "A10", aliases: ["a10"], family: "iso-a", width_mm: 26, height_mm: 37, description: "ISO A10." }
];

// ISO 216 B series (books, posters).
const isoB: PaperSize[] = [
  { id: "b0", name: "B0", aliases: ["b0"], family: "iso-b", width_mm: 1000, height_mm: 1414, description: "ISO B0." },
  { id: "b1", name: "B1", aliases: ["b1"], family: "iso-b", width_mm: 707, height_mm: 1000, description: "ISO B1. Large posters." },
  { id: "b2", name: "B2", aliases: ["b2"], family: "iso-b", width_mm: 500, height_mm: 707, description: "ISO B2." },
  { id: "b3", name: "B3", aliases: ["b3"], family: "iso-b", width_mm: 353, height_mm: 500, description: "ISO B3." },
  { id: "b4", name: "B4", aliases: ["b4"], family: "iso-b", width_mm: 250, height_mm: 353, description: "ISO B4." },
  { id: "b5", name: "B5", aliases: ["b5"], family: "iso-b", width_mm: 176, height_mm: 250, description: "ISO B5. Books." },
  { id: "b6", name: "B6", aliases: ["b6"], family: "iso-b", width_mm: 125, height_mm: 176, description: "ISO B6." },
  { id: "b7", name: "B7", aliases: ["b7"], family: "iso-b", width_mm: 88, height_mm: 125, description: "ISO B7." },
  { id: "b8", name: "B8", aliases: ["b8"], family: "iso-b", width_mm: 62, height_mm: 88, description: "ISO B8." }
];

// ISO 269 C series (envelopes to fit A series).
const isoC: PaperSize[] = [
  { id: "c3", name: "C3", aliases: ["c3"], family: "iso-c", width_mm: 324, height_mm: 458, description: "ISO C3 envelope (fits B3)." },
  { id: "c4", name: "C4", aliases: ["c4"], family: "iso-c", width_mm: 229, height_mm: 324, description: "ISO C4 envelope (fits unfolded A4)." },
  { id: "c5", name: "C5", aliases: ["c5"], family: "iso-c", width_mm: 162, height_mm: 229, description: "ISO C5 envelope (fits A4 folded in half)." },
  { id: "c6", name: "C6", aliases: ["c6"], family: "iso-c", width_mm: 114, height_mm: 162, description: "ISO C6 envelope (fits A4 folded in quarters)." },
  { id: "dl", name: "DL", aliases: ["dl", "c6-5"], family: "iso-c", width_mm: 110, height_mm: 220, description: "DL envelope (fits A4 folded in thirds)." }
];

// SRA (Supplementary Raw Format A) press-sheet sizes, ISO 217.
const sra: PaperSize[] = [
  { id: "sra0", name: "SRA0", aliases: ["sra0"], family: "sra", width_mm: 900, height_mm: 1280, description: "SRA0 press sheet." },
  { id: "sra1", name: "SRA1", aliases: ["sra1"], family: "sra", width_mm: 640, height_mm: 900, description: "SRA1 press sheet." },
  { id: "sra2", name: "SRA2", aliases: ["sra2"], family: "sra", width_mm: 450, height_mm: 640, description: "SRA2 press sheet." },
  { id: "sra3", name: "SRA3", aliases: ["sra3"], family: "sra", width_mm: 320, height_mm: 450, description: "SRA3 press sheet. Digital and small-offset standard." },
  { id: "sra4", name: "SRA4", aliases: ["sra4"], family: "sra", width_mm: 225, height_mm: 320, description: "SRA4 press sheet." }
];

// RA (Raw Format A) untrimmed press sheets.
const ra: PaperSize[] = [
  { id: "ra0", name: "RA0", aliases: ["ra0"], family: "ra", width_mm: 860, height_mm: 1220, description: "RA0 press sheet." },
  { id: "ra1", name: "RA1", aliases: ["ra1"], family: "ra", width_mm: 610, height_mm: 860, description: "RA1 press sheet." },
  { id: "ra2", name: "RA2", aliases: ["ra2"], family: "ra", width_mm: 430, height_mm: 610, description: "RA2 press sheet." },
  { id: "ra3", name: "RA3", aliases: ["ra3"], family: "ra", width_mm: 305, height_mm: 430, description: "RA3 press sheet." }
];

// US office and trade sizes.
const us: PaperSize[] = [
  { id: "letter", name: "US Letter", aliases: ["letter", "us letter", "us-letter", "8.5x11"], family: "us", width_mm: 215.9, height_mm: 279.4, description: "US Letter (8.5 x 11 inches). US office standard." },
  { id: "legal", name: "US Legal", aliases: ["legal", "us legal", "us-legal", "8.5x14"], family: "us", width_mm: 215.9, height_mm: 355.6, description: "US Legal (8.5 x 14 inches)." },
  { id: "tabloid", name: "Tabloid / Ledger", aliases: ["tabloid", "ledger", "11x17"], family: "us", width_mm: 279.4, height_mm: 431.8, description: "Tabloid or Ledger (11 x 17 inches)." },
  { id: "half-letter", name: "Half-Letter", aliases: ["half-letter", "statement", "5.5x8.5"], family: "us", width_mm: 139.7, height_mm: 215.9, description: "Half-Letter, also Statement (5.5 x 8.5 inches)." },
  { id: "executive", name: "Executive", aliases: ["executive", "7.25x10.5"], family: "us", width_mm: 184.15, height_mm: 266.7, description: "Executive (7.25 x 10.5 inches)." },
  { id: "junior-legal", name: "Junior Legal", aliases: ["junior legal", "junior-legal", "5x8"], family: "us", width_mm: 127, height_mm: 203.2, description: "Junior Legal (5 x 8 inches)." }
];

// ANSI / ASME Y14.1 engineering drawing sizes.
const ansi: PaperSize[] = [
  { id: "ansi-a", name: "ANSI A", aliases: ["ansi-a", "ansi a"], family: "ansi", width_mm: 215.9, height_mm: 279.4, description: "ANSI A (8.5 x 11 inches). Same as US Letter." },
  { id: "ansi-b", name: "ANSI B", aliases: ["ansi-b", "ansi b"], family: "ansi", width_mm: 279.4, height_mm: 431.8, description: "ANSI B (11 x 17 inches). Same as Tabloid." },
  { id: "ansi-c", name: "ANSI C", aliases: ["ansi-c", "ansi c"], family: "ansi", width_mm: 431.8, height_mm: 558.8, description: "ANSI C (17 x 22 inches)." },
  { id: "ansi-d", name: "ANSI D", aliases: ["ansi-d", "ansi d"], family: "ansi", width_mm: 558.8, height_mm: 863.6, description: "ANSI D (22 x 34 inches)." },
  { id: "ansi-e", name: "ANSI E", aliases: ["ansi-e", "ansi e"], family: "ansi", width_mm: 863.6, height_mm: 1117.6, description: "ANSI E (34 x 44 inches)." }
];

// ARCH architectural drawing sizes.
const arch: PaperSize[] = [
  { id: "arch-a", name: "ARCH A", aliases: ["arch-a", "arch a"], family: "arch", width_mm: 228.6, height_mm: 304.8, description: "ARCH A (9 x 12 inches)." },
  { id: "arch-b", name: "ARCH B", aliases: ["arch-b", "arch b"], family: "arch", width_mm: 304.8, height_mm: 457.2, description: "ARCH B (12 x 18 inches)." },
  { id: "arch-c", name: "ARCH C", aliases: ["arch-c", "arch c"], family: "arch", width_mm: 457.2, height_mm: 609.6, description: "ARCH C (18 x 24 inches)." },
  { id: "arch-d", name: "ARCH D", aliases: ["arch-d", "arch d"], family: "arch", width_mm: 609.6, height_mm: 914.4, description: "ARCH D (24 x 36 inches)." },
  { id: "arch-e", name: "ARCH E", aliases: ["arch-e", "arch e"], family: "arch", width_mm: 914.4, height_mm: 1219.2, description: "ARCH E (36 x 48 inches)." },
  { id: "arch-e1", name: "ARCH E1", aliases: ["arch-e1", "arch e1"], family: "arch", width_mm: 762, height_mm: 1066.8, description: "ARCH E1 (30 x 42 inches)." }
];

// JIS B series (Japanese industrial standard, larger than ISO B).
const jisB: PaperSize[] = [
  { id: "jis-b4", name: "JIS B4", aliases: ["jis-b4", "jis b4"], family: "jis-b", width_mm: 257, height_mm: 364, description: "JIS B4 (Japanese B4, larger than ISO B4)." },
  { id: "jis-b5", name: "JIS B5", aliases: ["jis-b5", "jis b5"], family: "jis-b", width_mm: 182, height_mm: 257, description: "JIS B5 (Japanese B5)." }
];

export const ALL_SIZES: PaperSize[] = [...isoA, ...isoB, ...isoC, ...sra, ...ra, ...us, ...ansi, ...arch, ...jisB];

export function findSize(input: string): PaperSize | null {
  const q = input.trim().toLowerCase();
  if (!q) return null;
  for (const s of ALL_SIZES) {
    if (s.id === q) return s;
    if (s.aliases.some((a) => a.toLowerCase() === q)) return s;
    if (s.name.toLowerCase() === q) return s;
  }
  return null;
}
