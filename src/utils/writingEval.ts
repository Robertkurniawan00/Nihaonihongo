/**
 * Deterministic offscreen glyph overlap & directional flow heuristic evaluator
 * for Kanji / Kana / Hanzi writing practice.
 *
 * NOTE: This does NOT vendor KanjiVG/MakeMeAHanzi vector stroke-order datasets.
 * It evaluates pixel overlap (blended direct + bounding-box F1) alongside basic
 * top-to-bottom / left-to-right CJK stroke sequence flow heuristics.
 */

export interface WritingEvalResult {
  score: number;
  coveragePct: number;
  precisionPct: number;
  flowOk?: boolean;
  flowChecks?: string[];
}

function extractBinaryMask(
  ctx: CanvasRenderingContext2D,
  size: number
): { mask: Uint8Array; minX: number; maxX: number; minY: number; maxY: number } {
  const data = ctx.getImageData(0, 0, size, size).data;
  const mask = new Uint8Array(size * size);
  let minX = size;
  let maxX = -1;
  let minY = size;
  let maxY = -1;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = y * size + x;
      if (data[idx * 4 + 3] > 32) {
        mask[idx] = 1;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  return { mask, minX, maxX, minY, maxY };
}

function resampleMaskBox(
  src: { mask: Uint8Array; minX: number; maxX: number; minY: number; maxY: number },
  size: number,
  outSize = 32
): Uint8Array {
  const out = new Uint8Array(outSize * outSize);
  const bw = src.maxX - src.minX + 1;
  const bh = src.maxY - src.minY + 1;
  if (bw <= 0 || bh <= 0) return out;
  for (let y = 0; y < outSize; y++) {
    const sy = Math.min(size - 1, src.minY + Math.floor((y / outSize) * bh));
    for (let x = 0; x < outSize; x++) {
      const sx = Math.min(size - 1, src.minX + Math.floor((x / outSize) * bw));
      out[y * outSize + x] = src.mask[sy * size + sx];
    }
  }
  return out;
}

/**
 * Pure directional heuristic for standard CJK stroke progression (top-to-bottom,
 * horizontal left-to-right). Returns warnings when multiple strokes go sharply
 * upward or strictly right-to-left.
 */
export function evaluateStrokeFlowHeuristics(
  paths: { points: { x: number; y: number }[] }[]
): { flowOk: boolean; flowChecks: string[] } {
  const notes: string[] = [];
  if (paths.length === 0) return { flowOk: true, flowChecks: [] };

  let reversedHoriz = 0;
  let upwardVert = 0;

  for (const p of paths) {
    if (p.points.length < 2) continue;
    const start = p.points[0];
    const end = p.points[p.points.length - 1];
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    // Predominantly horizontal stroke drawn sharply right-to-left
    if (Math.abs(dx) > 45 && Math.abs(dy) < Math.abs(dx) * 0.3 && dx < 0) {
      reversedHoriz += 1;
    }
    // Predominantly vertical stroke drawn sharply bottom-to-top
    if (Math.abs(dy) > 45 && Math.abs(dx) < Math.abs(dy) * 0.3 && dy < 0) {
      upwardVert += 1;
    }
  }

  if (reversedHoriz > 0) {
    notes.push(`${reversedHoriz} horizontal stroke(s) drawn right-to-left`);
  }
  if (upwardVert > 0) {
    notes.push(`${upwardVert} vertical stroke(s) drawn bottom-to-top`);
  }

  return { flowOk: notes.length === 0, flowChecks: notes };
}

/**
 * Compute weighted F1 overlap score (0..100) between binary alpha masks
 * (non-zero entries indicate ink). Pure function runnable in Node unit tests.
 */
export function computeGlyphOverlapScore(
  userMask: ArrayLike<number>,
  refMask: ArrayLike<number>
): WritingEvalResult {
  const len = Math.min(userMask.length, refMask.length);
  if (len === 0) return { score: 0, coveragePct: 0, precisionPct: 0 };

  let userCount = 0;
  let refCount = 0;
  let hitCount = 0;

  for (let i = 0; i < len; i++) {
    const u = userMask[i] > 0;
    const r = refMask[i] > 0;
    if (u) userCount++;
    if (r) refCount++;
    if (u && r) hitCount++;
  }

  if (userCount === 0 || refCount === 0) {
    return { score: 0, coveragePct: 0, precisionPct: 0 };
  }

  const coverage = hitCount / refCount;
  const precision = hitCount / userCount;
  const denom = coverage + precision;
  const f1 = denom > 0 ? (2 * coverage * precision) / denom : 0;

  return {
    score: Math.min(100, Math.max(0, Math.round(f1 * 100))),
    coveragePct: Math.round(coverage * 100),
    precisionPct: Math.round(precision * 100),
  };
}

/**
 * Renders the reference character and user stroke paths at reduced resolution (85x85)
 * and blends direct + bounding-box normalized F1 overlap with directional flow hints.
 */
export function evaluateStrokePathsAgainstGlyph(
  char: string,
  paths: { points: { x: number; y: number }[] }[],
  canvasSize = 340
): WritingEvalResult {
  if (typeof document === "undefined" || !char.trim() || paths.length === 0) {
    return { score: 0, coveragePct: 0, precisionPct: 0 };
  }

  const evalSize = 85;
  const scale = evalSize / canvasSize;

  const refCanvas = document.createElement("canvas");
  refCanvas.width = evalSize;
  refCanvas.height = evalSize;
  const rCtx = refCanvas.getContext("2d");

  const userCanvas = document.createElement("canvas");
  userCanvas.width = evalSize;
  userCanvas.height = evalSize;
  const uCtx = userCanvas.getContext("2d");

  if (!rCtx || !uCtx) return { score: 0, coveragePct: 0, precisionPct: 0 };

  rCtx.fillStyle = "#ffffff";
  rCtx.strokeStyle = "#ffffff";
  rCtx.lineWidth = 4;
  rCtx.textAlign = "center";
  rCtx.textBaseline = "middle";
  const fontSize = Math.round(190 * scale);
  rCtx.font = `bold ${fontSize}px "Yu Gothic UI", "Meiryo", "Microsoft YaHei", "PingFang SC", "Noto Sans CJK JP", sans-serif`;
  rCtx.fillText(char, evalSize / 2, evalSize / 2 + 2);
  rCtx.strokeText(char, evalSize / 2, evalSize / 2 + 2);

  const strokeW = Math.max(4, Math.round(16 * scale));
  uCtx.fillStyle = "#ffffff";
  uCtx.strokeStyle = "#ffffff";
  uCtx.lineWidth = strokeW;
  uCtx.lineCap = "round";
  uCtx.lineJoin = "round";
  paths.forEach((p) => {
    if (p.points.length === 0) return;
    if (p.points.length === 1) {
      uCtx.beginPath();
      uCtx.arc(p.points[0].x * scale, p.points[0].y * scale, strokeW / 2, 0, Math.PI * 2);
      uCtx.fill();
      return;
    }
    uCtx.beginPath();
    uCtx.moveTo(p.points[0].x * scale, p.points[0].y * scale);
    for (let i = 1; i < p.points.length; i++) {
      uCtx.lineTo(p.points[i].x * scale, p.points[i].y * scale);
    }
    uCtx.stroke();
  });

  const refInfo = extractBinaryMask(rCtx, evalSize);
  const userInfo = extractBinaryMask(uCtx, evalSize);
  const directEval = computeGlyphOverlapScore(userInfo.mask, refInfo.mask);
  const boxEval = computeGlyphOverlapScore(
    resampleMaskBox(userInfo, evalSize, 32),
    resampleMaskBox(refInfo, evalSize, 32)
  );
  const flow = evaluateStrokeFlowHeuristics(paths);

  return {
    score: Math.round(directEval.score * 0.6 + boxEval.score * 0.4),
    coveragePct: Math.round(directEval.coveragePct * 0.6 + boxEval.coveragePct * 0.4),
    precisionPct: Math.round(directEval.precisionPct * 0.6 + boxEval.precisionPct * 0.4),
    flowOk: flow.flowOk,
    flowChecks: flow.flowChecks,
  };
}
