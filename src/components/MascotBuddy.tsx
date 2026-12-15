import { useState } from "react";
import type { ProgramType } from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";

export type MascotMood = "idle" | "celebrate" | "focused";

interface MascotBuddyProps {
  program: ProgramType;
  mood: MascotMood;
  equippedItems: string[];
  points: number;
  accentBorder: string;
  accentText: string;
  onSpeakCheer?: (phrase: string, prog: ProgramType) => void;
}

const JLPT_CHEERS = [
  { text: "今日も頑張ろう！", sub: "Kyou mo ganbarou! (Semangat hari ini!)" },
  { text: "すごい！その調子！", sub: "Sugoi! Sono choushi! (Hebat, pertahankan!)" },
  { text: "一歩ずつ進もう！", sub: "Ippo zutsu susumou! (Maju selangkah demi selangkah!)" },
];

const HSK_CHEERS = [
  { text: "加油！你很棒！", sub: "Jiāyóu! Nǐ hěn bàng! (Semangat! Kamu hebat!)" },
  { text: "每天进步一点点！", sub: "Měitiān jìnbù yìdiǎndiǎn! (Maju sedikit setiap hari!)" },
  { text: "坚持就是胜利！", sub: "Jiānchí jiù shì shènglì! (Konsistensi adalah kemenangan!)" },
];

