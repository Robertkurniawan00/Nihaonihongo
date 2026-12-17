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

export type VoiceAvailability = "available" | "missing" | "loading" | "unsupported";

const SPEAKER_LABELS_PATTERN =
  "A:|B:|男の人:|女の人:|先生:|山田:|客:|店員:|役員:|広報部長:|社長:|企画部長:|上司:|佐藤:|部下:|採用責任者:|经理:|前台:|学生:|甲:|乙:";

const SPEAKER_PREFIX_RE = new RegExp(`(?:^|[\\s\\n|])(${SPEAKER_LABELS_PATTERN})`, "g");
const SPEAKER_SPLIT_RE = new RegExp(`(?=(?:${SPEAKER_LABELS_PATTERN}))`, "g");
const SPEAKER_STRIP_RE = new RegExp(`^(${SPEAKER_LABELS_PATTERN})\\s*`, "g");

const SPEAKER_B_RE = /^(B:|女の人:|客:|部下:|採用責任者:|前台:|学生:|乙:)/;

/**
 * Splits long passages along sentence boundaries (max 165 chars) so Go /api/tts
 * never truncates or rejects paragraphs above 240 characters.
 */
export function splitSpeechChunks(text: string, maxLen = 165): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  if (trimmed.length <= maxLen) return [trimmed];

  const rawParts = trimmed.split(/(?<=[。！？.!?])\s*/).filter(Boolean);
  const chunks: string[] = [];
  let buf = "";

  for (const part of rawParts) {
    if (part.length > maxLen) {
      if (buf) {
        chunks.push(buf.trim());
        buf = "";
      }
      for (let i = 0; i < part.length; i += maxLen) {
        const slice = part.slice(i, i + maxLen).trim();
        if (slice) chunks.push(slice);
      }
      continue;
    }

    if ((buf + " " + part).trim().length > maxLen) {
      if (buf) chunks.push(buf.trim());
      buf = part;
    } else {
      buf = buf ? `${buf} ${part}` : part;
    }
  }

  if (buf.trim()) chunks.push(buf.trim());
  return chunks.length > 0 ? chunks : [trimmed.slice(0, maxLen)];
}

let activeAudioEl: HTMLAudioElement | null = null;
let activeWebAudioSource: AudioBufferSourceNode | null = null;
let speechCtx: AudioContext | null = null;
let speechTimerId: number | null = null;
let activeTtsController: AbortController | null = null;
let playbackGeneration = 0;
const ttsBlobCache = new Map<string, string>();
const ttsArrayBufCache = new Map<string, ArrayBuffer>();

/**
 * Revokes cached Blob object URLs and clears in-memory audio buffers (e.g. on local reset).
 */
export function revokeAllSpeechCache(): void {
  for (const url of ttsBlobCache.values()) {
    try {
      URL.revokeObjectURL(url);
    } catch {
      // ignore invalid object URLs in non-browser environments
    }
  }
  ttsBlobCache.clear();
  ttsArrayBufCache.clear();
}

const preferredVoiceUriByProgram: Record<ProgramType, string> = {
  JLPT: "",
  HSK: "",
};

export function setPreferredVoiceURI(program: ProgramType, uri: string): void {
  preferredVoiceUriByProgram[program] = uri;
}

export function getVoicesForProgram(program: ProgramType): Array<{ name: string; voiceURI: string; lang: string }> {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  try {
    const prefix = program === "JLPT" ? "ja" : "zh";
    return window.speechSynthesis
      .getVoices()
      .filter((v) => v.lang.toLowerCase().startsWith(prefix))
      .map((v) => ({ name: v.name, voiceURI: v.voiceURI, lang: v.lang }));
  } catch {
    return [];
  }
}

