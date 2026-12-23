import { useRef, useState } from "react";
import { CheckCircle2, Compass, X } from "lucide-react";
import type { ProgramType } from "../data/curriculumData";
import { useFocusTrap } from "../hooks/useFocusTrap";

interface PlacementQuestion {
  id: string;
  tier: string;
  prompt: string;
  options: string[];
  correct: number;
}

const JLPT_PLACEMENT: PlacementQuestion[] = [
  { id: "p-j1", tier: "N5", prompt: "「食べる」の読み方は？", options: ["たべる", "のむ", "いく", "みる"], correct: 0 },
  { id: "p-j2", tier: "N5", prompt: "毎日、図書館＿＿勉強します。", options: ["が", "で", "を", "へ"], correct: 1 },
  { id: "p-j3", tier: "N4", prompt: "雨が降って＿＿ので、傘を持っています。", options: ["ある", "いる", "みる", "おく"], correct: 1 },
  { id: "p-j4", tier: "N3", prompt: "彼の説明＿＿、問題の原因が分かった。", options: ["によって", "について", "にとって", "に対して"], correct: 0 },
  { id: "p-j5", tier: "N2", prompt: "努力した＿＿、試験に落ちた。", options: ["かわりに", "にもかかわらず", "おかげで", "せいで"], correct: 1 },
  { id: "p-j6", tier: "N1", prompt: "「網羅する」の意味に最も近いものは？", options: ["省略する", "すべて含む", "比較する", "中止する"], correct: 1 },
];

const HSK_PLACEMENT: PlacementQuestion[] = [
  { id: "p-h1", tier: "HSK1", prompt: "“你好”的拼音是？", options: ["nǐ hǎo", "zài jiàn", "xiè xie", "duì bu qǐ"], correct: 0 },
  { id: "p-h2", tier: "HSK1", prompt: "我每天＿＿汉语。", options: ["吃", "学习", "喝", "睡觉"], correct: 1 },
  { id: "p-h3", tier: "HSK2", prompt: "外面很冷，请＿＿一件衣服。", options: ["穿", "脱", "洗", "买"], correct: 0 },
  { id: "p-h4", tier: "HSK3", prompt: "虽然很累，＿＿我还是坚持完成了。", options: ["所以", "但是", "因为", "如果"], correct: 1 },
  { id: "p-h5", tier: "HSK4", prompt: "“积累”的意思最接近：", options: ["忘记", "逐渐增加", "放弃", "减少"], correct: 1 },
  { id: "p-h6", tier: "HSK5", prompt: "分析句子的语法＿＿有助于准确理解语义。", options: ["天气", "结构", "味道", "温度"], correct: 1 },
];

interface OnboardingModalProps {
  open: boolean;
  lang: "id" | "en";
  initialProgram: ProgramType;
  initialHours: 2 | 5 | 10;
  onComplete: (cfg: { program: ProgramType; dailyIntensityHours: 2 | 5 | 10; recommendedTier: string }) => void;
  onClose: () => void;
}

