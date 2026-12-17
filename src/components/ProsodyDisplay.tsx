import type { ProgramType } from "../data/curriculumData";
import { getPitchAccentEntry, parsePinyinSyllablesWithTones } from "../utils/prosody";

interface ProsodyDisplayProps {
  program: ProgramType;
  character: string;
  reading: string;
}

/**
 * Renders an authentic Japanese pitch-accent SVG contour diagram or
 * Mandarin 4-tone colorized Pinyin readout.
 */
export default function ProsodyDisplay({ program, character, reading }: ProsodyDisplayProps) {
  if (program === "JLPT") {
    const entry = getPitchAccentEntry(character);
    if (!entry) {
      return (
        <div className="inline-flex flex-col gap-0.5">
          <span className="text-base font-mono text-amber-400">{reading}</span>
          <span className="font-mono text-[10px] ink-3">Kana / Pitch</span>
        </div>
      );
    }

    const stepW = 26;
    const padX = 12;
    const w = entry.mora.length * stepW + padX * 2;
    const h = 42;
    const yHigh = 9;
    const yLow = 23;
    const points = entry.mora
      .map((_, idx) => `${padX + idx * stepW + stepW / 2},${entry.pitchPattern[idx] === 1 ? yHigh : yLow}`)
      .join(" ");

    return (
      <div className="inline-flex flex-col items-start gap-1">
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
          <polyline points={points} fill="none" stroke="var(--jp)" strokeWidth="1.5" />
          {entry.mora.map((m, idx) => {
            const x = padX + idx * stepW + stepW / 2;
            const y = entry.pitchPattern[idx] === 1 ? yHigh : yLow;
            return (
              <g key={`${m}-${idx}`}>
                <circle cx={x} cy={y} r="3" fill="var(--jp)" />
                <text
                  x={x}
                  y="38"
                  textAnchor="middle"
                  fontSize="11"
                  fill="currentColor"
                  className="font-sans"
                >
                  {m}
                </text>
              </g>
            );
          })}
        </svg>
        <span className="font-mono text-[10px] ink-3">
          {entry.pitchType}
          {entry.pos ? ` · ${entry.pos}` : ""}
        </span>
      </div>
    );
  }

  const syllables = parsePinyinSyllablesWithTones(reading);
  if (syllables.length === 0) {
    return <span className="text-base font-mono text-amber-400">{reading}</span>;
  }

  return (
    <div className="inline-flex flex-col items-start gap-0.5">
      <div className="text-lg font-mono tracking-wide flex flex-wrap gap-1.5">
        {syllables.map((s, idx) => (
          <span key={`${s.text}-${idx}`} className={`tone-${s.tone} font-semibold`}>
            {s.text}
          </span>
        ))}
      </div>
      <span className="font-mono text-[10px] ink-3">
        Tones: {syllables.map((s) => `T${s.tone}`).join(" · ")}
      </span>
    </div>
  );
}
