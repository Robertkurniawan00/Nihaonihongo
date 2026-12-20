/**
 * Deterministic lexicon tokenizer with lightweight Japanese suffix de-conjugation.
 * Resolves inflected verb/adjective surface forms inside reading passages back to
 * dictionary entries present in the loaded vocabulary map.
 */
export interface TokenLexiconEntry {
  word: string;
  reading: string;
  meaning: string;
  level: string;
}

export interface TokenSegment {
  text: string;
  entry?: TokenLexiconEntry;
}

const GODAN_U_MAP: Record<string, string[]> = {
  い: ["う", "る"],
  き: ["く"],
  ぎ: ["ぐ"],
  し: ["す"],
  ち: ["つ"],
  に: ["ぬ"],
  び: ["ぶ"],
  み: ["む"],
  り: ["る"],
  え: ["える", "う"],
  け: ["ける", "く"],
  げ: ["げる", "ぐ"],
  せ: ["せる", "す"],
  て: ["てる", "つ"],
  ね: ["ねる", "ぬ"],
  べ: ["べる", "ぶ"],
  め: ["める", "む"],
  れ: ["れる", "る"],
  わ: ["う"],
  か: ["く"],
  が: ["ぐ"],
  さ: ["す"],
  た: ["つ"],
  な: ["ぬ"],
  ば: ["ぶ"],
  ま: ["む"],
  ら: ["る"],
};

const JP_CONJUGATION_SUFFIXES = [
  "ませんでした",
  "ています",
  "ていました",
  "ている",
  "ていた",
  "ました",
  "ません",
  "ましょう",
  "なかった",
  "なければ",
  "られます",
  "られる",
  "れます",
  "かった",
  "くない",
  "くて",
  "ます",
  "たい",
  "ない",
  "って",
  "った",
  "いて",
  "いた",
  "いで",
  "いだ",
  "して",
  "した",
  "んで",
  "んだ",
  "て",
  "た",
];

/**
 * Produces plausible dictionary-form candidates for a Japanese substring slice.
 */
export function getJapaneseDeconjugationCandidates(slice: string): string[] {
  const candidates = new Set<string>();
  for (const suffix of JP_CONJUGATION_SUFFIXES) {
    if (!slice.endsWith(suffix) || slice.length <= suffix.length) continue;
    const stem = slice.slice(0, slice.length - suffix.length);
    if (!stem) continue;

    // Ichidan / direct stem
    candidates.add(`${stem}る`);
    if (suffix === "かった" || suffix === "くない" || suffix === "くて") {
      candidates.add(`${stem}い`);
    }
    if (suffix === "して" || suffix === "した") {
      candidates.add(`${stem}する`);
      candidates.add(`${stem}す`);
    }
    if (suffix === "って" || suffix === "った") {
      candidates.add(`${stem}う`);
      candidates.add(`${stem}つ`);
      candidates.add(`${stem}る`);
    }
    if (suffix === "いて" || suffix === "いた") {
      candidates.add(`${stem}く`);
    }
    if (suffix === "いで" || suffix === "いだ") {
      candidates.add(`${stem}ぐ`);
    }
    if (suffix === "んで" || suffix === "んだ") {
      candidates.add(`${stem}む`);
      candidates.add(`${stem}ぶ`);
      candidates.add(`${stem}ぬ`);
    }
    const lastChar = stem[stem.length - 1];
    const mapped = GODAN_U_MAP[lastChar];
    if (mapped) {
      const base = stem.slice(0, -1);
      for (const end of mapped) {
        candidates.add(`${base}${end}`);
      }
    }
  }
  return Array.from(candidates);
}

/**
 * Greedy longest-match tokenizer supporting exact lexicon keys and,
 * for Japanese, light suffix de-conjugation at the current cursor position.
 */
export function tokenizeTextByLexicon(
  text: string,
  orderedKeys: string[],
  lexMap: Map<string, TokenLexiconEntry>,
  enableJpDeconjugation: boolean = false
): TokenSegment[] {
  const segments: TokenSegment[] = [];
  let cursor = 0;
  let plainBuf = "";

  const flushPlain = () => {
    if (plainBuf) {
      segments.push({ text: plainBuf });
      plainBuf = "";
    }
  };

  while (cursor < text.length) {
    let matchedText: string | null = null;
    let matchedEntry: TokenLexiconEntry | undefined;

    for (let i = 0; i < orderedKeys.length; i++) {
      const k = orderedKeys[i];
      if (text.startsWith(k, cursor)) {
        matchedText = k;
        matchedEntry = lexMap.get(k);
        break;
      }
    }

    if (!matchedText && enableJpDeconjugation) {
      const maxWin = Math.min(8, text.length - cursor);
      for (let len = maxWin; len >= 2; len--) {
        const slice = text.slice(cursor, cursor + len);
        if (!/[\u3040-\u30ff\u4e00-\u9fff]/.test(slice[0])) continue;
        const cands = getJapaneseDeconjugationCandidates(slice);
        const found = cands.find((c) => lexMap.has(c));
        if (found) {
          matchedText = slice;
          matchedEntry = lexMap.get(found);
          break;
        }
      }
    }

    if (matchedText && matchedEntry) {
      flushPlain();
      segments.push({ text: matchedText, entry: matchedEntry });
      cursor += matchedText.length;
    } else {
      plainBuf += text[cursor];
      cursor += 1;
    }
  }

  flushPlain();
  return segments;
}
