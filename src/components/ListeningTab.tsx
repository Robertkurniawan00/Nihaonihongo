import { useState, useMemo, useRef, useEffect } from "react";
import {
  Volume2,
  Square,
  Eye,
  EyeOff,
  RefreshCw,
  Mic,
  Play,
  Headphones,
  CheckCircle2,
  XCircle,
  Download,
} from "lucide-react";
import { ProgramType } from "../data/curriculumData";
import {
  LISTENING_AUDIO_TRACKS,
  MINIMAL_PAIR_DRILLS,
  VocabularyItem,
} from "../data/listeningData";
import { useI18n } from "../i18n/I18nContext";
import {
  getVoiceAvailability,
  getVoicesForProgram,
  isDictationMatch,
  runShadowingCheck,
  type ShadowingCheckResult,
} from "../utils/pronunciation";
import { playPentatonicSuccess, playSoftError } from "../utils/sound";

interface ListeningTabProps {
  program: ProgramType;
  accentBg: string;
  accentBorder: string;
  playingAudioId: string | null;
  speechRate: number;
  onChangeSpeechRate: (rate: number) => void;
  onTogglePlay: (track: VocabularyItem) => void;
  goServiceStatus: "unknown" | "online" | "offline";
  onCheckGoService: () => void;
  preferredVoiceUri?: string;
  onChangePreferredVoiceUri?: (uri: string) => void;
  onAwardXp: (amount: number) => void;
}

