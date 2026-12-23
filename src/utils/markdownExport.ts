import type { Flashcard, ProgramType } from "../data/curriculumData.ts";
import type { MistakeEntry } from "./storage.ts";

export interface StudyGuideInput {
  program: ProgramType;
  dateStr: string;
  cards: Flashcard[];
  cardNotes: Record<string, string>;
  mistakes: MistakeEntry[];
  leechKeys?: Set<string>;
  lang: "id" | "en";
}

/**
 * Generates a clean, printable Markdown study guide containing leech/weak cards,
 * personal mnemonic notes, and recent unresolved mistakes.
 */
export function buildMarkdownStudyGuide({
  program,
  dateStr,
  cards,
  cardNotes,
  mistakes,
  leechKeys,
  lang,
}: StudyGuideInput): string {
  const isEn = lang === "en";
  const lines: string[] = [];

  lines.push(`# NihaoNihongo — ${program} Study Guide`);
  lines.push("");
  lines.push(`- ${isEn ? "Generated" : "Dibuat"}: \`${dateStr}\``);
  lines.push(`- ${isEn ? "Track" : "Program"}: \`${program}\``);
  lines.push("");

  const progCards = cards.filter((c) => c.program === program);
  const leechCards = progCards.filter((c) => {
    const key = `${c.program}:${c.character}`;
    return leechKeys?.has(key) || (c.lapses ?? 0) >= 3;
  });

  lines.push(`## ${isEn ? "Leech & Hard Cards" : "Kartu Sulit & Leech"} (${leechCards.length})`);
  lines.push("");
  if (leechCards.length === 0) {
    lines.push(isEn ? "_No leech cards recorded._" : "_Belum ada kartu leech._");
  } else {
    lines.push(`| ${isEn ? "Item" : "Karakter"} | ${isEn ? "Reading" : "Bacaan"} | ${isEn ? "Meaning" : "Arti"} | ${isEn ? "Level" : "Level"} | ${isEn ? "Lapses" : "Salah"} |`);
    lines.push("| --- | --- | --- | --- | --- |");
    for (const c of leechCards.slice(0, 120)) {
      const meaning = (isEn && c.meaningEn ? c.meaningEn : c.meaning).replace(/\|/g, "\\|");
      lines.push(`| ${c.character} | ${c.reading} | ${meaning} | ${c.level} | ${c.lapses ?? 0} |`);
    }
  }
  lines.push("");

  const noteEntries = Object.entries(cardNotes).filter(
    ([key, val]) => key.startsWith(`${program}:`) && val.trim().length > 0
  );
  lines.push(`## ${isEn ? "Personal Notes & Mnemonics" : "Catatan Pribadi & Mnemonik"} (${noteEntries.length})`);
  lines.push("");
  if (noteEntries.length === 0) {
    lines.push(isEn ? "_No personal card notes saved._" : "_Belum ada catatan pribadi pada kartu._");
  } else {
    for (const [key, note] of noteEntries.slice(0, 200)) {
      const char = key.slice(program.length + 1);
      lines.push(`- **${char}**: ${note.trim().replace(/\n+/g, " ")}`);
    }
  }
  lines.push("");

  const progMistakes = mistakes.filter((m) => m.program === program);
  lines.push(`## ${isEn ? "Recent Mistakes" : "Daftar Kesalahan Terbaru"} (${progMistakes.length})`);
  lines.push("");
  if (progMistakes.length === 0) {
    lines.push(isEn ? "_No unresolved mistakes._" : "_Belum ada catatan kesalahan._");
  } else {
    for (const m of progMistakes.slice(0, 100)) {
      lines.push(`### ${m.source} (${m.recordedAt.slice(0, 10)})`);
      lines.push(`- **${isEn ? "Prompt" : "Soal"}**: ${m.prompt.replace(/\n+/g, " ")}`);
      lines.push(`- **${isEn ? "Your answer" : "Jawaban Anda"}**: ${m.userAnswer}`);
      lines.push(`- **${isEn ? "Correct" : "Benar"}**: ${m.correctAnswer}`);
      if (m.explanation) {
        lines.push(`- **${isEn ? "Explanation" : "Pembahasan"}**: ${m.explanation.replace(/\n+/g, " ")}`);
      }
      lines.push("");
    }
  }

  return lines.join("\n").trimEnd() + "\n";
}
