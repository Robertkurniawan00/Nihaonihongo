import type { ProgramType } from "../data/curriculumData.ts";
import type { AppLang } from "../i18n/translations.ts";

export interface ShadowingCheckResult {
  supported: boolean;
  transcript: string;
  score: number;
  feedback: string;
}

export function sanitizeSpeechText(raw: string): string {
  if (!raw) return "";
  const cleaned = raw
    .replace(/[🔊🎙️💡⚠️⭐🔥💬⚡⚔️]/g, " ")
    .replace(/【[^】]*】/g, " ")
    .replace(/[＿_]{2,}/g, ", ")
    .replace(/\r?\n+/g, "。 ")
    .replace(/。{2,}/g, "。")
    .replace(/\s{2,}/g, " ")
    .trim();
  if (!cleaned || /^[,.\s。、]+$/.test(cleaned)) return "";
  return cleaned;
}

export function computeShadowingSimilarity(expected: string, actual: string): number {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFKC")
      .replace(/[\s。、,.!?！？「」『』（）()]/g, "");
  const a = norm(expected);
  const b = norm(actual);
  if (!a || !b) return 0;
  if (a === b) return 100;

  let matches = 0;
  const remaining = a.split("");
  for (const ch of b) {
    const idx = remaining.indexOf(ch);
    if (idx !== -1) {
      matches += 1;
      remaining.splice(idx, 1);
    }
  }
  return Math.min(98, Math.max(15, Math.round((matches / Math.max(a.length, b.length)) * 100)));
}

export function normalizeReadingForDictation(raw: string): string {
  return raw
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\u3040-\u30ff\u4e00-\u9fff]/g, "");
}

/**
 * Deterministic dictation matcher: avoids substring-farming false positives
 * (e.g. matching "des" inside a full sentence) while supporting "/" separated variants.
 */
export function isDictationMatch(
  userInput: string,
  targetReading: string,
  targetCharacter: string
): boolean {
  const userNorm = normalizeReadingForDictation(userInput);
  if (!userNorm) return false;

  const charNorm = normalizeReadingForDictation(targetCharacter);
  if (charNorm && userNorm === charNorm) return true;

  const variants = targetReading
    .split(/[\/|,;]/)
    .map((part) => normalizeReadingForDictation(part))
    .filter(Boolean);

  return variants.some((v) => v === userNorm) || normalizeReadingForDictation(targetReading) === userNorm;
}

let activeAudioEl: HTMLAudioElement | null = null;
let speechTimerId: number | null = null;
let activeTtsController: AbortController | null = null;
let playbackGeneration = 0;
const ttsBlobCache = new Map<string, string>();

