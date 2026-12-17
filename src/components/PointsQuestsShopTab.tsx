import { useState, useEffect, useRef } from "react";
import {
  Award,
  CheckCircle2,
  Coins,
  Crown,
  Gift,
  Glasses,
  GraduationCap,
  History,
  RefreshCw,
  Ribbon,
  ScrollText,
  ShoppingBag,
  Sparkles,
  Volume2,
} from "lucide-react";
import type { ProgramType } from "../data/curriculumData";
import { FORTUNE_GACHA_POOL, FortuneQuote, MASCOT_SHOP_ITEMS } from "../data/rewardsData";
import { useI18n } from "../i18n/I18nContext";
import {
  loadFortuneCollection,
  saveFortuneCollection,
  type PointsState,
} from "../utils/storage";
import MascotBuddy from "./MascotBuddy";

function renderShopAccessoryIcon(id: string) {
  switch (id) {
    case "hat-cap":
      return <GraduationCap className="w-5 h-5 c-jp" />;
    case "face-glasses":
      return <Glasses className="w-5 h-5 text-sky-400" />;
    case "hat-ribbon":
      return <Ribbon className="w-5 h-5 c-jp" />;
    case "hat-crown":
      return <Crown className="w-5 h-5 text-amber-400" />;
    default:
      return <Sparkles className="w-5 h-5 text-amber-400" />;
  }
}

interface PointsQuestsShopTabProps {
  program: ProgramType;
  pointsState: PointsState;
  blocksDoneToday: number;
  sessionsDoneToday: number;
  completedModulesCount: number;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  onClaimQuest: (questId: string, reward: number, label: string) => void;
  onBuyOrToggleItem: (itemId: string) => void;
  onSpinFortune: () => FortuneQuote | null;
  onSpeak: (text: string, prog: ProgramType) => void;
}