export default function OnboardingModal({
  open,
  lang,
  initialProgram,
  initialHours,
  onComplete,
  onClose,
}: OnboardingModalProps) {
  const isEn = lang === "en";
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(open, dialogRef);

  const [program, setProgram] = useState<ProgramType>(initialProgram);
  const [hours, setHours] = useState<2 | 5 | 10>(initialHours);
  const [step, setStep] = useState<"setup" | "quiz" | "result">("setup");
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);

  if (!open) return null;

  const questions = program === "JLPT" ? JLPT_PLACEMENT : HSK_PLACEMENT;

  const recommendedTier = (() => {
    if (program === "JLPT") {
      if (score >= 6) return "N2–N1";
      if (score >= 4) return "N4–N3";
      return "N5";
    }
    if (score >= 6) return "HSK4–5";
    if (score >= 4) return "HSK2–3";
    return "HSK1";
  })();

  const handleAnswer = (optIdx: number) => {
    const q = questions[qIdx];
    const nextScore = score + (optIdx === q.correct ? 1 : 0);
    setScore(nextScore);
    if (qIdx + 1 < questions.length) {
      setQIdx(qIdx + 1);
    } else {
      setStep("result");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? "Study Setup & Placement" : "Pengaturan Belajar & Tes Penempatan"}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="w-full max-w-lg border b-strong rounded-md bg-panel overflow-hidden"
      >
        <div className="px-5 py-3.5 border-b b-hairline flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 ink" />
            <h2 className="text-sm font-semibold ink">
              {isEn ? "Quick Setup & Level Check" : "Pengaturan Awal & Cek Level"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover-surface ink-3 hover:ink"
            aria-label={isEn ? "Close" : "Tutup"}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5 text-xs">
          {step === "setup" && (
            <>
              <p className="ink-2 leading-relaxed">
                {isEn
                  ? "Choose your primary track and daily target. You can switch anytime from the top bar."
                  : "Pilih jalur belajar utama dan target jam harian. Kamu tetap bisa menggantinya kapan saja di bilah atas."}
              </p>

              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-wider ink-3">
                  {isEn ? "Primary Track" : "Jalur Utama"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(["JLPT", "HSK"] as ProgramType[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setProgram(p)}
                      aria-pressed={program === p}
                      className={`px-3 py-2.5 rounded border text-left transition ${
                        program === p
                          ? "border-[var(--ink)] bg-surface ink"
                          : "b-hairline bg-canvas ink-2 hover-surface"
                      }`}
                    >
                      <div className="font-semibold text-sm">{p}</div>
                      <div className="text-[11px] ink-3">
                        {p === "JLPT"
                          ? isEn ? "Japanese N5–N1" : "Bahasa Jepang N5–N1"
                          : isEn ? "Mandarin HSK 1–6" : "Bahasa Mandarin HSK 1–6"}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-mono text-[10px] uppercase tracking-wider ink-3">
                  {isEn ? "Daily Focus Target" : "Target Fokus Harian"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {([2, 5, 10] as const).map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setHours(h)}
                      aria-pressed={hours === h}
                      className={`px-3 py-2 rounded border font-mono text-center transition ${
                        hours === h
                          ? "border-[var(--ink)] bg-surface ink font-semibold"
                          : "b-hairline bg-canvas ink-2 hover-surface"
                      }`}
                    >
                      {h}h / {isEn ? "day" : "hari"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t b-hairline">
                <button
                  type="button"
                  onClick={() => {
                    onComplete({
                      program,
                      dailyIntensityHours: hours,
                      recommendedTier: program === "JLPT" ? "N5" : "HSK1",
                    });
                  }}
                  className="px-3.5 py-2 rounded border b-hairline bg-canvas hover-surface ink-2"
                >
                  {isEn ? "Skip Placement Quiz" : "Lewati Tes"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setQIdx(0);
                    setScore(0);
                    setStep("quiz");
                  }}
                  className="btn-solid px-4 py-2 text-xs font-medium"
                >
                  {isEn ? "Start 6Q Level Check" : "Mulai Tes 6 Soal"}
                </button>
              </div>
            </>
          )}

          {step === "quiz" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between font-mono text-[11px] ink-3">
                <span>
                  {program} · {questions[qIdx].tier}
                </span>
                <span>
                  {qIdx + 1} / {questions.length}
                </span>
              </div>
              <div className="p-4 rounded border b-hairline bg-canvas text-base font-medium ink">
                {questions[qIdx].prompt}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {questions[qIdx].options.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleAnswer(idx)}
                    className="px-3 py-2.5 rounded border b-hairline bg-panel hover-surface text-left ink transition"
                  >
                    <span className="font-mono text-[10px] ink-3 mr-2">{idx + 1}.</span>
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === "result" && (
            <div className="space-y-4 text-center py-2">
              <CheckCircle2 className="w-8 h-8 mx-auto text-emerald-500" />
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider ink-3">
                  {isEn ? "Placement Score" : "Skor Diagnostik"}: {score}/{questions.length}
                </div>
                <h3 className="text-lg font-semibold ink mt-1">
                  {isEn ? "Recommended starting focus:" : "Rekomendasi fokus awal:"}{" "}
                  <span className="font-mono">{recommendedTier}</span>
                </h3>
                <p className="text-xs ink-2 mt-1.5">
                  {isEn
                    ? "Note: Progression gates remain intact — pass the foundation mock exam to officially unlock higher tiers."
                    : "Catatan: Sistem kelulusan tetap aktif — luluskan ujian simulasi dasar untuk membuka level di atasnya secara resmi."}
                </p>
              </div>
              <div className="flex justify-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    onComplete({
                      program,
                      dailyIntensityHours: hours,
                      recommendedTier,
                    })
                  }
                  className="btn-solid px-4 py-2 text-xs font-medium"
                >
                  {isEn ? "Apply & Start Studying" : "Terapkan & Mulai Belajar"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
