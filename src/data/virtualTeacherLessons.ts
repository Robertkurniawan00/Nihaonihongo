import type { ProgramType } from "./curriculumData";

export interface TeacherLessonStep {
  stepTitle: string;
  explanation: string;
  correctExample: { text: string; reading: string; meaning: string };
  commonMistake?: { wrong: string; whyWrong: string };
  checkQuestion: string;
  options: string[];
  correctIndex: number;
  optionFeedbacks: string[];
}

export interface GuidedTeacherLesson {
  id: string;
  program: ProgramType;
  level: string;
  title: string;
  objective: string;
  steps: TeacherLessonStep[];
}

export interface VerifiedKnowledgeEntry {
  id: string;
  program: ProgramType | "ALL";
  keywords: string[];
  title: string;
  summary: string;
  rule: string;
  example: string;
  reading: string;
  translation: string;
}

export const GUIDED_TEACHER_LESSONS: GuidedTeacherLesson[] = [
  // ================= JLPT LESSONS =================
  {
    id: "vt-jlpt-wa-ga",
    program: "JLPT",
    level: "N5",
    title: "Pelajaran 1: Partikel は (wa) vs が (ga)",
    objective: "Membedakan penanda topik lama (は) dan penanda subjek/informasi baru (が).",
    steps: [
      {
        stepTitle: "Konsep Dasar: Topik (は) vs Fokus Subjek Baru (が)",
        explanation:
          "「は (wa)」 menandai TOPIK yang sudah diketahui lawan bicara ('mengenai X...'). Sebaliknya, 「が (ga)」 menyorot SUBJEK sebagai informasi baru, atau menjawab kata tanya seperti だれ・なに.",
        correctExample: {
          text: "あ、財布が落ちましたよ。",
          reading: "A, saifu ga ochimashita yo.",
          meaning: "Eh, dompetnya jatuh lho! (Informasi baru yang tiba-tiba terlihat)",
        },
        commonMistake: {
          wrong: "だれは来ますか？",
          whyWrong:
            "Kata tanya (だれ・なに・どれ) sebagai subjek TIDAK pernah memakai は; selalu gunakan が (だれが来ますか).",
        },
        checkQuestion: "Pilih kalimat yang paling tepat untuk bertanya 'Siapa yang akan datang?':",
        options: [
          "だれが来ますか。",
          "だれは来ますか。",
          "だれを来ますか。",
          "だれで来ますか。",
        ],
        correctIndex: 0,
        optionFeedbacks: [
          "Benar! Kata tanya (だれ) yang menjadi subjek wajib memakai partikel が.",
          "Salah: は tidak boleh menempel pada kata tanya subjek seperti だれ atau なに.",
          "Salah: を menandai objek langsung, sedangkan 来ます (datang) adalah kata kerja intransitif.",
          "Salah: で menandai tempat aksi atau alat, bukan penanda subjek.",
        ],
      },
      {
        stepTitle: "Eksistensi & Kemampuan Selalu Memakai が",
        explanation:
          "Kata kerja keberadaan (あります・います), kesukaan (すき), dan kemampuan (わかります・できます) menandai objek/targetnya dengan が.",
        correctExample: {
          text: "きょうしつに先生がいます。",
          reading: "Kyoushitsu ni sensei ga imasu.",
          meaning: "Di ruang kelas ada guru.",
        },
        checkQuestion: "Lengkapi: わたしは日本語＿＿＿わかります。(Saya mengerti bahasa Jepang)",
        options: ["を", "が", "に", "で"],
        correctIndex: 1,
        optionFeedbacks: [
          "Salah: meskipun dalam bahasa Indonesia 'mengerti' terasa transitif, di bahasa Jepang わかります memakai が.",
          "Tepat! わかります・できます・すき・あります/います semuanya berpasangan dengan が.",
          "Salah: に digunakan untuk tujuan atau keberadaan, bukan objek pemahaman わかります.",
          "Salah: で adalah penanda lokasi aksi atau sarana.",
        ],
      },
    ],
  },
  {
    id: "vt-jlpt-ni-de",
    program: "JLPT",
    level: "N5",
    title: "Pelajaran 2: Lokasi に (ni) vs で (de)",
    objective: "Tidak lagi tertukar antara tempat keberadaan statis (に) dan tempat aktivitas (で).",
    steps: [
      {
        stepTitle: "Statis / Tujuan (に) vs Tempat Aksi (で)",
        explanation:
          "Gunakan 「に」 untuk menyatakan di mana sesuatu/seseorang BERADA secara statis (います・あります・住んでいます) atau arah tujuan (行きます). Gunakan 「で」 ketika subjek melakukan AKSI aktif di tempat tersebut (勉強します・食べます・買います).",
        correctExample: {
          text: "図書館で日本語を勉強します。",
          reading: "Toshokan de Nihongo o benkyou shimasu.",
          meaning: "Belajar bahasa Jepang di perpustakaan (aksi aktif → で).",
        },
        commonMistake: {
          wrong: "図書館に日本語を勉強します。",
          whyWrong:
            "勉強します (belajar) adalah aksi aktif di lokasi, bukan keberadaan statis, sehingga wajib memakai で.",
        },
        checkQuestion: "Pilih partikel yang benar: つくえの上＿＿＿本があります。(Ada buku di atas meja)",
        options: ["で", "を", "に", "へ"],
        correctIndex: 2,
        optionFeedbacks: [
          "Salah: あります menyatakan keberadaan statis benda mati, bukan aksi aktif, jadi tidak memakai で.",
          "Salah: を menandai objek langsung kata kerja transitif.",
          "Benar! Keberadaan statis dengan あります / います selalu memakai に untuk lokasinya.",
          "Salah: へ hanya menandai arah perpindahan (行きます / 来ます / 帰ります).",
        ],
      },
    ],
  },
  {
    id: "vt-jlpt-te-form",
    program: "JLPT",
    level: "N5–N4",
    title: "Pelajaran 3: Aturan Bentuk て (Te-Form) & Jebakannya",
    objective: "Menguasai perubahan Godan, Ichidan, dan pengecualian klasik seperti 行く dan 帰る.",
    steps: [
      {
        stepTitle: "Tiga Golongan Kata Kerja & Pengecualian 行く・帰る",
        explanation:
          "• Golongan 2 (Ichidan): hapus る + て (食べる → 食べて).\n• Golongan 1 (Godan): う・つ・る → って | む・ぶ・ぬ → んで | く → いて | ぐ → いで | す → して.\n• Pengecualian wajib hafal: 行く → 行って (bukan *行いて), dan 帰る (kaeru) adalah Godan → 帰って (bukan *帰て).",
        correctExample: {
          text: "駅へ行って、電車で帰ります。",
          reading: "Eki e itte, densha de kaerimasu.",
          meaning: "Pergi ke stasiun, lalu pulang naik kereta.",
        },
        checkQuestion: "Manakah bentuk て yang BENAR untuk 行く (pergi) dan 飲む (minum)?",
        options: [
          "行いて・飲みて",
          "行って・飲んで",
          "行て・飲んて",
          "行って・飲いて",
        ],
        correctIndex: 1,
        optionFeedbacks: [
          "Salah: 行く adalah pengecualian dari aturan く→いて (menjadi 行って), dan む berubah menjadi んで (bukan *みて).",
          "Benar! 行く → 行って (pengecualian), dan 飲む (akhiran む) → 飲んで.",
          "Salah: 飲む memakai nasal んで, bukan んて.",
          "Salah: 飲む berakhiran む, sehingga berubah menjadi んで, bukan いて.",
        ],
      },
    ],
  },
  {
    id: "vt-jlpt-giving",
    program: "JLPT",
    level: "N4",
    title: "Pelajaran 4: Arah Bantuan あげる・くれる・もらう",
    objective: "Menentukan kata kerja memberi/menerima berdasarkan sudut pandang pembicara.",
    steps: [
      {
        stepTitle: "Kompas Arah Pembicara (Saya = Pusat)",
        explanation:
          "• あげる: Saya (atau orang lain) memberi KE orang lain (arah menjauh dari saya).\n• くれる: Orang lain memberi KE SAYA / keluarga saya (arah mendekat ke saya).\n• もらう: Saya MENERIMA dari orang lain (subjek kalimat adalah penerima).",
        correctExample: {
          text: "友達がわたしに本を貸してくれました。",
          reading: "Tomodachi ga watashi ni hon o kashite kuremashita.",
          meaning: "Teman meminjamkan buku kepada saya (arah ke saya → くれる).",
        },
        commonMistake: {
          wrong: "友達がわたしに本を貸してあげました。",
          whyWrong:
            "あげます tidak pernah dipakai ketika penerima adalah 'saya' (わたし). Jika orang lain berbuat baik ke saya, wajib memakai くれます.",
        },
        checkQuestion: "Pilih kalimat yang benar untuk 'Saya menerima hadiah dari kakak':",
        options: [
          "わたしは兄にプレゼントをあげました。",
          "わたしは兄にプレゼントをくれました。",
          "わたしは兄にプレゼントをもらいました。",
          "兄はわたしにプレゼントをもらいました。",
        ],
        correctIndex: 2,
        optionFeedbacks: [
          "Salah: itu berarti 'Saya memberi hadiah kepada kakak'.",
          "Salah: くれました menuntut pemberi (兄) sebagai subjek, bukan わたし.",
          "Tepat! Subjek わたし (penerima) + pemberi に + もらいました.",
          "Salah: urutan itu berarti kakak yang menerima hadiah dari Anda.",
        ],
      },
    ],
  },
  {
    id: "vt-jlpt-passive-causative",
    program: "JLPT",
    level: "N3–N2",
    title: "Pelajaran 5: Pasif (受身) vs Kausatif (使役)",
    objective: "Membedakan 'dikenai aksi' (られる) dengan 'menyuruh/mengizinkan melakukan aksi' (させる).",
    steps: [
      {
        stepTitle: "Siapa yang Melakukan Aksi Sebenarnya?",
        explanation:
          "• Pasif (〜られる / 〜まれる): Subjek は + Pelaku に + Kata Kerja Pasif → Subjek MENERIMA aksi (sering bernuansa merugikan/tidak diinginkan, mis. 足を踏まれた = kaki saya terinjak).\n• Kausatif (〜させる): Subjek は + Orang に/を + Kata Kerja Kausatif → Subjek MENYURUH / MENGIZINKAN orang tersebut melakukan aksi.",
        correctExample: {
          text: "母は子どもに野菜を食べさせた。",
          reading: "Haha wa kodomo ni yasai o tabesaseta.",
          meaning: "Ibu menyuruh anak makan sayur (Kausatif → 食べさせる).",
        },
        commonMistake: {
          wrong: "母は子どもに野菜を食べられた。",
          whyWrong:
            "食べられた (pasif) berarti 'sayur ibu dimakan oleh anak (ibu merasa dirugikan)', bukan menyuruh anak makan sayur!",
        },
        checkQuestion: "Pilih kalimat yang benar untuk 'Saya dipuji oleh guru' (Pasif):",
        options: [
          "わたしは先生にほめさせました。",
          "わたしは先生にほめられました。",
          "先生はわたしにほめられました。",
          "わたしは先生をほめました。",
        ],
        correctIndex: 1,
        optionFeedbacks: [
          "Salah: ほめさせました adalah kausatif (menyuruh/membiarkan guru memuji).",
          "Benar! Subjek わたし (penerima pujian) + pelaku 先生 に + bentuk pasif ほめられました.",
          "Salah: itu berarti guru yang dipuji oleh Anda.",
          "Salah: kalimat aktif itu berarti 'Saya memuji guru'.",
        ],
      },
    ],
  },
  {
    id: "vt-jlpt-keigo",
    program: "JLPT",
    level: "N2–N1",
    title: "Pelajaran 6: Keigo Inti (尊敬語 Hormat vs 謙譲語 Merendah)",
    objective: "Menggunakan kata kerja hormat untuk lawan bicara/atasan dan kata kerja merendah untuk diri sendiri.",
    steps: [
      {
        stepTitle: "Aturan Emas: Naikkan Lawan Bicara, Rendahkan Diri Sendiri",
        explanation:
          "• Sonkeigo (尊敬語 — meninggikan aksi ATASAN/TAMU): 行く/来る/いる → いらっしゃる | 見る → ご覧になる | する → なさる | 食べる/飲む → 召し上がる.\n• Kenjougo (謙譲語 — merendahkan aksi SAYA terhadap atasan/klien): 行く/来る → うかがう / 参る | 見る → 拝見する | する → いたす.",
        correctExample: {
          text: "先生のお宅へうかがいました。",
          reading: "Sensei no otaku e ukagaimashita.",
          meaning: "Saya berkunjung ke rumah guru (aksi saya → Kenjougo うかがう).",
        },
        commonMistake: {
          wrong: "先生、いつお宅へうかがいますか？",
          whyWrong:
            "うかがいます adalah bentuk merendah (Kenjougo) khusus untuk aksi DIRI SENDIRI. Untuk menanyakan kedatangan guru/atasan, pakai Sonkeigo いらっしゃいますか.",
        },
        checkQuestion: "Anda bertanya kepada Direktur: 'Apakah Anda sudah makan siang?' — bentuk Sonkeigo yang tepat adalah:",
        options: [
          "社長はもう昼ごはんをいただきましたか。",
          "社長はもう昼ごはんを召し上がりましたか。",
          "社長はもう昼ごはんをいたしましたか。",
          "社長はもう昼ごはんを拝見しましたか。",
        ],
        correctIndex: 1,
        optionFeedbacks: [
          "Salah: いただく adalah Kenjougo (merendah) untuk aksi makan diri sendiri.",
          "Benar! 召し上がる (meshiagaru) adalah bentuk Sonkeigo yang tepat untuk makan/minum atasan atau tamu.",
          "Salah: いたす adalah Kenjougo untuk 'melakukan' (aksi diri sendiri).",
          "Salah: 拝見する berarti 'melihat/membaca' (Kenjougo).",
        ],
      },
    ],
  },

  // ================= HSK LESSONS =================
  {
    id: "vt-hsk-shi-hen",
    program: "HSK",
    level: "HSK1",
    title: "Pelajaran 1: Kapan Pakai 是 (shì) vs 很 (hěn)?",
    objective: "Menghindari kesalahan paling umum pemula Mandarin: '我是很好' atau '他是高'.",
    steps: [
      {
        stepTitle: "是 Menghubungkan Kata Benda, Bukan Kata Sifat",
        explanation:
          "Dalam Mandarin, 「是 (shì)」 dipakai untuk menghubungkan DUA KATA BENDA (identitas/profesi: 我是学生). Untuk kalimat dengan KATA SIFAT (tinggi, sibuk, senang), JANGAN pakai 是 — gunakan kata penghubung derajat seperti 「很 (hěn)」!",
        correctExample: {
          text: "我今天很高兴。",
          reading: "Wǒ jīntiān hěn gāoxìng.",
          meaning: "Hari ini saya senang. (很 berfungsi sebagai penghubung alami predikat sifat)",
        },
        commonMistake: {
          wrong: "我今天是很高兴。",
          whyWrong:
            "Kata sifat 高兴 tidak dihubungkan dengan 是; di Mandarin kalimat adjektiva langsung memakai Subjek + 很 + Adjektiva.",
        },
        checkQuestion: "Manakah kalimat Mandarin yang paling alami untuk 'Kakak perempuan saya sangat sibuk'?",
        options: [
          "我姐姐是很忙。",
          "我姐姐很忙。",
          "我姐姐在忙。",
          "我姐姐有忙。",
        ],
        correctIndex: 1,
        optionFeedbacks: [
          "Salah: hindari 是 sebelum kata sifat (忙) kecuali untuk penekanan kontras khusus dengan 的.",
          "Benar! Subjek (我姐姐) + 很 + Adjektiva (忙) adalah struktur standar Mandarin.",
          "Salah: 在 menandai lokasi atau aksi sedang berlangsung, bukan predikat kata sifat 忙.",
          "Salah: 有 berarti memiliki kata benda, bukan untuk kata sifat.",
        ],
      },
    ],
  },
  {
    id: "vt-hsk-bu-mei",
    program: "HSK",
    level: "HSK1–2",
    title: "Pelajaran 2: Negasi 不 (bù) vs 没 (méi)",
    objective: "Membedakan penolakan/kebiasaan (不) dengan ketidakadaan/belum terjadi (没).",
    steps: [
      {
        stepTitle: "Aturan Mutlak 有 dan Peristiwa Lampau",
        explanation:
          "1. Kata 「有 (yǒu = punya/ada)」 SELALU dinegasikan dengan 「没」 → 没有 (TIDAK PERNAH *不有).\n2. Menyangkal aksi masa lampau atau pengalaman 「过」 memakai 「没(有)」 (昨天没去).\n3. Penolakan kehendak, kebiasaan umum, atau masa depan memakai 「不」 (我不喝咖啡).",
        correctExample: {
          text: "我没去过北京，但我明天不想去。",
          reading: "Wǒ méi qù guò Běijīng, dàn wǒ míngtiān bù xiǎng qù.",
          meaning: "Saya belum pernah ke Beijing (pengalaman → 没), tapi besok saya tidak ingin pergi (kehendak → 不).",
        },
        checkQuestion: "Pilih kalimat yang benar untuk 'Saya tidak punya uang dan kemarin saya tidak datang':",
        options: [
          "我不有钱，昨天我不来。",
          "我没有钱，昨天我没来。",
          "我没有钱，昨天我不来。",
          "我不有钱，昨天我没来。",
        ],
        correctIndex: 1,
        optionFeedbacks: [
          "Salah: *不有 selalu salah secara tata bahasa, dan kejadian kemarin memakai 没.",
          "Benar! 有 wajib dinegasikan dengan 没有, dan aksi lampau 昨天 memakai 没来.",
          "Salah: bagian pertama benar (没有钱), tetapi bagian kedua merujuk ke kemarin (昨天) sehingga harus 没来.",
          "Salah: *不有 selalu salah dalam bahasa Mandarin.",
        ],
      },
    ],
  },
  {
    id: "vt-hsk-three-des",
    program: "HSK",
    level: "HSK3",
    title: "Pelajaran 3: Tiga 'de' (的・地・得)",
    objective: "Menentukan dengan tepat kapan memakai 的, 地, atau 得.",
    steps: [
      {
        stepTitle: "Rumus Posisi Sebelum/Sesudah Kata Benda & Kata Kerja",
        explanation:
          "• 「的」: [Pemilik / Sifat] + 的 + KATA BENDA (我的书 = buku saya).\n• 「地」: [Keterangan Cara] + 地 + KATA KERJA (高兴地笑 = tertawa dengan gembira).\n• 「得」: KATA KERJA + 得 + [Penilaian/Hasil] (说得很好 = berbicara dengan sangat baik).",
        correctExample: {
          text: "他说汉语说得很流利。",
          reading: "Tā shuō Hànyǔ shuō de hěn liúlì.",
          meaning: "Ia berbicara bahasa Mandarin dengan sangat fasih (sesudah kata kerja 说 → 得).",
        },
        checkQuestion: "Lengkapi kalimat: 她认真＿＿＿学习，所以写汉字写＿＿＿很好看。",
        options: [
          "的 / 地",
          "地 / 得",
          "得 / 的",
          "地 / 的",
        ],
        correctIndex: 1,
        optionFeedbacks: [
          "Salah: 学习 adalah kata kerja (jadi butuh 地), dan 很好看 menilai hasil 写 (butuh 得).",
          "Tepat! 认真地学习 (keterangan sebelum kata kerja → 地) dan 写得很好看 (hasil sesudah kata kerja → 得).",
          "Salah: posisi 得 berada setelah kata kerja, bukan sebelum 学习.",
          "Salah: slot kedua berada setelah kata kerja 写 untuk menilai hasil tulisan, jadi harus 得.",
        ],
      },
    ],
  },
  {
    id: "vt-hsk-ba-sentence",
    program: "HSK",
    level: "HSK3–4",
    title: "Pelajaran 4: Syarat Wajib Kalimat 把 (把字句)",
    objective: "Memahami mengapa '请把门开' salah dan harus dilengkapi pelengkap hasil.",
    steps: [
      {
        stepTitle: "Objek Spesifik & Pelengkap Setelah Kata Kerja",
        explanation:
          "Struktur 「Subjek + 把 + Objek + Kata Kerja + Pelengkap」 memindahkan objek ke depan karena objek itu DIKENAI perlakuan hingga berubah kondisi/posisi. Karena itu, kata kerja TIDAK boleh berdiri sendirian — harus ada pelengkap hasil/arah/了 (mis. 打开, 喝完, 放在桌子上).",
        correctExample: {
          text: "请把桌上的水喝完。",
          reading: "Qǐng bǎ zhuō shàng de shuǐ hē wán.",
          meaning: "Tolong habiskan air yang di atas meja itu.",
        },
        commonMistake: {
          wrong: "请把门开。",
          whyWrong:
            "Kata kerja 开 berdiri sendirian tanpa pelengkap hasil. Tambahkan pelengkap hasil seperti 打开 (buka hingga terbuka) → 请把门打开.",
        },
        checkQuestion: "Manakah kalimat 把 yang gramatikal untuk 'Tolong taruh buku itu di atas meja'?",
        options: [
          "请把那本书放。",
          "请把那本书放在桌子上。",
          "请把一本书看。",
          "请把那本书在桌子上放。",
        ],
        correctIndex: 1,
        optionFeedbacks: [
          "Salah: 放 (menaruh) tidak boleh berdiri sendiri tanpa pelengkap tempat/hasil.",
          "Benar! Objek spesifik (那本书) + kata kerja (放) + pelengkap lokasi hasil (在桌子上).",
          "Salah: objek di kalimat 把 tidak boleh tak tentu seperti 一本书 tanpa konteks, dan 看 berdiri sendiri.",
          "Salah: lokasi hasil dari 放 harus diletakkan SETELAH kata kerja (放在桌子上), bukan sebelumnya.",
        ],
      },
    ],
  },
  {
    id: "vt-hsk-formal-connectors",
    program: "HSK",
    level: "HSK5",
    title: "Pelajaran 5: Ragam Tulis HSK 5 (并非・难免・然而)",
    objective: "Memilih konektor dan adverbia tulis formal untuk menyanggah anggapan umum dan menyatakan kontras.",
    steps: [
      {
        stepTitle: "Membedakan 并非 (bìngfēi), 难免 (nánmiǎn), dan 然而 (rán'ér)",
        explanation:
          "• 「并非」: 'sesungguhnya bukan / tidak benar-benar demikian' (menyanggah miskonsepsi, lebih formal dari 不是).\n• 「难免」: 'sulit dihindari / wajar terjadi'.\n• 「然而」: 'namun / akan tetapi' (konektor kontras tingkat lanjut).",
        correctExample: {
          text: "成功并非偶然，而是长期努力的结果。",
          reading: "Chénggōng bìngfēi ǒurán, ér shì chángqī nǔlì de jiéguǒ.",
          meaning: "Kesuksesan bukanlah kebetulan, melainkan hasil usaha jangka panjang.",
        },
        checkQuestion: "Lengkapi kalimat HSK 5: 第一次上台演讲，紧张是＿＿＿的。",
        options: ["并非", "难免", "然而", "于是"],
        correctIndex: 1,
        optionFeedbacks: [
          "Salah: 并非 berarti 'bukanlah', sehingga tidak cocok dengan posisi adjektiva '...adalah hal yang wajar/sulit dihindari'.",
          "Benar! 紧张是难免的 berarti 'gugup adalah hal yang sulit dihindari / wajar'.",
          "Salah: 然而 adalah kata sambung kontras antar-klausa ('namun').",
          "Salah: 于是 berarti 'sehingga / lalu'.",
        ],
      },
    ],
  },
  {
    id: "vt-hsk-yubing",
    program: "HSK",
    level: "HSK6",
    title: "Pelajaran 6: Deteksi Kesalahan Kalimat HSK 6 (语病)",
    objective: "Mengenali jebakan paling sering di HSK 6 Bagian 1: pencampuran struktur & hilangnya subjek.",
    steps: [
      {
        stepTitle: "Jebakan Klasik: 由于……导致…… (Subjek Hilang)",
        explanation:
          "Dalam ujian HSK 6 Bagian 1 (mencari kalimat yang salah tata bahasanya / 语病), perhatikan pencampuran 「由于/因为 (karena)」 dengan kata kerja kausatif 「导致/使/造成 (mengakibatkan)」. Jika klausa depan diawali preposisi 「由于……」 lalu klausa belakang diawali 「导致……」, seluruh kalimat tidak memiliki Subjek utama!",
        correctExample: {
          text: "连续干旱导致该地区农作物严重减产。",
          reading: "Liánxù gànhàn dǎozhì gāi dìqū nóngzuòwù yánzhòng jiǎnchǎn.",
          meaning: "Kekeringan berturut-turut mengakibatkan hasil panen wilayah itu turun drastis (Subjek jelas: 连续干旱).",
        },
        commonMistake: {
          wrong: "由于连续干旱，导致农作物严重减产。",
          whyWrong:
            "Preposisi 由于 membungkus 连续干旱 sebagai keterangan sehingga tidak ada subjek untuk kata kerja 导致. Hapus salah satu (由于 atau 导致).",
        },
        checkQuestion: "Manakah kalimat HSK 6 yang GRAMATIKAL (bebas 语病)?",
        options: [
          "由于天气原因，使航班推迟了。",
          "通过这次活动，使我学到了很多知识。",
          "因为准备充分，所以他顺利通过了考试。",
          "关于这个问题，在会上被大家讨论了。",
        ],
        correctIndex: 2,
        optionFeedbacks: [
          "Salah (语病): mencampur preposisi 由于 dengan kata kerja kausatif 使 membuat kalimat tidak memiliki subjek.",
          "Salah (语病): frasa preposisi 通过…… menghilangkan subjek sebelum 使.",
          "Benar! Pasangan 因为……，所以…… memiliki subjek jelas (他) pada klausa hasil.",
          "Salah (语病): frasa 关于这个问题 membuat posisi subjek menjadi rancu di depan 被.",
        ],
      },
    ],
  },
];

