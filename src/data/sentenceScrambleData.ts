import type { ProgramType } from "./curriculumData";

export interface SentenceScrambleItem {
  id: string;
  program: ProgramType;
  level: string;
  meaningId: string;
  correctTokens: string[];
  scrambledTokens: string[];
  reading: string;
  grammarNote: string;
}

export const SENTENCE_SCRAMBLE_ITEMS: SentenceScrambleItem[] = [
  {
    id: "sb-jlpt-1",
    program: "JLPT",
    level: "N5",
    meaningId: "Setiap pagi, saya keluar rumah setelah minum kopi.",
    correctTokens: ["毎朝、", "コーヒーを", "飲んでから", "出かけます。"],
    scrambledTokens: ["飲んでから", "毎朝、", "出かけます。", "コーヒーを"],
    reading: "Maiasa, koohii o nonde kara dekakemasu.",
    grammarNote: "Pola 〜てから menghubungkan dua aksi berurutan ('setelah melakukan A, lalu B').",
  },
  {
    id: "sb-jlpt-2",
    program: "JLPT",
    level: "N5",
    meaningId: "Kemarin saya meminjam buku bahasa Jepang di perpustakaan.",
    correctTokens: ["きのう", "図書館で", "日本語の", "本を借りました。"],
    scrambledTokens: ["本を借りました。", "図書館で", "きのう", "日本語の"],
    reading: "Kinou toshokan de Nihongo no hon o karimashita.",
    grammarNote: "で menandai tempat berlangsungnya aksi; の menghubungkan dua kata benda (日本語の本).",
  },
  {
    id: "sb-jlpt-3",
    program: "JLPT",
    level: "N4",
    meaningId: "Karena berlatih setiap hari, saya akhirnya bisa membaca kanji.",
    correctTokens: ["毎日", "練習して、", "漢字が", "読めるようになりました。"],
    scrambledTokens: ["漢字が", "読めるようになりました。", "毎日", "練習して、"],
    reading: "Mainichi renshuu shite, kanji ga yomeru you ni narimashita.",
    grammarNote: "Potensial + ようになりました menyatakan kemampuan baru yang tercapai.",
  },
  {
    id: "sb-jlpt-4",
    program: "JLPT",
    level: "N3",
    meaningId: "Gara-gara macet, saya terlambat dari waktu janji.",
    correctTokens: ["渋滞", "した", "せいで、", "遅れてしまった。"],
    scrambledTokens: ["せいで、", "遅れてしまった。", "渋滞", "した"],
    reading: "Juutai shita sei de, okurete shimatta.",
    grammarNote: "Kata kerja bentuk biasa (渋滞した) + せいで menyatakan penyebab hasil negatif.",
  },
  {
    id: "sb-hsk-1",
    program: "HSK",
    level: "HSK1",
    meaningId: "Saya belajar bahasa Mandarin di perpustakaan.",
    correctTokens: ["我", "在图书馆", "学习", "汉语。"],
    scrambledTokens: ["学习", "我", "汉语。", "在图书馆"],
    reading: "Wǒ zài túshūguǎn xuéxí Hànyǔ.",
    grammarNote: "Urutan standar Mandarin: Subjek (我) + Tempat (在图书馆) + Kata Kerja (学习) + Objek (汉语).",
  },
  {
    id: "sb-hsk-2",
    program: "HSK",
    level: "HSK3",
    meaningId: "Tolong buka pintunya.",
    correctTokens: ["请", "把", "门", "打开。"],
    scrambledTokens: ["门", "打开。", "请", "把"],
    reading: "Qǐng bǎ mén dǎkāi.",
    grammarNote: "Struktur 把 (bǎ): 请 + 把 + Objek (门) + Kata Kerja & Hasil (打开).",
  },
  {
    id: "sb-hsk-3",
    program: "HSK",
    level: "HSK3",
    meaningId: "Karena hari ini hujan, maka dia tidak pergi.",
    correctTokens: ["因为", "今天下雨，", "所以", "他没去。"],
    scrambledTokens: ["所以", "今天下雨，", "他没去。", "因为"],
    reading: "Yīnwèi jīntiān xià yǔ, suǒyǐ tā méi qù.",
    grammarNote: "Pasangan kata hubung sebab-akibat: 因为 (karena) ... 所以 (maka).",
  },
  {
    id: "sb-hsk-4",
    program: "HSK",
    level: "HSK4",
    meaningId: "Dia tidak hanya bisa berbahasa Mandarin, tetapi juga berbicara sangat fasih.",
    correctTokens: ["他", "不但会说汉语，", "而且", "说得很流利。"],
    scrambledTokens: ["而且", "他", "说得很流利。", "不但会说汉语，"],
    reading: "Tā búdàn huì shuō Hànyǔ, érqiě shuō de hěn liúlì.",
    grammarNote: "Struktur 不但……而且…… menempatkan subjek yang sama di awal sebelum 不但.",
  },
];
