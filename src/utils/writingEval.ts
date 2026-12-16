/**
 * Deterministic offscreen glyph overlap evaluator for Kanji / Kana / Hanzi writing practice.
 * Zero external models or APIs — compares user stroke bitmap pixels against reference rendered text.
 */

export interface WritingEvalResult {
  score: number;
  coveragePct: number;
  precisionPct: number;
}

/**
 * Compute weighted F1 / IoU-style overlap score (0..100) between binary alpha masks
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
 * with generous line-width tolerance so human handwriting evaluates fairly.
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

  // Draw reference glyph with CJK-aware font stack so evaluation aligns with the ghost template
  rCtx.fillStyle = "#ffffff";
  rCtx.strokeStyle = "#ffffff";
  rCtx.lineWidth = 4;
  rCtx.textAlign = "center";
  rCtx.textBaseline = "middle";
  const fontSize = Math.round(190 * scale);
  rCtx.font = `bold ${fontSize}px "Yu Gothic UI", "Meiryo", "Microsoft YaHei", "PingFang SC", "Noto Sans CJK JP", sans-serif`;
  rCtx.fillText(char, evalSize / 2, evalSize / 2 + 2);
  rCtx.strokeText(char, evalSize / 2, evalSize / 2 + 2);

  // Draw user strokes slightly wider for forgiving grid tolerance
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

  const rData = rCtx.getImageData(0, 0, evalSize, evalSize).data;
  const uData = uCtx.getImageData(0, 0, evalSize, evalSize).data;

  const pixelCount = evalSize * evalSize;
  const refMask = new Uint8Array(pixelCount);
  const userMask = new Uint8Array(pixelCount);
  for (let i = 0; i < pixelCount; i++) {
    refMask[i] = rData[i * 4 + 3] > 32 ? 1 : 0;
    userMask[i] = uData[i * 4 + 3] > 32 ? 1 : 0;
  }

  return computeGlyphOverlapScore(userMask, refMask);
}