export default function MascotBuddy({
  program,
  mood,
  equippedItems,
  points,
  accentBorder,
  accentText,
  onSpeakCheer,
}: MascotBuddyProps) {
  const { t } = useI18n();
  const [cheerIdx, setCheerIdx] = useState<number>(0);
  const [isHopping, setIsHopping] = useState<boolean>(false);

  const hasCap = equippedItems.includes("hat-cap");
  const hasCrown = equippedItems.includes("hat-crown");
  const hasRibbon = equippedItems.includes("hat-ribbon");
  const hasGlasses = equippedItems.includes("face-glasses") || mood === "focused";
  const hasAura = equippedItems.includes("aura-sparkle");

  const cheers = program === "JLPT" ? JLPT_CHEERS : HSK_CHEERS;
  const activeCheer = cheers[cheerIdx % cheers.length];

  const handlePetMascot = () => {
    const nextIdx = (cheerIdx + 1) % cheers.length;
    setCheerIdx(nextIdx);
    setIsHopping(true);
    window.setTimeout(() => setIsHopping(false), 680);
    onSpeakCheer?.(cheers[nextIdx].text, program);
  };

  const animClass =
    mood === "celebrate" || isHopping
      ? "animate-bounceJoy"
      : mood === "focused"
      ? "animate-floatSlow"
      : "animate-floatSlow";

  return (
    <div
      className={`relative bg-zinc-900 border ${accentBorder} rounded-2xl p-4 overflow-hidden transition-all`}
    >
      {hasAura && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-yellow-500/10 via-transparent to-amber-400/10" />
      )}

      <div className="relative flex items-center gap-4">
        {/* Interactive Cute SVG Mascot */}
        <button
          type="button"
          onClick={handlePetMascot}
          title="Klik maskot untuk semangat!"
          className={`relative shrink-0 w-20 h-20 rounded-2xl bg-zinc-950 border border-zinc-800 flex items-center justify-center cursor-pointer hover:scale-105 transition ${animClass}`}
        >
          {hasAura && (
            <>
              <span className="absolute -top-1 -left-1 text-xs animate-wiggle">✨</span>
              <span className="absolute -bottom-1 -right-1 text-xs animate-wiggle">⭐</span>
            </>
          )}

          {program === "JLPT" ? (
            /* Pochi the Mochi Shiba-Inu */
            <svg viewBox="0 0 80 80" className="w-16 h-16">
              {/* Ears */}
              <polygon points="16,30 22,12 34,24" fill="#f59e0b" />
              <polygon points="64,30 58,12 46,24" fill="#f59e0b" />
              <polygon points="20,27 24,16 31,24" fill="#fde68a" />
              <polygon points="60,27 56,16 49,24" fill="#fde68a" />
              {/* Head */}
              <ellipse cx="40" cy="45" rx="25" ry="22" fill="#f59e0b" />
              {/* Cream Cheeks */}
              <ellipse cx="40" cy="51" rx="21" ry="15" fill="#fef3c7" />
              {/* Blush */}
              <ellipse cx="24" cy="49" rx="4" ry="2.5" fill="#fb7185" opacity="0.7" />
              <ellipse cx="56" cy="49" rx="4" ry="2.5" fill="#fb7185" opacity="0.7" />
              {/* Eyes */}
              {mood === "celebrate" || isHopping ? (
                <>
                  <path d="M27 42 Q30 38 33 42" stroke="#18181b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                  <path d="M47 42 Q50 38 53 42" stroke="#18181b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="30" cy="42" r="3" fill="#18181b" />
                  <circle cx="50" cy="42" r="3" fill="#18181b" />
                  <circle cx="31" cy="41" r="1" fill="#ffffff" />
                  <circle cx="51" cy="41" r="1" fill="#ffffff" />
                </>
              )}
              {/* Nose & Smile */}
              <ellipse cx="40" cy="47" rx="3" ry="2" fill="#18181b" />
              <path d="M36 51 Q40 55 44 51" stroke="#18181b" strokeWidth="2" fill="none" strokeLinecap="round" />
              {/* Glasses accessory */}
              {hasGlasses && (
                <g stroke="#38bdf8" strokeWidth="2" fill="none">
                  <rect x="24" y="37" width="12" height="10" rx="3" />
                  <rect x="44" y="37" width="12" height="10" rx="3" />
                  <line x1="36" y1="42" x2="44" y2="42" />
                </g>
              )}
            </svg>
          ) : (
            /* BaoBao the Baozi Panda */
            <svg viewBox="0 0 80 80" className="w-16 h-16">
              {/* Ears */}
              <circle cx="22" cy="23" r="9" fill="#18181b" />
              <circle cx="58" cy="23" r="9" fill="#18181b" />
              {/* Head */}
              <ellipse cx="40" cy="45" rx="25" ry="22" fill="#f4f4f5" />
              {/* Eye patches */}
              <ellipse cx="29" cy="42" rx="7" ry="6" transform="rotate(-15 29 42)" fill="#18181b" />
              <ellipse cx="51" cy="42" rx="7" ry="6" transform="rotate(15 51 42)" fill="#18181b" />
              {/* Eyes */}
              {mood === "celebrate" || isHopping ? (
                <>
                  <path d="M26 42 Q29 38 32 42" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                  <path d="M48 42 Q51 38 54 42" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle cx="29" cy="42" r="2.2" fill="#ffffff" />
                  <circle cx="51" cy="42" r="2.2" fill="#ffffff" />
                </>
              )}
              {/* Blush */}
              <ellipse cx="22" cy="50" rx="4" ry="2.4" fill="#fb7185" opacity="0.75" />
              <ellipse cx="58" cy="50" rx="4" ry="2.4" fill="#fb7185" opacity="0.75" />
              {/* Nose & Smile */}
              <ellipse cx="40" cy="48" rx="3" ry="2" fill="#18181b" />
              <path d="M36 52 Q40 56 44 52" stroke="#18181b" strokeWidth="2" fill="none" strokeLinecap="round" />
              {hasGlasses && (
                <g stroke="#fbbf24" strokeWidth="2" fill="none">
                  <rect x="23" y="37" width="12" height="10" rx="3" />
                  <rect x="45" y="37" width="12" height="10" rx="3" />
                  <line x1="35" y1="42" x2="45" y2="42" />
                </g>
              )}
            </svg>
          )}

          {/* Top Hat Accessory Badge */}
          {hasCrown && (
            <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-lg drop-shadow">
              👑
            </span>
          )}
          {!hasCrown && hasCap && (
            <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-lg drop-shadow">
              🎓
            </span>
          )}
          {!hasCrown && !hasCap && hasRibbon && (
            <span className="absolute -top-2 right-1 text-base drop-shadow">🎀</span>
          )}
        </button>

        {/* Mascot Speech Bubble */}
        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className={`text-xs font-bold ${accentText}`}>
              {program === "JLPT" ? "Pochi (柴犬 Buddy)" : "BaoBao (熊猫 Buddy)"}
            </span>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300">
              🪙 {points} {t("mascotPtsLabel")}
            </span>
          </div>
          <p className="text-sm font-bold text-zinc-100 truncate">{activeCheer.text}</p>
          <p className="text-[11px] text-zinc-400 leading-snug">{activeCheer.sub}</p>
          <p className="text-[10px] text-zinc-500">{t("mascotTapHint")}</p>
        </div>
      </div>
    </div>
  );
}