export function stopAllSpeech(): void {
  playbackGeneration += 1;
  if (activeTtsController) {
    activeTtsController.abort();
    activeTtsController = null;
  }
  if (speechTimerId !== null && typeof window !== "undefined") {
    window.clearTimeout(speechTimerId);
    speechTimerId = null;
  }
  if (activeAudioEl) {
    try {
      activeAudioEl.onplay = null;
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export async function speakWithFallback(opts: {
  text: string;
  program: ProgramType;
  rate: number;
  goServiceOnline?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}): Promise<void> {
  const cleaned = sanitizeSpeechText(opts.text);
  if (!cleaned || typeof window === "undefined") {
    opts.onEnd?.();
    return;
  }

  stopAllSpeech();
  const myGen = playbackGeneration;

  const tl = opts.program === "JLPT" ? "ja" : "zh-CN";
  const cacheKey = `${tl}|${cleaned}`;

  if (opts.goServiceOnline) {
    try {
      let blobUrl = ttsBlobCache.get(cacheKey);
      if (!blobUrl) {
        const controller = new AbortController();
        activeTtsController = controller;
        const timeout = window.setTimeout(() => controller.abort(), 3500);
        try {
          const res = await fetch(
            `http://localhost:8080/api/tts?tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(cleaned)}`,
            { signal: controller.signal }
          );
          if (res.ok) {
            const blob = await res.blob();
            if (blob.size > 128) {
              blobUrl = URL.createObjectURL(blob);
              if (ttsBlobCache.size >= 64) {
                const firstKey = ttsBlobCache.keys().next().value;
                if (firstKey) {
                  const oldUrl = ttsBlobCache.get(firstKey);
                  if (oldUrl) URL.revokeObjectURL(oldUrl);
                  ttsBlobCache.delete(firstKey);
                }
              }
              ttsBlobCache.set(cacheKey, blobUrl);
            }
          }
        } finally {
          window.clearTimeout(timeout);
          if (activeTtsController === controller) {
            activeTtsController = null;
          }
        }
      }

      if (myGen !== playbackGeneration) return;

      if (blobUrl) {
        const audio = new Audio(blobUrl);
        audio.playbackRate = Math.max(0.65, Math.min(1.35, opts.rate));
        activeAudioEl = audio;
        audio.onplay = () => {
          if (myGen === playbackGeneration) opts.onStart?.();
        };
        audio.onended = () => {
          if (activeAudioEl === audio) activeAudioEl = null;
          if (myGen === playbackGeneration) opts.onEnd?.();
        };
        audio.onerror = () => {
          if (activeAudioEl === audio) activeAudioEl = null;
          if (myGen === playbackGeneration) opts.onError?.();
        };
        await audio.play();
        return;
      }
    } catch {
      if (myGen !== playbackGeneration) return;
      // Fall back to Web Speech Synthesis cleanly
    }
  }

  if (myGen !== playbackGeneration) return;

  if (!("speechSynthesis" in window)) {
    opts.onEnd?.();
    return;
  }

  const targetLang = opts.program === "JLPT" ? "ja-JP" : "zh-CN";
  const prefix = opts.program === "JLPT" ? "ja" : "zh";

  // Chrome/Edge require a brief delay after speechSynthesis.cancel() to avoid dropped utterances
  speechTimerId = window.setTimeout(() => {
    speechTimerId = null;
    if (myGen !== playbackGeneration) return;
    try {
      const synth = window.speechSynthesis;
      const voices = synth.getVoices();
      const matched =
        voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(prefix));

      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = matched?.lang || targetLang;
      if (matched) utterance.voice = matched;
      utterance.rate = opts.rate;
      utterance.onstart = () => {
        if (myGen === playbackGeneration) opts.onStart?.();
      };
      utterance.onend = () => {
        if (myGen === playbackGeneration) opts.onEnd?.();
      };
      utterance.onerror = () => {
        if (myGen === playbackGeneration) opts.onError?.();
      };
      synth.speak(utterance);
    } catch {
      opts.onError?.();
    }
  }, 45);
}

export async function runShadowingCheck(
  expectedText: string,
  program: ProgramType,
  uiLang: AppLang
): Promise<ShadowingCheckResult> {
  if (typeof window === "undefined") {
    return {
      supported: false,
      transcript: "",
      score: 0,
      feedback: uiLang === "en" ? "Speech recognition is unavailable." : "Pengenalan suara tidak tersedia.",
    };
  }

  const win = window as unknown as {
    SpeechRecognition?: new () => {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
      onerror: (() => void) | null;
      start: () => void;
      stop: () => void;
    };
    webkitSpeechRecognition?: new () => {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
      onerror: (() => void) | null;
      start: () => void;
      stop: () => void;
    };
  };

  const Rec = win.SpeechRecognition || win.webkitSpeechRecognition;
  if (!Rec) {
    return {
      supported: false,
      transcript: "",
      score: 0,
      feedback:
        uiLang === "en"
          ? "Web SpeechRecognition is unavailable in this browser/WebView. Use the mic recorder above to compare your pronunciation."
          : "SpeechRecognition tidak tersedia di browser/WebView ini. Gunakan perekam mikrofon di sebelah kiri untuk mengecek pelafalan.",
    };
  }

  return new Promise<ShadowingCheckResult>((resolve) => {
    let settled = false;
    const rec = new Rec();
    rec.lang = program === "JLPT" ? "ja-JP" : "zh-CN";
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      try {
        rec.stop();
      } catch {
        // ignore
      }
      resolve({
        supported: true,
        transcript: "",
        score: 0,
        feedback:
          uiLang === "en"
            ? "No speech detected within 4s. Speak closer to the microphone and try again."
            : "Tidak ada suara terdeteksi dalam 4 detik. Dekatkan mikrofon lalu coba lagi.",
      });
    }, 4200);

    rec.onresult = (ev) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      const spoken = String(ev.results?.[0]?.[0]?.transcript || "").trim();
      const score = computeShadowingSimilarity(expectedText, spoken);
      const feedback =
        uiLang === "en"
          ? score >= 80
            ? `Clear match (${score}%): "${spoken}"`
            : score >= 45
            ? `Close (${score}%): heard "${spoken}"`
            : `Try 0.75x speed (${score}%): heard "${spoken}"`
          : score >= 80
          ? `Sangat Jelas (${score}%): "${spoken}"`
          : score >= 45
          ? `Cukup mirip (${score}%): terdengar "${spoken}"`
          : `Coba pelankan ke 0.75x (${score}%): terdengar "${spoken}"`;
      resolve({ supported: true, transcript: spoken, score, feedback });
    };

    rec.onerror = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve({
        supported: false,
        transcript: "",
        score: 0,
        feedback:
          uiLang === "en"
            ? "Microphone recognition permission denied or unavailable."
            : "Izin mikrofon ditolak atau pengenalan suara tidak tersedia.",
      });
    };

    try {
      rec.start();
    } catch {
      settled = true;
      window.clearTimeout(timer);
      resolve({
        supported: false,
        transcript: "",
        score: 0,
        feedback:
          uiLang === "en"
            ? "Could not start voice recognition."
            : "Gagal memulai pengenalan suara.",
      });
    }
  });
}