export default function PointsQuestsShopTab({
  program,
  pointsState,
  blocksDoneToday,
  sessionsDoneToday,
  completedModulesCount,
  accentBg,
  accentBorder,
  accentText,
  onClaimQuest,
  onBuyOrToggleItem,
  onSpinFortune,
  onSpeak,
}: PointsQuestsShopTabProps) {
  const { t, lang } = useI18n();
  const [drawnFortune, setDrawnFortune] = useState<FortuneQuote | null>(null);
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [collectedFortunes, setCollectedFortunes] = useState<string[]>(() => loadFortuneCollection());
  const spinTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (spinTimerRef.current !== null) {
        window.clearTimeout(spinTimerRef.current);
      }
    };
  }, []);

  const quests = [
    {
      id: "quest-blocks-2",
      title: lang === "en" ? "Daily Study Discipline" : "Disiplin Belajar Harian",
      desc:
        lang === "en"
          ? "Complete at least 2 daily schedule blocks today"
          : "Selesaikan minimal 2 blok jadwal harian hari ini",
      current: Math.min(2, blocksDoneToday),
      target: 2,
      reward: 50,
    },
    {
      id: "quest-timer-1",
      title: lang === "en" ? "Distraction-Free Focus" : "Fokus Tanpa Distraksi",
      desc:
        lang === "en"
          ? "Complete 1 Focus Timer session today"
          : "Selesaikan 1 sesi Focus Timer hari ini",
      current: Math.min(1, sessionsDoneToday),
      target: 1,
      reward: 40,
    },
    {
      id: "quest-modules-2",
      title: lang === "en" ? "Curriculum Explorer" : "Penjelajah Kurikulum",
      desc:
        lang === "en"
          ? "Master at least 2 practice modules (Grammar / Textbooks / Reading / Scramble)"
          : "Kuasai minimal 2 modul latihan (Tata Bahasa / Buku Teks / Bacaan / Kalimat)",
      current: Math.min(2, completedModulesCount),
      target: 2,
      reward: 60,
    },
  ];

  const handleDrawFortune = () => {
    if (pointsState.points < 50 || isSpinning) return;
    setIsSpinning(true);
    spinTimerRef.current = window.setTimeout(() => {
      spinTimerRef.current = null;
      const result = onSpinFortune();
      setIsSpinning(false);
      if (result) {
        setDrawnFortune(result);
        setCollectedFortunes((prev) => {
          const next = Array.from(new Set([...prev, result.japaneseOrChinese]));
          saveFortuneCollection(next);
          return next;
        });
      }
    }, 550);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Row: Mascot Preview & Point Wallet */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-panel border b-hairline rounded p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-semibold tracking-tight ink flex items-center gap-2">
              <Award className={`w-5 h-5 ${program === "JLPT" ? "c-jp" : "c-zh"}`} />
              {t("rewardsTitle")}
            </h2>
            <p className="text-xs ink-2">{t("rewardsSubtitle")}</p>
          </div>
          <div className="px-3.5 py-2 rounded border b-strong bg-surface font-mono font-semibold text-base ink inline-flex items-center gap-2 tnum">
            <Coins className="w-4 h-4 text-amber-400" />
            {pointsState.points} {t("pointsUnit")}
          </div>
        </div>

        <MascotBuddy
          program={program}
          mood="idle"
          equippedItems={pointsState.equippedItems}
          points={pointsState.points}
          accentBorder={accentBorder}
          accentText={accentText}
          onSpeakCheer={onSpeak}
        />
      </div>

      {/* Daily Quests */}
      <section className="bg-panel border b-hairline rounded p-5 space-y-4">
        <h3 className="font-semibold text-sm uppercase tracking-wider ink flex items-center gap-2">
          <Gift className={`w-4 h-4 ${accentText}`} />{" "}
          {lang === "en" ? "Daily Quests (Bonus Points)" : "Misi Harian (Bonus Poin)"}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quests.map((q) => {
            const ready = q.current >= q.target;
            const claimed = pointsState.claimedQuests.includes(q.id);
            const pct = Math.round((q.current / q.target) * 100);

            return (
              <div
                key={q.id}
                className="bg-canvas border b-hairline rounded p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-semibold text-sm ink">{q.title}</h4>
                    <span className="text-xs font-mono ink-2 inline-flex items-center gap-1 tnum">
                      +{q.reward} <Coins className="w-3 h-3 text-amber-400" />
                    </span>
                  </div>
                  <p className="text-xs ink-2">{q.desc}</p>
                  <div className="w-full h-1.5 bg-surface rounded overflow-hidden mt-2">
                    <div
                      className={`${accentBg} h-full transition-all duration-300`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[11px] font-mono ink-3 tnum">
                    {lang === "en" ? "Progress" : "Progres"}: {q.current} / {q.target}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!ready || claimed}
                  onClick={() =>
                    onClaimQuest(q.id, q.reward, `${lang === "en" ? "Quest" : "Misi"}: ${q.title}`)
                  }
                  className={`w-full py-2 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
                    claimed
                      ? "bg-emerald-950/50 border border-emerald-700/50 text-emerald-300 cursor-default"
                      : ready
                      ? "btn-solid"
                      : "bg-surface border b-hairline ink-3 cursor-not-allowed"
                  }`}
                >
                  {claimed ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />{" "}
                      {lang === "en" ? "Claimed" : "Sudah Diklaim"}
                    </>
                  ) : ready ? (
                    <>
                      {lang === "en" ? "Claim" : "Klaim"} +{q.reward} {t("pointsUnit")}
                    </>
                  ) : lang === "en" ? (
                    "In Progress"
                  ) : (
                    "Belum Selesai"
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mascot Accessory Shop & Fortune Gacha */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <section className="lg:col-span-2 bg-panel border b-hairline rounded p-5 space-y-4">
          <h3 className="font-semibold text-sm uppercase tracking-wider ink flex items-center gap-2">
            <ShoppingBag className={`w-4 h-4 ${accentText}`} />{" "}
            {lang === "en" ? "Companion Wardrobe" : "Aksesoris Pendamping"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MASCOT_SHOP_ITEMS.map((item) => {
              const unlocked = pointsState.unlockedItems.includes(item.id);
              const equipped = pointsState.equippedItems.includes(item.id);
              const canAfford = pointsState.points >= item.cost;

              return (
                <div
                  key={item.id}
                  className={`bg-canvas border rounded p-4 flex flex-col justify-between gap-3 transition ${
                    equipped ? accentBorder : "b-hairline"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded border b-hairline bg-panel flex items-center justify-center shrink-0">
                      {renderShopAccessoryIcon(item.id)}
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm ink">
                        {lang === "en" ? item.nameEn : item.name}
                      </h4>
                      <p className="text-xs ink-2 mt-0.5">
                        {lang === "en" ? item.descriptionEn : item.description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!unlocked && !canAfford}
                    onClick={() => onBuyOrToggleItem(item.id)}
                    className={`w-full py-2 rounded text-xs font-semibold transition inline-flex items-center justify-center gap-1.5 ${
                      equipped
                        ? "border b-strong bg-surface ink hover-surface"
                        : unlocked
                        ? "btn-solid"
                        : canAfford
                        ? "bg-amber-500 hover:bg-amber-400 text-zinc-950"
                        : "bg-surface border b-hairline ink-3 cursor-not-allowed"
                    }`}
                  >
                    {equipped
                      ? lang === "en"
                        ? "Unequip"
                        : "Lepas"
                      : unlocked
                      ? lang === "en"
                        ? "Equip"
                        : "Pasang"
                      : `${lang === "en" ? "Unlock" : "Buka"} (${item.cost} ${t("pointsUnit")})`}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Omikuji / Proverb Draw */}
        <section className={`bg-panel border ${accentBorder} rounded p-5 flex flex-col justify-between space-y-4`}>
          <div className="space-y-1">
            <h3 className="font-semibold text-sm uppercase tracking-wider ink flex items-center gap-2">
              <ScrollText className={`w-4 h-4 ${program === "JLPT" ? "c-jp" : "c-zh"}`} /> Omikuji (
              {collectedFortunes.length}/{FORTUNE_GACHA_POOL.length})
            </h3>
            <p className="text-xs ink-2">
              {lang === "en"
                ? "Exchange 50 Points to draw a classical study proverb."
                : "Tukar 50 Poin untuk menarik peribahasa belajar otentik."}
            </p>
          </div>

          <div className="bg-canvas border b-hairline rounded p-5 text-center space-y-2 min-h-[150px] flex flex-col items-center justify-center">
            {isSpinning ? (
              <RefreshCw className="w-7 h-7 ink-2 animate-spin" />
            ) : drawnFortune ? (
              <div className="space-y-1.5 animate-scalePop">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface ink-2 border b-hairline">
                  {lang === "en" ? drawnFortune.luckEn : drawnFortune.luck}
                </span>
                <div className="font-serif text-xl font-semibold ink mt-1">
                  {drawnFortune.japaneseOrChinese}
                </div>
                <p className="text-xs font-mono text-amber-400">{drawnFortune.reading}</p>
                <p className="text-xs ink-2">
                  {lang === "en" ? drawnFortune.meaningEn : drawnFortune.meaning}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onSpeak(
                      drawnFortune.japaneseOrChinese,
                      /[\u3040-\u30ff]/.test(drawnFortune.japaneseOrChinese) ? "JLPT" : "HSK"
                    )
                  }
                  className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded border b-hairline bg-panel hover-surface ink-2 hover:ink mt-1"
                >
                  <Volume2 className="w-3 h-3" /> {lang === "en" ? "Listen" : "Dengarkan"}
                </button>
              </div>
            ) : (
              <div className="space-y-1.5 ink-3">
                <ScrollText className="w-6 h-6 mx-auto opacity-60" />
                <p className="text-xs">
                  {lang === "en"
                    ? "Draw an Omikuji slip to collect proverbs."
                    : "Tarik Omikuji untuk mengoleksi peribahasa."}
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={pointsState.points < 50 || isSpinning}
            onClick={handleDrawFortune}
            className={`w-full py-2.5 rounded font-semibold text-xs transition ${
              pointsState.points >= 50
                ? "btn-solid"
                : "bg-surface border b-hairline ink-3 cursor-not-allowed"
            }`}
          >
            {isSpinning
              ? lang === "en"
                ? "Drawing Omikuji..."
                : "Menarik Omikuji..."
              : lang === "en"
              ? `Draw Omikuji (50 ${t("pointsUnit")})`
              : `Tarik Omikuji (50 ${t("pointsUnit")})`}
          </button>
        </section>
      </div>

      {/* Point Transaction Log */}
      <section className="bg-panel border b-hairline rounded p-5 space-y-3">
        <h3 className="font-semibold text-xs uppercase tracking-wider flex items-center gap-2 ink-2">
          <History className="w-4 h-4" />{" "}
          {lang === "en" ? "Recent Point History" : "Riwayat Poin Terbaru"}
        </h3>
        {pointsState.pointLog.length === 0 ? (
          <p className="text-xs ink-3">
            {lang === "en" ? "No point transactions yet." : "Belum ada transaksi poin."}
          </p>
        ) : (
          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {pointsState.pointLog.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between text-xs bg-canvas border b-hairline rounded px-3.5 py-2 tnum"
              >
                <span className="ink-2">{entry.label}</span>
                <span
                  className={`font-mono font-semibold ${
                    entry.delta >= 0 ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {entry.delta >= 0 ? `+${entry.delta}` : entry.delta} {t("pointsUnit")}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