export const TEACHER_KB_ENTRIES: VerifiedKnowledgeEntry[] = [
  {
    id: "kb-wa-ga",
    program: "JLPT",
    keywords: ["wa", "ga", "は", "が", "partikel", "subjek", "topik"],
    title: "Perbedaan Partikel は (wa) dan が (ga)",
    summary: "は menandai topik pembicaraan (informasi lama/kontras); が menandai subjek baru atau kata tanya.",
    rule: "Kata tanya (だれ・なに) dan kata kerja keberadaan/kesukaan/kemampuan (あります・います・すき・わかります) wajib memakai が.",
    example: "あ、雨が降っています。(Eh, hujan turun!)",
    reading: "A, ame ga futte imasu.",
    translation: "Informasi baru yang baru disadari memakai が.",
  },
  {
    id: "kb-ni-de",
    program: "JLPT",
    keywords: ["ni", "de", "に", "で", "lokasi", "tempat", "partikel"],
    title: "Partikel Lokasi に (ni) vs で (de)",
    summary: "に untuk keberadaan statis (います・あります) & tujuan; で untuk tempat berlangsungnya aksi aktif atau alat.",
    rule: "Jika kata kerjanya menunjukkan aksi (食べる・勉強する・買う), pakai で. Jika statis (いる・ある・住む), pakai に.",
    example: "カフェで本を読みます。",
    reading: "Kafe de hon o yomimasu.",
    translation: "Membaca buku di kafe.",
  },
  {
    id: "kb-te-form",
    program: "JLPT",
    keywords: ["te", "て", "konjugasi", "godan", "ichidan", "iku", "kaeru", "行く", "帰る"],
    title: "Aturan Konjugasi Te-Form & Pengecualian",
    summary: "Godan berubah sesuai bunyi akhir; Ichidan cukup ganti る dengan て; する→して, 来る→きて.",
    rule: "Pengecualian wajib: 行く → 行って (bukan 行いて). Kata kerja 帰る (kaeru) adalah Godan → 帰って.",
    example: "友達とカフェに行って、コーヒーを飲みました。",
    reading: "Tomodachi to kafe ni itte, koohii o nomimashita.",
    translation: "Pergi ke kafe bersama teman lalu minum kopi.",
  },
  {
    id: "kb-sandhi",
    program: "HSK",
    keywords: ["nada", "tone", "sandhi", "pinyin", "bu", "yi", "不", "一", "你好", "变调"],
    title: "Aturan Perubahan Nada Mandarin (Tone Sandhi)",
    summary: "Nada dapat berubah otomatis ketika berurutan agar lebih mudah diucapkan.",
    rule: "1) Nada 3 + Nada 3 → Nada 2 + Nada 3 (你好 nǐ hǎo dibaca ní hǎo). 2) 不 (bù) sebelum Nada 4 → bú (不是 bú shì). 3) 一 (yī) sebelum Nada 4 → yí (一个 yí gè); sebelum Nada 1/2/3 → yì (一天 yì tiān).",
    example: "你好！这不是一个问题。",
    reading: "Nǐ hǎo (ní hǎo)! Zhè bú shì yí gè wèntí.",
    translation: "Halo! Ini bukan masalah.",
  },
  {
    id: "kb-bu-mei",
    program: "HSK",
    keywords: ["bu", "mei", "不", "没", "没有", "negasi", "tidak", "belum"],
    title: "Perbedaan Negasi 不 (bù) dan 没 (méi)",
    summary: "不 menyangkal kehendak/kebiasaan/masa depan; 没 menyangkal kepemilikan (有) atau kejadian masa lalu.",
    rule: "有 selalu dinegasikan dengan 没有 (tidak pernah *不有). Pengalaman 过 selalu memakai 没 (没去过).",
    example: "我昨天没去，今天也不想去。",
    reading: "Wǒ zuótiān méi qù, jīntiān yě bù xiǎng qù.",
    translation: "Kemarin saya tidak pergi, hari ini juga tidak ingin pergi.",
  },
  {
    id: "kb-three-des",
    program: "HSK",
    keywords: ["de", "的", "地", "得", "partikel"],
    title: "Tiga Partikel 'de' (的・地・得)",
    summary: "Ketiganya dibaca 'de' (nada netral), tetapi posisinya berbeda secara ketat.",
    rule: "的 sebelum Kata Benda | 地 sebelum Kata Kerja | 得 sesudah Kata Kerja untuk menilai hasil/derajat.",
    example: "他认真地学习，说得很好。",
    reading: "Tā rènzhēn de xuéxí, shuō de hěn hǎo.",
    translation: "Ia belajar dengan tekun dan berbicara dengan sangat baik.",
  },
  {
    id: "kb-ba-bei",
    program: "HSK",
    keywords: ["ba", "bei", "把", "被", "pasif", "objek"],
    title: "Struktur 把 (bǎ) dan 被 (bèi)",
    summary: "把 menaruh objek spesifik sebelum kata kerja untuk menekankan hasil perubahan; 被 adalah kalimat pasif.",
    rule: "Kata kerja dalam kalimat 把 wajib disertai pelengkap hasil/arah/了 (mis. 打开, 喝完).",
    example: "请把门打开。",
    reading: "Qǐng bǎ mén dǎkāi.",
    translation: "Tolong buka pintunya.",
  },
  {
    id: "kb-keigo-passive",
    program: "JLPT",
    keywords: ["keigo", "sonkeigo", "kenjougo", "pasif", "kausatif", "ukemi", "shieki", "ukagau", "meshiagaru"],
    title: "Ringkasan Keigo (尊敬語・謙譲語) & Pasif/Kausatif",
    summary: "Sonkeigo meninggikan aksi lawan bicara/atasan; Kenjougo merendahkan aksi diri sendiri.",
    rule: "Atasan makan/minum: 召し上がる (Sonkeigo) | Saya berkunjung: うかがう (Kenjougo) | Pasif: 〜られる (dikenai aksi) | Kausatif: 〜させる (menyuruh/mengizinkan).",
    example: "社長はもう召し上がりましたか。／先生のお宅へうかがいます。",
    reading: "Shachou wa mou meshiagarimashita ka. / Sensei no otaku e ukagaimasu.",
    translation: "Apakah Direktur sudah makan? / Saya akan berkunjung ke rumah guru.",
  },
  {
    id: "kb-hsk56-yubing",
    program: "HSK",
    keywords: ["yubing", "语病", "由于", "导致", "并非", "难免", "然而", "hsk 5", "hsk 6"],
    title: "Pola Formal HSK 5–6 & Jebakan 语病 (Error Kalimat)",
    summary: "Hindari menggabungkan preposisi pembuka (由于/通过) dengan kata kerja kausatif (导致/使) dalam satu kalimat.",
    rule: "由于 + Sebab, Hasil (tanpa 导致/使) ATAU Sebab (tanpa 由于) + 导致/使 + Hasil.",
    example: "连续干旱导致农作物减产。",
    reading: "Liánxù gànhàn dǎozhì nóngzuòwù jiǎnchǎn.",
    translation: "Kekeringan berturut-turut mengakibatkan penurunan hasil panen.",
  },
  {
    id: "kb-exam-criteria",
    program: "ALL",
    keywords: ["jlpt", "hsk", "lulus", "nilai", "passing", "skor", "hsk 3.0", "hsk 2.0"],
    title: "Kriteria Kelulusan Resmi JLPT & Standar HSK",
    summary: "JLPT (jlpt.jp) menggunakan skala 180 poin; HSK (chinesetest.cn) memiliki standar HSK 2.0 dan HSK 3.0.",
    rule: "JLPT wajib lolos total (N5:80, N4:90, N3:95, N2:90, N1:100) DAN minimum tiap seksi (19/60 atau 38/120). HSK 2.0 Level 1–6 mencakup 150–5.000 kata; HSK 3.0 memperluas Level 1–6 menjadi 300–5.400 kata.",
    example: "Cek tabel lengkap di tab Modul Latihan → 7. Referensi Resmi.",
    reading: "jlpt.jp & chinesetest.cn",
    translation: "Sumber resmi Japan Foundation/JEES dan CTI.",
  },
  {
    id: "kb-te-oku-shimau-miru",
    program: "JLPT",
    keywords: ["te oku", "ておく", "te shimau", "てしまう", "te miru", "てみる", "persiapan"],
    title: "Perbedaan 〜ておく・〜てしまう・〜てみる",
    summary: "Ketiganya mengikuti kata kerja bentuk-te dengan nuansa tujuan yang berbeda.",
    rule: "〜ておく = persiapan sebelum acara | 〜てしまう = selesai tuntas / penyesalan | 〜てみる = mencoba melakukan.",
    example: "資料を確認しておく。／財布を忘れてしまった。／使ってみる。",
    reading: "Shiryou o kakunin shite oku. / Saifu o wasurete shimatta. / Tsukatte miru.",
    translation: "Memeriksa dokumen terlebih dahulu. / Kelupaan dompet (menyesal). / Mencoba memakai.",
  },
  {
    id: "kb-youni-tameni",
    program: "JLPT",
    keywords: ["you ni", "ように", "tame ni", "ために", "tujuan", "agar"],
    title: "Perbedaan 〜ように vs 〜ために",
    summary: "Keduanya berarti 'supaya / demi', tetapi bergantung pada kontrol kehendak pembicara.",
    rule: "〜ために memakai kata kerja sengaja/volisional (subjek sama). 〜ように memakai kata kerja potensial/non-volisional/negatif.",
    example: "合格するために勉強する。／忘れないようにメモする。",
    reading: "Goukaku suru tame ni benkyou suru. / Wasurenai you ni memo suru.",
    translation: "Belajar demi lulus. / Mencatat agar tidak lupa.",
  },
  {
    id: "kb-zai-you",
    program: "HSK",
    keywords: ["zai", "you", "再", "又", "lagi", "berulang"],
    title: "Perbedaan 再 (zài) vs 又 (yòu)",
    summary: "Keduanya berarti 'lagi', tetapi berbeda garis waktu (masa depan vs lampau/sekarang).",
    rule: "再 (zài) = akan diulang lagi nanti (belum terjadi) | 又 (yòu) = sudah terjadi berulang lagi.",
    example: "明天再来。／他又迟到了。",
    reading: "Míngtiān zài lái. / Tā yòu chídào le.",
    translation: "Datang lagi besok. / Dia terlambat lagi.",
  },
  {
    id: "kb-haishi-huozhe",
    program: "HSK",
    keywords: ["haishi", "huozhe", "还是", "或者", "atau", "pilihan"],
    title: "Perbedaan 还是 (háishì) vs 或者 (huòzhě)",
    summary: "Keduanya berarti 'atau', tetapi dipisahkan oleh jenis kalimat tanya vs pernyataan.",
    rule: "还是 = dalam kalimat tanya pilihan (A atau B?) | 或者 = dalam kalimat pernyataan (A atau B).",
    example: "你喝茶还是咖啡？／我们坐地铁或者打车去。",
    reading: "Nǐ hē chá háishì kāfēi? / Wǒmen zuò dìtiě huòzhě dǎchē qù.",
    translation: "Kamu minum teh atau kopi? / Kita naik MRT atau taksi ke sana.",
  },
];
