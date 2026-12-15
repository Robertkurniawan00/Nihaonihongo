import { useRef, useState, useEffect, useMemo } from "react";
import { Eraser, Eye, EyeOff, Undo2, Volume2, PenTool, CheckCircle2 } from "lucide-react";
import { ProgramType } from "../../data/curriculumData";
import { HSK1_CORE_WORDS, JLPT_N5_KANJI_CORE, KANA_CHART } from "../../data/authenticModules";

interface WritingPracticeModuleProps {
  program: ProgramType;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  onSpeak: (text: string, prog: ProgramType) => void;
  onAwardXp: (amount: number) => void;
}

interface StrokePath {
  points: { x: number; y: number }[];
}

export default function WritingPracticeModule({
  program,
  accentBg,
  accentBorder,
  accentText,
  onSpeak,
  onAwardXp,
}: WritingPracticeModuleProps) {
  const presets = useMemo(() => {
    if (program === "JLPT") {
      return [
        ...KANA_CHART.slice(0, 10).map((k) => ({
          char: k.kana,
          reading: k.romaji,
          meaning: `Hiragana "${k.romaji}"`,
        })),
        ...JLPT_N5_KANJI_CORE.slice(0, 12).map((k) => ({
          char: k.kanji,
          reading: `${k.onyomi} / ${k.kunyomi}`,
          meaning: k.meaning,
        })),
      ];
    }
    return HSK1_CORE_WORDS.filter((w) => w.hanzi.length === 1).map((w) => ({
      char: w.hanzi,
      reading: w.pinyin,
      meaning: w.meaning,
    }));
  }, [program]);

  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [customChar, setCustomChar] = useState<string>("");
  const [showGhost, setShowGhost] = useState<boolean>(true);
  const [strokes, setStrokes] = useState<StrokePath[]>([]);
  const [practicedChars, setPracticedChars] = useState<Record<string, boolean>>({});
  const isDrawingRef = useRef<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const activePreset = presets[selectedIdx % Math.max(1, presets.length)];
  const activeChar = customChar.trim() || activePreset?.char || (program === "JLPT" ? "あ" : "我");

  const redrawCanvas = (paths: StrokePath[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Tianzi / Genkouyoushi Crosshair Grid
    ctx.save();
    ctx.strokeStyle = "#27272a";
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();

    ctx.strokeStyle = "#1f1f23";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(canvas.width, canvas.height);
    ctx.moveTo(canvas.width, 0);
    ctx.lineTo(0, canvas.height);
    ctx.stroke();
    ctx.restore();

    // User strokes
    ctx.save();
    ctx.strokeStyle = program === "JLPT" ? "#34d399" : "#fbbf24";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    paths.forEach((path) => {
      if (path.points.length < 2) return;
      ctx.beginPath();
      ctx.moveTo(path.points[0].x, path.points[0].y);
      for (let i = 1; i < path.points.length; i++) {
        ctx.lineTo(path.points[i].x, path.points[i].y);
      }
      ctx.stroke();
    });
    ctx.restore();
  };

  useEffect(() => {
    redrawCanvas(strokes);
  });

  const getPointerPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getPointerPos(e);
    setStrokes((prev) => [...prev, { points: [pt, pt] }]);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const pt = getPointerPos(e);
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
  };

  const handleClear = () => {
    setStrokes([]);
  };

  const handleUndo = () => {
    setStrokes((prev) => prev.slice(0, -1));
  };

  const handleMarkPracticed = () => {
    if (strokes.length === 0) return;
    if (!practicedChars[activeChar]) {
      setPracticedChars((prev) => ({ ...prev, [activeChar]: true }));
      onAwardXp(15);
    }
    setStrokes([]);
    setCustomChar("");
    setSelectedIdx((i) => (i + 1) % presets.length);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fadeIn">
      {/* Left: Canvas Area */}
      <div className={`lg:col-span-2 bg-zinc-900 border ${accentBorder} rounded-2xl p-5 space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-base flex items-center gap-2">
              <PenTool className={`w-4 h-4 ${accentText}`} />
              Kanvas Latihan Menulis ({program === "JLPT" ? "Kana & Kanji" : "Hanzi"})
            </h3>
            <p className="text-xs text-zinc-400">
              Ikuti garis panduan (Tianzi-ge) untuk melatih proporsi dan memori otot karakter
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSpeak(activeChar, program)}
              className="px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold flex items-center gap-1.5"
            >
              <Volume2 className="w-3.5 h-3.5" /> Dengar
            </button>
            <button
              type="button"
              onClick={() => setShowGhost((g) => !g)}
              className="px-3 py-1.5 rounded-xl bg-zinc-950 border border-zinc-800 hover:border-zinc-600 text-xs font-semibold flex items-center gap-1.5"
            >
              {showGhost ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showGhost ? "Sembunyikan Bayangan" : "Tampilkan Bayangan"}
            </button>
          </div>
        </div>

        {/* Drawing Box */}
        <div className="relative mx-auto w-full max-w-[340px] aspect-square bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden shadow-inner touch-none select-none">
          {showGhost && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[190px] leading-none font-bold text-zinc-800/70">
                {activeChar}
              </span>
            </div>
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

        {/* Canvas Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={strokes.length === 0}
              className="px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 disabled:opacity-40 text-xs font-semibold flex items-center gap-1.5"
            >
              <Undo2 className="w-3.5 h-3.5" /> Undo ({strokes.length})
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold flex items-center gap-1.5"
            >
              <Eraser className="w-3.5 h-3.5" /> Bersihkan
            </button>
          </div>

          <button
            type="button"
            disabled={strokes.length === 0}
            onClick={handleMarkPracticed}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
              strokes.length > 0
                ? `${accentBg} text-zinc-950 hover:opacity-90`
                : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
            }`}
          >
            <CheckCircle2 className="w-4 h-4" /> Selesai &amp; Lanjut (+15 XP)
          </button>
        </div>
      </div>

      {/* Right: Character Selector */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <div>
          <span className="text-xs font-mono text-zinc-400">Karakter Aktif</span>
          <div className="flex items-baseline gap-3 mt-1">
            <span className="text-4xl font-bold">{activeChar}</span>
            {!customChar.trim() && activePreset && (
              <div>
                <p className="text-xs font-mono text-amber-400">{activePreset.reading}</p>
                <p className="text-xs text-zinc-300">{activePreset.meaning}</p>
              </div>
            )}
          </div>
        </div>

        <div>
          <label className="text-xs text-zinc-400 block mb-1">
            Ketik Karakter Kustom (opsional):
          </label>
          <input
            type="text"
            maxLength={2}
            value={customChar}
            onChange={(e) => {
              setCustomChar(e.target.value);
              setStrokes([]);
            }}
            placeholder={program === "JLPT" ? "Mis. 漢" : "Mis. 汉"}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-zinc-500"
          />
        </div>

        <div>
          <span className="text-xs font-semibold text-zinc-400 block mb-2">
            Pilih Karakter Latihan:
          </span>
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
                  }}
                  className={`relative py-2 rounded-xl border text-lg font-bold transition ${
                    active
                      ? `${accentBg} text-zinc-950 border-transparent`
                      : done
                      ? "bg-emerald-950/30 border-emerald-700/50 text-emerald-300"
                      : "bg-zinc-950 border-zinc-800 hover:border-zinc-600 text-zinc-200"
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