export default function ListeningTab({
  program,
  accentBg,
  accentBorder,
  playingAudioId,
  speechRate,
  onChangeSpeechRate,
  onTogglePlay,
  goServiceStatus,
  onCheckGoService,
  preferredVoiceUri = "",
  onChangePreferredVoiceUri,
  onAwardXp,
}: ListeningTabProps) {
  const { t, lang } = useI18n();
  const [blindMode, setBlindMode] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [levelFilter, setLevelFilter] = useState<string>("ALL");

  // Shadowing Voice Recorder state
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [recSeconds, setRecSeconds] = useState<number>(0);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const unmountedRef = useRef<boolean>(false);
  const [availableVoices, setAvailableVoices] = useState<
    Array<{ name: string; voiceURI: string; lang: string }>
  >([]);

  useEffect(() => {
    const syncVoices = () => setAvailableVoices(getVoicesForProgram(program));
    syncVoices();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.addEventListener?.("voiceschanged", syncVoices);
      return () => {
        window.speechSynthesis.removeEventListener?.("voiceschanged", syncVoices);
      };
    }
    return undefined;
  }, [program]);

  useEffect(() => {
    if (!isRecording) {
      setRecSeconds(0);
      return;
    }
    const id = window.setInterval(() => setRecSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [isRecording]);

  // Dictation Quiz state
  const [dictationIdx, setDictationIdx] = useState<number>(0);
  const [dictationInput, setDictationInput] = useState<string>("");
  const [dictationResult, setDictationResult] = useState<"idle" | "correct" | "wrong">("idle");
  const [dictationReplacedNote, setDictationReplacedNote] = useState<string | null>(null);
  const [failedDictationIds, setFailedDictationIds] = useState<string[]>([]);
  const [dictationAwardedIds, setDictationAwardedIds] = useState<Record<string, boolean>>({});

  // Speech recognition shadowing score state
  const [speechCheckBusy, setSpeechCheckBusy] = useState<boolean>(false);
  const [speechCheckResult, setSpeechCheckResult] = useState<ShadowingCheckResult | null>(null);

  // Minimal Pair Quiz state (Japanese Pitch Accent / Mandarin 4 Tones)
  const minimalPairs = useMemo(
    () => MINIMAL_PAIR_DRILLS.filter((m) => m.program === program),
    [program]
  );
  const [mpIdx, setMpIdx] = useState<number>(0);
  const [mpChosen, setMpChosen] = useState<number | null>(null);
  const activePair = minimalPairs[mpIdx % Math.max(1, minimalPairs.length)];

  useEffect(() => {
    unmountedRef.current = false;
    return () => {
      unmountedRef.current = true;
      if (recordedUrl) {
        URL.revokeObjectURL(recordedUrl);
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
        mediaRecorderRef.current.stop();
      }
    };
  }, [recordedUrl]);

  const [remoteTracks, setRemoteTracks] = useState<VocabularyItem[]>([]);

  useEffect(() => {
    if (goServiceStatus !== "online") {
      setRemoteTracks([]);
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    fetch(`http://localhost:8080/api/shadowing/${program.toLowerCase()}/all`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : []))
      .then(
        (
          clips: Array<{
            id: string;
            program: ProgramType;
            level: string;
            text: string;
            reading: string;
            meaning: string;
            file_url?: string;
          }>
        ) => {
          if (cancelled || !Array.isArray(clips)) return;
          const mapped: VocabularyItem[] = clips
            .filter((c) => c && c.id && c.text)
            .map((c) => ({
              id: `go-${c.id}`,
              program: c.program || program,
              level: c.level || (program === "JLPT" ? "N5" : "HSK1"),
              character: c.text,
              reading: c.reading || "-",
              meaning: c.meaning || "-",
              audioText: c.text,
              fileUrl: c.file_url || undefined,
            }));
          setRemoteTracks(mapped);
        }
      )
      .catch(() => {
        if (!cancelled) setRemoteTracks([]);
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [goServiceStatus, program]);

  const programTracks = useMemo(() => {
    const base = LISTENING_AUDIO_TRACKS.filter((t) => t.program === program);
    const seenTexts = new Set(base.map((t) => t.character));
    const extras = remoteTracks.filter((t) => !seenTexts.has(t.character));
    return [...base, ...extras];
  }, [program, remoteTracks]);

  const levels = useMemo(
    () => Array.from(new Set(programTracks.map((t) => t.level))),
    [programTracks]
  );

  const visibleTracks = useMemo(
    () => programTracks.filter((t) => levelFilter === "ALL" || t.level === levelFilter),
    [programTracks, levelFilter]
  );

  const dictationTrack = programTracks[dictationIdx % Math.max(1, programTracks.length)];

  const handleToggleRecord = async () => {
    setMicError(null);
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicError(
        lang === "en"
          ? "Browser/WebView does not support microphone recording (MediaRecorder)."
          : "Browser/WebView tidak mendukung perekaman mikrofon (MediaRecorder)."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (unmountedRef.current) {
        stream.getTracks().forEach((tr) => tr.stop());
        return;
      }
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const nextUrl = URL.createObjectURL(blob);
        if (unmountedRef.current) {
          URL.revokeObjectURL(nextUrl);
          return;
        }
        setRecordedUrl((prevUrl) => {
          if (prevUrl) URL.revokeObjectURL(prevUrl);
          return nextUrl;
        });
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setMicError(
        lang === "en"
          ? "Microphone permission denied or no audio input device found."
          : "Izin mikrofon ditolak atau perangkat audio tidak ditemukan."
      );
    }
  };

  const handleCheckDictation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dictationTrack || !dictationInput.trim()) return;

    if (isDictationMatch(dictationInput, dictationTrack.reading, dictationTrack.character)) {
      setDictationResult("correct");
      setDictationReplacedNote(null);
      playPentatonicSuccess();
      if (!dictationAwardedIds[dictationTrack.id]) {
        setDictationAwardedIds((prev) => ({ ...prev, [dictationTrack.id]: true }));
        onAwardXp(15);
      }
      return;
    }
    playSoftError();
    const missed = dictationTrack;
    const nextFailed = Array.from(new Set([...failedDictationIds, missed.id]));
    setFailedDictationIds(nextFailed);
    const failedSet = new Set(nextFailed);
    // Immediately replace the failed prompt with a completely different track
    const freshIndices = programTracks
      .map((tr, i) => ({ tr, i }))
      .filter(({ tr }) => tr.id !== missed.id && !failedSet.has(tr.id));
    const fallbackIndices = programTracks
      .map((tr, i) => ({ tr, i }))
      .filter(({ tr }) => tr.id !== missed.id);
    const choices = freshIndices.length > 0 ? freshIndices : fallbackIndices;
    if (choices.length > 0) {
      setDictationIdx(choices[0].i);
    }
    setDictationInput("");
    setSpeechCheckResult(null);
    setDictationResult("wrong");
    setDictationReplacedNote(
      lang === "en"
        ? `Previous was ${missed.character} (${missed.reading}) — switched to a new prompt.`
        : `Sebelumnya: ${missed.character} (${missed.reading}) — otomatis diganti soal baru.`
    );
  };

  const voiceStatus = getVoiceAvailability(program);

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">
            {t("listeningTitle")} ({program})
          </h2>
          <div className="flex flex-wrap items-center gap-2 mt-0.5">
            <p className="text-xs ink-2">{t("listeningSubtitle")}</p>
            <span
              className={`text-[11px] font-mono px-2 py-0.5 rounded-full border ${
                goServiceStatus === "online" || voiceStatus === "available"
                  ? "bg-emerald-950/40 border-emerald-700/50 text-emerald-300"
                  : "bg-amber-950/40 border-amber-700/50 text-amber-300"
              }`}
            >
              {goServiceStatus === "online"
                ? lang === "en"
                  ? "Neural Audio (:8080)"
                  : "Audio Neural (:8080)"
                : voiceStatus === "available"
                ? lang === "en"
                  ? "OS Native Voice Ready"
                  : "Suara Native OS Siap"
                : lang === "en"
                ? "Install OS Voice Pack or Start :8080"
                : "Suara OS Belum Ada / Nyalakan :8080"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 bg-panel border b-hairline px-3 py-1.5 rounded-xl">
            <span className="text-xs ink-2 font-mono">{t("listeningSpeedLabel")}</span>
            {[0.65, 0.75, 1.0, 1.25].map((rate) => (
              <button
                key={rate}
                type="button"
                onClick={() => onChangeSpeechRate(rate)}
                title={rate === 0.65 ? (lang === "en" ? "Slow Clear Articulation" : "Pelafalan Lambat Jelas") : undefined}
                className={`px-2 py-1 rounded text-xs font-mono ${
                  speechRate === rate
                    ? `${accentBg} text-[#0C0D10] font-bold`
                    : "ink-2 hover:ink"
                }`}
              >
                {rate}x
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setBlindMode((b) => !b);
              setRevealedIds({});
            }}
            className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition ${
              blindMode
                ? "bg-amber-950/60 border-amber-700/60 text-amber-300"
                : "bg-panel b-hairline ink-2 hover:b-strong"
            }`}
          >
            {blindMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {blindMode ? t("listeningBlindOn") : t("listeningBlindOff")}
          </button>
        </div>
      </div>

      {/* Shadowing Recorder & Dictation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Voice Recorder */}
        <div className={`bg-panel border ${accentBorder} rounded-md p-5 space-y-3`}>
          <h3 className="text-sm font-bold flex items-center gap-2">
            <Mic className="w-4 h-4 text-rose-400" />{" "}
            {lang === "en" ? "Self Shadowing Voice Recorder" : "Perekam Shadowing Mandiri"}
          </h3>
          <p className="text-xs ink-2">
            {lang === "en"
              ? "Record your voice repeating the native audio, then play it back to verify pitch and tones."
              : "Rekam suara Anda saat menirukan audio, lalu putar kembali untuk mengecek intonasi/nada."}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleToggleRecord}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                isRecording
                  ? "bg-rose-600 text-white animate-pulse"
                  : `${accentBg} text-[#0C0D10] hover:opacity-90`
              }`}
            >
              {isRecording ? <Square className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              {isRecording
                ? `${lang === "en" ? "Stop" : "Stop"} (${String(Math.floor(recSeconds / 60)).padStart(2, "0")}:${String(recSeconds % 60).padStart(2, "0")})`
                : lang === "en"
                ? "Start Recording"
                : "Mulai Rekam"}
            </button>

            {recordedUrl && (
              <div className="flex items-center gap-2">
                <audio controls src={recordedUrl} className="h-8 max-w-[200px]" />
                <a
                  href={recordedUrl}
                  download={`nihaonihongo_shadowing_${program.toLowerCase()}.webm`}
                  className="p-2 rounded-xl bg-surface hover-surface ink transition"
                  title={lang === "en" ? "Download voice recording (.webm)" : "Unduh rekaman suara (.webm)"}
                >
                  <Download className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
          {micError && <p className="text-[11px] text-rose-400">{micError}</p>}
          {onChangePreferredVoiceUri && availableVoices.length > 0 && (
            <div className="pt-2 border-t b-hairline flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono ink-2">
                {lang === "en" ? "TTS Voice:" : "Suara TTS:"}
              </span>
              <select
                value={preferredVoiceUri}
                onChange={(e) => onChangePreferredVoiceUri(e.target.value)}
                className="flex-1 min-w-0 bg-canvas border b-hairline rounded-lg px-2 py-1 text-[11px] ink focus:outline-none focus:b-strong"
              >
                <option value="">{lang === "en" ? "Auto Default" : "Otomatis Default"}</option>
                {availableVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Dictation Quiz */}
        {dictationTrack && (
          <div className="bg-panel border b-hairline rounded-md p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Headphones className="w-4 h-4 text-amber-400" />{" "}
                {lang === "en" ? "Quick Dictation" : "Dikte Kilat"} ({dictationTrack.level})
              </h3>
              <button
                type="button"
                onClick={() => {
                  setDictationIdx((i) => (i + 1) % programTracks.length);
                  setDictationInput("");
                  setDictationResult("idle");
                  setSpeechCheckResult(null);
                }}
                className="text-[11px] ink-2 hover:ink underline"
              >
                {lang === "en" ? "Next Prompt" : "Ganti Soal"}
              </button>
            </div>

            <form onSubmit={handleCheckDictation} className="space-y-2">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onTogglePlay({ ...dictationTrack, audioText: dictationTrack.character })}
                  className="px-3 py-2 rounded-xl bg-surface hover-surface text-xs font-semibold flex items-center gap-1.5 shrink-0"
                >
                  <Play className="w-3.5 h-3.5" /> {lang === "en" ? "Play" : "Putar Kata"}
                </button>
                <input
                  type="text"
                  value={dictationInput}
                  onChange={(e) => {
                    setDictationInput(e.target.value);
                    setDictationResult("idle");
                  }}
                  placeholder={
                    program === "JLPT"
                      ? lang === "en"
                        ? "Type romaji or kana..."
                        : "Ketik romaji / kana..."
                      : lang === "en"
                      ? "Type pinyin or hanzi..."
                      : "Ketik pinyin / hanzi..."
                  }
                  className="flex-1 min-w-0 bg-canvas border b-hairline rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:b-strong"
                />
                <button
                  type="submit"
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold ${accentBg} text-[#0C0D10]`}
                >
                  {lang === "en" ? "Check" : "Cek"}
                </button>
              </div>
              {dictationResult === "correct" && (
                <p className="text-xs text-emerald-400 flex items-center gap-1 animate-scalePop">
                  <CheckCircle2 className="w-3.5 h-3.5" />{" "}
                  {lang === "en" ? "Correct!" : "Tepat!"} {dictationTrack.character} ({dictationTrack.reading}) +15 XP
                </p>
              )}
              {dictationResult === "wrong" && (
                <p className="text-xs text-rose-400 flex items-center gap-1 animate-shake">
                  <XCircle className="w-3.5 h-3.5 shrink-0" />{" "}
                  {dictationReplacedNote ||
                    `${lang === "en" ? "Answer:" : "Jawaban:"} ${dictationTrack.reading} (${dictationTrack.character})`}
                </p>
              )}
            </form>

            <div className="pt-2 border-t b-hairline space-y-2">
              <button
                type="button"
                disabled={speechCheckBusy}
                onClick={async () => {
                  setSpeechCheckBusy(true);
                  const res = await runShadowingCheck(dictationTrack.character, program, lang);
                  setSpeechCheckResult(res);
                  setSpeechCheckBusy(false);
                  if (res.score >= 80) {
                    playPentatonicSuccess();
                    onAwardXp(15);
                  }
                }}
                className="w-full py-1.5 px-3 rounded-xl bg-canvas border b-strong hover:b-strong text-xs font-semibold ink flex items-center justify-center gap-1.5 transition"
              >
                <Mic className="w-3.5 h-3.5 text-emerald-400" />
                {speechCheckBusy
                  ? lang === "en"
                    ? "Listening (4s)..."
                    : "Mendengarkan (4 dtk)..."
                  : lang === "en"
                  ? "Live Speech Pronunciation Check"
                  : "Cek Pelafalan Suara Langsung"}
              </button>
              {speechCheckResult && (
                <p
                  className={`text-[11px] px-2.5 py-1.5 rounded-lg border ${
                    speechCheckResult.score >= 80
                      ? "bg-emerald-950/40 border-emerald-700/50 text-emerald-300"
                      : "bg-canvas b-hairline ink-2"
                  }`}
                >
                  {speechCheckResult.feedback}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Pitch Accent (JLPT) / Tone Contrast (HSK) Minimal Pair Trainer */}
      {activePair && (
        <div className="bg-panel border b-hairline rounded-md p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-amber-400">
                {program === "JLPT"
                  ? lang === "en"
                    ? "JLPT Pitch Accent Contrast"
                    : "Latihan Pitch Accent JLPT"
                  : lang === "en"
                  ? "Mandarin 4-Tone Contrast"
                  : "Latihan Pembeda 4 Nada Mandarin"}{" "}
                • {activePair.level}
              </span>
              <h3 className="text-sm font-bold mt-0.5">
                {lang === "en" ? activePair.promptEn : activePair.promptId}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onTogglePlay({
                    id: activePair.id,
                    program: activePair.program,
                    level: activePair.level,
                    character: activePair.targetText,
                    reading: "",
                    meaning: "",
                    audioText: activePair.targetText,
                  })
                }
                className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${accentBg} text-[#0C0D10] hover:opacity-90`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                {lang === "en" ? "Play Target" : "Putar Target"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMpIdx((i) => (i + 1) % minimalPairs.length);
                  setMpChosen(null);
                }}
                className="text-[11px] ink-2 hover:ink underline"
              >
                {lang === "en" ? "Next Pair" : "Soal Lain"}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {activePair.options.map((opt, idx) => {
              const selected = mpChosen === idx;
              const isCorrect = idx === activePair.correctIndex;
              let cls = "bg-canvas b-hairline ink-2 hover:b-strong";
              if (mpChosen !== null) {
                if (isCorrect) cls = "bg-emerald-950/40 border-emerald-500/60 text-emerald-200";
                else if (selected) cls = "bg-rose-950/40 border-rose-500/60 text-rose-200";
                else cls = "bg-canvas b-hairline ink-3";
              }
              return (
                <button
                  key={`${activePair.id}-${opt.text}`}
                  type="button"
                  disabled={mpChosen !== null}
                  onClick={() => {
                    setMpChosen(idx);
                    if (idx === activePair.correctIndex) {
                      playPentatonicSuccess();
                      onAwardXp(15);
                    } else {
                      playSoftError();
                    }
                  }}
                  className={`p-3 rounded-xl border text-left transition ${cls}`}
                >
                  <div className="font-bold text-sm">{opt.text}</div>
                  <div className="text-[11px] font-mono text-amber-400 mt-0.5">{opt.reading}</div>
                  <div className="text-xs ink-2 mt-0.5">
                    {lang === "en" ? opt.labelEn : opt.labelId}
                  </div>
                </button>
              );
            })}
          </div>

          {mpChosen !== null && (
            <p className="text-xs ink-2 bg-canvas border b-hairline rounded-xl px-3.5 py-2.5">
              {lang === "en" ? activePair.noteEn : activePair.noteId}
            </p>
          )}
        </div>
      )}

      {/* Filter & Go Audio Service Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-panel border b-hairline rounded-md px-4 py-2.5">
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => setLevelFilter("ALL")}
            className={`px-2.5 py-1 rounded-lg text-xs font-mono ${
              levelFilter === "ALL"
                ? `${accentBg} text-[#0C0D10] font-bold`
                : "ink-2 hover:ink"
            }`}
          >
            {t("listeningAll")}
          </button>
          {levels.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono ${
                levelFilter === lvl
                  ? `${accentBg} text-[#0C0D10] font-bold`
                  : "ink-2 hover:ink"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onCheckGoService}
          className="text-xs font-mono px-2.5 py-1 rounded-lg bg-canvas border b-hairline hover:b-strong ink-2 flex items-center gap-1.5"
        >
          <RefreshCw className="w-3 h-3" />
          Go Service:{" "}
          <span
            className={
              goServiceStatus === "online"
                ? "text-emerald-400"
                : goServiceStatus === "offline"
                ? "ink-3"
                : "text-amber-400"
            }
          >
            {goServiceStatus === "online"
              ? t("listeningGoOnline")
              : goServiceStatus === "offline"
              ? t("listeningGoStandby")
              : t("listeningGoUnknown")}
          </span>
        </button>
      </div>

      <div className="space-y-3">
        {visibleTracks.map((track) => {
          const isPlaying = playingAudioId === track.id;
          const isHidden = blindMode && !revealedIds[track.id];

          return (
            <div
              key={track.id}
              className="bg-panel border b-hairline hover:b-strong rounded-md p-5 flex flex-wrap items-center justify-between gap-4 transition animate-slideUp"
            >
              <div className="space-y-1 flex-1 min-w-[220px]">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-surface ink-2">
                    {track.level}
                  </span>
                  <span className="text-sm font-bold">
                    {isHidden ? `•••••••••••• (${t("listeningHiddenHint")})` : track.character}
                  </span>
                </div>

                {!isHidden ? (
                  <>
                    <p className="text-xs font-mono text-amber-400">{track.reading}</p>
                    <p className="text-xs ink-2">{track.audioText}</p>
                    <p className="text-xs ink-2">
                      {t("listeningMeaningLabel")}:{" "}
                      {lang === "en" && track.meaningEn ? track.meaningEn : track.meaning}
                    </p>
                    {track.fileUrl && (
                      <audio controls src={track.fileUrl} className="h-8 mt-1.5 max-w-full" />
                    )}
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedIds((prev) => ({ ...prev, [track.id]: true }))
                    }
                    className="text-xs text-amber-400 hover:underline mt-1"
                  >
                    {t("listeningReveal")}
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => onTogglePlay(track)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs transition ${
                  isPlaying
                    ? "bg-rose-600 text-white animate-pulse"
                    : `${accentBg} text-[#0C0D10] hover:opacity-90`
                }`}
              >
                {isPlaying ? <Square className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                {isPlaying ? t("listeningStop") : t("listeningPlay")}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
