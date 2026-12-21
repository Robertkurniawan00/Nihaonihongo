import type { VocabBankItem } from "./extendedKanaData.ts";

export interface SupplementalKanjiItem {
  kanji: string;
  onyomi: string;
  kunyomi: string;
  meaningId: string;
  meaningEn: string;
  strokes: number;
  jlpt: "N2" | "N1";
}

/**
 * Curated supplemental JLPT N4–N1 vocabulary balancing upper-tier coverage
 * (original bank skewed heavily toward N5).
 */
export const SUPPLEMENTAL_JLPT_VOCAB: VocabBankItem[] = [
  // N4 (+25)
  { word: "出張", reading: "しゅっちょう", romaji: "shucchou", meaningId: "Perjalanan dinas", meaningEn: "Business trip", jlpt: "N4", category: "Kerja" },
  { word: "予約", reading: "よやく", romaji: "yoyaku", meaningId: "Reservasi / pemesanan", meaningEn: "Reservation", jlpt: "N4", category: "Harian" },
  { word: "案内", reading: "あんない", romaji: "annai", meaningId: "Panduan / memandu", meaningEn: "Guidance", jlpt: "N4", category: "Sosial" },
  { word: "確認", reading: "かくにん", romaji: "kakunin", meaningId: "Konfirmasi / pemeriksaan", meaningEn: "Confirmation", jlpt: "N4", category: "Kerja" },
  { word: "連絡", reading: "れんらく", romaji: "renraku", meaningId: "Kontak / menghubungi", meaningEn: "Contact", jlpt: "N4", category: "Komunikasi" },
  { word: "相談", reading: "そうだん", romaji: "soudan", meaningId: "Konsultasi / diskusi", meaningEn: "Consultation", jlpt: "N4", category: "Komunikasi" },
  { word: "習慣", reading: "しゅうかん", romaji: "shuukan", meaningId: "Kebiasaan", meaningEn: "Habit", jlpt: "N4", category: "Harian" },
  { word: "経験", reading: "けいけん", romaji: "keiken", meaningId: "Pengalaman", meaningEn: "Experience", jlpt: "N4", category: "Umum" },
  { word: "将来", reading: "しょうらい", romaji: "shourai", meaningId: "Masa depan", meaningEn: "Future", jlpt: "N4", category: "Waktu" },
  { word: "理由", reading: "りゆう", romaji: "riyuu", meaningId: "Alasan", meaningEn: "Reason", jlpt: "N4", category: "Umum" },
  { word: "予定", reading: "よてい", romaji: "yotei", meaningId: "Jadwal / rencana", meaningEn: "Schedule / plan", jlpt: "N4", category: "Waktu" },
  { word: "準備", reading: "じゅんび", romaji: "junbi", meaningId: "Persiapan", meaningEn: "Preparation", jlpt: "N4", category: "Aktivitas" },
  { word: "注意", reading: "ちゅうい", romaji: "chuui", meaningId: "Perhatian / peringatan", meaningEn: "Caution / attention", jlpt: "N4", category: "Umum" },
  { word: "説明", reading: "せつめい", romaji: "setsumei", meaningId: "Penjelasan", meaningEn: "Explanation", jlpt: "N4", category: "Komunikasi" },
  { word: "意味", reading: "いみ", romaji: "imi", meaningId: "Arti / makna", meaningEn: "Meaning", jlpt: "N4", category: "Bahasa" },
  { word: "安全", reading: "あんぜん", romaji: "anzen", meaningId: "Aman / keselamatan", meaningEn: "Safe / safety", jlpt: "N4", category: "Umum" },
  { word: "危険", reading: "きけん", romaji: "kiken", meaningId: "Bahaya", meaningEn: "Danger", jlpt: "N4", category: "Umum" },
  { word: "景色", reading: "けしき", romaji: "keshiki", meaningId: "Pemandangan", meaningEn: "Scenery", jlpt: "N4", category: "Alam" },
  { word: "具合", reading: "ぐあい", romaji: "guai", meaningId: "Kondisi (tubuh/keadaan)", meaningEn: "Condition", jlpt: "N4", category: "Kesehatan" },
  { word: "翻訳", reading: "ほんやく", romaji: "hon'yaku", meaningId: "Terjemahan tertulis", meaningEn: "Translation", jlpt: "N4", category: "Bahasa" },
  { word: "復習", reading: "ふくしゅう", romaji: "fukushuu", meaningId: "Mengulas pelajaran", meaningEn: "Review", jlpt: "N4", category: "Belajar" },
  { word: "予習", reading: "よしゅう", romaji: "yoshuu", meaningId: "Mempelajari sebelumnya", meaningEn: "Preview study", jlpt: "N4", category: "Belajar" },
  { word: "貿易", reading: "ぼうえき", romaji: "boueki", meaningId: "Perdagangan luar negeri", meaningEn: "Foreign trade", jlpt: "N4", category: "Ekonomi" },
  { word: "利用", reading: "りよう", romaji: "riyou", meaningId: "Penggunaan / memanfaatkan", meaningEn: "Utilization / use", jlpt: "N4", category: "Umum" },
  { word: "故障", reading: "こしょう", romaji: "koshou", meaningId: "Kerusakan mesin", meaningEn: "Breakdown / malfunction", jlpt: "N4", category: "Teknis" },

  // N3 (+20)
  { word: "影響", reading: "えいきょう", romaji: "eikyou", meaningId: "Pengaruh / dampak", meaningEn: "Influence / impact", jlpt: "N3", category: "Umum" },
  { word: "解決", reading: "かいけつ", romaji: "kaiketsu", meaningId: "Penyelesaian masalah", meaningEn: "Resolution", jlpt: "N3", category: "Umum" },
  { word: "比較", reading: "ひかく", romaji: "hikaku", meaningId: "Perbandingan", meaningEn: "Comparison", jlpt: "N3", category: "Analisis" },
  { word: "報告", reading: "ほうこく", romaji: "houkoku", meaningId: "Laporan", meaningEn: "Report", jlpt: "N3", category: "Kerja" },
  { word: "増加", reading: "ぞうか", romaji: "zouka", meaningId: "Peningkatan", meaningEn: "Increase", jlpt: "N3", category: "Data" },
  { word: "減少", reading: "げんしょう", romaji: "genshou", meaningId: "Penurunan", meaningEn: "Decrease", jlpt: "N3", category: "Data" },
  { word: "発見", reading: "はっけん", romaji: "hakken", meaningId: "Penemuan", meaningEn: "Discovery", jlpt: "N3", category: "Ilmu" },
  { word: "調査", reading: "ちょうさ", romaji: "chousa", meaningId: "Survei / penyelidikan", meaningEn: "Investigation / survey", jlpt: "N3", category: "Analisis" },
  { word: "改善", reading: "かいぜん", romaji: "kaizen", meaningId: "Perbaikan bertahap", meaningEn: "Improvement", jlpt: "N3", category: "Kerja" },
  { word: "集中", reading: "しゅうちゅう", romaji: "shuuchuu", meaningId: "Konsentrasi / fokus", meaningEn: "Concentration", jlpt: "N3", category: "Belajar" },
  { word: "評価", reading: "ひょうか", romaji: "hyouka", meaningId: "Evaluasi / penilaian", meaningEn: "Evaluation", jlpt: "N3", category: "Kerja" },
  { word: "期待", reading: "きたい", romaji: "kitai", meaningId: "Harapan / ekspektasi", meaningEn: "Expectation", jlpt: "N3", category: "Sikap" },
  { word: "協力", reading: "きょうりょく", romaji: "kyouryoku", meaningId: "Kerja sama", meaningEn: "Cooperation", jlpt: "N3", category: "Sosial" },
  { word: "責任", reading: "せきにん", romaji: "sekinin", meaningId: "Tanggung jawab", meaningEn: "Responsibility", jlpt: "N3", category: "Kerja" },
  { word: "誤解", reading: "ごかい", romaji: "gokai", meaningId: "Salah paham", meaningEn: "Misunderstanding", jlpt: "N3", category: "Komunikasi" },
  { word: "確認書", reading: "かくにんしょ", romaji: "kakuninsho", meaningId: "Surat konfirmasi", meaningEn: "Written confirmation", jlpt: "N3", category: "Kerja" },
  { word: "条件", reading: "じょうけん", romaji: "jouken", meaningId: "Syarat / ketentuan", meaningEn: "Condition / term", jlpt: "N3", category: "Kerja" },
  { word: "状態", reading: "じょうたい", romaji: "joutai", meaningId: "Kondisi / keadaan", meaningEn: "State / status", jlpt: "N3", category: "Umum" },
  { word: "効果", reading: "こうか", romaji: "kouka", meaningId: "Efek / hasil nyata", meaningEn: "Effect", jlpt: "N3", category: "Analisis" },
  { word: "現実", reading: "げんじつ", romaji: "genjitsu", meaningId: "Kenyataan / realitas", meaningEn: "Reality", jlpt: "N3", category: "Umum" },

  // N2 (+15)
  { word: "維持", reading: "いじ", romaji: "iji", meaningId: "Mempertahankan", meaningEn: "Maintenance", jlpt: "N2", category: "Formal" },
  { word: "方針", reading: "ほうしん", romaji: "houshin", meaningId: "Kebijakan / arah", meaningEn: "Policy / direction", jlpt: "N2", category: "Bisnis" },
  { word: "削減", reading: "さくげん", romaji: "sakugen", meaningId: "Pemangkasan / pengurangan", meaningEn: "Reduction / cut", jlpt: "N2", category: "Ekonomi" },
  { word: "効率", reading: "こうりつ", romaji: "kouritsu", meaningId: "Efisiensi", meaningEn: "Efficiency", jlpt: "N2", category: "Kerja" },
  { word: "構造", reading: "こうぞう", romaji: "kouzou", meaningId: "Struktur", meaningEn: "Structure", jlpt: "N2", category: "Teknis" },
  { word: "議論", reading: "ぎろん", romaji: "giron", meaningId: "Perdebatan / diskusi", meaningEn: "Debate / discussion", jlpt: "N2", category: "Komunikasi" },
  { word: "根拠", reading: "こんきょ", romaji: "konkyo", meaningId: "Dasar / bukti logis", meaningEn: "Basis / grounds", jlpt: "N2", category: "Analisis" },
  { word: "課題", reading: "かだい", romaji: "kadai", meaningId: "Tantangan / isu utama", meaningEn: "Issue / challenge", jlpt: "N2", category: "Bisnis" },
  { word: "対策", reading: "たいさく", romaji: "taisaku", meaningId: "Langkah penanggulangan", meaningEn: "Countermeasure", jlpt: "N2", category: "Bisnis" },
  { word: "負担", reading: "ふたん", romaji: "futan", meaningId: "Beban (biaya/kerja)", meaningEn: "Burden", jlpt: "N2", category: "Bisnis" },
  { word: "導入", reading: "どうにゅう", romaji: "dounyuu", meaningId: "Penerapan / adopsi sistem", meaningEn: "Introduction / adoption", jlpt: "N2", category: "Teknis" },
  { word: "定着", reading: "ていちゃく", romaji: "teichaku", meaningId: "Mengakar / menjadi mapan", meaningEn: "Taking root", jlpt: "N2", category: "Sosial" },
  { word: "有益", reading: "ゆうえき", romaji: "yuueki", meaningId: "Bermanfaat", meaningEn: "Beneficial", jlpt: "N2", category: "Evaluasi" },
  { word: "指摘", reading: "してき", romaji: "shiteki", meaningId: "Sorotan / kritik tajam", meaningEn: "Pointing out", jlpt: "N2", category: "Analisis" },
  { word: "妥当", reading: "だとう", romaji: "datou", meaningId: "Wajar / layak", meaningEn: "Appropriate / valid", jlpt: "N2", category: "Evaluasi" },

  // N1 (+15)
  { word: "懸念", reading: "けねん", romaji: "kenen", meaningId: "Kekhawatiran serius", meaningEn: "Apprehension / concern", jlpt: "N1", category: "Formal" },
  { word: "網羅", reading: "もうら", romaji: "moura", meaningId: "Mencakup menyeluruh", meaningEn: "Comprehensive coverage", jlpt: "N1", category: "Akademik" },
  { word: "洗練", reading: "せんれん", romaji: "senren", meaningId: "Terasah / elegan", meaningEn: "Refined", jlpt: "N1", category: "Estetika" },
  { word: "本質", reading: "ほんしつ", romaji: "honshitsu", meaningId: "Esensi / hakikat", meaningEn: "Essence", jlpt: "N1", category: "Filsafat" },
  { word: "軽率", reading: "けいそつ", romaji: "keisotsu", meaningId: "Ceroboh / tergesa-gesa", meaningEn: "Rash / careless", jlpt: "N1", category: "Sikap" },
  { word: "阻害", reading: "そがい", romaji: "sogai", meaningId: "Menghambat", meaningEn: "Obstruction / hindrance", jlpt: "N1", category: "Formal" },
  { word: "刷新", reading: "さっしん", romaji: "sasshin", meaningId: "Pembaruan menyeluruh", meaningEn: "Overhaul / renewal", jlpt: "N1", category: "Bisnis" },
  { word: "顕著", reading: "けんちょ", romaji: "kencho", meaningId: "Mencolok / nyata sekali", meaningEn: "Remarkable / notable", jlpt: "N1", category: "Analisis" },
  { word: "抜本的", reading: "ばっぽんてき", romaji: "bapponteki", meaningId: "Mendasar / radikal", meaningEn: "Drastic / fundamental", jlpt: "N1", category: "Kebijakan" },
  { word: "乖離", reading: "かいり", romaji: "kairi", meaningId: "Kesenjangan / penyimpangan", meaningEn: "Divergence / gap", jlpt: "N1", category: "Analisis" },
  { word: "網状", reading: "もうじょう", romaji: "moujou", meaningId: "Berbentuk jaringan", meaningEn: "Mesh-like / networked", jlpt: "N1", category: "Teknis" },
  { word: "遂行", reading: "すいこう", romaji: "suikou", meaningId: "Pelaksanaan tuntas", meaningEn: "Execution / fulfillment", jlpt: "N1", category: "Bisnis" },
  { word: "踏襲", reading: "とうしゅう", romaji: "toushuu", meaningId: "Mengikuti pola lama", meaningEn: "Following precedent", jlpt: "N1", category: "Formal" },
  { word: "妥協", reading: "だきょう", romaji: "dakyou", meaningId: "Kompromi", meaningEn: "Compromise", jlpt: "N1", category: "Komunikasi" },
  { word: "俯瞰", reading: "ふかん", romaji: "fukan", meaningId: "Melihat gambaran besar", meaningEn: "Bird's-eye view", jlpt: "N1", category: "Analisis" },
];

