import { useRef, useState, useEffect, useMemo, useCallback } from "react";
import { Eraser, Eye, EyeOff, Undo2, Volume2, PenTool, CheckCircle2, Target } from "lucide-react";
import { ProgramType } from "../../data/curriculumData";
import { HSK1_CORE_WORDS, JLPT_N5_KANJI_CORE, KANA_CHART } from "../../data/authenticModules";
import type { ExtendedKanjiItem } from "../../data/extendedKanaData";
import type { HskVocabBankItem } from "../../data/hskExtendedData";
import { useI18n } from "../../i18n/I18nContext";
import { evaluateStrokePathsAgainstGlyph, type WritingEvalResult } from "../../utils/writingEval";
import { playPentatonicSuccess } from "../../utils/sound";
import { loadPracticedChars, savePracticedChars } from "../../utils/storage";
import { getStrokeOrder } from "../../data/strokeOrderData";

interface WritingPracticeModuleProps {
  program: ProgramType;
  initialChar?: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  onSpeak: (text: string, prog: ProgramType) => void;
  onAwardXp: (amount: number) => void;
}

interface StrokePoint {
  x: number;
  y: number;
  w?: number;
  t?: number;
}

interface StrokePath {
  points: StrokePoint[];
}

interface WritingPreset {
  char: string;
  reading: string;
  meaning: string;
  strokes?: number;
}

const LOGICAL_SIZE = 340;

