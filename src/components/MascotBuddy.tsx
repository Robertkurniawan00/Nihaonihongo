import { useState, useRef, useEffect } from "react";
import { Coins, RefreshCw, Volume2 } from "lucide-react";
import type { ProgramType } from "../data/curriculumData";
import { useI18n } from "../i18n/I18nContext";

export type MascotMood = "idle" | "celebrate" | "focused";

interface MascotBuddyProps {
  program: ProgramType;
  mood: MascotMood;
  equippedItems: string[];
  points: number;
  accentBorder?: string;
  accentText: string;
  onSpeakCheer?: (phrase: string, prog: ProgramType) => void;
}

const JLPT_CHEERS = [
  { text: "今日も一歩ずつ。", subId: "Kyou mo ippo zutsu — Langkah demi langkah.", subEn: "Kyou mo ippo zutsu — Step by step today." },
  { text: "継続は力なり。", subId: "Keizoku wa chikara nari — Konsistensi adalah kekuatan.", subEn: "Keizoku wa chikara nari — Continuity is strength." },
  { text: "集中していこう。", subId: "Shuuchuu shite ikou — Jaga fokus dan ritme.", subEn: "Shuuchuu shite ikou — Keep steady focus." },
];

const HSK_CHEERS = [
  { text: "坚持就是胜利。", subId: "Jiānchí jiù shì shènglì — Konsisten hingga tuntas.", subEn: "Jiānchí jiù shì shènglì — Consistency brings mastery." },
  { text: "温故而知新。", subId: "Wēngù ér zhīxīn — Mengulas lama, paham baru.", subEn: "Wēngù ér zhīxīn — Review old to gain new insight." },
  { text: "循序渐进。", subId: "Xúnxù jiànjìn — Maju teratur setiap sesi.", subEn: "Xúnxù jiànjìn — Progress steadily each session." },
];

