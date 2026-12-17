import { useState, useMemo } from "react";
import { MessagesSquare, Volume2, RotateCcw, CheckCircle2, Sparkles, Lock } from "lucide-react";
import type { ProgramType } from "../../data/curriculumData";
import { ROLEPLAY_SCENARIOS, type RoleplayOption } from "../../data/roleplayAndRadicals";
import { useI18n } from "../../i18n/I18nContext";
import {
  isProgramLevelLocked,
  type HskTier,
  type JlptTier,
} from "../../utils/progression";
import { playPentatonicSuccess, playSoftError } from "../../utils/sound";

interface RoleplayModuleProps {
  program: ProgramType;
  unlockedJlptTiers?: JlptTier[];
  unlockedHskTiers?: HskTier[];
  accentBg: string;
  accentBorder: string;
  accentText: string;
  completedIds: Set<string>;
  onCompleteModule: (moduleId: string, xpReward: number) => void;
  onSpeak: (text: string, prog: ProgramType) => void;
}

export default function RoleplayModule({
  program,
  unlockedJlptTiers = ["N5", "N4", "N3", "N2", "N1"],
  unlockedHskTiers,
  accentBg,
  accentBorder,
  accentText,
  completedIds,
  onCompleteModule,
  onSpeak,
}: RoleplayModuleProps) {
  const { lang } = useI18n();
  const isEn = lang === "en";

  const scenarios = useMemo(
    () => ROLEPLAY_SCENARIOS.filter((s) => s.program === program),
    [program]
  );

  const [selectedId, setSelectedId] = useState<string>(scenarios[0]?.id ?? "");
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [politenessScore, setPolitenessScore] = useState<number>(70);
  const [pickedOption, setPickedOption] = useState<RoleplayOption | null>(null);

  const activeScenario = scenarios.find((s) => s.id === selectedId) ?? scenarios[0];
  if (!activeScenario) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center text-sm text-zinc-400">
        {isEn ? "No conversation scenarios available yet." : "Belum ada skenario percakapan."}
      </div>
    );
  }

  const isScenarioLocked = isProgramLevelLocked(
    program,
    activeScenario.level,
    unlockedJlptTiers,
    unlockedHskTiers
  );
  const totalSteps = activeScenario.steps.length;
  const isFinished = stepIdx >= totalSteps;
  const currentStep = activeScenario.steps[Math.min(stepIdx, totalSteps - 1)];

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    setStepIdx(0);
    setPolitenessScore(70);
    setPickedOption(null);
  };

  const handleChooseOption = (opt: RoleplayOption) => {
    if (pickedOption || isScenarioLocked) return;
    setPickedOption(opt);
    const nextPolite = Math.max(0, Math.min(100, politenessScore + opt.politenessDelta));
    setPolitenessScore(nextPolite);
    if (opt.politenessDelta >= 5) {
      playPentatonicSuccess();
    } else {
      playSoftError();
    }
    onSpeak(`A: ${opt.target} B: ${opt.replyTarget}`, program);
  };

  const handleNextStep = () => {
    const nextIdx = stepIdx + 1;
    setPickedOption(null);
    setStepIdx(nextIdx);
    if (nextIdx >= totalSteps) {
      onCompleteModule(activeScenario.id, 30);
    }
  };

  const handleRestart = () => {
    setStepIdx(0);
    setPolitenessScore(70);
    setPickedOption(null);
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      <div className="bg-zinc-900/70 border border-zinc-800 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-base flex items-center gap-2">
            <MessagesSquare className={`w-4 h-4 ${accentText}`} />
            {isEn
              ? `Real-Life Roleplay (${program})`
              : `Simulasi Percakapan Situasional (${program})`}
          </h3>
          <p className="text-xs text-zinc-400">
            {isEn
              ? "Choose natural & polite responses with native 2-speaker dialog audio (+30 XP)"
              : "Pilih respons paling tepat & sopan dengan audio dialog 2 pembicara (+30 XP)"}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {scenarios.map((sc) => {
            const done = completedIds.has(sc.id);
            const locked = isProgramLevelLocked(
              program,
              sc.level,
              unlockedJlptTiers,
              unlockedHskTiers
            );
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(sc.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition ${
                  activeScenario.id === sc.id
                    ? `${accentBg} text-zinc-950 border-transparent`
                    : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:border-zinc-600"
                }`}
              >
                {locked && <Lock className="w-3 h-3 text-amber-400" />}
                {done && <CheckCircle2 className="w-3.5 h-3.5" />}
                <span>{isEn ? sc.titleEn : sc.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {isScenarioLocked ? (
        <div className="bg-zinc-900 border border-amber-500/40 rounded-2xl p-8 text-center space-y-2">
          <Lock className="w-7 h-7 text-amber-400 mx-auto" />
          <p className="text-sm font-semibold text-amber-200">
            {isEn
              ? `Scenario ${activeScenario.level} unlocks after passing the previous JLPT tier.`
              : `Skenario level ${activeScenario.level} terbuka setelah lulus tier JLPT sebelumnya.`}
          </p>
        </div>
      ) : (
        <div className={`bg-zinc-900 border ${accentBorder} rounded-2xl p-6 space-y-5`}>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                  {activeScenario.level}
                </span>
                <span className="text-sm font-bold text-zinc-100">{activeScenario.titleTarget}</span>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                {isEn ? activeScenario.settingEn : activeScenario.setting}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-[11px] font-mono text-zinc-400">
                  {isEn ? "Politeness Score" : "Skor Kesopanan"}
                </p>
                <p className={`text-sm font-mono font-bold ${politenessScore >= 80 ? "text-emerald-400" : politenessScore >= 55 ? "text-amber-300" : "text-rose-400"}`}>
                  {politenessScore}/100
                </p>
              </div>
              <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300">
                {Math.min(stepIdx + 1, totalSteps)} / {totalSteps}
              </span>
            </div>
          </div>

          {!isFinished ? (
            <>
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-zinc-400">
                    {isEn ? currentStep.speakerRoleEn : currentStep.speakerRole}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSpeak(currentStep.target, program)}
                    className="px-2.5 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-xs text-zinc-200 flex items-center gap-1"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    {isEn ? "Listen" : "Dengar"}
                  </button>
                </div>
                <p className="text-lg font-bold text-zinc-100 leading-relaxed">{currentStep.target}</p>
                <p className="text-xs font-mono text-zinc-400">{currentStep.reading}</p>
                <p className="text-xs text-zinc-300">
                  “{isEn ? currentStep.meaningEn : currentStep.meaning}”
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  {isEn ? "Choose your response:" : "Pilih respons Anda:"}
                </p>
                {currentStep.options.map((opt, i) => {
                  const chosen = pickedOption?.label === opt.label;
                  return (
                    <button
                      key={`${activeScenario.id}-${stepIdx}-${i}`}
                      type="button"
                      disabled={Boolean(pickedOption)}
                      onClick={() => handleChooseOption(opt)}
                      className={`w-full text-left p-4 rounded-xl border transition space-y-1 ${
                        chosen
                          ? opt.politenessDelta >= 10
                            ? "bg-emerald-950/35 border-emerald-500/60 text-emerald-100"
                            : opt.politenessDelta >= 0
                            ? "bg-amber-950/30 border-amber-500/50 text-amber-100"
                            : "bg-rose-950/35 border-rose-500/60 text-rose-100"
                          : pickedOption
                          ? "bg-zinc-950/40 border-zinc-800/70 text-zinc-500"
                          : "bg-zinc-950 border-zinc-800 hover:border-zinc-600 text-zinc-200"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-300">
                          {isEn ? opt.labelEn : opt.label}
                        </span>
                        {chosen && (
                          <span className="text-[11px] font-mono font-bold">
                            {opt.politenessDelta >= 0 ? `+${opt.politenessDelta}` : opt.politenessDelta}
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-semibold">{opt.target}</p>
                      <p className="text-xs font-mono opacity-80">{opt.reading}</p>
                    </button>
                  );
                })}
              </div>

              {pickedOption && (
                <div className="bg-zinc-950 border border-zinc-700/80 rounded-2xl p-4 space-y-3 animate-fadeIn">
                  <div className="text-xs text-zinc-200 leading-relaxed">
                    <strong className={pickedOption.politenessDelta >= 10 ? "text-emerald-400" : "text-amber-300"}>
                      {isEn ? "Coach Feedback:" : "Catatan Etika:"}
                    </strong>{" "}
                    {isEn ? pickedOption.feedbackEn : pickedOption.feedback}
                  </div>
                  <div className="border-t border-zinc-800 pt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-mono text-zinc-400">
                        {isEn ? "Partner Reply:" : "Balasan Lawan Bicara:"}
                      </p>
                      <p className="text-sm font-semibold text-zinc-100">{pickedOption.replyTarget}</p>
                      <p className="text-xs text-zinc-400">
                        {pickedOption.replyReading} — “{isEn ? pickedOption.replyMeaningEn : pickedOption.replyMeaning}”
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className={`px-4 py-2 rounded-xl text-xs font-bold ${accentBg} text-zinc-950 hover:opacity-90`}
                    >
                      {stepIdx + 1 >= totalSteps
                        ? isEn
                          ? "Finish Scenario (+30 XP)"
                          : "Selesaikan Skenario (+30 XP)"
                        : isEn
                        ? "Next Turn →"
                        : "Giliran Berikutnya →"}
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-6 space-y-4">
              <Sparkles className="w-8 h-8 text-emerald-400 mx-auto" />
              <div>
                <h4 className="text-lg font-bold text-zinc-100">
                  {isEn ? "Roleplay Completed!" : "Simulasi Percakapan Selesai!"}
                </h4>
                <p className="text-xs text-zinc-400 mt-1">
                  {isEn
                    ? `Final politeness score: ${politenessScore}/100 (+30 XP earned)`
                    : `Skor kesopanan akhir: ${politenessScore}/100 (+30 XP diraih)`}
                </p>
              </div>
              <button
                type="button"
                onClick={handleRestart}
                className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-zinc-200 inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {isEn ? "Practice Again" : "Latih Ulang"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
