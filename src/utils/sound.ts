/**
 * Procedural Web Audio API feedback tones (Japanese pentatonic scale, zero external audio assets).
 */

function withAudioCtx(fn: (ctx: AudioContext) => void): void {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    fn(ctx);
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 950);
  } catch {
    // Ignore audio context restrictions
  }
}

function playNote(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  peakGain = 0.14,
  type: OscillatorType = "sine"
): void {
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now + startOffset);
  gain.gain.setValueAtTime(0.001, now + startOffset);
  gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now + startOffset);
  osc.stop(now + startOffset + duration);
}

/** Gentle two-tone chime for timer completion. */
export function playCompletionChime(): void {
  withAudioCtx((ctx) => {
    playNote(ctx, 587.33, 0, 0.35, 0.18); // D5
    playNote(ctx, 880.0, 0.16, 0.55, 0.18); // A5
  });
}

/** Crisp pentatonic triad cue on correct drills, passed tests, or RPG hits. */
export function playPentatonicSuccess(): void {
  withAudioCtx((ctx) => {
    playNote(ctx, 440.0, 0, 0.14, 0.11); // A4
    playNote(ctx, 587.33, 0.07, 0.18, 0.12); // D5
    playNote(ctx, 659.25, 0.14, 0.25, 0.12); // E5
  });
}

/** Soft low muted cue on wrong quiz answers or RPG misses. */
export function playSoftError(): void {
  withAudioCtx((ctx) => {
    playNote(ctx, 220.0, 0, 0.14, 0.1, "triangle");
    playNote(ctx, 185.0, 0.09, 0.2, 0.09, "triangle");
  });
}
