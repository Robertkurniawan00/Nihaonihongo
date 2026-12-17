import { useState, useEffect, useRef } from "react";
import { Coins, Gift, CheckCircle2, Sparkles, ShoppingBag, History, Volume2 } from "lucide-react";
import type { ProgramType } from "../data/curriculumData";
import { FORTUNE_GACHA_POOL, FortuneQuote, MASCOT_SHOP_ITEMS } from "../data/rewardsData";
import { useI18n } from "../i18n/I18nContext";
import {
  loadFortuneCollection,
  saveFortuneCollection,
  type PointsState,
} from "../utils/storage";
import MascotBuddy from "./MascotBuddy";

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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Coins className="w-6 h-6 text-amber-400 animate-floatSlow" />
              {t("rewardsTitle")}
            </h2>
            <p className="text-xs text-zinc-400">{t("rewardsSubtitle")}</p>
          </div>
          <div className="px-4 py-2.5 rounded-2xl bg-amber-500/15 border border-amber-500/40 text-amber-300 font-mono font-bold text-lg animate-scalePop">
            🪙 {pointsState.points} {t("pointsUnit")}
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
      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
        <h3 className="font-bold text-base flex items-center gap-2">
          <Gift className={`w-5 h-5 ${accentText}`} />{" "}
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
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-sm">{q.title}</h4>
                    <span className="text-xs font-mono text-amber-400">+{q.reward} 🪙</span>
                  </div>
                  <p className="text-xs text-zinc-400">{q.desc}</p>
                  <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden mt-2">
                    <div
                      className={`${accentBg} h-full transition-all duration-500`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <p className="text-[11px] font-mono text-zinc-500">
                    {lang === "en" ? "Progress" : "Progres"}: {q.current} / {q.target}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!ready || claimed}
                  onClick={() =>
                    onClaimQuest(q.id, q.reward, `${lang === "en" ? "Quest" : "Misi"}: ${q.title}`)
                  }
                  className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    claimed
                      ? "bg-emerald-950/50 border border-emerald-700/50 text-emerald-300 cursor-default"
                      : ready
                      ? `${accentBg} text-zinc-950 hover:opacity-90 animate-scalePop`
                      : "bg-zinc-900 border border-zinc-800 text-zinc-500 cursor-not-allowed"
                  }`}
                >
                  {claimed ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />{" "}
                      {lang === "en" ? "Claimed" : "Sudah Diklaim"}
                    </>
                  ) : ready ? (
                    <>
                      {lang === "en" ? "Claim" : "Klaim"} +{q.reward} {t("pointsUnit")}!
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-4">
          <h3 className="font-bold text-base flex items-center gap-2">
            <ShoppingBag className={`w-5 h-5 ${accentText}`} />{" "}
            {lang === "en" ? "Mascot Accessory Shop" : "Toko Aksesoris Maskot"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MASCOT_SHOP_ITEMS.map((item) => {
              const unlocked = pointsState.unlockedItems.includes(item.id);
              const equipped = pointsState.equippedItems.includes(item.id);
              const canAfford = pointsState.points >= item.cost;

              return (
                <div
                  key={item.id}
                  className={`bg-zinc-950 border rounded-2xl p-4 flex flex-col justify-between gap-3 transition ${
                    equipped ? accentBorder : "border-zinc-800"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl select-none animate-floatSlow">{item.emoji}</span>
                    <div>
                      <h4 className="font-bold text-sm">
                        {lang === "en" ? item.nameEn : item.name}
                      </h4>
                      <p className="text-xs text-zinc-400 mt-0.5">
                        {lang === "en" ? item.descriptionEn : item.description}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!unlocked && !canAfford}
                    onClick={() => onBuyOrToggleItem(item.id)}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition ${
                      equipped
                        ? "bg-zinc-800 hover:bg-zinc-700 text-zinc-200"
                        : unlocked
                        ? `${accentBg} text-zinc-950 hover:opacity-90`
                        : canAfford
                        ? "bg-amber-500 hover:bg-amber-400 text-zinc-950"
                        : "bg-zinc-900 border border-zinc-800 text-zinc-500 cursor-not-allowed"
                    }`}
                  >
                    {equipped
                      ? lang === "en"
                        ? "Unequip"
                        : "Lepas Aksesoris"
                      : unlocked
                      ? lang === "en"
                        ? "Equip on Mascot"
                        : "Pakai di Maskot"
                      : `${lang === "en" ? "Buy" : "Beli"} (${item.cost} 🪙)`}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Omikuji / Lucky Cookie Gacha */}
        <section className={`bg-zinc-900 border ${accentBorder} rounded-2xl p-5 flex flex-col justify-between space-y-4`}>
          <div className="space-y-1">
            <h3 className="font-bold text-base flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-pink-400" /> Gacha Omikuji ({collectedFortunes.length}/
              {FORTUNE_GACHA_POOL.length} {lang === "en" ? "Collected" : "Terkumpul"})
            </h3>
            <p className="text-xs text-zinc-400">
              {lang === "en"
                ? "Spend 50 Points to draw an authentic study fortune & proverb!"
                : "Tukar 50 Poin untuk menarik ramalan keberuntungan belajar & peribahasa otentik!"}
            </p>
          </div>

          <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 text-center space-y-2 min-h-[150px] flex flex-col items-center justify-center">
            {isSpinning ? (
              <div className="text-4xl animate-wiggle">🏮</div>
            ) : drawnFortune ? (
              <div className="space-y-1.5 animate-scalePop">
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-pink-500/15 text-pink-300 border border-pink-500/30">
                  {lang === "en" ? drawnFortune.luckEn : drawnFortune.luck}
                </span>
                <div className="text-xl font-bold text-zinc-100 mt-1">
                  {drawnFortune.japaneseOrChinese}
                </div>
                <p className="text-xs font-mono text-amber-400">{drawnFortune.reading}</p>
                <p className="text-xs text-zinc-300">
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
                  className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-700 text-zinc-300 mt-1"
                >
                  <Volume2 className="w-3 h-3" /> {lang === "en" ? "Listen" : "Dengarkan"}
                </button>
              </div>
            ) : (
              <div className="space-y-1 text-zinc-500">
                <div className="text-3xl">🎋</div>
                <p className="text-xs">
                  {lang === "en"
                    ? "Click the button below to draw an Omikuji!"
                    : "Klik tombol di bawah untuk menarik Omikuji!"}
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={pointsState.points < 50 || isSpinning}
            onClick={handleDrawFortune}
            className={`w-full py-3 rounded-xl font-bold text-xs transition ${
              pointsState.points >= 50
                ? "bg-pink-500 hover:bg-pink-400 text-zinc-950"
                : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
            }`}
          >
            {isSpinning
              ? lang === "en"
                ? "Shaking Omikuji Box..."
                : "Mengocok Tabung Omikuji..."
              : lang === "en"
              ? "Draw Omikuji (50 🪙)"
              : "Tarik Omikuji (50 🪙)"}
          </button>
        </section>
      </div>

      {/* Point Transaction Log */}
      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
        <h3 className="font-bold text-sm flex items-center gap-2 text-zinc-300">
          <History className="w-4 h-4" />{" "}
          {lang === "en" ? "Recent Point History" : "Riwayat Poin Terbaru"}
        </h3>
        {pointsState.pointLog.length === 0 ? (
          <p className="text-xs text-zinc-500">
            {lang === "en" ? "No point transactions yet." : "Belum ada transaksi poin."}
          </p>
        ) : (
          <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
            {pointsState.pointLog.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between text-xs bg-zinc-950 border border-zinc-800/80 rounded-xl px-3.5 py-2"
              >
                <span className="text-zinc-300">{entry.label}</span>
                <span
                  className={`font-mono font-bold ${
                    entry.delta >= 0 ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {entry.delta >= 0 ? `+${entry.delta}` : entry.delta} 🪙
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
