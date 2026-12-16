export interface HskVocabBankItem {
  hanzi: string;
  pinyin: string;
  meaningId: string;
  meaningEn: string;
  level: "HSK1" | "HSK2" | "HSK3" | "HSK4" | "HSK5" | "HSK6";
  category: string;
}

export interface HanziRadicalPuzzle {
  hanzi: string;
  radicals: [string, string];
  meaningId: string;
  meaningEn: string;
  pinyin: string;
  level: "HSK1" | "HSK2" | "HSK3";
  distractors: string[];
}

// Curated CTI HSK 1-6 Vocabulary Bank (non-overlapping with HSK1_CORE_WORDS)
export const HSK_VOCAB_BANK: HskVocabBankItem[] = [
  // HSK 1 (20)
  { hanzi: "名字", pinyin: "míngzi", meaningId: "Nama", meaningEn: "Name", level: "HSK1", category: "Dasar" },
  { hanzi: "老师", pinyin: "lǎoshī", meaningId: "Guru / Pengajar", meaningEn: "Teacher", level: "HSK1", category: "Orang" },
  { hanzi: "学生", pinyin: "xuésheng", meaningId: "Pelajar / Mahasiswa", meaningEn: "Student", level: "HSK1", category: "Orang" },
  { hanzi: "谢谢", pinyin: "xièxie", meaningId: "Terima kasih", meaningEn: "Thank you", level: "HSK1", category: "Salam" },
  { hanzi: "对不起", pinyin: "duìbuqǐ", meaningId: "Maaf", meaningEn: "Sorry", level: "HSK1", category: "Salam" },
  { hanzi: "明天", pinyin: "míngtiān", meaningId: "Besok", meaningEn: "Tomorrow", level: "HSK1", category: "Waktu" },
  { hanzi: "昨天", pinyin: "zuótiān", meaningId: "Kemarin", meaningEn: "Yesterday", level: "HSK1", category: "Waktu" },
  { hanzi: "喜欢", pinyin: "xǐhuan", meaningId: "Suka", meaningEn: "To like", level: "HSK1", category: "Kata Kerja" },
  { hanzi: "学习", pinyin: "xuéxí", meaningId: "Belajar", meaningEn: "To study", level: "HSK1", category: "Kata Kerja" },
  { hanzi: "工作", pinyin: "gōngzuò", meaningId: "Bekerja / Pekerjaan", meaningEn: "Work / Job", level: "HSK1", category: "Kata Kerja" },
  { hanzi: "家里", pinyin: "jiālǐ", meaningId: "Di rumah", meaningEn: "At home", level: "HSK1", category: "Tempat" },
  { hanzi: "学校", pinyin: "xuéxiào", meaningId: "Sekolah", meaningEn: "School", level: "HSK1", category: "Tempat" },
  { hanzi: "医院", pinyin: "yīyuàn", meaningId: "Rumah sakit", meaningEn: "Hospital", level: "HSK1", category: "Tempat" },
  { hanzi: "米饭", pinyin: "mǐfàn", meaningId: "Nasi putih", meaningEn: "Cooked rice", level: "HSK1", category: "Makanan" },
  { hanzi: "水果", pinyin: "shuǐguǒ", meaningId: "Buah-buahan", meaningEn: "Fruit", level: "HSK1", category: "Makanan" },
  { hanzi: "天气", pinyin: "tiānqì", meaningId: "Cuaca", meaningEn: "Weather", level: "HSK1", category: "Alam" },
  { hanzi: "高兴", pinyin: "gāoxìng", meaningId: "Senang / Gembira", meaningEn: "Happy / Glad", level: "HSK1", category: "Sifat" },
  { hanzi: "认识", pinyin: "rènshi", meaningId: "Mengenal", meaningEn: "To know / meet", level: "HSK1", category: "Kata Kerja" },
  { hanzi: "飞机", pinyin: "fēijī", meaningId: "Pesawat terbang", meaningEn: "Airplane", level: "HSK1", category: "Transportasi" },
  { hanzi: "出租车", pinyin: "chūzūchē", meaningId: "Taksi", meaningEn: "Taxi", level: "HSK1", category: "Transportasi" },

  // HSK 2 (20)
  { hanzi: "准备", pinyin: "zhǔnbèi", meaningId: "Bersiap / Menyiapkan", meaningEn: "Prepare", level: "HSK2", category: "Kata Kerja" },
  { hanzi: "介绍", pinyin: "jièshào", meaningId: "Memperkenalkan", meaningEn: "Introduce", level: "HSK2", category: "Kata Kerja" },
  { hanzi: "帮助", pinyin: "bāngzhù", meaningId: "Membantu / Bantuan", meaningEn: "Help / Assist", level: "HSK2", category: "Kata Kerja" },
  { hanzi: "问题", pinyin: "wèntí", meaningId: "Pertanyaan / Masalah", meaningEn: "Question / Problem", level: "HSK2", category: "Benda" },
  { hanzi: "时间", pinyin: "shíjiān", meaningId: "Waktu / Durasi", meaningEn: "Time", level: "HSK2", category: "Waktu" },
  { hanzi: "已经", pinyin: "yǐjīng", meaningId: "Sudah", meaningEn: "Already", level: "HSK2", category: "Keterangan" },
  { hanzi: "因为", pinyin: "yīnwèi", meaningId: "Karena", meaningEn: "Because", level: "HSK2", category: "Penghubung" },
  { hanzi: "所以", pinyin: "suǒyǐ", meaningId: "Oleh karena itu", meaningEn: "Therefore / So", level: "HSK2", category: "Penghubung" },
  { hanzi: "意思", pinyin: "yìsi", meaningId: "Arti / Maksud", meaningEn: "Meaning", level: "HSK2", category: "Benda" },
  { hanzi: "身体", pinyin: "shēntǐ", meaningId: "Tubuh / Kesehatan", meaningEn: "Body / Health", level: "HSK2", category: "Kesehatan" },
  { hanzi: "运动", pinyin: "yùndòng", meaningId: "Olahraga / Bergerak", meaningEn: "Exercise / Sports", level: "HSK2", category: "Aktivitas" },
  { hanzi: "旅游", pinyin: "lǚyóu", meaningId: "Berwisata", meaningEn: "Travel", level: "HSK2", category: "Aktivitas" },
  { hanzi: "手机", pinyin: "shǒujī", meaningId: "Ponsel / HP", meaningEn: "Mobile phone", level: "HSK2", category: "Teknologi" },
  { hanzi: "便宜", pinyin: "piányi", meaningId: "Murah", meaningEn: "Cheap / Inexpensive", level: "HSK2", category: "Sifat" },
  { hanzi: "快乐", pinyin: "kuàilè", meaningId: "Bahagia", meaningEn: "Joyful / Happy", level: "HSK2", category: "Sifat" },
  { hanzi: "休息", pinyin: "xiūxi", meaningId: "Beristirahat", meaningEn: "Rest", level: "HSK2", category: "Kata Kerja" },
  { hanzi: "开始", pinyin: "kāishǐ", meaningId: "Memulai", meaningEn: "Start / Begin", level: "HSK2", category: "Kata Kerja" },
  { hanzi: "希望", pinyin: "xīwàng", meaningId: "Berharap / Harapan", meaningEn: "Hope / Wish", level: "HSK2", category: "Kata Kerja" },
  { hanzi: "觉得", pinyin: "juéde", meaningId: "Merasa / Berpendapat", meaningEn: "Think / Feel", level: "HSK2", category: "Kata Kerja" },
  { hanzi: "早上", pinyin: "zǎoshang", meaningId: "Pagi hari", meaningEn: "Early morning", level: "HSK2", category: "Waktu" },

  // HSK 3 (20)
  { hanzi: "环境", pinyin: "huánjìng", meaningId: "Lingkungan", meaningEn: "Environment", level: "HSK3", category: "Umum" },
  { hanzi: "习惯", pinyin: "xíguàn", meaningId: "Kebiasaan / Terbiasa", meaningEn: "Habit / Be used to", level: "HSK3", category: "Umum" },
  { hanzi: "决定", pinyin: "juédìng", meaningId: "Memutuskan / Keputusan", meaningEn: "Decide / Decision", level: "HSK3", category: "Kata Kerja" },
  { hanzi: "解决", pinyin: "jiějué", meaningId: "Menyelesaikan (masalah)", meaningEn: "Solve / Resolve", level: "HSK3", category: "Kata Kerja" },
  { hanzi: "参加", pinyin: "cānjiā", meaningId: "Berpartisipasi / Ikut", meaningEn: "Participate / Join", level: "HSK3", category: "Kata Kerja" },
  { hanzi: "提高", pinyin: "tígāo", meaningId: "Meningkatkan", meaningEn: "Improve / Raise", level: "HSK3", category: "Kata Kerja" },
  { hanzi: "关系", pinyin: "guānxi", meaningId: "Hubungan / Kaitan", meaningEn: "Relationship", level: "HSK3", category: "Sosial" },
  { hanzi: "文化", pinyin: "wénhuà", meaningId: "Budaya", meaningEn: "Culture", level: "HSK3", category: "Sosial" },
  { hanzi: "清楚", pinyin: "qīngchu", meaningId: "Jelas / Paham", meaningEn: "Clear", level: "HSK3", category: "Sifat" },
  { hanzi: "仔细", pinyin: "zǐxì", meaningId: "Teliti / Cermat", meaningEn: "Careful / Attentive", level: "HSK3", category: "Sifat" },
  { hanzi: "放心", pinyin: "fàngxīn", meaningId: "Tenang / Tidak khawatir", meaningEn: "Rest assured", level: "HSK3", category: "Perasaan" },
  { hanzi: "关心", pinyin: "guānxīn", meaningId: "Peduli / Memperhatikan", meaningEn: "Care about", level: "HSK3", category: "Perasaan" },
  { hanzi: "比较", pinyin: "bǐjiào", meaningId: "Agak / Membandingkan", meaningEn: "Relatively / Compare", level: "HSK3", category: "Keterangan" },
  { hanzi: "必须", pinyin: "bìxū", meaningId: "Wajib / Harus", meaningEn: "Must", level: "HSK3", category: "Keterangan" },
  { hanzi: "如果", pinyin: "rúguǒ", meaningId: "Jika / Seandainya", meaningEn: "If", level: "HSK3", category: "Penghubung" },
  { hanzi: "不但", pinyin: "búdàn", meaningId: "Bukan hanya", meaningEn: "Not only", level: "HSK3", category: "Penghubung" },
  { hanzi: "影响", pinyin: "yǐngxiǎng", meaningId: "Memengaruhi / Dampak", meaningEn: "Influence / Impact", level: "HSK3", category: "Kata Kerja" },
  { hanzi: "努力", pinyin: "nǔlì", meaningId: "Berusaha keras", meaningEn: "Work hard", level: "HSK3", category: "Kata Kerja" },
  { hanzi: "选择", pinyin: "xuǎnzé", meaningId: "Memilih / Pilihan", meaningEn: "Choose / Choice", level: "HSK3", category: "Kata Kerja" },
  { hanzi: "变化", pinyin: "biànhuà", meaningId: "Perubahan", meaningEn: "Change / Variation", level: "HSK3", category: "Umum" },

  // HSK 4 (20)
  { hanzi: "经验", pinyin: "jīngyàn", meaningId: "Pengalaman", meaningEn: "Experience", level: "HSK4", category: "Kerja" },
  { hanzi: "计划", pinyin: "jìhuà", meaningId: "Rencana / Merencanakan", meaningEn: "Plan", level: "HSK4", category: "Kerja" },
  { hanzi: "负责", pinyin: "fùzé", meaningId: "Bertanggung jawab", meaningEn: "Be responsible for", level: "HSK4", category: "Kerja" },
  { hanzi: "安排", pinyin: "ānpái", meaningId: "Mengatur / Penjadwalan", meaningEn: "Arrange", level: "HSK4", category: "Kerja" },
  { hanzi: "讨论", pinyin: "tǎolùn", meaningId: "Berdiskusi", meaningEn: "Discuss", level: "HSK4", category: "Komunikasi" },
  { hanzi: "鼓励", pinyin: "gǔlì", meaningId: "Memberi semangat", meaningEn: "Encourage", level: "HSK4", category: "Komunikasi" },
  { hanzi: "坚持", pinyin: "jiānchí", meaningId: "Bertahan / Konsisten", meaningEn: "Persist", level: "HSK4", category: "Sikap" },
  { hanzi: "放弃", pinyin: "fàngqì", meaningId: "Menyerah / Melepas", meaningEn: "Give up", level: "HSK4", category: "Sikap" },
  { hanzi: "丰富", pinyin: "fēngfù", meaningId: "Kaya / Beragam", meaningEn: "Rich / Abundant", level: "HSK4", category: "Sifat" },
  { hanzi: "严格", pinyin: "yángé", meaningId: "Ketat / Disiplin", meaningEn: "Strict", level: "HSK4", category: "Sifat" },
  { hanzi: "成功", pinyin: "chénggōng", meaningId: "Sukses / Berhasil", meaningEn: "Succeed / Success", level: "HSK4", category: "Umum" },
  { hanzi: "失败", pinyin: "shībài", meaningId: "Gagal", meaningEn: "Fail", level: "HSK4", category: "Umum" },
  { hanzi: "联系", pinyin: "liánxì", meaningId: "Menghubungi / Kontak", meaningEn: "Contact", level: "HSK4", category: "Komunikasi" },
  { hanzi: "总结", pinyin: "zǒngjié", meaningId: "Merangkum / Kesimpulan", meaningEn: "Summarize", level: "HSK4", category: "Akademik" },
  { hanzi: "内容", pinyin: "nèiróng", meaningId: "Isi / Konten", meaningEn: "Content", level: "HSK4", category: "Akademik" },
  { hanzi: "适合", pinyin: "shìhé", meaningId: "Cocok / Sesuai", meaningEn: "Suit / Fit", level: "HSK4", category: "Kata Kerja" },
  { hanzi: "尽管", pinyin: "jǐnguǎn", meaningId: "Meskipun", meaningEn: "Even though", level: "HSK4", category: "Penghubung" },
  { hanzi: "然而", pinyin: "rán'ér", meaningId: "Namun / Akan tetapi", meaningEn: "However", level: "HSK4", category: "Penghubung" },
  { hanzi: "发展", pinyin: "fāzhǎn", meaningId: "Berkembang / Pembangunan", meaningEn: "Develop", level: "HSK4", category: "Sosial" },
  { hanzi: "能力", pinyin: "nénglì", meaningId: "Kemampuan", meaningEn: "Ability / Capability", level: "HSK4", category: "Kerja" },

  // HSK 5 (20)
  { hanzi: "效率", pinyin: "xiàolǜ", meaningId: "Efisiensi", meaningEn: "Efficiency", level: "HSK5", category: "Bisnis" },
  { hanzi: "目标", pinyin: "mùbiāo", meaningId: "Target / Tujuan", meaningEn: "Goal / Objective", level: "HSK5", category: "Bisnis" },
  { hanzi: "策略", pinyin: "cèlüè", meaningId: "Strategi", meaningEn: "Strategy", level: "HSK5", category: "Bisnis" },
  { hanzi: "现象", pinyin: "xiànxiàng", meaningId: "Fenomena", meaningEn: "Phenomenon", level: "HSK5", category: "Akademik" },
  { hanzi: "趋势", pinyin: "qūshì", meaningId: "Tren / Kecenderungan", meaningEn: "Trend", level: "HSK5", category: "Akademik" },
  { hanzi: "观念", pinyin: "guānniàn", meaningId: "Konsep / Pandangan", meaningEn: "Concept / Mindset", level: "HSK5", category: "Pemikiran" },
  { hanzi: "分析", pinyin: "fēnxī", meaningId: "Menganalisis / Analisis", meaningEn: "Analyze", level: "HSK5", category: "Akademik" },
  { hanzi: "沟通", pinyin: "gōutōng", meaningId: "Berkomunikasi", meaningEn: "Communicate", level: "HSK5", category: "Sosial" },
  { hanzi: "珍惜", pinyin: "zhēnxī", meaningId: "Menghargai", meaningEn: "Cherish / Value", level: "HSK5", category: "Sikap" },
  { hanzi: "保持", pinyin: "bǎochí", meaningId: "Menjaga / Mempertahankan", meaningEn: "Maintain", level: "HSK5", category: "Kata Kerja" },
  { hanzi: "面临", pinyin: "miànlín", meaningId: "Menghadapi", meaningEn: "Confront / Face", level: "HSK5", category: "Kata Kerja" },
  { hanzi: "承担", pinyin: "chéngdān", meaningId: "Menanggung (tugas/risiko)", meaningEn: "Undertake / Bear", level: "HSK5", category: "Kerja" },
  { hanzi: "改善", pinyin: "gǎishàn", meaningId: "Memperbaiki (kondisi)", meaningEn: "Improve (situation)", level: "HSK5", category: "Kata Kerja" },
  { hanzi: "避免", pinyin: "bìmiǎn", meaningId: "Menghindari", meaningEn: "Avoid", level: "HSK5", category: "Kata Kerja" },
  { hanzi: "促进", pinyin: "cùjìn", meaningId: "Mendorong kemajuan", meaningEn: "Promote", level: "HSK5", category: "Sosial" },
  { hanzi: "明显", pinyin: "míngxiǎn", meaningId: "Jelas / Nyata", meaningEn: "Obvious / Clear", level: "HSK5", category: "Sifat" },
  { hanzi: "深刻", pinyin: "shēnkè", meaningId: "Mendalam / Berkesan", meaningEn: "Profound / Deep", level: "HSK5", category: "Sifat" },
  { hanzi: "谦虚", pinyin: "qiānxū", meaningId: "Rendah hati", meaningEn: "Modest / Humble", level: "HSK5", category: "Sifat" },
  { hanzi: "毕竟", pinyin: "bìjìng", meaningId: "Bagaimanapun juga", meaningEn: "After all", level: "HSK5", category: "Keterangan" },
  { hanzi: "从而", pinyin: "cóng'ér", meaningId: "Sehingga / Akibatnya", meaningEn: "Thus / Thereby", level: "HSK5", category: "Penghubung" },

  // HSK 6 (20)
  { hanzi: "贯彻", pinyin: "guànchè", meaningId: "Melaksanakan secara konsisten", meaningEn: "Implement thoroughly", level: "HSK6", category: "Formal" },
  { hanzi: "兼顾", pinyin: "jiāngù", meaningId: "Mempertimbangkan keduanya sekaligus", meaningEn: "Balance multiple priorities", level: "HSK6", category: "Formal" },
  { hanzi: "循序渐进", pinyin: "xúnxù-jiànjìn", meaningId: "Maju bertahap langkah demi langkah", meaningEn: "Progress step by step", level: "HSK6", category: "Chengyu" },
  { hanzi: "实事求是", pinyin: "shíshì-qiúshì", meaningId: "Objektif sesuai fakta", meaningEn: "Seek truth from facts", level: "HSK6", category: "Chengyu" },
  { hanzi: "当务之急", pinyin: "dāngwù-zhījí", meaningId: "Prioritas mendesak saat ini", meaningEn: "Top urgent priority", level: "HSK6", category: "Chengyu" },
  { hanzi: "举足轻重", pinyin: "jǔzú-qīngzhòng", meaningId: "Sangat menentukan / Berpengaruh besar", meaningEn: "Play a decisive role", level: "HSK6", category: "Chengyu" },
  { hanzi: "凸显", pinyin: "tūxiǎn", meaningId: "Menonjolkan secara jelas", meaningEn: "Highlight prominently", level: "HSK6", category: "Akademik" },
  { hanzi: "弥补", pinyin: "míbǔ", meaningId: "Menutupi kekurangan", meaningEn: "Make up for / Compensate", level: "HSK6", category: "Kata Kerja" },
  { hanzi: "遏制", pinyin: "èzhì", meaningId: "Membendung / Mengendalikan", meaningEn: "Contain / Curb", level: "HSK6", category: "Kata Kerja" },
  { hanzi: "蕴含", pinyin: "yùnhán", meaningId: "Mengandung makna tersirat", meaningEn: "Contain / Imply", level: "HSK6", category: "Akademik" },
  { hanzi: "严谨", pinyin: "yánjǐn", meaningId: "Cermat & logis ketat", meaningEn: "Rigorous", level: "HSK6", category: "Sifat" },
  { hanzi: "妥善", pinyin: "tuǒshàn", meaningId: "Dengan tepat & bijaksana", meaningEn: "Properly / Appropriately", level: "HSK6", category: "Sifat" },
  { hanzi: "蓬勃", pinyin: "péngbó", meaningId: "Berkembang pesat penuh semangat", meaningEn: "Vigorous / Booming", level: "HSK6", category: "Sifat" },
  { hanzi: "洞察", pinyin: "dòngchá", meaningId: "Memahami tajam / Wawasan dalam", meaningEn: "Gain deep insight", level: "HSK6", category: "Pemikiran" },
  { hanzi: "凝聚", pinyin: "níngjù", meaningId: "Menyatukan kekuatan", meaningEn: "Consolidate / Rally", level: "HSK6", category: "Sosial" },
  { hanzi: "权衡", pinyin: "quánhéng", meaningId: "Menimbang untung-rugi", meaningEn: "Weigh pros and cons", level: "HSK6", category: "Pemikiran" },
  { hanzi: "倡导", pinyin: "chàngdǎo", meaningId: "Mempelopori / Mengampanyekan", meaningEn: "Advocate", level: "HSK6", category: "Sosial" },
  { hanzi: "协调", pinyin: "xiétiáo", meaningId: "Menyelaraskan / Koordinasi", meaningEn: "Coordinate / Harmonize", level: "HSK6", category: "Bisnis" },
  { hanzi: "履行", pinyin: "lǚxíng", meaningId: "Menunaikan (kewajiban/janji)", meaningEn: "Fulfill (duties/contracts)", level: "HSK6", category: "Formal" },
  { hanzi: "显著", pinyin: "xiǎnzhù", meaningId: "Signifikan / Mencolok", meaningEn: "Significant / Notable", level: "HSK6", category: "Akademik" },
];

