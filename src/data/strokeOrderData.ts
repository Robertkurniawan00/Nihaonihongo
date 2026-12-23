/**
 * Compact offline stroke-order vector guide subset (109x109 viewBox coordinates).
 * Covers high-frequency foundational characters shared across JLPT N5 and HSK 1.
 * Each entry lists strokes in canonical writing order with start coordinates for numbering.
 */
export interface StrokeVector {
  d: string;
  nx: number;
  ny: number;
}

export const STROKE_ORDER_MAP: Record<string, StrokeVector[]> = {
  一: [{ d: "M 16 54 L 93 54", nx: 14, ny: 46 }],
  二: [
    { d: "M 24 34 L 84 34", nx: 20, ny: 26 },
    { d: "M 14 74 L 95 74", nx: 12, ny: 66 },
  ],
  三: [
    { d: "M 24 28 L 84 28", nx: 20, ny: 22 },
    { d: "M 28 54 L 80 54", nx: 24, ny: 48 },
    { d: "M 14 82 L 95 82", nx: 12, ny: 75 },
  ],
  十: [
    { d: "M 14 48 L 95 48", nx: 12, ny: 40 },
    { d: "M 54 14 L 54 94", nx: 60, ny: 18 },
  ],
  上: [
    { d: "M 52 16 L 52 84", nx: 42, ny: 18 },
    { d: "M 52 46 L 80 46", nx: 78, ny: 38 },
    { d: "M 14 84 L 95 84", nx: 14, ny: 76 },
  ],
  下: [
    { d: "M 14 22 L 95 22", nx: 14, ny: 15 },
    { d: "M 52 22 L 52 92", nx: 42, ny: 32 },
    { d: "M 54 44 L 80 60", nx: 78, ny: 48 },
  ],
  口: [
    { d: "M 22 26 L 26 84", nx: 16, ny: 28 },
    { d: "M 22 26 L 86 26 L 82 82", nx: 52, ny: 20 },
    { d: "M 26 80 L 82 80", nx: 50, ny: 92 },
  ],
  日: [
    { d: "M 26 18 L 26 90", nx: 18, ny: 22 },
    { d: "M 26 18 L 82 18 L 82 90", nx: 52, ny: 14 },
    { d: "M 26 52 L 82 52", nx: 34, ny: 46 },
    { d: "M 26 86 L 82 86", nx: 34, ny: 95 },
  ],
  中: [
    { d: "M 20 34 L 24 68", nx: 14, ny: 36 },
    { d: "M 20 34 L 88 34 L 84 64", nx: 30, ny: 28 },
    { d: "M 24 64 L 84 64", nx: 30, ny: 76 },
    { d: "M 54 12 L 54 96", nx: 62, ny: 16 },
  ],
  大: [
    { d: "M 18 44 L 90 44", nx: 16, ny: 36 },
    { d: "M 54 14 C 52 52 38 78 14 92", nx: 62, ny: 18 },
    { d: "M 54 46 C 64 68 78 82 94 90", nx: 78, ny: 72 },
  ],
  小: [
    { d: "M 54 16 L 54 88 L 44 82", nx: 62, ny: 18 },
    { d: "M 34 42 L 16 70", nx: 28, ny: 40 },
    { d: "M 74 42 L 92 70", nx: 80, ny: 40 },
  ],
  人: [
    { d: "M 54 18 C 48 52 34 74 14 90", nx: 60, ny: 20 },
    { d: "M 46 44 C 60 66 76 80 94 90", nx: 66, ny: 54 },
  ],
  木: [
    { d: "M 18 38 L 90 38", nx: 16, ny: 30 },
    { d: "M 54 12 L 54 96", nx: 60, ny: 16 },
    { d: "M 54 38 C 42 58 28 74 14 84", nx: 34, ny: 56 },
    { d: "M 54 38 C 66 58 80 74 94 84", nx: 74, ny: 56 },
  ],
  水: [
    { d: "M 54 14 L 54 92 L 42 82", nx: 60, ny: 18 },
    { d: "M 18 46 L 40 46 C 36 62 24 76 14 84", nx: 16, ny: 38 },
    { d: "M 86 28 L 62 48", nx: 88, ny: 24 },
    { d: "M 58 48 C 68 64 80 76 94 84", nx: 78, ny: 62 },
  ],
  火: [
    { d: "M 24 38 L 32 54", nx: 18, ny: 36 },
    { d: "M 84 32 L 66 52", nx: 88, ny: 30 },
    { d: "M 54 14 C 52 54 38 78 16 92", nx: 60, ny: 18 },
    { d: "M 52 50 C 64 68 78 82 94 92", nx: 74, ny: 68 },
  ],
  土: [
    { d: "M 26 48 L 82 48", nx: 22, ny: 40 },
    { d: "M 54 16 L 54 84", nx: 60, ny: 20 },
    { d: "M 14 86 L 94 86", nx: 14, ny: 78 },
  ],
  山: [
    { d: "M 54 16 L 54 84", nx: 60, ny: 18 },
    { d: "M 22 44 L 22 86 L 86 84", nx: 14, ny: 46 },
    { d: "M 86 42 L 86 88", nx: 92, ny: 46 },
  ],
  川: [
    { d: "M 28 22 C 28 56 26 74 16 88", nx: 20, ny: 24 },
    { d: "M 54 24 L 54 78", nx: 60, ny: 26 },
    { d: "M 82 16 L 82 92", nx: 88, ny: 20 },
  ],
  王: [
    { d: "M 24 24 L 84 24", nx: 20, ny: 18 },
    { d: "M 28 54 L 80 54", nx: 24, ny: 48 },
    { d: "M 54 24 L 54 86", nx: 60, ny: 34 },
    { d: "M 14 86 L 94 86", nx: 14, ny: 78 },
  ],
  田: [
    { d: "M 20 22 L 20 88", nx: 12, ny: 24 },
    { d: "M 20 22 L 88 22 L 88 88", nx: 52, ny: 16 },
    { d: "M 20 54 L 88 54", nx: 28, ny: 48 },
    { d: "M 54 22 L 54 86", nx: 60, ny: 34 },
    { d: "M 20 86 L 88 86", nx: 28, ny: 95 },
  ],
  力: [
    { d: "M 20 34 L 84 34 C 82 64 76 82 66 90 L 58 82", nx: 18, ny: 26 },
    { d: "M 54 14 C 50 52 38 74 16 90", nx: 60, ny: 18 },
  ],
  月: [
    { d: "M 32 18 C 32 56 28 76 16 92", nx: 24, ny: 22 },
    { d: "M 32 18 L 78 18 L 78 90 L 66 84", nx: 54, ny: 14 },
    { d: "M 32 42 L 78 42", nx: 40, ny: 36 },
    { d: "M 32 64 L 78 64", nx: 40, ny: 58 },
  ],
  子: [
    { d: "M 26 20 L 78 20 L 54 44", nx: 24, ny: 14 },
    { d: "M 54 42 L 54 90 L 42 82", nx: 60, ny: 52 },
    { d: "M 14 54 L 94 54", nx: 14, ny: 48 },
  ],
  女: [
    { d: "M 48 16 C 42 38 36 52 32 60 C 48 66 64 76 82 88", nx: 54, ny: 18 },
    { d: "M 70 40 C 60 64 42 80 18 90", nx: 76, ny: 40 },
    { d: "M 14 42 L 94 42", nx: 14, ny: 36 },
  ],
};

export function getStrokeOrder(char: string): StrokeVector[] | null {
  return STROKE_ORDER_MAP[char] ?? null;
}