export default function MascotBuddy({
  program,
  mood,
  equippedItems,
  points,
  accentText,
  onSpeakCheer,
}: MascotBuddyProps) {
  const { t, lang } = useI18n();
  const isEn = lang === "en";
  const [cheerIdx, setCheerIdx] = useState<number>(0);
  const [isReacting, setIsReacting] = useState<boolean>(false);
  const reactTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (reactTimerRef.current !== null) {
        window.clearTimeout(reactTimerRef.current);
      }
    };
  }, []);

  const hasCap = equippedItems.includes("hat-cap");
  const hasCrown = equippedItems.includes("hat-crown");
  const hasRibbon = equippedItems.includes("hat-ribbon");
  const hasGlasses = equippedItems.includes("face-glasses") || mood === "focused";
  const hasAura = equippedItems.includes("aura-sparkle");

  const cheers = program === "JLPT" ? JLPT_CHEERS : HSK_CHEERS;
  const activeCheer = cheers[cheerIdx % cheers.length];

  const triggerReaction = (advance: boolean) => {
    const nextIdx = advance ? (cheerIdx + 1) % cheers.length : cheerIdx;
    if (advance) setCheerIdx(nextIdx);
    setIsReacting(true);
    if (reactTimerRef.current !== null) {
      window.clearTimeout(reactTimerRef.current);
    }
    reactTimerRef.current = window.setTimeout(() => {
      setIsReacting(false);
      reactTimerRef.current = null;
    }, 620);
    onSpeakCheer?.(cheers[nextIdx].text, program);
  };

  const happyEyes = mood === "celebrate" || isReacting;
  const moodLabel =
    mood === "celebrate"
      ? isEn
        ? "Mastery"
        : "Tercapai"
      : mood === "focused"
      ? isEn
        ? "Focus"
        : "Fokus"
      : isEn
      ? "Standby"
      : "Siaga";

  return (
    <div className="bg-panel border b-hairline rounded-xl p-4 transition-all">
      <div className="flex items-start gap-3.5">
        {/* Cel-Shaded Anime Companion Portrait */}
        <button
          type="button"
          onClick={() => triggerReaction(true)}
          title={isEn ? "Cycle study proverb & speak" : "Ganti pepatah belajar & dengarkan"}
          className={`relative shrink-0 w-24 h-24 rounded-xl border b-strong bg-canvas flex items-center justify-center cursor-pointer hover:border-[var(--ink)] transition ${
            isReacting ? "animate-scalePop" : ""
          }`}
        >
          {/* Subtle Aura Geometry if equipped */}
          {hasAura && (
            <svg
              viewBox="0 0 120 120"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-80"
              aria-hidden="true"
            >
              <circle
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke={program === "JLPT" ? "#D94126" : "#1F8A70"}
                strokeWidth="1"
                strokeDasharray="3 5"
              />
              {/* Crisp 4-point kirakira starlight marks */}
              <path d="M18 22 L20 27 L25 29 L20 31 L18 36 L16 31 L11 29 L16 27 Z" fill="#F59E0B" />
              <path d="M102 84 L103.5 88 L107.5 89.5 L103.5 91 L102 95 L100.5 91 L96.5 89.5 L100.5 88 Z" fill="#F59E0B" />
            </svg>
          )}

          <div className="w-20 h-20 animate-mascot-breathe">
            {program === "JLPT" ? (
              /* Pochi — Cel-Shaded Anime Akashiba Companion */
              <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
                <defs>
                  <linearGradient id="shibaFur" x1="20" y1="20" x2="100" y2="105" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F59E0B" />
                    <stop offset="65%" stopColor="#D97706" />
                    <stop offset="100%" stopColor="#B45309" />
                  </linearGradient>
                  <linearGradient id="shibaCream" x1="35" y1="52" x2="85" y2="95" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFBEB" />
                    <stop offset="100%" stopColor="#FDE68A" />
                  </linearGradient>
                  <linearGradient id="animeEyeAmber" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#78350F" />
                    <stop offset="55%" stopColor="#B45309" />
                    <stop offset="100%" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>

                {/* Bust / Shoulders & Kumihimo Collar */}
                <path
                  d="M32 108 C34 90, 44 84, 60 84 C76 84, 86 90, 88 108 Z"
                  fill="url(#shibaFur)"
                  stroke="#18181B"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M46 108 C48 95, 53 90, 60 90 C67 90, 72 95, 74 108 Z"
                  fill="url(#shibaCream)"
                />
                <path
                  d="M38 92 Q60 99 82 92 L83 97 Q60 104 37 97 Z"
                  fill="#D94126"
                  stroke="#18181B"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                {/* Gold Suzu Bell */}
                <circle cx="60" cy="102" r="4.8" fill="#FBBF24" stroke="#18181B" strokeWidth="1.6" />
                <line x1="57.5" y1="102.8" x2="62.5" y2="102.8" stroke="#18181B" strokeWidth="1.3" strokeLinecap="round" />

                {/* Left & Right Pointed Ears with Fur Tuft */}
                <path
                  d="M27 52 L21 20 C20 17, 23 16, 26 18 L47 36 Z"
                  fill="url(#shibaFur)"
                  stroke="#18181B"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M27 45 L25 24 L42 37 Z" fill="#FED7AA" />
                <path
                  d="M93 52 L99 20 C100 17, 97 16, 94 18 L73 36 Z"
                  fill="url(#shibaFur)"
                  stroke="#18181B"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path d="M93 45 L95 24 L78 37 Z" fill="#FED7AA" />

                {/* Head Silhouette with Anime Cheek Ruffs */}
                <path
                  d="M25 60 C23 42, 37 29, 60 29 C83 29, 97 42, 95 60 C98 66, 95 72, 88 75 C83 84, 72 89, 60 89 C48 89, 37 84, 32 75 C25 72, 22 66, 25 60 Z"
                  fill="url(#shibaFur)"
                  stroke="#18181B"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                {/* Cream Urajiro Cheek & Muzzle Mask */}
                <path
                  d="M29 66 C34 59, 44 59, 52 57 C57 56, 63 56, 68 57 C76 59, 86 59, 91 66 C87 79, 75 88, 60 88 C45 88, 33 79, 29 66 Z"
                  fill="url(#shibaCream)"
                />
                {/* Shiba Marumayu Cream Eyebrow Spots */}
                <ellipse cx="44" cy="46" rx="4.2" ry="2.2" transform="rotate(-10 44 46)" fill="#FEF3C7" />
                <ellipse cx="76" cy="46" rx="4.2" ry="2.2" transform="rotate(10 76 46)" fill="#FEF3C7" />

                {/* Soft Anime Cheek Shading */}
                <ellipse cx="36" cy="68" rx="4.5" ry="2.2" fill="#F43F5E" opacity="0.28" />
                <ellipse cx="84" cy="68" rx="4.5" ry="2.2" fill="#F43F5E" opacity="0.28" />

                {/* Eyes */}
                {happyEyes ? (
                  <g stroke="#18181B" strokeWidth="2.4" fill="none" strokeLinecap="round">
                    <path d="M38 57 Q44 50 50 57" />
                    <path d="M70 57 Q76 50 82 57" />
                  </g>
                ) : (
                  <g className="animate-anime-blink">
                    {/* Left Eye */}
                    <ellipse cx="44" cy="56" rx="5.5" ry="6.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.6" />
                    <ellipse cx="44.5" cy="56.5" rx="4" ry="4.8" fill="url(#animeEyeAmber)" />
                    <circle cx="44.5" cy="56.5" r="2.1" fill="#18181B" />
                    <circle cx="42.8" cy="54" r="1.4" fill="#FFFFFF" />
                    <circle cx="46.2" cy="58.5" r="0.7" fill="#FFFFFF" />
                    <path d="M37 53 Q44 48 51 53" stroke="#18181B" strokeWidth="2.4" fill="none" strokeLinecap="round" />

                    {/* Right Eye */}
                    <ellipse cx="76" cy="56" rx="5.5" ry="6.2" fill="#FFFFFF" stroke="#18181B" strokeWidth="1.6" />
                    <ellipse cx="75.5" cy="56.5" rx="4" ry="4.8" fill="url(#animeEyeAmber)" />
                    <circle cx="75.5" cy="56.5" r="2.1" fill="#18181B" />
                    <circle cx="73.8" cy="54" r="1.4" fill="#FFFFFF" />
                    <circle cx="77.2" cy="58.5" r="0.7" fill="#FFFFFF" />
                    <path d="M69 53 Q76 48 83 53" stroke="#18181B" strokeWidth="2.4" fill="none" strokeLinecap="round" />
                  </g>
                )}

                {/* Nose & Sharp Shiba Smile */}
                <path d="M56.5 64.5 Q60 63 63.5 64.5 L60 68 Z" fill="#18181B" stroke="#18181B" strokeWidth="1" strokeLinejoin="round" />
                <path d="M60 68 V70.5 M54.5 71 Q57.5 74 60 70.5 Q62.5 74 65.5 71" stroke="#18181B" strokeWidth="1.8" fill="none" strokeLinecap="round" />

                {/* Sleek Rectangular Glasses */}
                {hasGlasses && (
                  <g fill="rgba(56,189,248,0.12)" stroke="#0EA5E9" strokeWidth="1.7">
                    <rect x="35" y="50" width="18" height="12" rx="2" />
                    <rect x="67" y="50" width="18" height="12" rx="2" />
                    <line x1="53" y1="55" x2="67" y2="55" />
                  </g>
                )}

                {/* Vector Accessories (Crown / Gakuseibou / Mizuhiki Bow) */}
                {hasCrown && (
                  <path
                    d="M46 31 L44 17 L53 23 L60 13 L67 23 L76 17 L74 31 Z"
                    fill="#FBBF24"
                    stroke="#18181B"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                )}
                {!hasCrown && hasCap && (
                  <g>
                    <path d="M40 31 C42 20, 78 20, 80 31 Z" fill="#27272A" stroke="#18181B" strokeWidth="1.8" />
                    <path d="M36 31 L84 31 L87 35 L38 34 Z" fill="#18181B" />
                    <rect x="57" y="22" width="6" height="4" rx="0.8" fill="#F59E0B" />
                  </g>
                )}
                {!hasCrown && !hasCap && hasRibbon && (
                  <g transform="translate(80,26) rotate(16)">
                    <path d="M0 0 L-9 -5 L-8 5 Z" fill="#D94126" stroke="#18181B" strokeWidth="1.4" />
                    <path d="M0 0 L9 -5 L8 5 Z" fill="#D94126" stroke="#18181B" strokeWidth="1.4" />
                    <circle cx="0" cy="0" r="2.6" fill="#FDE68A" stroke="#18181B" strokeWidth="1.2" />
                  </g>
                )}
              </svg>
            ) : (
              /* BaoBao — Cel-Shaded Anime Xiongmao Companion */
              <svg viewBox="0 0 120 120" className="w-full h-full" aria-hidden="true">
                <defs>
                  <linearGradient id="pandaWhite" x1="30" y1="28" x2="90" y2="95" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#E4E4E7" />
                  </linearGradient>
                  <linearGradient id="animeEyeJade" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#065F46" />
                    <stop offset="55%" stopColor="#059669" />
                    <stop offset="100%" stopColor="#34D399" />
                  </linearGradient>
                </defs>

                {/* Shoulders & Jade Mandarin Scarf */}
                <path
                  d="M32 108 C34 90, 44 84, 60 84 C76 84, 86 90, 88 108 Z"
                  fill="#27272A"
                  stroke="#18181B"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <path
                  d="M38 92 Q60 99 82 92 L83 97 Q60 104 37 97 Z"
                  fill="#1F8A70"
                  stroke="#18181B"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <rect x="57" y="96" width="6" height="6" rx="1" transform="rotate(45 60 99)" fill="#FBBF24" stroke="#18181B" strokeWidth="1.3" />

                {/* Round Panda Ears */}
                <circle cx="31" cy="34" r="11" fill="#27272A" stroke="#18181B" strokeWidth="2.2" />
                <circle cx="89" cy="34" r="11" fill="#27272A" stroke="#18181B" strokeWidth="2.2" />

                {/* Head Silhouette */}
                <path
                  d="M24 62 C23 42, 37 30, 60 30 C83 30, 97 42, 96 62 C97 78, 82 89, 60 89 C38 89, 23 78, 24 62 Z"
                  fill="url(#pandaWhite)"
                  stroke="#18181B"
                  strokeWidth="2.2"
                />

                {/* Angled Charcoal Eye Patches */}
                <ellipse cx="43" cy="57" rx="9" ry="7.5" transform="rotate(-16 43 57)" fill="#27272A" />
                <ellipse cx="77" cy="57" rx="9" ry="7.5" transform="rotate(16 77 57)" fill="#27272A" />

                {/* Soft Blush */}
                <ellipse cx="33" cy="70" rx="4.2" ry="2.1" fill="#F43F5E" opacity="0.28" />
                <ellipse cx="87" cy="70" rx="4.2" ry="2.1" fill="#F43F5E" opacity="0.28" />

                {/* Eyes */}
                {happyEyes ? (
                  <g stroke="#FFFFFF" strokeWidth="2.2" fill="none" strokeLinecap="round">
                    <path d="M38 57 Q43 51 48 57" />
                    <path d="M72 57 Q77 51 82 57" />
                  </g>
                ) : (
                  <g className="animate-anime-blink">
                    <ellipse cx="43" cy="56.5" rx="4.5" ry="5.2" fill="url(#animeEyeJade)" stroke="#FFFFFF" strokeWidth="1.2" />
                    <circle cx="43" cy="56.5" r="2" fill="#09090B" />
                    <circle cx="41.5" cy="54.3" r="1.4" fill="#FFFFFF" />
                    <ellipse cx="77" cy="56.5" rx="4.5" ry="5.2" fill="url(#animeEyeJade)" stroke="#FFFFFF" strokeWidth="1.2" />
                    <circle cx="77" cy="56.5" r="2" fill="#09090B" />
                    <circle cx="75.5" cy="54.3" r="1.4" fill="#FFFFFF" />
                  </g>
                )}

                {/* Nose & Smile */}
                <path d="M56.5 65 Q60 63.5 63.5 65 L60 68.5 Z" fill="#18181B" strokeLinejoin="round" />
                <path d="M60 68.5 V71 M55 71.5 Q57.5 74 60 71 Q62.5 74 65 71.5" stroke="#18181B" strokeWidth="1.8" fill="none" strokeLinecap="round" />

                {hasGlasses && (
                  <g fill="rgba(251,191,36,0.1)" stroke="#F59E0B" strokeWidth="1.7">
                    <rect x="34" y="50" width="18" height="12" rx="2" />
                    <rect x="68" y="50" width="18" height="12" rx="2" />
                    <line x1="52" y1="55" x2="68" y2="55" />
                  </g>
                )}

                {hasCrown && (
                  <path
                    d="M46 31 L44 17 L53 23 L60 13 L67 23 L76 17 L74 31 Z"
                    fill="#FBBF24"
                    stroke="#18181B"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                )}
                {!hasCrown && hasCap && (
                  <g>
                    <path d="M40 31 C42 20, 78 20, 80 31 Z" fill="#27272A" stroke="#18181B" strokeWidth="1.8" />
                    <path d="M36 31 L84 31 L87 35 L38 34 Z" fill="#18181B" />
                    <rect x="57" y="22" width="6" height="4" rx="0.8" fill="#1F8A70" />
                  </g>
                )}
                {!hasCrown && !hasCap && hasRibbon && (
                  <g transform="translate(80,26) rotate(16)">
                    <path d="M0 0 L-9 -5 L-8 5 Z" fill="#D94126" stroke="#18181B" strokeWidth="1.4" />
                    <path d="M0 0 L9 -5 L8 5 Z" fill="#D94126" stroke="#18181B" strokeWidth="1.4" />
                    <circle cx="0" cy="0" r="2.6" fill="#FDE68A" stroke="#18181B" strokeWidth="1.2" />
                  </g>
                )}
              </svg>
            )}
          </div>
        </button>

        {/* Clean Editorial Speech & Status Column */}
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className={`text-xs font-semibold truncate ${accentText}`}>
                {program === "JLPT" ? "Pochi · 柴犬" : "BaoBao · 熊猫"}
              </span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded border b-hairline bg-surface ink-3 shrink-0">
                {moodLabel}
              </span>
            </div>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded border b-hairline bg-surface ink-2 inline-flex items-center gap-1 tnum shrink-0">
              <Coins className="w-3 h-3 text-amber-400" />
              {points} {t("mascotPtsLabel")}
            </span>
          </div>

          <p className="font-serif text-sm font-semibold ink truncate">{activeCheer.text}</p>
          <p className="text-[11px] ink-2 leading-snug">
            {isEn ? activeCheer.subEn : activeCheer.subId}
          </p>

          <div className="flex items-center gap-1.5 pt-0.5">
            <button
              type="button"
              onClick={() => triggerReaction(false)}
              className="px-2 py-0.5 rounded border b-hairline bg-canvas hover-surface text-[10px] font-mono ink-2 hover:ink inline-flex items-center gap-1 transition"
            >
              <Volume2 className="w-3 h-3" />
              {isEn ? "Audio" : "Dengar"}
            </button>
            <button
              type="button"
              onClick={() => triggerReaction(true)}
              className="px-2 py-0.5 rounded border b-hairline bg-canvas hover-surface text-[10px] font-mono ink-2 hover:ink inline-flex items-center gap-1 transition"
            >
              <RefreshCw className="w-2.5 h-2.5" />
              {isEn ? "Next" : "Berikutnya"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