/**
 * Supplemental JLPT N2 & N1 Kanji (filling the 0 N2/N1 gap in EXTENDED_KANJI_LIST).
 */
export const SUPPLEMENTAL_JLPT_KANJI: SupplementalKanjiItem[] = [
  { kanji: "維", onyomi: "イ", kunyomi: "-", meaningId: "mempertahankan / serat", meaningEn: "maintain / fiber", strokes: 14, jlpt: "N2" },
  { kanji: "針", onyomi: "シン", kunyomi: "はり", meaningId: "jarum / arah", meaningEn: "needle / policy", strokes: 10, jlpt: "N2" },
  { kanji: "削", onyomi: "サク", kunyomi: "けず-る", meaningId: "memangkas / meraut", meaningEn: "shave / cut down", strokes: 9, jlpt: "N2" },
  { kanji: "効", onyomi: "コウ", kunyomi: "き-く", meaningId: "efek / manjur", meaningEn: "effect / efficacy", strokes: 8, jlpt: "N2" },
  { kanji: "率", onyomi: "リツ・ソツ", kunyomi: "ひきい-る", meaningId: "rasio / tingkat", meaningEn: "rate / ratio", strokes: 11, jlpt: "N2" },
  { kanji: "構", onyomi: "コウ", kunyomi: "かま-える", meaningId: "struktur / rangka", meaningEn: "structure / construct", strokes: 14, jlpt: "N2" },
  { kanji: "議", onyomi: "ギ", kunyomi: "-", meaningId: "musyawarah / bahas", meaningEn: "deliberation", strokes: 20, jlpt: "N2" },
  { kanji: "論", onyomi: "ロン", kunyomi: "-", meaningId: "teori / argumen", meaningEn: "argument / theory", strokes: 15, jlpt: "N2" },
  { kanji: "拠", onyomi: "キョ", kunyomi: "-", meaningId: "dasar / bukti", meaningEn: "grounds / base", strokes: 8, jlpt: "N2" },
  { kanji: "課", onyomi: "カ", kunyomi: "-", meaningId: "tugas / divisi", meaningEn: "lesson / section", strokes: 15, jlpt: "N2" },
  { kanji: "策", onyomi: "サク", kunyomi: "-", meaningId: "strategi / rencana", meaningEn: "measure / plan", strokes: 12, jlpt: "N2" },
  { kanji: "担", onyomi: "タン", kunyomi: "かつ-ぐ・にな-う", meaningId: "memikul / bertanggung jawab", meaningEn: "shoulder / bear", strokes: 8, jlpt: "N2" },
  { kanji: "導", onyomi: "ドウ", kunyomi: "みちび-く", meaningId: "memimpin / memandu", meaningEn: "guide / lead", strokes: 15, jlpt: "N2" },
  { kanji: "益", onyomi: "エキ", kunyomi: "-", meaningId: "manfaat / laba", meaningEn: "benefit / profit", strokes: 10, jlpt: "N2" },
  { kanji: "妥", onyomi: "ダ", kunyomi: "-", meaningId: "wajar / selaras", meaningEn: "gentle / proper", strokes: 7, jlpt: "N2" },

  { kanji: "懸", onyomi: "ケン", kunyomi: "か-ける", meaningId: "menggantung / khawatir", meaningEn: "suspend / concern", strokes: 20, jlpt: "N1" },
  { kanji: "網", onyomi: "モウ", kunyomi: "あみ", meaningId: "jaring / mencakup", meaningEn: "net / encompass", strokes: 14, jlpt: "N1" },
  { kanji: "羅", onyomi: "ラ", kunyomi: "-", meaningId: "membentangkan", meaningEn: "spread out / gauze", strokes: 19, jlpt: "N1" },
  { kanji: "練", onyomi: "レン", kunyomi: "ね-る", meaningId: "melatih / mengasah", meaningEn: "practice / refine", strokes: 14, jlpt: "N1" },
  { kanji: "質", onyomi: "シツ", kunyomi: "-", meaningId: "kualitas / hakikat", meaningEn: "quality / essence", strokes: 15, jlpt: "N1" },
  { kanji: "阻", onyomi: "ソ", kunyomi: "はば-む", meaningId: "menghalangi", meaningEn: "thwart / obstruct", strokes: 8, jlpt: "N1" },
  { kanji: "刷", onyomi: "サツ", kunyomi: "す-る", meaningId: "mencetak / menyegarkan", meaningEn: "print / renew", strokes: 8, jlpt: "N1" },
  { kanji: "顕", onyomi: "ケン", kunyomi: "-", meaningId: "jelas / nyata", meaningEn: "manifest / apparent", strokes: 18, jlpt: "N1" },
  { kanji: "抜", onyomi: "バツ", kunyomi: "ぬ-く", meaningId: "mencabut / unggul", meaningEn: "extract / excel", strokes: 7, jlpt: "N1" },
  { kanji: "遂", onyomi: "スイ", kunyomi: "と-げる", meaningId: "menuntaskan", meaningEn: "accomplish", strokes: 12, jlpt: "N1" },
  { kanji: "襲", onyomi: "シュウ", kunyomi: "おそ-う", meaningId: "mewarisi / menerjang", meaningEn: "follow / attack", strokes: 22, jlpt: "N1" },
  { kanji: "協", onyomi: "キョウ", kunyomi: "-", meaningId: "bekerja sama", meaningEn: "cooperate", strokes: 8, jlpt: "N1" },
  { kanji: "瞰", onyomi: "カン", kunyomi: "-", meaningId: "menatap dari atas", meaningEn: "overlook", strokes: 17, jlpt: "N1" },
  { kanji: "乖", onyomi: "カイ", kunyomi: "そむ-く", meaningId: "menyimpang / terpisah", meaningEn: "diverge", strokes: 8, jlpt: "N1" },
  { kanji: "析", onyomi: "セキ", kunyomi: "-", meaningId: "menganalisis / mengurai", meaningEn: "analyze / split", strokes: 8, jlpt: "N1" },
];