export function unlockSpeechAudio(): void {
  try {
    if (speechCtx && speechCtx.state === "suspended") {
      void speechCtx.resume().catch(() => {});
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
  } catch {
    // ignore
  }
}

export function getVoiceAvailability(program: ProgramType): VoiceAvailability {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return "unsupported";
  try {
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return "loading";
    const prefix = program === "JLPT" ? "ja" : "zh";
    return voices.some((v) => v.lang.toLowerCase().startsWith(prefix)) ? "available" : "missing";
  } catch {
    return "unsupported";
  }
}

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
  if (activeWebAudioSource) {
    try {
      activeWebAudioSource.stop();
    } catch {
      // ignore
    }
    activeWebAudioSource = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

async function fetchTtsBuffer(
  text: string,
  tl: string,
  gen: number
): Promise<ArrayBuffer | null> {
  const cacheKey = `${tl}|${text}`;
  const cachedBuf = ttsArrayBufCache.get(cacheKey);
  if (cachedBuf) return cachedBuf;

  const controller = new AbortController();
  activeTtsController = controller;
  const timeout = window.setTimeout(() => controller.abort(), 4500);
  try {
    const res = await fetch(
      `http://localhost:8080/api/tts?tl=${encodeURIComponent(tl)}&q=${encodeURIComponent(text)}`,
      { signal: controller.signal }
    );
    if (!res.ok || gen !== playbackGeneration) return null;
    const buf = await res.arrayBuffer();
    if (!buf || buf.byteLength <= 128) return null;

    if (ttsArrayBufCache.size >= 96) {
      const oldestKey = ttsArrayBufCache.keys().next().value;
      if (oldestKey) {
        ttsArrayBufCache.delete(oldestKey);
        const oldUrl = ttsBlobCache.get(oldestKey);
        if (oldUrl) {
          URL.revokeObjectURL(oldUrl);
          ttsBlobCache.delete(oldestKey);
        }
      }
    }
    ttsArrayBufCache.set(cacheKey, buf);
    return buf;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeout);
    if (activeTtsController === controller) {
      activeTtsController = null;
    }
  }
}

async function playBufferViaWebAudio(
  buf: ArrayBuffer,
  rate: number,
  gen: number
): Promise<boolean> {
  try {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return false;
    if (!speechCtx) speechCtx = new AC();
    if (speechCtx.state === "suspended") {
      await speechCtx.resume();
    }
    const decoded = await speechCtx.decodeAudioData(buf);
    if (gen !== playbackGeneration) return false;

    return await new Promise<boolean>((resolve) => {
      if (!speechCtx || gen !== playbackGeneration) {
        resolve(false);
        return;
      }
      const src = speechCtx.createBufferSource();
      src.buffer = decoded;
      src.playbackRate.value = Math.max(0.6, Math.min(1.35, rate));
      src.connect(speechCtx.destination);
      activeWebAudioSource = src;
      src.onended = () => {
        if (activeWebAudioSource === src) activeWebAudioSource = null;
        resolve(true);
      };
      src.start(0);
    });
  } catch {
    return false;
  }
}

async function playServerChunk(
  text: string,
  tl: string,
  rate: number,
  gen: number
): Promise<boolean> {
  const buf = await fetchTtsBuffer(text, tl, gen);
  if (!buf || gen !== playbackGeneration) return false;

  const cacheKey = `${tl}|${text}`;
  let blobUrl = ttsBlobCache.get(cacheKey);
  if (!blobUrl) {
    blobUrl = URL.createObjectURL(new Blob([buf], { type: "audio/mpeg" }));
    ttsBlobCache.set(cacheKey, blobUrl);
  }

  const htmlPlayed = await new Promise<boolean>((resolve) => {
    if (gen !== playbackGeneration) {
      resolve(false);
      return;
    }
    const audio = new Audio(blobUrl);
    audio.playbackRate = Math.max(0.6, Math.min(1.35, rate));
    try {
      (audio as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
    } catch {
      // ignore
    }
    activeAudioEl = audio;
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      if (activeAudioEl === audio) activeAudioEl = null;
      resolve(ok);
    };
    audio.onended = () => finish(true);
    audio.onerror = () => finish(false);
    const p = audio.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => finish(false));
    }
  });

  if (htmlPlayed) return true;
  if (gen !== playbackGeneration) return false;
  return playBufferViaWebAudio(buf.slice(0), rate, gen);
}

function playBrowserSpeechSequence(
  items: Array<{ text: string; rate: number; pitch: number }>,
  program: ProgramType,
  gen: number,
  callbacks: { onStart?: () => void; onEnd?: () => void; onError?: () => void }
): void {
  if (!("speechSynthesis" in window) || items.length === 0) {
    callbacks.onEnd?.();
    return;
  }

  const targetLang = program === "JLPT" ? "ja-JP" : "zh-CN";
  const prefix = program === "JLPT" ? "ja" : "zh";

  // Chrome/Edge require a brief delay after speechSynthesis.cancel() to avoid dropped utterances
  speechTimerId = window.setTimeout(() => {
    speechTimerId = null;
    if (gen !== playbackGeneration) return;

    try {
      const synth = window.speechSynthesis;
      const voices = synth.getVoices();
      const prefUri = preferredVoiceUriByProgram[program];
      const matched =
        (prefUri ? voices.find((v) => v.voiceURI === prefUri) : undefined) ||
        voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ||
        voices.find((v) => v.lang.toLowerCase().startsWith(prefix));

      let idx = 0;
      let started = false;

      const speakNext = () => {
        if (gen !== playbackGeneration || idx >= items.length) {
          if (gen === playbackGeneration) callbacks.onEnd?.();
          return;
        }
        const item = items[idx++];
        const utterance = new SpeechSynthesisUtterance(item.text);
        utterance.lang = matched?.lang || targetLang;
        if (matched) utterance.voice = matched;
        utterance.rate = Math.max(0.55, Math.min(1.35, item.rate));
        utterance.pitch = item.pitch;
        utterance.onstart = () => {
          if (!started && gen === playbackGeneration) {
            started = true;
            callbacks.onStart?.();
          }
        };
        utterance.onend = () => {
          if (gen !== playbackGeneration) return;
          if (idx < items.length) {
            speechTimerId = window.setTimeout(speakNext, 90);
          } else {
            callbacks.onEnd?.();
          }
        };
        utterance.onerror = () => {
          if (gen === playbackGeneration) callbacks.onError?.();
        };
        synth.speak(utterance);
      };

      speakNext();
    } catch {
      callbacks.onError?.();
    }
  }, 45);
}