export const HANZI_RADICAL_PUZZLES: HanziRadicalPuzzle[] = [
  { hanzi: "好", radicals: ["女", "子"], meaningId: "baik / suka (hǎo)", meaningEn: "good / like (hǎo)", pinyin: "hǎo", level: "HSK1", distractors: ["日", "月", "木", "火"] },
  { hanzi: "明", radicals: ["日", "月"], meaningId: "terang / besok (míng)", meaningEn: "bright / tomorrow (míng)", pinyin: "míng", level: "HSK1", distractors: ["水", "山", "口", "田"] },
  { hanzi: "休", radicals: ["亻", "木"], meaningId: "istirahat (xiū)", meaningEn: "rest (xiū)", pinyin: "xiū", level: "HSK1", distractors: ["日", "火", "土", "门"] },
  { hanzi: "林", radicals: ["木", "木"], meaningId: "hutan / pepohonan (lín)", meaningEn: "woods / grove (lín)", pinyin: "lín", level: "HSK2", distractors: ["水", "火", "山", "石"] },
  { hanzi: "从", radicals: ["人", "人"], meaningId: "mengikuti / dari (cóng)", meaningEn: "follow / from (cóng)", pinyin: "cóng", level: "HSK2", distractors: ["口", "手", "心", "木"] },
  { hanzi: "男", radicals: ["田", "力"], meaningId: "pria / laki-laki (nán)", meaningEn: "male / man (nán)", pinyin: "nán", level: "HSK1", distractors: ["女", "山", "心", "目"] },
  { hanzi: "鲜", radicals: ["鱼", "羊"], meaningId: "segar / lezat (xiān)", meaningEn: "fresh (xiān)", pinyin: "xiān", level: "HSK3", distractors: ["水", "米", "口", "木"] },
  { hanzi: "问", radicals: ["门", "口"], meaningId: "bertanya (wèn)", meaningEn: "ask (wèn)", pinyin: "wèn", level: "HSK2", distractors: ["耳", "目", "日", "心"] },
  { hanzi: "闻", radicals: ["门", "耳"], meaningId: "mendengar / berita (wén)", meaningEn: "hear / news (wén)", pinyin: "wén", level: "HSK3", distractors: ["口", "手", "木", "火"] },
  { hanzi: "想", radicals: ["相", "心"], meaningId: "berpikir / ingin (xiǎng)", meaningEn: "think / want (xiǎng)", pinyin: "xiǎng", level: "HSK1", distractors: ["口", "手", "日", "土"] },
  { hanzi: "思", radicals: ["田", "心"], meaningId: "memikirkan / merenung (sī)", meaningEn: "think / reflect (sī)", pinyin: "sī", level: "HSK2", distractors: ["目", "力", "火", "水"] },
  { hanzi: "吃", radicals: ["口", "乞"], meaningId: "makan (chī)", meaningEn: "eat (chī)", pinyin: "chī", level: "HSK1", distractors: ["手", "木", "日", "月"] },
];
