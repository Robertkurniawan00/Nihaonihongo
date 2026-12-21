import type { HskVocabBankItem } from "./hskExtendedData.ts";

/**
 * Supplemental authentic HSK 1–6 vocabulary (10 entries per tier = +60 items),
 * non-overlapping with HSK1_CORE_WORDS and HSK_VOCAB_BANK.
 */
export const SUPPLEMENTAL_HSK_VOCAB: HskVocabBankItem[] = [
  // HSK 1 (+10)
  { hanzi: "朋友", pinyin: "péngyou", meaningId: "Teman", meaningEn: "Friend", level: "HSK1", category: "Orang" },
  { hanzi: "医生", pinyin: "yīshēng", meaningId: "Dokter", meaningEn: "Doctor", level: "HSK1", category: "Profesi" },
  { hanzi: "商店", pinyin: "shāngdiàn", meaningId: "Toko", meaningEn: "Shop / Store", level: "HSK1", category: "Tempat" },
  { hanzi: "电脑", pinyin: "diànnǎo", meaningId: "Komputer", meaningEn: "Computer", level: "HSK1", category: "Teknologi" },
  { hanzi: "电视", pinyin: "diànshì", meaningId: "Televisi", meaningEn: "Television", level: "HSK1", category: "Harian" },
  { hanzi: "电影", pinyin: "diànyǐng", meaningId: "Film", meaningEn: "Movie", level: "HSK1", category: "Hiburan" },
  { hanzi: "衣服", pinyin: "yīfu", meaningId: "Pakaian", meaningEn: "Clothes", level: "HSK1", category: "Harian" },
  { hanzi: "椅子", pinyin: "yǐzi", meaningId: "Kursi", meaningEn: "Chair", level: "HSK1", category: "Benda" },
  { hanzi: "桌子", pinyin: "zhuōzi", meaningId: "Meja", meaningEn: "Table / Desk", level: "HSK1", category: "Benda" },
  { hanzi: "分钟", pinyin: "fēnzhōng", meaningId: "Menit", meaningEn: "Minute", level: "HSK1", category: "Waktu" },

  // HSK 2 (+10)
  { hanzi: "机场", pinyin: "jīchǎng", meaningId: "Bandara", meaningEn: "Airport", level: "HSK2", category: "Transportasi" },
  { hanzi: "火车站", pinyin: "huǒchēzhàn", meaningId: "Stasiun kereta", meaningEn: "Train station", level: "HSK2", category: "Transportasi" },
  { hanzi: "教室", pinyin: "jiàoshì", meaningId: "Ruang kelas", meaningEn: "Classroom", level: "HSK2", category: "Pendidikan" },
  { hanzi: "考试", pinyin: "kǎoshì", meaningId: "Ujian", meaningEn: "Exam", level: "HSK2", category: "Pendidikan" },
  { hanzi: "公司", pinyin: "gōngsī", meaningId: "Perusahaan", meaningEn: "Company", level: "HSK2", category: "Kerja" },
  { hanzi: "生病", pinyin: "shēngbìng", meaningId: "Sakit / jatuh sakit", meaningEn: "Get sick", level: "HSK2", category: "Kesehatan" },
  { hanzi: "起床", pinyin: "qǐchuáng", meaningId: "Bangun tidur", meaningEn: "Get up", level: "HSK2", category: "Harian" },
  { hanzi: "跑步", pinyin: "pǎobù", meaningId: "Berlari / joging", meaningEn: "Jog / run", level: "HSK2", category: "Olahraga" },
  { hanzi: "游泳", pinyin: "yóuyǒng", meaningId: "Berenang", meaningEn: "Swim", level: "HSK2", category: "Olahraga" },
  { hanzi: "颜色", pinyin: "yánsè", meaningId: "Warna", meaningEn: "Color", level: "HSK2", category: "Umum" },

  // HSK 3 (+10)
  { hanzi: "护照", pinyin: "hùzhào", meaningId: "Paspor", meaningEn: "Passport", level: "HSK3", category: "Perjalanan" },
  { hanzi: "行李", pinyin: "xíngli", meaningId: "Bagasi / koper", meaningEn: "Luggage", level: "HSK3", category: "Perjalanan" },
  { hanzi: "电梯", pinyin: "diàntī", meaningId: "Lift / eskalator", meaningEn: "Elevator", level: "HSK3", category: "Tempat" },
  { hanzi: "信用卡", pinyin: "xìnyòngkǎ", meaningId: "Kartu kredit", meaningEn: "Credit card", level: "HSK3", category: "Keuangan" },
  { hanzi: "会议", pinyin: "huìyì", meaningId: "Rapat / konferensi", meaningEn: "Meeting", level: "HSK3", category: "Kerja" },
  { hanzi: "经理", pinyin: "jīnglǐ", meaningId: "Manajer", meaningEn: "Manager", level: "HSK3", category: "Kerja" },
  { hanzi: "成绩", pinyin: "chéngjì", meaningId: "Nilai / prestasi", meaningEn: "Grade / result", level: "HSK3", category: "Pendidikan" },
  { hanzi: "健康", pinyin: "jiànkāng", meaningId: "Sehat / kesehatan", meaningEn: "Healthy / health", level: "HSK3", category: "Kesehatan" },
  { hanzi: "地图", pinyin: "dìtú", meaningId: "Peta", meaningEn: "Map", level: "HSK3", category: "Perjalanan" },
  { hanzi: "新闻", pinyin: "xīnwén", meaningId: "Berita", meaningEn: "News", level: "HSK3", category: "Media" },

  // HSK 4 (+10)
  { hanzi: "申请", pinyin: "shēnqǐng", meaningId: "Mengajukan permohonan", meaningEn: "Apply for", level: "HSK4", category: "Kerja" },
  { hanzi: "招聘", pinyin: "zhāopìn", meaningId: "Merekrut / lowongan", meaningEn: "Recruit", level: "HSK4", category: "Kerja" },
  { hanzi: "加班", pinyin: "jiābān", meaningId: "Lembur", meaningEn: "Work overtime", level: "HSK4", category: "Kerja" },
  { hanzi: "积累", pinyin: "jīlěi", meaningId: "Mengakumulasi", meaningEn: "Accumulate", level: "HSK4", category: "Belajar" },
  { hanzi: "效果", pinyin: "xiàoguǒ", meaningId: "Efek / hasil", meaningEn: "Effect / result", level: "HSK4", category: "Analisis" },
  { hanzi: "效率", pinyin: "xiàolǜ", meaningId: "Efisiensi", meaningEn: "Efficiency", level: "HSK4", category: "Kerja" },
  { hanzi: "适应", pinyin: "shìyìng", meaningId: "Beradaptasi", meaningEn: "Adapt", level: "HSK4", category: "Sikap" },
  { hanzi: "标准", pinyin: "biāozhǔn", meaningId: "Standar", meaningEn: "Standard", level: "HSK4", category: "Umum" },
  { hanzi: "重点", pinyin: "zhòngdiǎn", meaningId: "Poin utama / fokus", meaningEn: "Key point", level: "HSK4", category: "Analisis" },
  { hanzi: "总结", pinyin: "zǒngjié", meaningId: "Merangkum / kesimpulan", meaningEn: "Summarize", level: "HSK4", category: "Belajar" },

  // HSK 5 (+10)
  { hanzi: "原则", pinyin: "yuánzé", meaningId: "Prinsip dasar", meaningEn: "Principle", level: "HSK5", category: "Formal" },
  { hanzi: "结构", pinyin: "jiégòu", meaningId: "Struktur / susunan", meaningEn: "Structure", level: "HSK5", category: "Analisis" },
  { hanzi: "趋势", pinyin: "qūshì", meaningId: "Tren / kecenderungan", meaningEn: "Trend", level: "HSK5", category: "Data" },
  { hanzi: "权衡", pinyin: "quánhéng", meaningId: "Menimbang untung-rugi", meaningEn: "Weigh pros/cons", level: "HSK5", category: "Bisnis" },
  { hanzi: "预算", pinyin: "yùsuàn", meaningId: "Anggaran biaya", meaningEn: "Budget", level: "HSK5", category: "Ekonomi" },
  { hanzi: "资源", pinyin: "zīyuán", meaningId: "Sumber daya", meaningEn: "Resource", level: "HSK5", category: "Ekonomi" },
  { hanzi: "核心", pinyin: "héxīn", meaningId: "Inti / pusat", meaningEn: "Core", level: "HSK5", category: "Analisis" },
  { hanzi: "专注", pinyin: "zhuānzhù", meaningId: "Fokus penuh", meaningEn: "Focused / dedicated", level: "HSK5", category: "Sikap" },
  { hanzi: "逻辑", pinyin: "luójí", meaningId: "Logika", meaningEn: "Logic", level: "HSK5", category: "Akademik" },
  { hanzi: "客观", pinyin: "kèguān", meaningId: "Objektif", meaningEn: "Objective", level: "HSK5", category: "Analisis" },

  // HSK 6 (+10)
  { hanzi: "洞察", pinyin: "dòngchá", meaningId: "Wawasan mendalam", meaningEn: "Insight", level: "HSK6", category: "Akademik" },
  { hanzi: "严谨", pinyin: "yánjǐn", meaningId: "Ketat / teliti sekali", meaningEn: "Rigorous", level: "HSK6", category: "Akademik" },
  { hanzi: "精简", pinyin: "jīngjiǎn", meaningId: "Menyederhanakan", meaningEn: "Streamline", level: "HSK6", category: "Bisnis" },
  { hanzi: "瓶颈", pinyin: "píngjǐng", meaningId: "Hambatan utama", meaningEn: "Bottleneck", level: "HSK6", category: "Analisis" },
  { hanzi: "统筹", pinyin: "tǒngchóu", meaningId: "Koordinasi menyeluruh", meaningEn: "Overall planning", level: "HSK6", category: "Manajemen" },
  { hanzi: "契机", pinyin: "qìjī", meaningId: "Momentum / titik balik", meaningEn: "Turning point", level: "HSK6", category: "Formal" },
  { hanzi: "蕴含", pinyin: "yùnhán", meaningId: "Mengandung makna dalam", meaningEn: "Embody / contain", level: "HSK6", category: "Sastra" },
  { hanzi: "妥协", pinyin: "tuǒxié", meaningId: "Berkompromi", meaningEn: "Compromise", level: "HSK6", category: "Komunikasi" },
  { hanzi: "冗余", pinyin: "rǒngyú", meaningId: "Berlebihan / redundan", meaningEn: "Redundant", level: "HSK6", category: "Teknis" },
  { hanzi: "循序", pinyin: "xúnxù", meaningId: "Mengikuti urutan", meaningEn: "Step-by-step", level: "HSK6", category: "Belajar" },
];
