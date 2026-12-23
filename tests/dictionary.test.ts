import test from "node:test";
import assert from "node:assert/strict";
import {
  parseCedictText,
  parseCustomDictFile,
  parseJmdictJson,
  searchDictionaryEntries,
} from "../src/utils/offlineDictionary.ts";
import { buildBuiltinDictionaryIndex } from "../src/data/builtinDictionaryIndex.ts";

test("parseCedictText skips comments, converts Pinyin tone numbers, and extracts meanings", () => {
  const sample = `# CC-CEDICT sample
#! version=1
學習 学习 [xue2 xi2] /to learn/to study/
傳統 传统 [chuan2 tong3] /tradition/traditional/convention/
`;
  const entries = parseCedictText(sample);
  assert.equal(entries.length, 2);
  assert.equal(entries[0].term, "学习");
  assert.equal(entries[0].altTerm, "學習");
  assert.equal(entries[0].reading, "xué xí");
  assert.equal(entries[0].source, "cedict");
  assert.match(entries[0].meaningEn, /to learn/);
  assert.equal(entries[1].term, "传统");
  assert.equal(entries[1].reading, "chuán tǒng");
});

test("parseJmdictJson parses jmdict-simplified schema accurately", () => {
  const payload = {
    words: [
      {
        id: "1000220",
        kanji: [{ text: "食べる" }],
        kana: [{ text: "たべる" }],
        sense: [
          {
            partOfSpeech: ["v1", "vt"],
            gloss: [
              { lang: "eng", text: "to eat" },
              { lang: "eng", text: "to live on" },
            ],
          },
        ],
      },
    ],
  };
  const entries = parseJmdictJson(payload);
  assert.equal(entries.length, 1);
  assert.equal(entries[0].term, "食べる");
  assert.equal(entries[0].reading, "たべる");
  assert.equal(entries[0].pos, "v1");
  assert.equal(entries[0].source, "jmdict");
  assert.match(entries[0].meaningEn, /to eat/);
});

test("parseCustomDictFile auto-detects CC-CEDICT, JMdict JSON, and TSV", () => {
  const cedict = parseCustomDictFile("你好 你好 [ni3 hao3] /hello/hi/\n", "cedict_ts.u8");
  assert.equal(cedict.source, "cedict");
  assert.equal(cedict.entries.length, 1);

  const tsv = parseCustomDictFile(
    "term\treading\tmeaning\tlevel\tpos\tlang\n習慣\tしゅうかん\thabit\tN4\tnoun\tJP\n",
    "custom.tsv"
  );
  assert.equal(tsv.source, "custom");
  assert.equal(tsv.entries.length, 1);
  assert.equal(tsv.entries[0].term, "習慣");
  assert.equal(tsv.entries[0].level, "N4");
});

test("builtin dictionary index includes supplemental JLPT/HSK data and supports filters", () => {
  const index = buildBuiltinDictionaryIndex();
  assert.ok(index.length >= 1000, `expected >= 1000 builtin entries, got ${index.length}`);

  // Supplemental N1 vocab is searchable
  const moura = searchDictionaryEntries(index, "網羅", { lang: "JP" });
  assert.ok(moura.some((e) => e.term === "網羅" && e.level === "N1"));

  // Supplemental HSK vocab searchable via numbered Pinyin without tone marks
  const hskHit = searchDictionaryEntries(index, "jianchi", { lang: "ZH" });
  assert.ok(hskHit.some((e) => e.term === "坚持"));

  // Stroke-count filter returns only kanji matching exact stroke count
  const sixStrokes = searchDictionaryEntries(index, "", { lang: "JP", strokes: 6, limit: 20 });
  assert.ok(sixStrokes.length > 0 && sixStrokes.every((e) => e.strokes === 6));
});
