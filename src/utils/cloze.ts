/**
 * Deterministic Cloze deletion helper supporting Anki-style {{answer}} and {{c1::answer}}
 * (plus optional {{c1::answer::hint}} syntax).
 */
export interface ClozeSegment {
  text: string;
  isCloze: boolean;
  hint?: string;
}

const CLOZE_RE = /\{\{(?:c\d+::)?([^:}]+?)(?:::([^}]+?))?\}\}/g;

export function hasCloze(text: string): boolean {
  CLOZE_RE.lastIndex = 0;
  return CLOZE_RE.test(text);
}

/**
 * Replaces every {{...}} cloze span with either [hint] or [___] for active recall fronts.
 */
export function maskCloze(text: string): string {
  return text.replace(CLOZE_RE, (_m, _answer: string, hint?: string) =>
    hint && hint.trim() ? `[${hint.trim()}]` : "[ ___ ]"
  );
}

/**
 * Parses text into plain and cloze-highlighted segments for answer reveal.
 */
export function parseClozeSegments(text: string): ClozeSegment[] {
  const out: ClozeSegment[] = [];
  let cursor = 0;
  const re = new RegExp(CLOZE_RE.source, "g");
  let match: RegExpExecArray | null;
  while ((match = re.exec(text)) !== null) {
    if (match.index > cursor) {
      out.push({ text: text.slice(cursor, match.index), isCloze: false });
    }
    out.push({ text: match[1], isCloze: true, hint: match[2]?.trim() });
    cursor = match.index + match[0].length;
  }
  if (cursor < text.length) {
    out.push({ text: text.slice(cursor), isCloze: false });
  }
  return out;
}

/**
 * Wraps the first occurrence of `targetWord` inside `sentence` as a Cloze card prompt.
 */
export function wrapWordAsCloze(sentence: string, targetWord: string): string {
  const cleanWord = targetWord.trim();
  const cleanSentence = sentence.trim();
  if (!cleanWord || !cleanSentence) return `{{${cleanWord || "?"}}}`;
  const idx = cleanSentence.indexOf(cleanWord);
  if (idx === -1) return `${cleanSentence} ({{${cleanWord}}})`;
  return (
    cleanSentence.slice(0, idx) +
    `{{${cleanWord}}}` +
    cleanSentence.slice(idx + cleanWord.length)
  );
}