async function playSequence(opts: {
  items: Array<{ text: string; rate: number; pitch: number }>;
  program: ProgramType;
  gen: number;
  goServiceOnline?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}): Promise<void> {
  const tl = opts.program === "JLPT" ? "ja" : "zh-CN";

  if (opts.goServiceOnline) {
    let started = false;
    for (let i = 0; i < opts.items.length; i += 1) {
      if (opts.gen !== playbackGeneration) return;
      if (!started) {
        started = true;
        opts.onStart?.();
      }
      const item = opts.items[i];
      const ok = await playServerChunk(item.text, tl, item.rate, opts.gen);
      if (opts.gen !== playbackGeneration) return;
      if (!ok) {
        playBrowserSpeechSequence(opts.items.slice(i), opts.program, opts.gen, {
          onStart: started ? undefined : opts.onStart,
          onEnd: opts.onEnd,
          onError: opts.onError,
        });
        return;
      }
      if (i < opts.items.length - 1) {
        await new Promise((r) => window.setTimeout(r, 110));
      }
    }
    if (opts.gen === playbackGeneration) opts.onEnd?.();
    return;
  }

  playBrowserSpeechSequence(opts.items, opts.program, opts.gen, {
    onStart: opts.onStart,
    onEnd: opts.onEnd,
    onError: opts.onError,
  });
}

export async function speakDialogWithFallback(opts: {
  lines: Array<{ speaker: "A" | "B"; text: string }>;
  program: ProgramType;
  rate: number;
  goServiceOnline?: boolean;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}): Promise<void> {
  if (typeof window === "undefined") {
    opts.onEnd?.();
    return;
  }
  const baseRate = Math.max(0.55, Math.min(1.35, opts.rate));
  const items: Array<{ text: string; rate: number; pitch: number }> = [];

  for (const line of opts.lines) {
    const cleaned = sanitizeSpeechText(line.text);
    if (!cleaned) continue;
    for (const chunk of splitSpeechChunks(cleaned, 165)) {
      items.push({
        text: chunk,
        rate: line.speaker === "B" ? Math.min(1.35, baseRate * 1.03) : baseRate,
        pitch: line.speaker === "B" ? 0.88 : 1.06,
      });
    }
  }

  if (items.length === 0) {
    opts.onEnd?.();
    return;
  }

  stopAllSpeech();
  unlockSpeechAudio();
  const gen = playbackGeneration;
  await playSequence({
    items,
    program: opts.program,
    gen,
    goServiceOnline: opts.goServiceOnline,
    onStart: opts.onStart,
    onEnd: opts.onEnd,
    onError: opts.onError,
  });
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
  if (typeof window === "undefined" || !opts.text.trim()) {
    opts.onEnd?.();
    return;
  }

  // Auto-detect 2-speaker dialog lines so JLPT Choukai / HSK Tingli scripts read sequentially
  SPEAKER_PREFIX_RE.lastIndex = 0;
  if ((opts.program === "JLPT" || opts.program === "HSK") && SPEAKER_PREFIX_RE.test(opts.text)) {
    SPEAKER_PREFIX_RE.lastIndex = 0;
    const segments = opts.text
      .split(SPEAKER_SPLIT_RE)
      .map((s) => s.trim())
      .filter(Boolean);
    if (segments.length > 1) {
      const parsed = segments
        .map((seg, idx) => {
          const isB = SPEAKER_B_RE.test(seg) || idx % 2 === 1;
          const cleanedLine = sanitizeSpeechText(seg.replace(SPEAKER_STRIP_RE, ""));
          return { speaker: (isB ? "B" : "A") as "A" | "B", text: cleanedLine };
        })
        .filter((l) => l.text.length > 0);
      if (parsed.length > 0) {
        await speakDialogWithFallback({
          lines: parsed,
          program: opts.program,
          rate: opts.rate,
          goServiceOnline: opts.goServiceOnline,
          onStart: opts.onStart,
          onEnd: opts.onEnd,
          onError: opts.onError,
        });
        return;
      }
    }
  }
  SPEAKER_PREFIX_RE.lastIndex = 0;

  const cleaned = sanitizeSpeechText(opts.text.replace(SPEAKER_STRIP_RE, ""));
  if (!cleaned) {
    opts.onEnd?.();
    return;
  }

  stopAllSpeech();
  unlockSpeechAudio();
  const myGen = playbackGeneration;
  const baseRate = Math.max(0.55, Math.min(1.35, opts.rate));
  const items = splitSpeechChunks(cleaned, 165).map((chunk) => ({
    text: chunk,
    rate: baseRate,
    pitch: 1.0,
  }));

  await playSequence({
    items,
    program: opts.program,
    gen: myGen,
    goServiceOnline: opts.goServiceOnline,
    onStart: opts.onStart,
    onEnd: opts.onEnd,
    onError: opts.onError,
  });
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