export default function WritingPracticeModule({
  program,
  initialChar,
  accentBg,
  accentBorder,
  accentText,
  onSpeak,
  onAwardXp,
}: WritingPracticeModuleProps) {
  const { lang } = useI18n();
  const isEn = lang === "en";

  const [extKanji, setExtKanji] = useState<ExtendedKanjiItem[]>([]);
  const [extHsk, setExtHsk] = useState<HskVocabBankItem[]>([]);
  const [showExtendedSet, setShowExtendedSet] = useState<boolean>(false);
  const [jlptScriptMode, setJlptScriptMode] = useState<"all" | "hiragana" | "katakana" | "kanji">("all");
  const [penMode, setPenMode] = useState<"brush" | "mono">("brush");
  const [brushSize, setBrushSize] = useState<number>(10);
  const [ghostOpacity, setGhostOpacity] = useState<number>(18);
  const [compareOverlay, setCompareOverlay] = useState<boolean>(false);
  const [gridStyle, setGridStyle] = useState<"mizige" | "tianzige" | "cross" | "none">("mizige");
  const [showStrokeOrder, setShowStrokeOrder] = useState<boolean>(false);
  const [strokeStep, setStrokeStep] = useState<number>(0);

  useEffect(() => {
    let cancelled = false;
    import("../../data/extendedKanaData")
      .then((m) => {
        if (!cancelled) setExtKanji(m.EXTENDED_KANJI_LIST);
      })
      .catch(() => {});
    import("../../data/hskExtendedData")
      .then((m) => {
        if (!cancelled) setExtHsk(m.HSK_VOCAB_BANK);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const presets: WritingPreset[] = useMemo(() => {
    if (program === "JLPT") {
      const strokeByKanji = new Map(extKanji.map((k) => [k.kanji, k.strokes]));
      const hiraganaItems: WritingPreset[] = (showExtendedSet ? KANA_CHART : KANA_CHART.slice(0, 10)).map(
        (k) => ({
          char: k.kana,
          reading: k.romaji,
          meaning: `Hiragana "${k.romaji}"`,
        })
      );
      const katakanaItems: WritingPreset[] = (showExtendedSet ? KANA_CHART : KANA_CHART.slice(0, 10)).map(
        (k) => ({
          char: k.katakana,
          reading: k.romaji,
          meaning: `Katakana "${k.romaji}"`,
        })
      );
      const kanjiCore: WritingPreset[] = JLPT_N5_KANJI_CORE.map((k) => ({
        char: k.kanji,
        reading: `${k.onyomi} / ${k.kunyomi}`,
        meaning: k.meaning,
        strokes: strokeByKanji.get(k.kanji),
      }));
      const base: WritingPreset[] =
        jlptScriptMode === "hiragana"
          ? hiraganaItems
          : jlptScriptMode === "katakana"
          ? katakanaItems
          : jlptScriptMode === "kanji"
          ? kanjiCore
          : [...hiraganaItems, ...kanjiCore];
      if (!showExtendedSet || extKanji.length === 0 || jlptScriptMode === "hiragana" || jlptScriptMode === "katakana") {
        return base;
      }
      const seen = new Set(base.map((p) => p.char));
      const extras: WritingPreset[] = extKanji
        .filter((k) => !seen.has(k.kanji))
        .slice(0, 40)
        .map((k) => ({
          char: k.kanji,
          reading: `${k.onyomi} / ${k.kunyomi}`,
          meaning: isEn ? k.meaningEn : k.meaningId,
          strokes: k.strokes,
        }));
      return [...base, ...extras];
    }
    const baseHsk: WritingPreset[] = HSK1_CORE_WORDS.filter((w) => w.hanzi.length === 1).map((w) => ({
      char: w.hanzi,
      reading: w.pinyin,
      meaning: w.meaning,
    }));
    if (!showExtendedSet || extHsk.length === 0) return baseHsk;
    const seenHsk = new Set(baseHsk.map((p) => p.char));
    const extrasHsk: WritingPreset[] = extHsk
      .filter((w) => w.hanzi.length === 1 && !seenHsk.has(w.hanzi))
      .slice(0, 50)
      .map((w) => ({
        char: w.hanzi,
        reading: w.pinyin,
        meaning: isEn ? w.meaningEn : w.meaningId,
      }));
    return [...baseHsk, ...extrasHsk];
  }, [program, showExtendedSet, jlptScriptMode, extKanji, extHsk, isEn]);

  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [customChar, setCustomChar] = useState<string>("");
  const [showGhost, setShowGhost] = useState<boolean>(true);
  const [strokes, setStrokes] = useState<StrokePath[]>([]);
  const [practicedChars, setPracticedChars] = useState<Record<string, boolean>>(() =>
    loadPracticedChars()
  );
  const [evalResult, setEvalResult] = useState<WritingEvalResult | null>(null);
  const isDrawingRef = useRef<boolean>(false);
  const lastSampleRef = useRef<StrokePoint | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    savePracticedChars(practicedChars);
  }, [practicedChars]);

  useEffect(() => {
    setEvalResult(null);
  }, [program]);

  useEffect(() => {
    if (!initialChar) return;
    const trimmed = initialChar.trim();
    if (!trimmed) return;
    const idx = presets.findIndex((p) => p.char === trimmed);
    if (idx >= 0) {
      setSelectedIdx(idx);
      setCustomChar("");
    } else {
      setCustomChar(trimmed);
    }
    setStrokes([]);
    setEvalResult(null);
  }, [initialChar, presets]);

  const activePreset = presets[selectedIdx % Math.max(1, presets.length)];
  const activeChar = customChar.trim() || activePreset?.char || (program === "JLPT" ? "あ" : "我");
  const strokeVectors = useMemo(() => getStrokeOrder(activeChar), [activeChar]);

  useEffect(() => {
    setStrokeStep(0);
  }, [activeChar]);

  const redrawCanvas = useCallback((paths: StrokePath[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = typeof window !== "undefined" ? Math.min(2, window.devicePixelRatio || 1) : 1;
    const targetPx = Math.round(LOGICAL_SIZE * dpr);
    if (canvas.width !== targetPx || canvas.height !== targetPx) {
      canvas.width = targetPx;
      canvas.height = targetPx;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, LOGICAL_SIZE, LOGICAL_SIZE);

    const rootStyles =
      typeof window !== "undefined" ? getComputedStyle(document.documentElement) : null;
    const gridColor = rootStyles?.getPropertyValue("--canvas-grid").trim() || "#292930";
    const inkStrokeColor =
      rootStyles?.getPropertyValue("--canvas-ink").trim() ||
      (program === "JLPT" ? "#34d399" : "#fbbf24");

    // Tianzi-ge / Mi-zi-ge / Crosshair Grid
    if (gridStyle !== "none") {
      ctx.save();
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(LOGICAL_SIZE / 2, 0);
      ctx.lineTo(LOGICAL_SIZE / 2, LOGICAL_SIZE);
      ctx.moveTo(0, LOGICAL_SIZE / 2);
      ctx.lineTo(LOGICAL_SIZE, LOGICAL_SIZE / 2);
      ctx.stroke();

      if (gridStyle === "mizige") {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(LOGICAL_SIZE, LOGICAL_SIZE);
        ctx.moveTo(LOGICAL_SIZE, 0);
        ctx.lineTo(0, LOGICAL_SIZE);
        ctx.stroke();
      } else if (gridStyle === "tianzige") {
        ctx.setLineDash([]);
        ctx.strokeRect(
          LOGICAL_SIZE * 0.12,
          LOGICAL_SIZE * 0.12,
          LOGICAL_SIZE * 0.76,
          LOGICAL_SIZE * 0.76
        );
      }
      ctx.restore();
    }

    // Vermilion Compare Silhouette Overlay
    if (compareOverlay) {
      ctx.save();
      ctx.font = `500 ${Math.round(LOGICAL_SIZE * 0.62)}px "Noto Serif JP", "Noto Serif SC", serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.strokeStyle = "rgba(217, 65, 38, 0.72)";
      ctx.lineWidth = 2.2;
      ctx.strokeText(activeChar, LOGICAL_SIZE / 2, LOGICAL_SIZE / 2 + 8);
      ctx.restore();
    }

    // User Strokes (velocity-sensitive ink brush OR crisp monoline)
    ctx.save();
    ctx.strokeStyle = inkStrokeColor;
    ctx.fillStyle = inkStrokeColor;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    paths.forEach((path) => {
      if (path.points.length === 0) return;
      if (path.points.length === 1) {
        ctx.beginPath();
        ctx.arc(path.points[0].x, path.points[0].y, (path.points[0].w ?? brushSize) / 2, 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      if (penMode === "mono") {
        ctx.lineWidth = brushSize;
        ctx.beginPath();
        ctx.moveTo(path.points[0].x, path.points[0].y);
        for (let i = 1; i < path.points.length - 1; i++) {
          const midX = (path.points[i].x + path.points[i + 1].x) / 2;
          const midY = (path.points[i].y + path.points[i + 1].y) / 2;
          ctx.quadraticCurveTo(path.points[i].x, path.points[i].y, midX, midY);
        }
        const lastPt = path.points[path.points.length - 1];
        ctx.lineTo(lastPt.x, lastPt.y);
        ctx.stroke();
      } else {
        for (let i = 1; i < path.points.length; i++) {
          const prev = path.points[i - 1];
          const curr = path.points[i];
          ctx.beginPath();
          ctx.lineWidth = curr.w ?? brushSize;
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
      }
    });
    ctx.restore();
    ctx.restore();
  }, [program, gridStyle, compareOverlay, activeChar, brushSize, penMode]);

  useEffect(() => {
    redrawCanvas(strokes);
  }, [strokes, redrawCanvas]);

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0, w: brushSize, t: Date.now() };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * LOGICAL_SIZE,
      y: ((e.clientY - rect.top) / rect.height) * LOGICAL_SIZE,
      w: brushSize,
      t: Date.now(),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    setEvalResult(null);
    const pt = getPointerPos(e);
    pt.w = brushSize * 0.9;
    lastSampleRef.current = pt;
    setStrokes((prev) => [...prev, { points: [pt, { ...pt }] }]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const pt = getPointerPos(e);
    const prevSample = lastSampleRef.current;
    if (prevSample) {
      const dist = Math.hypot(pt.x - prevSample.x, pt.y - prevSample.y);
      const dt = Math.max(1, (pt.t ?? Date.now()) - (prevSample.t ?? Date.now()));
      const velocity = dist / dt;
      const targetW =
        penMode === "brush"
          ? Math.max(brushSize * 0.45, Math.min(brushSize * 1.35, brushSize * (1.28 - velocity * 0.35)))
          : brushSize;
      pt.w = (prevSample.w ?? brushSize) * 0.55 + targetW * 0.45;
    }
    lastSampleRef.current = pt;
    setStrokes((prev) => {
      if (prev.length === 0) return prev;
      const updated = [...prev];
      const last = updated[updated.length - 1];
      updated[updated.length - 1] = { points: [...last.points, pt] };
      return updated;
    });
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastSampleRef.current = null;
  };

  // Keyboard shortcuts while Calligraphy Studio is active: Ctrl+Z (Undo), C (Clear)
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      const tag = (ev.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "z") {
        ev.preventDefault();
        setStrokes((prev) => prev.slice(0, -1));
        setEvalResult(null);
      } else if (ev.key.toLowerCase() === "c" && !ev.ctrlKey && !ev.metaKey) {
        setStrokes([]);
        setEvalResult(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleClear = () => {
    setStrokes([]);
    setEvalResult(null);
  };

  const handleUndo = () => {
    setStrokes((prev) => prev.slice(0, -1));
    setEvalResult(null);
  };

  const handleCheckStrokes = () => {
    if (strokes.length === 0) return;
    const res = evaluateStrokePathsAgainstGlyph(activeChar, strokes, 340);
    setEvalResult(res);
    if (res.score >= 60) {
      playPentatonicSuccess();
    }
  };

  const handleMarkPracticed = () => {
    if (strokes.length === 0) return;
    const res = evalResult ?? evaluateStrokePathsAgainstGlyph(activeChar, strokes, 340);
    if (!practicedChars[activeChar]) {
      setPracticedChars((prev) => ({ ...prev, [activeChar]: true }));
      const bonus = res.score >= 60 ? 5 : 0;
      onAwardXp(15 + bonus);
      if (res.score >= 60) {
        playPentatonicSuccess();
      }
    }
    setStrokes([]);
    setEvalResult(null);
    setCustomChar("");
    setSelectedIdx((i) => (i + 1) % presets.length);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
      {/* Left: Canvas Area */}
      <div className={`lg:col-span-2 bg-panel border ${accentBorder} rounded-md p-5 space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base flex items-center gap-2">
              <PenTool className={`w-4 h-4 ${accentText}`} />
              {isEn
                ? `Writing Practice Canvas (${program === "JLPT" ? "Kana & Kanji" : "Hanzi"})`
                : `Kanvas Latihan Menulis (${program === "JLPT" ? "Kana & Kanji" : "Hanzi"})`}
            </h3>
            <p className="text-xs ink-2">
              {isEn
                ? "Follow the guide grid (Tianzi-ge) to practice stroke proportions and check your overlap score"
                : "Ikuti garis panduan (Tianzi-ge) untuk melatih proporsi goresan dan cek akurasi bentuk"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center bg-canvas border b-hairline rounded p-0.5 text-[11px] font-mono">
              <button
                type="button"
                onClick={() => setPenMode("brush")}
                className={`px-2 py-1 rounded transition ${
                  penMode === "brush" ? "bg-surface ink border b-strong font-semibold" : "ink-3 hover:ink"
                }`}
              >
                {isEn ? "Ink Brush" : "Kuas Tinta"}
              </button>
              <button
                type="button"
                onClick={() => setPenMode("mono")}
                className={`px-2 py-1 rounded transition ${
                  penMode === "mono" ? "bg-surface ink border b-strong font-semibold" : "ink-3 hover:ink"
                }`}
              >
                Monoline
              </button>
            </div>
            <div className="flex items-center bg-canvas border b-hairline rounded p-0.5 text-[11px] font-mono">
              {(["tianzige", "mizige", "cross", "none"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGridStyle(g)}
                  className={`px-2 py-1 rounded transition ${
                    gridStyle === g ? "bg-surface ink border b-strong font-semibold" : "ink-3 hover:ink"
                  }`}
                >
                  {g === "mizige"
                    ? "米"
                    : g === "tianzige"
                    ? "田"
                    : g === "cross"
                    ? "+"
                    : isEn
                    ? "Off"
                    : "Kosong"}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setCompareOverlay((v) => !v)}
              className={`px-2.5 py-1.5 rounded border text-[11px] font-semibold transition ${
                compareOverlay
                  ? "border-[var(--jp)] bg-[#D94126]/15 c-jp"
                  : "b-hairline bg-canvas hover-surface ink-2"
              }`}
            >
              {isEn ? "Compare Outline" : "Bandingkan Siluet"}
            </button>
            {strokeVectors && (
              <button
                type="button"
                aria-pressed={showStrokeOrder}
                onClick={() => {
                  if (!showStrokeOrder) {
                    setShowStrokeOrder(true);
                    setStrokeStep(strokeVectors.length);
                  } else if (strokeStep < strokeVectors.length) {
                    setStrokeStep((s) => s + 1);
                  } else {
                    setShowStrokeOrder(false);
                    setStrokeStep(0);
                  }
                }}
                className={`px-2.5 py-1.5 rounded border text-[11px] font-semibold font-mono transition ${
                  showStrokeOrder
                    ? "border-[var(--zh)] bg-[#177964]/15 c-zh"
                    : "b-hairline bg-canvas hover-surface ink-2"
                }`}
              >
                {isEn
                  ? `Order (${showStrokeOrder ? strokeStep : 0}/${strokeVectors.length})`
                  : `Urutan (${showStrokeOrder ? strokeStep : 0}/${strokeVectors.length})`}
              </button>
            )}
            <button
              type="button"
              onClick={() => onSpeak(activeChar, program)}
              className="px-2.5 py-1.5 rounded border b-hairline bg-surface hover-surface text-xs font-semibold ink flex items-center gap-1.5"
            >
              <Volume2 className="w-3.5 h-3.5" /> {isEn ? "Listen" : "Dengar"}
            </button>
            <button
              type="button"
              onClick={() => setShowGhost((g) => !g)}
              className="px-2.5 py-1.5 rounded border b-hairline bg-canvas hover-surface text-xs font-semibold ink-2 flex items-center gap-1.5"
            >
              {showGhost ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showGhost ? (isEn ? "Guide" : "Panduan") : isEn ? "Hidden" : "Tutup"}
            </button>
          </div>
        </div>

        {/* Drawing Box */}
        <div className="relative mx-auto w-full max-w-[340px] aspect-square bg-canvas border b-strong rounded overflow-hidden touch-none select-none">
          {showGhost && ghostOpacity > 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span
                className="text-[200px] leading-none font-serif font-medium ink"
                style={{ opacity: ghostOpacity / 100 }}
              >
                {activeChar}
              </span>
            </div>
          )}
          {showStrokeOrder && strokeVectors && (
            <svg
              viewBox="0 0 109 109"
              className="absolute inset-0 w-full h-full pointer-events-none z-[5]"
              aria-hidden="true"
            >
              {strokeVectors.slice(0, strokeStep).map((sv, idx) => (
                <g key={idx}>
                  <path
                    d={sv.d}
                    fill="none"
                    stroke={idx === strokeStep - 1 ? "var(--jp)" : "var(--zh)"}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeOpacity={idx === strokeStep - 1 ? 0.9 : 0.45}
                  />
                  <text
                    x={sv.nx}
                    y={sv.ny}
                    fontSize="7"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="700"
                    fill={idx === strokeStep - 1 ? "var(--jp)" : "var(--ink-2)"}
                  >
                    {idx + 1}
                  </text>
                </g>
              ))}
            </svg>
          )}
          <canvas
            ref={canvasRef}
            width={340}
            height={340}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative z-10 w-full h-full cursor-crosshair"
          />
        </div>

        {/* Thickness & Silhouette Sliders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-3.5 py-2.5 rounded border b-hairline bg-canvas/50 font-mono text-[11px] ink-2 tnum">
          <label className="flex flex-col gap-1">
            <span className="flex justify-between">
              <span>{isEn ? "Stroke Width" : "Ketebalan"}</span>
              <span className="ink">{brushSize}px</span>
            </span>
            <input
              type="range"
              min={3}
              max={20}
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="accent-[var(--ink)]"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="flex justify-between">
              <span>{isEn ? "Guide Opacity" : "Panduan Siluet"}</span>
              <span className="ink">{ghostOpacity}%</span>
            </span>
            <input
              type="range"
              min={0}
              max={45}
              value={ghostOpacity}
              onChange={(e) => setGhostOpacity(Number(e.target.value))}
              className="accent-[var(--ink)]"
            />
          </label>
        </div>

        {evalResult && (
          <div
            className={`rounded-md px-4 py-3 border text-xs space-y-1.5 animate-fadeIn ${
              evalResult.score >= 60
                ? "bg-emerald-950/40 border-emerald-700/60 text-emerald-200"
                : "bg-amber-950/30 border-amber-700/50 text-amber-200"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-bold">
                  {isEn ? "Glyph Overlap Score:" : "Skor Kecocokan Bentuk:"}{" "}
                  <span className="font-mono">{evalResult.score}%</span>
                </span>
                <span className="ink-3 ml-2 font-mono">
                  ({isEn ? "Coverage" : "Cakupan"} {evalResult.coveragePct}% ·{" "}
                  {isEn ? "Precision" : "Presisi"} {evalResult.precisionPct}%
                  {!customChar.trim() && activePreset?.strokes
                    ? ` · ${isEn ? "Strokes" : "Goresan"} ${strokes.length}/${activePreset.strokes}`
                    : ""}
                  )
                </span>
              </div>
              <span className="font-mono text-[11px]">
                {!customChar.trim() &&
                activePreset?.strokes &&
                Math.abs(strokes.length - activePreset.strokes) >= 2
                  ? isEn
                    ? `Expected ${activePreset.strokes} strokes (drew ${strokes.length})`
                    : `Target ${activePreset.strokes} goresan (digambar ${strokes.length})`
                  : evalResult.score >= 60
                  ? isEn
                    ? "Good proportion (+5 XP)"
                    : "Proporsi baik (+5 XP)"
                  : isEn
                  ? "Trace closer to the guide outline"
                  : "Ikuti garis panduan lebih rapat"}
              </span>
            </div>
            {evalResult.flowChecks && evalResult.flowChecks.length > 0 && (
              <div className="text-[11px] font-mono text-amber-300 border-t b-hairline pt-1.5">
                {isEn ? "Direction heuristic: " : "Heuristik arah goresan: "}
                {evalResult.flowChecks.join(" · ")}
              </div>
            )}
          </div>
        )}

        {/* Canvas Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={strokes.length === 0}
              className="px-3 py-2 rounded border b-hairline bg-surface hover-surface disabled:opacity-40 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Undo2 className="w-3.5 h-3.5" /> Undo ({strokes.length}) <span className="kbd">⌃Z</span>
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="px-3 py-2 rounded border b-hairline bg-surface hover-surface text-xs font-semibold inline-flex items-center gap-1.5 text-[#DC2626]"
            >
              <Eraser className="w-3.5 h-3.5" /> {isEn ? "Clear" : "Bersihkan"} <span className="kbd">C</span>
            </button>
            <button
              type="button"
              disabled={strokes.length === 0}
              onClick={handleCheckStrokes}
              className="px-3 py-2 rounded-xl bg-canvas border b-strong hover:b-strong disabled:opacity-40 text-xs font-semibold flex items-center gap-1.5 ink"
            >
              <Target className="w-3.5 h-3.5" /> {isEn ? "Check Accuracy" : "Cek Akurasi"}
            </button>
          </div>

          <button
            type="button"
            disabled={strokes.length === 0}
            onClick={handleMarkPracticed}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              strokes.length > 0
                ? `${accentBg} text-[#0C0D10] hover:opacity-90`
                : "bg-surface ink-3 cursor-not-allowed"
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />{" "}
            {isEn ? "Complete & Next (+15 XP)" : "Selesai & Lanjut (+15 XP)"}
          </button>
        </div>
      </div>

      {/* Right: Character Selector */}
      <div className="bg-panel border b-hairline rounded-md p-5 space-y-4">
        <div>
          <span className="text-xs font-mono ink-2">
            {isEn ? "Active Character" : "Karakter Aktif"}
          </span>
          <div className="flex items-baseline gap-3 mt-1">
            <span className="text-4xl font-bold">{activeChar}</span>
            {!customChar.trim() && activePreset && (
              <div>
                <p className="text-xs font-mono text-amber-400">
                  {activePreset.reading}
                  {activePreset.strokes
                    ? ` • ${activePreset.strokes} ${isEn ? "strokes" : "goresan"}`
                    : ""}
                </p>
                <p className="text-xs ink-2">{activePreset.meaning}</p>
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="text-xs ink-2 block mb-1">
            {isEn ? "Type Custom Character (optional):" : "Ketik Karakter Kustom (opsional):"}
          </label>
          <input
            type="text"
            maxLength={2}
            value={customChar}
            onChange={(e) => {
              setCustomChar(e.target.value);
              setStrokes([]);
              setEvalResult(null);
            }}
            placeholder={
              program === "JLPT"
                ? isEn
                  ? "e.g. 漢"
                  : "Mis. 漢"
                : isEn
                ? "e.g. 汉"
                : "Mis. 汉"
            }
            className="w-full bg-canvas border b-hairline rounded-xl px-3 py-2 text-sm focus:outline-none focus:b-strong"
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-xs font-semibold ink-2">
              {isEn ? "Select Practice Character:" : "Pilih Karakter Latihan:"} ({presets.length})
            </span>
            <button
              type="button"
              onClick={() => {
                setShowExtendedSet((s) => !s);
                setSelectedIdx(0);
              }}
              className="text-[11px] font-mono px-2 py-0.5 rounded-lg bg-surface hover-surface ink transition"
            >
              {showExtendedSet
                ? isEn
                  ? "Core Only"
                  : "Inti Saja"
                : isEn
                ? "+ Extended Bank"
                : "+ Bank Ekstra"}
            </button>
          </div>
          {program === "JLPT" && (
            <div className="flex flex-wrap gap-1 mb-2">
              {(["all", "hiragana", "katakana", "kanji"] as const).map((sm) => (
                <button
                  key={sm}
                  type="button"
                  onClick={() => {
                    setJlptScriptMode(sm);
                    setSelectedIdx(0);
                  }}
                  className={`px-2 py-0.5 rounded-lg text-[10px] font-mono border transition ${
                    jlptScriptMode === sm
                      ? `${accentBg} text-[#0C0D10] border-transparent font-bold`
                      : "bg-canvas b-hairline ink-2"
                  }`}
                >
                  {sm === "all"
                    ? isEn
                      ? "All"
                      : "Semua"
                    : sm === "hiragana"
                    ? "Hiragana"
                    : sm === "katakana"
                    ? "Katakana"
                    : "Kanji"}
                </button>
              ))}
            </div>
          )}
          <div className="grid grid-cols-5 gap-2 max-h-[260px] overflow-y-auto pr-1">
            {presets.map((p, idx) => {
              const active = !customChar.trim() && idx === selectedIdx % presets.length;
              const done = Boolean(practicedChars[p.char]);
              return (
                <button
                  key={`${p.char}-${idx}`}
                  type="button"
                  onClick={() => {
                    setCustomChar("");
                    setSelectedIdx(idx);
                    setStrokes([]);
                    setEvalResult(null);
                  }}
                  className={`relative py-2 rounded-xl border text-lg font-bold transition ${
                    active
                      ? `${accentBg} text-[#0C0D10] border-transparent`
                      : done
                      ? "bg-emerald-950/30 border-emerald-700/50 text-emerald-300"
                      : "bg-canvas b-hairline hover:b-strong ink"
                  }`}
                >
                  {p.char}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
