import type { MockQuestion } from "./curriculumData.ts";

export const EXPANDED_MOCK_QUESTIONS_HSK: MockQuestion[] = [
  {
    "id": "hsk-ex-111",
    "program": "HSK",
    "level": "HSK1",
    "section": "grammar",
    "speakText": "今天星期几？",
    "q": "今天星期( ＿＿ )？\nKata tanya HSK 1 untuk menanyakan hari dalam minggu:",
    "qEn": "今天星期( ＿＿ )？\nHSK 1 question word to ask the day of the week:",
    "options": [
      "什么",
      "谁",
      "多少",
      "几"
    ],
    "optionsEn": [
      "什么",
      "谁",
      "多少",
      "几"
    ],
    "correct": 3,
    "explanation": "星期几 menanyakan hari (Senin–Sabtu).",
    "explanationEn": "Explanation: 星期几 asks which day of the week (Monday–Saturday). Example: 今天星期五，明天周末。"
  },
  {
    "id": "hsk-ex-112",
    "program": "HSK",
    "level": "HSK1",
    "section": "script",
    "speakText": "马",
    "q": "ā á ǎ à (四声)\nManakah nada ke-3 (上声 / nada turun-naik) pada suku kata 'ma' yang berarti 'kuda' (马)?",
    "qEn": "ā á ǎ à (四声)\nWhich is the 3rd tone (上声 / dipping tone) on 'ma' meaning 'horse' (马)?",
    "options": [
      "mǎ",
      "mā",
      "má",
      "mà"
    ],
    "optionsEn": [
      "mǎ",
      "mā",
      "má",
      "mà"
    ],
    "correct": 0,
    "explanation": "Nada Mandarin mengubah arti total: 1 datar, 2 naik, 3 turun-naik, 4 turun tajam.",
    "explanationEn": "Explanation: Mandarin tones change word meaning completely: 1st flat, 2nd rising, 3rd dipping, 4th falling. 妈(mā) 麻(má) 马(mǎ) 骂(mà)."
  },
  {
    "id": "hsk-ex-113",
    "program": "HSK",
    "level": "HSK1",
    "section": "grammar",
    "speakText": "桌子上有一台电脑",
    "q": "桌子上( ＿＿ )一台电脑\nPilih kata kerja keberadaan ('ada di atas meja'):",
    "qEn": "桌子上( ＿＿ )一台电脑\nChoose the verb of existence ('there is a computer on the desk'):",
    "options": [
      "是",
      "有",
      "坐",
      "在"
    ],
    "optionsEn": [
      "是",
      "有",
      "坐",
      "在"
    ],
    "correct": 1,
    "explanation": "Tempat + 有 + Benda menyatakan keberadaan tak tentu.",
    "explanationEn": "Explanation: [Location + 有 + Noun] expresses indefinite existence ('there is...')."
  },
  {
    "id": "hsk-ex-114",
    "program": "HSK",
    "level": "HSK2",
    "section": "vocab",
    "speakText": "请别担心，我已经准备好了",
    "q": "请别( ＿＿ )，我已经准备好了\nKosakata HSK 2 'khawatir / cemas':",
    "qEn": "请别( ＿＿ )，我已经准备好了\nHSK 2 vocabulary for 'worry / feel anxious':",
    "options": [
      "帮忙",
      "介绍",
      "担心",
      "打算"
    ],
    "optionsEn": [
      "帮忙",
      "介绍",
      "担心",
      "打算"
    ],
    "correct": 2,
    "explanation": "别担心 = jangan khawatir.",
    "explanationEn": "Explanation: 别担心 = Don't worry."
  },
  {
    "id": "hsk-ex-115",
    "program": "HSK",
    "level": "HSK2",
    "section": "grammar",
    "speakText": "他比我高一点儿",
    "q": "他( ＿＿ )我高一点儿\nKata pembanding standar HSK 2 ('Dia sedikit lebih tinggi dariku'):",
    "qEn": "他( ＿＿ )我高一点儿\nStandard HSK 2 comparison marker ('He is a bit taller than me'):",
    "options": [
      "对",
      "向",
      "跟",
      "比"
    ],
    "optionsEn": [
      "对",
      "向",
      "跟",
      "比"
    ],
    "correct": 3,
    "explanation": "A + 比 + B + Kata Sifat menyatakan perbandingan.",
    "explanationEn": "Explanation: [A + 比 + B + Adjective] expresses comparison."
  },
  {
    "id": "hsk-ex-116",
    "program": "HSK",
    "level": "HSK3",
    "section": "vocab",
    "speakText": "耐心",
    "q": "Arti sifat baik HSK 3 (对学生很有耐心):",
    "qEn": "Meaning of the HSK 3 positive trait in '对学生很有耐心':",
    "options": [
      "Sabar / penuh kesabaran",
      "Sangat keras kepala",
      "Terburu-buru",
      "Pemalu sekali"
    ],
    "optionsEn": [
      "Patient / full of patience",
      "Very stubborn",
      "Too hasty",
      "Very shy"
    ],
    "correct": 0,
    "explanation": "耐 (tahan) + 心 (hati) = sabar.",
    "explanationEn": "Explanation: 耐 (endure) + 心 (heart) = patient (耐心)."
  },
  {
    "id": "hsk-ex-117",
    "program": "HSK",
    "level": "HSK4",
    "section": "grammar",
    "speakText": "自从我认识他以来，他从来没迟到过",
    "q": "( ＿＿ )我认识他以来，他从来没迟到过\nPasangan kata depan HSK 4 pasangan '以来' ('sejak saat itu hingga kini'):",
    "qEn": "( ＿＿ )我认识他以来，他从来没迟到过\nHSK 4 preposition pairing with '以来' ('ever since...'):",
    "options": [
      "按照",
      "自从",
      "除了",
      "关于"
    ],
    "optionsEn": [
      "按照",
      "自从",
      "除了",
      "关于"
    ],
    "correct": 1,
    "explanation": "自从... 以来 = sejak... hingga sekarang.",
    "explanationEn": "Explanation: 自从……以来 = ever since... up to now."
  },
  {
    "id": "hsk-ex-118",
    "program": "HSK",
    "level": "HSK4",
    "section": "vocab",
    "speakText": "经验丰富",
    "q": "经验丰富\nMakna frasa rekrutmen kerja HSK 4 ini:",
    "qEn": "经验丰富\nMeaning of this HSK 4 workplace phrase:",
    "options": [
      "Baru saja lulus kuliah",
      "Menolak tugas lapangan",
      "Berpengalaman luas / kaya pengalaman",
      "Kekurangan pengalaman kerja"
    ],
    "optionsEn": [
      "Fresh graduate",
      "Refusing field work",
      "Richly experienced",
      "Lacking work experience"
    ],
    "correct": 2,
    "explanation": "经验 (pengalaman) + 丰富 (kaya/melimpah).",
    "explanationEn": "Explanation: 经验 (experience) + 丰富 (rich/abundant)."
  },
  {
    "id": "hsk-ex-119",
    "program": "HSK",
    "level": "HSK3",
    "section": "script",
    "speakText": "明 林 休",
    "q": "木 + 木 = 林 ； 火 + ？ = 炎\nBagaimana pembentukan makna Hanzi 會意字 (Huiyi) seperti 明 (日+月 = terang) dan 休 (亻+木 = istirahat)?",
    "qEn": "木 + 木 = 林 ； 火 + ？ = 炎\nHow do compound ideographs 会意字 (Huìyì) like 明 (日+月 = bright) and 休 (亻+木 = rest) create meaning?",
    "options": [
      "Memotong bagian atas huruf secara acak",
      "Menghilangkan seluruh radikal penyusun",
      "Hanya meniru bunyi bahasa asing",
      "Menggabungkan dua/lebih unsur makna untuk arti baru"
    ],
    "optionsEn": [
      "Randomly cutting off top strokes",
      "Removing all semantic radicals",
      "Imitating foreign loanword sounds",
      "Combining two or more meaning components for a new idea"
    ],
    "correct": 3,
    "explanation": "Memahami 会意 membantu mengingat ribuan Hanzi dengan cepat.",
    "explanationEn": "Explanation: Understanding 会意字 helps learners decode and retain thousands of Hanzi logically."
  },
  {
    "id": "hsk-ex-120",
    "program": "HSK",
    "level": "HSK5",
    "section": "grammar",
    "speakText": "这件事我根本不知道，你别问我了",
    "q": "这件事我( ＿＿ )不知道，你别问我了\nKata keterangan HSK 5 untuk penekanan mutlak ('sama sekali tidak tahu'):",
    "qEn": "这件事我( ＿＿ )不知道，你别问我了\nHSK 5 adverb for total negation ('do not know at all'):",
    "options": [
      "根本",
      "几乎",
      "偶尔",
      "仿佛"
    ],
    "optionsEn": [
      "根本",
      "几乎",
      "偶尔",
      "仿佛"
    ],
    "correct": 0,
    "explanation": "根本 + 不/没 = sama sekali tidak.",
    "explanationEn": "Explanation: 根本 + 不/没 = not at all / simply don't."
  },
  {
    "id": "hsk-ex-121",
    "program": "HSK",
    "level": "HSK5",
    "section": "reading",
    "speakText": "尽管面临重重困难，团队依然按期交付了成果",
    "q": "尽管面临重重困难，团队依然按期交付了成果\nMakna teks HSK 5–6 di atas:",
    "qEn": "尽管面临重重困难，团队依然按期交付了成果\nMeaning of the HSK 5–6 sentence above:",
    "options": [
      "Karena banyak kesulitan, tim menunda proyek tanpa batas",
      "Walaupun menghadapi banyak kesulitan, tim tetap menyerahkan hasil tepat waktu",
      "Hasil proyek tidak dapat diterima karena keterlambatan",
      "Tim menghindari semua tantangan agar cepat selesai"
    ],
    "optionsEn": [
      "Due to many obstacles, the team delayed the project indefinitely",
      "Despite facing heavy difficulties, the team still delivered results on schedule",
      "Project results were rejected because of delays",
      "The team avoided every challenge to finish early"
    ],
    "correct": 1,
    "explanation": "尽管..., 依然... = walaupun..., tetap saja...",
    "explanationEn": "Explanation: 尽管……，依然…… = although / despite..., still..."
  },
  {
    "id": "hsk-ex-122",
    "program": "HSK",
    "level": "HSK6",
    "section": "vocab",
    "speakText": "实事求是",
    "q": "实事求是\nArti Chengyu resmi HSK 6 yang sering dipakai dalam analisis akademik & bisnis:",
    "qEn": "实事求是\nMeaning of this formal HSK 6 Chengyu common in academic & business analysis:",
    "options": [
      "Membuat keputusan berdasarkan tebakan belaka",
      "Meniru ide orang lain tanpa verifikasi",
      "Mencari kebenaran berdasarkan fakta nyata (objektif & realistis)",
      "Membesar-besarkan prestasi agar dipuji"
    ],
    "optionsEn": [
      "Making decisions on pure guesses",
      "Copying others' ideas without checking",
      "Seeking truth from facts (objective & realistic)",
      "Exaggerating achievements for praise"
    ],
    "correct": 2,
    "explanation": "Ungkapan inti penutur asli dalam laporan formal.",
    "explanationEn": "Explanation: Core native idiom expressing fact-based objectivity in formal reports."
  },
  {
    "id": "hsk-ex-123",
    "program": "HSK",
    "level": "HSK5",
    "section": "vocab",
    "speakText": "莫名其妙",
    "q": "莫名其妙\nArti Chengyu percakapan penutur asli HSK 6:",
    "qEn": "莫名其妙\nMeaning of this everyday HSK 6 conversational Chengyu:",
    "options": [
      "Sangat indah luar biasa",
      "Sudah direncanakan secara matang",
      "Sangat fasih berbicara di depan umum",
      "Membingungkan / aneh tidak jelas sebabnya"
    ],
    "optionsEn": [
      "Astonishingly beautiful",
      "Carefully planned ahead",
      "Eloquently spoken",
      "Baffling / inexplicable without clear reason"
    ],
    "correct": 3,
    "explanation": "Dipakai luas dalam keseharian penutur asli Mandarin.",
    "explanationEn": "Explanation: Widely used in everyday Mandarin to describe confusing or odd behavior."
  },
  {
    "id": "hsk-ex-124",
    "program": "HSK",
    "level": "HSK5",
    "section": "reading",
    "speakText": "总而言之，改革并非一蹴而就之事",
    "q": "总而言之，改革并非一蹴而就之事\nDalam kalimat level HSK 6/Native tersebut, arti 「一蹴而就」 adalah:",
    "qEn": "总而言之，改革并非一蹴而就之事\nIn this HSK 6 formal sentence, 「一蹴而就」 means:",
    "options": [
      "Berhasil secara instan dalam sekali langkah",
      "Batal sebelum proyek dimulai",
      "Berjalan sangat lambat dan hati-hati",
      "Memerlukan biaya tak terbatas"
    ],
    "optionsEn": [
      "Succeeding instantly in one step",
      "Cancelled before starting",
      "Progressing slowly and cautiously",
      "Requiring unlimited budget"
    ],
    "correct": 0,
    "explanation": "并非一蹴而就 = tidak dapat diraih secara instan.",
    "explanationEn": "Explanation: 并非一蹴而就 = cannot be achieved overnight in a single bound."
  },
  {
    "id": "hsk-ex-125",
    "program": "HSK",
    "level": "HSK1",
    "section": "script",
    "speakText": "去学校",
    "q": "q / x / j + ü (拼音规则)\nBagaimana penulisan Pinyin yang benar untuk bunyi j/q/x diikuti vokal ü?",
    "qEn": "q / x / j + ü (拼音规则)\nHow is ü written in Pinyin after initials j, q, and x?",
    "options": [
      "jü / qü / xü wajib bertitik",
      "ju / qu / xu (titik di atas u dihilangkan)",
      "jiu / qiu / xiu",
      "jou / qou / xou"
    ],
    "optionsEn": [
      "jü / qü / xü (must keep umlaut dots)",
      "ju / qu / xu (the two dots are dropped)",
      "jiu / qiu / xiu",
      "jou / qou / xou"
    ],
    "correct": 1,
    "explanation": "Huruf j, q, x, y tidak pernah bertemu u biasa, sehingga ü ditulis u tanpa dua titik.",
    "explanationEn": "Explanation: Because j, q, x, y never combine with plain u, ü drops the two dots and is spelled u."
  },
  {
    "id": "hsk-ex-126",
    "program": "HSK",
    "level": "HSK1",
    "section": "vocab",
    "speakText": "现在几点？",
    "q": "现在几( ＿＿ )？\nKata satuan waktu untuk menanyakan jam (\"Jam berapa sekarang?\"):",
    "qEn": "现在几( ＿＿ )？\nTime unit used to ask the hour ('What time is it now?'):",
    "options": [
      "岁",
      "号",
      "点",
      "个"
    ],
    "optionsEn": [
      "岁",
      "号",
      "点",
      "个"
    ],
    "correct": 2,
    "explanation": "点 (diǎn) menyatakan pukul/jam dalam bahasa Mandarin.",
    "explanationEn": "Explanation: 点 (diǎn) indicates o'clock / hour in Mandarin."
  },
  {
    "id": "hsk-ex-127",
    "program": "HSK",
    "level": "HSK1",
    "section": "grammar",
    "speakText": "他是我的汉语老师。",
    "q": "他( ＿＿ )我的汉语老师\nVerba kopula yang menghubungkan subjek dan profesi:",
    "qEn": "他( ＿＿ )我的汉语老师\nCopula verb linking subject and identity:",
    "options": [
      "在",
      "有",
      "叫",
      "是"
    ],
    "optionsEn": [
      "在",
      "有",
      "叫",
      "是"
    ],
    "correct": 3,
    "explanation": "Subjek + 是 + kata benda menerangkan identitas.",
    "explanationEn": "Explanation: [Subject + 是 + Noun] states identity ('He is my Chinese teacher')."
  },
  {
    "id": "hsk-ex-128",
    "program": "HSK",
    "level": "HSK1",
    "section": "vocab",
    "speakText": "一碗米饭",
    "q": "三( ＿＿ )米饭\nKata penggolong (量词) yang tepat untuk \"tiga mangkuk nasi\":",
    "qEn": "三( ＿＿ )米饭\nAppropriate measure word (量词) for 'three bowls of rice':",
    "options": [
      "碗",
      "张",
      "本",
      "件"
    ],
    "optionsEn": [
      "碗",
      "张",
      "本",
      "件"
    ],
    "correct": 0,
    "explanation": "碗 (wǎn) adalah kata penggolong untuk makanan bermangkuk.",
    "explanationEn": "Explanation: 碗 (wǎn) is the measure word for bowlfuls of food/rice."
  },
  {
    "id": "hsk-ex-129",
    "program": "HSK",
    "level": "HSK1",
    "section": "grammar",
    "speakText": "我想吃苹果。",
    "q": "我( ＿＿ )吃苹果\nKata kerja keinginan sopan \"Saya ingin makan apel\":",
    "qEn": "我( ＿＿ )吃苹果\nVerb expressing desire ('I would like to eat an apple'):",
    "options": [
      "会",
      "想",
      "叫",
      "能"
    ],
    "optionsEn": [
      "会",
      "想",
      "叫",
      "能"
    ],
    "correct": 1,
    "explanation": "想 + kata kerja menyatakan keinginan.",
    "explanationEn": "Explanation: 想 + Verb expresses a wish or intention ('want to / would like to')."
  },
  {
    "id": "hsk-ex-130",
    "program": "HSK",
    "level": "HSK1",
    "section": "script",
    "speakText": "休息",
    "q": "人 + 木 = ( ＿＿ )\nGabungan radikal orang (亻) dan pohon (木) bermakna \"beristirahat\":",
    "qEn": "人 + 木 = ( ＿＿ )\nCombining person (亻) + tree (木) creates the Hanzi meaning 'rest':",
    "options": [
      "休",
      "林",
      "本",
      "体"
    ],
    "optionsEn": [
      "休",
      "林",
      "本",
      "体"
    ],
    "correct": 0,
    "explanation": "Orang bersandar di pohon membentuk aksara 休 (istirahat).",
    "explanationEn": "Explanation: A person leaning against a tree forms 休 (xiū = rest)."
  },
  {
    "id": "hsk-ex-131",
    "program": "HSK",
    "level": "HSK1",
    "section": "vocab",
    "speakText": "你家有几口人？",
    "q": "你家有几( ＿＿ )人？\nKata penggolong khusus anggota keluarga dalam pertanyaan ini:",
    "qEn": "你家有几( ＿＿ )人？\nMeasure word specifically used for counting family members:",
    "options": [
      "条",
      "双",
      "辆",
      "口"
    ],
    "optionsEn": [
      "条",
      "双",
      "辆",
      "口"
    ],
    "correct": 3,
    "explanation": "口 (kǒu) digunakan secara khusus untuk menghitung jumlah anggota keluarga.",
    "explanationEn": "Explanation: 口 (kǒu) is traditionally used for counting household/family members."
  },
  {
    "id": "hsk-ex-132",
    "program": "HSK",
    "level": "HSK1",
    "section": "reading",
    "speakText": "我在家看书。",
    "q": "\"今天下雨了，我不去公园，我在家看书。\"\nApa yang dilakukan penutur hari ini?",
    "qEn": "\"今天下雨了，我不去公园，我在家看书。\"\nWhat is the speaker doing today?",
    "options": [
      "Membaca buku di rumah",
      "Berbelanja di toko buku",
      "Pergi jalan-jalan ke taman",
      "Bermain bola bersama teman"
    ],
    "optionsEn": [
      "Reading books at home",
      "Shopping at a bookstore",
      "Going for a walk in the park",
      "Playing ball with friends"
    ],
    "correct": 0,
    "explanation": "在家看书 = membaca buku di rumah.",
    "explanationEn": "Explanation: 在家看书 = reading a book at home."
  },
  {
    "id": "hsk-ex-133",
    "program": "HSK",
    "level": "HSK2",
    "section": "grammar",
    "speakText": "每天早上我都去跑步。",
    "q": "每天早上我( ＿＿ )去跑步\nPartikel penanda waktu rutin \"selalu / setiap kali bangun langsung berlari\" -> 怎么表达 \"selalu / sering\"?",
    "qEn": "每天早上我( ＿＿ )去跑步\nParticle reinforcing routine ('every morning I go running without fail'):",
    "options": [
      "过",
      "都",
      "把",
      "着"
    ],
    "optionsEn": [
      "过",
      "都",
      "把",
      "着"
    ],
    "correct": 1,
    "explanation": "每 + waktu + 都 + verba menekankan kebiasaan rutin tanpa kecuali.",
    "explanationEn": "Explanation: 每 + Time + 都 + Verb emphasizes every instance without exception."
  },
  {
    "id": "hsk-ex-134",
    "program": "HSK",
    "level": "HSK2",
    "section": "vocab",
    "speakText": "去机场怎么走？",
    "q": "请问，去机场怎么( ＿＿ )？\nLengkapi kalimat bertanya arah \"Permisi, bagaimana cara menuju bandara?\":",
    "qEn": "请问，去机场怎么( ＿＿ )？\nComplete asking for directions ('Excuse me, how do I get to the airport?'):",
    "options": [
      "走",
      "问",
      "听",
      "买"
    ],
    "optionsEn": [
      "走",
      "问",
      "听",
      "买"
    ],
    "correct": 0,
    "explanation": "\"去 + tempat + 怎么走？\" adalah pola baku menanyakan petunjuk arah.",
    "explanationEn": "Explanation: 「去 + Place + 怎么走？」 is the standard pattern for asking directions."
  },
  {
    "id": "hsk-ex-135",
    "program": "HSK",
    "level": "HSK2",
    "section": "script",
    "speakText": "明天",
    "q": "日 / 月 = ( ＿＿ )\nAksara gabungan Matahari (日) dan Bulan (月) yang berarti \"terang / besok\":",
    "qEn": "日 / 月 = ( ＿＿ )\nCompound Hanzi from Sun (日) and Moon (月) meaning 'bright / tomorrow':",
    "options": [
      "晴",
      "早",
      "晚",
      "明"
    ],
    "optionsEn": [
      "晴",
      "早",
      "晚",
      "明"
    ],
    "correct": 3,
    "explanation": "日 dan 月 berdampingan membentuk aksara 明 (míng).",
    "explanationEn": "Explanation: 日 and 月 placed side-by-side form 明 (míng = bright)."
  },
  {
    "id": "hsk-ex-136",
    "program": "HSK",
    "level": "HSK2",
    "section": "grammar",
    "speakText": "你快准备一下。",
    "q": "你( ＿＿ )准备一下，会议快开始了\nPilih kata kerja bantu \"sebaiknya / harus cepat bersiap\":",
    "qEn": "你( ＿＿ )准备一下，会议快开始了\nChoose the adverb urging someone to hurry up ('quickly get ready'):",
    "options": [
      "快",
      "才",
      "还",
      "刚"
    ],
    "optionsEn": [
      "快",
      "才",
      "还",
      "刚"
    ],
    "correct": 0,
    "explanation": "快 + verba menyatakan ajakan bersegera.",
    "explanationEn": "Explanation: 快 + Verb urges prompt action ('hurry up and...')."
  },
  {
    "id": "hsk-ex-137",
    "program": "HSK",
    "level": "HSK2",
    "section": "vocab",
    "speakText": "服务员，买单！",
    "q": "服务员，( ＿＿ )！\nUngkapan di restoran untuk meminta tagihan / membayar:",
    "qEn": "服务员，( ＿＿ )！\nCommon restaurant phrase to ask for the check / bill:",
    "options": [
      "退房",
      "买单",
      "点菜",
      "上班"
    ],
    "optionsEn": [
      "退房",
      "买单",
      "点菜",
      "上班"
    ],
    "correct": 1,
    "explanation": "买单 (mǎidān) adalah istilah umum untuk meminta nota tagihan restoran.",
    "explanationEn": "Explanation: 买单 (mǎidān) means asking for and paying the bill at a restaurant."
  },
  {
    "id": "hsk-ex-138",
    "program": "HSK",
    "level": "HSK2",
    "section": "vocab",
    "speakText": "能不能便宜一点儿？",
    "q": "这件衣服太贵了，能不能( ＿＿ )一点儿？\nLengkapi kalimat menawar harga di pasar:",
    "qEn": "这件衣服太贵了，能不能( ＿＿ )一点儿？\nComplete bargaining at a shop ('Could you make it a bit cheaper?'):",
    "options": [
      "便宜",
      "方便",
      "认真",
      "高兴"
    ],
    "optionsEn": [
      "便宜",
      "方便",
      "认真",
      "高兴"
    ],
    "correct": 0,
    "explanation": "便宜 (piányi) berarti murah.",
    "explanationEn": "Explanation: 便宜 (piányi) means cheap / inexpensive."
  },
  {
    "id": "hsk-ex-139",
    "program": "HSK",
    "level": "HSK2",
    "section": "grammar",
    "speakText": "门外站着一位老师。",
    "q": "门外站( ＿＿ )一位老师\nAspek kata kerja yang menyatakan keadaan sedang berlangsung/statis (\"sedang berdiri\"): ",
    "qEn": "门外站( ＿＿ )一位老师\nVerb aspect particle indicating a continuous/static state ('standing outside'):",
    "options": [
      "了",
      "过",
      "吗",
      "着"
    ],
    "optionsEn": [
      "了",
      "过",
      "吗",
      "着"
    ],
    "correct": 3,
    "explanation": "Verba + 着 menyatakan wujud/keadaan yang bertahan.",
    "explanationEn": "Explanation: Verb + 着 expresses an ongoing static state or posture."
  },
  {
    "id": "hsk-ex-140",
    "program": "HSK",
    "level": "HSK2",
    "section": "reading",
    "speakText": "走路只要十分钟。",
    "q": "\"地铁站离公司很近，走路只要十分钟。\"\nBerapa lama berjalan kaki dari stasiun ke kantor?",
    "qEn": "\"地铁站离公司很近，走路只要十分钟。\"\nHow long does it take to walk from the subway station to the office?",
    "options": [
      "Sepuluh menit",
      "Lima menit naik bus",
      "Setengah jam",
      "Satu jam"
    ],
    "optionsEn": [
      "Ten minutes",
      "Five minutes by bus",
      "Half an hour",
      "One hour"
    ],
    "correct": 0,
    "explanation": "走路只要十分钟 = jalan kaki hanya butuh 10 menit.",
    "explanationEn": "Explanation: 走路只要十分钟 = walking only takes ten minutes."
  },
  {
    "id": "hsk-ex-141",
    "program": "HSK",
    "level": "HSK3",
    "section": "script",
    "speakText": "衬衫和裤子",
    "q": "衤(衣字旁) vs 礻(示字旁)\nKelompok aksara dengan radikal pakaian \"衤\" (dua gores titik kanan) adalah:",
    "qEn": "衤(衣字旁) vs 礻(示字旁)\nWhich group of Hanzi uses the clothing radical '衤' (two dots on the right)?",
    "options": [
      "说话、语言、认识",
      "衬衫、裤子、袜子",
      "祝贺、礼貌、社会",
      "大海、河流、游泳"
    ],
    "optionsEn": [
      "说话、语言、认识",
      "衬衫、裤子、袜子",
      "祝贺、礼貌、社会",
      "大海、河流、游泳"
    ],
    "correct": 1,
    "explanation": "衤 berkaitan dengan sandang/pakaian, sedangkan 礻 dengan ritual/keberuntungan.",
    "explanationEn": "Explanation: 衤 relates to clothing/garments (衬衫, 裤子, 袜子), while 礻 relates to rituals/blessings (祝贺, 礼貌)."
  },
  {
    "id": "hsk-ex-142",
    "program": "HSK",
    "level": "HSK3",
    "section": "grammar",
    "speakText": "除了中文以外，他还会说日语。",
    "q": "除了中文以外，他( ＿＿ )会说日语\nPasangan konjungsi \"Selain bahasa Mandarin, ia JUGA bisa bahasa Jepang\":",
    "qEn": "除了中文以外，他( ＿＿ )会说日语\nPaired conjunction ('Besides Chinese, he ALSO speaks Japanese'):",
    "options": [
      "还",
      "刚",
      "才",
      "就"
    ],
    "optionsEn": [
      "还",
      "刚",
      "才",
      "就"
    ],
    "correct": 0,
    "explanation": "除了……以外，……还…… menyatakan penambahan.",
    "explanationEn": "Explanation: 除了……以外，……还…… expresses addition ('besides..., also...')."
  },
  {
    "id": "hsk-ex-143",
    "program": "HSK",
    "level": "HSK3",
    "section": "vocab",
    "speakText": "绿色环保",
    "q": "Apa arti frasa \"绿色环保\"?",
    "qEn": "What does the phrase \"绿色环保\" mean?",
    "options": [
      "Pertanian musim semi",
      "Dekorasi taman kota",
      "Pekerjaan konstruksi",
      "Ramah lingkungan / pelestarian lingkungan"
    ],
    "optionsEn": [
      "Spring farming",
      "City park decoration",
      "Construction work",
      "Eco-friendly / environmental protection"
    ],
    "correct": 3,
    "explanation": "环保 adalah singkatan dari 环境保护 (perlindungan lingkungan).",
    "explanationEn": "Explanation: 环保 is the common abbreviation for 环境保护 (environmental protection)."
  },
  {
    "id": "hsk-ex-144",
    "program": "HSK",
    "level": "HSK3",
    "section": "grammar",
    "speakText": "我把教室打扫得干干净净的。",
    "q": "我把教室打扫得干干净净( ＿＿ )\nKomplemen keadaan adjektiva ulang AA/AABB sering diikuti oleh:",
    "qEn": "我把教室打扫得干干净净( ＿＿ )\nComplement pattern after reduplicated adjective AABB takes which particle?",
    "options": [
      "过",
      "地",
      "的",
      "呢"
    ],
    "optionsEn": [
      "过",
      "地",
      "的",
      "呢"
    ],
    "correct": 2,
    "explanation": "Verba + 得 + reduplikasi adjektiva + 的 menandai hasil rapi/tuntas.",
    "explanationEn": "Explanation: Verb + 得 + reduplicated adjective + 的 marks a neat, thorough result."
  },
  {
    "id": "hsk-ex-145",
    "program": "HSK",
    "level": "HSK3",
    "section": "vocab",
    "speakText": "养成良好的习惯",
    "q": "Apa arti ungkapan \"养成良好的习惯\"?",
    "qEn": "What does \"养成良好的习惯\" mean?",
    "options": [
      "Menjaga barang berharga",
      "Membentuk kebiasaan yang baik",
      "Mengubah jadwal kerja",
      "Memilih buku bacaan"
    ],
    "optionsEn": [
      "Protecting valuables",
      "Developing good habits",
      "Changing work schedules",
      "Choosing reading books"
    ],
    "correct": 1,
    "explanation": "养成 = memupuk/membentuk, 习惯 = kebiasaan.",
    "explanationEn": "Explanation: 养成 = cultivate/form; 习惯 = habit."
  },
  {
    "id": "hsk-ex-146",
    "program": "HSK",
    "level": "HSK3",
    "section": "grammar",
    "speakText": "不管天气怎么样，比赛都照常进行。",
    "q": "不管天气怎么样，比赛( ＿＿ )照常进行\nLengkapi korelasi \"Tak peduli bagaimana cuacanya, pertandingan TETAP berlangsung\":",
    "qEn": "不管天气怎么样，比赛( ＿＿ )照常进行\nComplete the correlative ('No matter the weather, the match STILL goes on'):",
    "options": [
      "都",
      "却",
      "也",
      "才"
    ],
    "optionsEn": [
      "都",
      "却",
      "也",
      "才"
    ],
    "correct": 0,
    "explanation": "不管……都/也…… (di sini dengan kata tanya 怎么样 paling baku pakai 都).",
    "explanationEn": "Explanation: 不管……都…… expresses 'no matter..., still/always...'."
  },
  {
    "id": "hsk-ex-147",
    "program": "HSK",
    "level": "HSK3",
    "section": "vocab",
    "speakText": "谨慎",
    "q": "小心谨慎\nApa arti sifat karakter \"谨慎\"?",
    "qEn": "小心谨慎\nWhat does the character trait \"谨慎\" mean?",
    "options": [
      "Terburu-buru",
      "Keras kepala",
      "Pemalu",
      "Berhati-hati dan cermat"
    ],
    "optionsEn": [
      "Hasty / careless",
      "Stubborn",
      "Shy",
      "Cautious and prudent"
    ],
    "correct": 3,
    "explanation": "谨慎 berarti penuh pertimbangan dan kehati-hatian.",
    "explanationEn": "Explanation: 谨慎 (jǐnshèn) means careful, discreet, and prudent."
  },
  {
    "id": "hsk-ex-148",
    "program": "HSK",
    "level": "HSK3",
    "section": "reading",
    "speakText": "阅读能开阔眼界。",
    "q": "\"阅读不仅能开阔眼界，还能提高我们的语言表达能力。\"\nManfaat membaca menurut kalimat ini adalah:",
    "qEn": "\"阅读不仅能开阔眼界，还能提高我们的语言表达能力。\"\nAccording to the sentence, what is the benefit of reading?",
    "options": [
      "Menghemat waktu tidur malam",
      "Menambah kecepatan mengetik",
      "Memperluas wawasan dan meningkatkan kemampuan ekspresi bahasa",
      "Menggantikan diskusi kelas"
    ],
    "optionsEn": [
      "Saves nighttime sleep",
      "Increases typing speed",
      "Broadens horizons and improves language expression ability",
      "Replaces class discussions"
    ],
    "correct": 2,
    "explanation": "开阔眼界 = memperluas wawasan/cakrawala.",
    "explanationEn": "Explanation: 开阔眼界 = broaden one's horizons; 语言表达能力 = language expression skill."
  },
  {
    "id": "hsk-ex-149",
    "program": "HSK",
    "level": "HSK4",
    "section": "grammar",
    "speakText": "既然大家意见一致，我们就按原定计划执行吧。",
    "q": "既然大家意见一致，那我们就( ＿＿ )执行计划吧\nKata bantu keterangan untuk \"berdasarkan hal itu / kalau begitu langsung jalankan\":",
    "qEn": "既然大家意见一致，那我们就( 　 )执行计划吧\nNatural follow-up after consensus ('proceed according to the original plan'):",
    "options": [
      "毕竟推迟",
      "按照原定计划",
      "反而放弃",
      "甚至拒绝"
    ],
    "optionsEn": [
      "毕竟推迟",
      "按照原定计划",
      "反而放弃",
      "甚至拒绝"
    ],
    "correct": 1,
    "explanation": "既然……就…… diikuti tindak lanjut rasional.",
    "explanationEn": "Explanation: 既然……就…… leads logically to executing the agreed plan (按照原定计划)."
  },
  {
    "id": "hsk-ex-150",
    "program": "HSK",
    "level": "HSK4",
    "section": "vocab",
    "speakText": "克服困难",
    "q": "Apa arti kolokasi \"克服困难\"?",
    "qEn": "What does the collocation \"克服困难\" mean?",
    "options": [
      "Mengatasi kesulitan",
      "Mengeluhkan keadaan",
      "Menimbulkan masalah baru",
      "Menghindari tanggung jawab"
    ],
    "optionsEn": [
      "Overcome difficulties",
      "Complain about conditions",
      "Create new problems",
      "Avoid responsibility"
    ],
    "correct": 0,
    "explanation": "克服 = menaklukkan/mengatasi.",
    "explanationEn": "Explanation: 克服 = overcome / surmount."
  },
  {
    "id": "hsk-ex-151",
    "program": "HSK",
    "level": "HSK4",
    "section": "script",
    "speakText": "银行和行业",
    "q": "多音字：\"行\" (xíng / háng)\nDalam kata \"银行\" dan \"行业\", aksara 行 dibaca:",
    "qEn": "多音字：\"行\" (xíng / háng)\nIn \"银行\" (bank) and \"行业\" (industry), how is 行 pronounced?",
    "options": [
      "xíng",
      "xìng",
      "hèng",
      "háng"
    ],
    "optionsEn": [
      "xíng",
      "xìng",
      "hèng",
      "háng"
    ],
    "correct": 3,
    "explanation": "行 dibaca háng untuk bank/baris/industri, dan xíng untuk berjalan/boleh.",
    "explanationEn": "Explanation: 行 is read háng for bank/row/industry, and xíng for walking/okay."
  },
  {
    "id": "hsk-ex-152",
    "program": "HSK",
    "level": "HSK4",
    "section": "grammar",
    "speakText": "他不但没有生气，反而耐心地解释了一遍。",
    "q": "他( ＿＿ )没有生气，( ＿＿ )耐心地向我们解释了一遍\nPasangan konjungsi \"Bukannya marah, ia MALAH menjelaskan dengan sabar\":",
    "qEn": "他( ＿＿ )没有生气，( ＿＿ )耐心地向我们解释了一遍\nPaired conjunction ('Not only was he not angry, he INSTEAD explained patiently'):",
    "options": [
      "只有……才……",
      "宁可……也不……",
      "不但……反而……",
      "与其……不如……"
    ],
    "optionsEn": [
      "只有……才……",
      "宁可……也不……",
      "不但……反而……",
      "与其……不如……"
    ],
    "correct": 2,
    "explanation": "反而 menyatakan kebalikan dari ekspektasi.",
    "explanationEn": "Explanation: 不但……反而…… highlights a result contrary to expectation."
  },
  {
    "id": "hsk-ex-153",
    "program": "HSK",
    "level": "HSK4",
    "section": "vocab",
    "speakText": "脱颖而出",
    "q": "Apa arti idiom \"脱颖而出\"?",
    "qEn": "What does the idiom \"脱颖而出\" mean?",
    "options": [
      "Kehilangan arah tujuan",
      "Menonjolkan keunggulan di antara banyak orang",
      "Mundur dari kompetisi",
      "Bersembunyi dari keramaian"
    ],
    "optionsEn": [
      "Losing direction",
      "Standing out with talent above others",
      "Withdrawing from competition",
      "Hiding from a crowd"
    ],
    "correct": 1,
    "explanation": "Ujung jarum menembus karung -> bakat unggul pasti terlihat.",
    "explanationEn": "Explanation: Literally an awl piercing through a bag — true talent stands out clearly."
  },
  {
    "id": "hsk-ex-154",
    "program": "HSK",
    "level": "HSK4",
    "section": "grammar",
    "speakText": "比想象的要复杂得多。",
    "q": "这件事远比我们想象的要复杂( ＿＿ )\nPenekanan tingkat perbandingan jauh lebih tinggi (\"jauh lebih rumit\"): ",
    "qEn": "这件事远比我们想象的要复杂( ＿＿ )\nComplement emphasizing a much greater degree ('far more complicated'):",
    "options": [
      "得多",
      "一些",
      "一下",
      "一点儿"
    ],
    "optionsEn": [
      "得多",
      "一些",
      "一下",
      "一点儿"
    ],
    "correct": 0,
    "explanation": "Adjektiva + 得多 menandakan selisih yang sangat besar.",
    "explanationEn": "Explanation: Adjective + 得多 indicates a significantly higher degree."
  },
  {
    "id": "hsk-ex-155",
    "program": "HSK",
    "level": "HSK4",
    "section": "vocab",
    "speakText": "名副其实",
    "q": "Makna ungkapan \"名副其实\" adalah:",
    "qEn": "The meaning of the idiom \"名副其实\" is:",
    "options": [
      "Hanya terkenal tanpa kualitas",
      "Sering berubah pendirian",
      "Sulit dipercaya orang banyak",
      "Sesuai antara nama/reputasi dan kenyataan"
    ],
    "optionsEn": [
      "Famous without real quality",
      "Frequently changing stance",
      "Hard for others to believe",
      "Living up to one's name/reputation in reality"
    ],
    "correct": 3,
    "explanation": "名 (nama) 副 (cocok dengan) 其实 (kenyataannya).",
    "explanationEn": "Explanation: 名 (name) 副 (matches) 其实 (reality)."
  },
  {
    "id": "hsk-ex-156",
    "program": "HSK",
    "level": "HSK4",
    "section": "reading",
    "speakText": "远程办公对自律提出了更高要求。",
    "q": "\"远程办公虽然节省了通勤时间，但也对员工的自律与沟通效率提出了更高要求。\"\nDampak dua sisi kerja jarak jauh pada kutipan ini adalah:",
    "qEn": "\"远程办公虽然节省了通勤时间，但也对员工的自律与沟通效率提出了更高要求。\"\nWhat two sides of remote work are noted here?",
    "options": [
      "Menghilangkan kebutuhan koordinasi tim",
      "Meningkatkan biaya sewa kantor",
      "Hemat waktu perjalanan, tetapi menuntut disiplin dan komunikasi lebih tinggi",
      "Memaksa semua pegawai lembur"
    ],
    "optionsEn": [
      "Eliminates team coordination needs",
      "Raises office rent costs",
      "Saves commuting time, but demands greater self-discipline and communication efficiency",
      "Forces all staff to work overtime"
    ],
    "correct": 2,
    "explanation": "通勤时间 = waktu komuter/perjalanan kerja, 自律 = disiplin diri.",
    "explanationEn": "Explanation: 通勤时间 = commute time; 自律 = self-discipline."
  },
  {
    "id": "hsk-ex-157",
    "program": "HSK",
    "level": "HSK5",
    "section": "vocab",
    "speakText": "精益求精",
    "q": "Apa makna idiom klasik \"精益求精\"?",
    "qEn": "What does the classical idiom \"精益求精\" mean?",
    "options": [
      "Menghitung kerugian kecil",
      "Terus menyempurnakan hal yang sudah baik agar kian unggul",
      "Puas dengan hasil seadanya",
      "Menyalin karya orang lain"
    ],
    "optionsEn": [
      "Calculating minor losses",
      "Constantly refining what is already good for greater excellence",
      "Being satisfied with bare minimum",
      "Copying someone else's work"
    ],
    "correct": 1,
    "explanation": "精 (halus/baik) 益 (semakin) 求精 (mengejar kesempurnaan).",
    "explanationEn": "Explanation: 精 (refined) 益 (even more) 求精 (striving for excellence)."
  },
  {
    "id": "hsk-ex-158",
    "program": "HSK",
    "level": "HSK5",
    "section": "grammar",
    "speakText": "简化流程，从而提升服务效率。",
    "q": "这项改革举措旨在简化流程，( ＿＿ )提升整体服务效率\nPenghubung tujuan beruntun laras resmi (\"sehingga dengan demikian meningkatkan efisiensi\"): ",
    "qEn": "这项改革举措旨在简化流程，( ＿＿ )提升整体服务效率\nFormal result connector ('thereby improving overall service efficiency'):",
    "options": [
      "从而",
      "反之",
      "况且",
      "然而"
    ],
    "optionsEn": [
      "从而",
      "反之",
      "况且",
      "然而"
    ],
    "correct": 0,
    "explanation": "从而 menghubungkan cara/langkah dengan hasil lanjutannya.",
    "explanationEn": "Explanation: 从而 connects an action or reform to its resulting outcome."
  },
  {
    "id": "hsk-ex-159",
    "program": "HSK",
    "level": "HSK5",
    "section": "script",
    "speakText": "分辨真假",
    "q": "形近字：辩 / 辨 / 瓣 / 辫\nAksara manakah yang berarti \"membedakan\" (dengan komponen pisau 刂 di tengah)?",
    "qEn": "形近字：辩 / 辨 / 瓣 / 辫\nWhich character means 'distinguish / tell apart' (with knife radical 刂 in the center)?",
    "options": [
      "辩 (辩论)",
      "辫 (辫子)",
      "瓣 (花瓣)",
      "辨 (分辨)"
    ],
    "optionsEn": [
      "辩 (辩论)",
      "辫 (辫子)",
      "瓣 (花瓣)",
      "辨 (分辨)"
    ],
    "correct": 3,
    "explanation": "辨 memakai 刂 (pisau/pemisah); 辩 memakai 言 (bicara/debat); 瓣 memakai 瓜 (kelopak); 辫 memakai 纟 (kepang).",
    "explanationEn": "Explanation: 辨 uses 刂 (blade/distinguish); 辩 uses 言 (debate); 瓣 uses 瓜 (petal); 辫 uses 纟 (braid)."
  },
  {
    "id": "hsk-ex-160",
    "program": "HSK",
    "level": "HSK5",
    "section": "vocab",
    "speakText": "潜移默化",
    "q": "Apa arti idiom \"潜移默化\"?",
    "qEn": "What does the idiom \"潜移默化\" mean?",
    "options": [
      "Berubah drastis dalam semalam",
      "Menyampaikan kritik secara keras",
      "Memberi pengaruh halus secara perlahan tanpa disadari",
      "Menolak kebiasaan baru"
    ],
    "optionsEn": [
      "Changing drastically overnight",
      "Delivering harsh criticism",
      "Exerting a subtle, imperceptible influence over time",
      "Rejecting new habits"
    ],
    "correct": 2,
    "explanation": "潜 (tersembunyi) 默 (diam-diam) 化 (mengubah).",
    "explanationEn": "Explanation: 潜 (hidden) 默 (silently) 化 (transform)."
  },
  {
    "id": "hsk-ex-161",
    "program": "HSK",
    "level": "HSK5",
    "section": "grammar",
    "speakText": "缺乏规划，难免陷入瓶颈。",
    "q": "倘若缺乏长期规划，哪怕短期收益可观，也( ＿＿ )陷入发展瓶颈\nEkspresi formal \"niscaya sulit terhindar dari terjebak kebuntuan\": ",
    "qEn": "倘若缺乏长期规划，哪怕短期收益可观，也( ＿＿ )陷入发展瓶颈\nFormal expression meaning 'hard to avoid / bound to hit a bottleneck':",
    "options": [
      "以免",
      "难免",
      "幸免",
      "未免"
    ],
    "optionsEn": [
      "以免",
      "难免",
      "幸免",
      "未免"
    ],
    "correct": 1,
    "explanation": "难免 berarti sulit dihindari atau hampir pasti terjadi.",
    "explanationEn": "Explanation: 难免 (nánmiǎn) means hard to avoid / bound to happen."
  },
  {
    "id": "hsk-ex-162",
    "program": "HSK",
    "level": "HSK5",
    "section": "vocab",
    "speakText": "相辅相成",
    "q": "Arti \"相辅相成\" dalam esai analitis adalah:",
    "qEn": "Meaning of \"相辅相成\" in analytical essays:",
    "options": [
      "Saling melengkapi dan saling menyempurnakan",
      "Berdiri terpisah tanpa hubungan",
      "Bergantung pada faktor keberuntungan",
      "Saling bertentangan satu sama lain"
    ],
    "optionsEn": [
      "Complementing and reinforcing each other",
      "Standing unrelated separately",
      "Depending purely on luck",
      "Contradicting each other"
    ],
    "correct": 0,
    "explanation": "Kedua unsur bekerja berdampingan menguatkan hasil.",
    "explanationEn": "Explanation: Two elements work together to make each other more effective."
  },
  {
    "id": "hsk-ex-163",
    "program": "HSK",
    "level": "HSK5",
    "section": "reading",
    "speakText": "科技伦理为技术应用划定安全边界。",
    "q": "\"科技伦理的探讨并非阻碍创新，而是为技术应用划定安全可控的边界。\"\nSikap penulis terhadap etika teknologi pada kalimat ini adalah:",
    "qEn": "\"科技伦理的探讨并非阻碍创新，而是为技术应用划定安全可控的边界。\"\nWhat is the writer's stance on tech ethics here?",
    "options": [
      "Etika membuat penelitian menjadi mustahil",
      "Teknologi lama lebih aman daripada teknologi baru",
      "Inovasi seharusnya bebas dari aturan apa pun",
      "Etika menetapkan batas aman bagi inovasi, bukan menghambatnya"
    ],
    "optionsEn": [
      "Ethics makes research impossible",
      "Older tech is always safer than new tech",
      "Innovation should be completely unregulated",
      "Ethics sets safe, controllable boundaries for innovation rather than blocking it"
    ],
    "correct": 3,
    "explanation": "并非……而是…… = bukanlah ..., melainkan ...",
    "explanationEn": "Explanation: 并非……而是…… = is not..., rather..."
  },
  {
    "id": "hsk-ex-164",
    "program": "HSK",
    "level": "HSK5",
    "section": "grammar",
    "speakText": "纵观全局，方能做出前瞻性决策。",
    "q": "纵观全局，方能做出更具前瞻性的决策\nKata klasik \"方\" pada kalimat sastra/formal di atas sepadan artinya dengan:",
    "qEn": "纵观全局，方能做出更具前瞻性的决策\nIn this formal written sentence, classical word \"方\" matches:",
    "options": [
      "虽 (meskipun)",
      "但 (tetapi)",
      "才 (baru dapat)",
      "或 (atau)"
    ],
    "optionsEn": [
      "虽 (although)",
      "但 (but)",
      "才 (only then can)",
      "或 (or)"
    ],
    "correct": 2,
    "explanation": "方 (fāng) dalam laras tulis resmi berarti \"barulah / baru bisa\".",
    "explanationEn": "Explanation: 方 (fāng) in formal written style equals 才 ('only then')."
  }
];
