export interface ShopAccessoryItem {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  description: string;
  slot: "hat" | "face" | "aura";
}

export interface FortuneQuote {
  luck: string;
  japaneseOrChinese: string;
  reading: string;
  meaning: string;
}

export const MASCOT_SHOP_ITEMS: ShopAccessoryItem[] = [
  {
    id: "hat-cap",
    name: "Topi Pelajar (Gakusei Cap)",
    emoji: "🎓",
    cost: 80,
    description: "Topi pelajar klasik untuk semangat belajar JLPT & HSK!",
    slot: "hat",
  },
  {
    id: "face-glasses",
    name: "Kacamata Fokus",
    emoji: "🤓",
    cost: 120,
    description: "Membuat maskot terlihat makin pintar saat sesi Deep Work.",
    slot: "face",
  },
  {
    id: "hat-ribbon",
    name: "Pita Sakura / Festival",
    emoji: "🎀",
    cost: 150,
    description: "Aksesoris imut edisi musim semi yang ceria.",
    slot: "hat",
  },
  {
    id: "hat-crown",
    name: "Mahkota NihaoNihongo",
    emoji: "👑",
    cost: 250,
    description: "Simbol penguasa Kanji & Hanzi sejati!",
    slot: "hat",
  },
  {
    id: "aura-sparkle",
    name: "Aura Bintang Emas",
    emoji: "✨",
    cost: 300,
    description: "Kilau bintang mengelilingi maskot kesayanganmu.",
    slot: "aura",
  },
];

export const FORTUNE_GACHA_POOL: FortuneQuote[] = [
  {
    luck: "大吉 (Dai-kichi • Super Hoki!)",
    japaneseOrChinese: "継続は力なり",
    reading: "Keizoku wa chikara nari",
    meaning: "Konsistensi adalah kekuatan. Hari ini hafalanmu bakal menempel super cepat!",
  },
  {
    luck: "大吉 (Dàjí • Keberuntungan Besar!)",
    japaneseOrChinese: "坚持就是胜利",
    reading: "Jiānchí jiù shì shènglì",
    meaning: "Bertahan & konsisten adalah kemenangan. Satu blok lagi menuju level berikutnya!",
  },
  {
    luck: "中吉 (Chū-kichi • Hoki Baik!)",
    japaneseOrChinese: "七転び八起き",
    reading: "Nanakorobi yaoki",
    meaning: "Jatuh tujuh kali, bangkit delapan kali. Salah di kuis itu tanda otak sedang belajar!",
  },
  {
    luck: "吉 (Jí • Keberuntungan Baik!)",
    japaneseOrChinese: "循序渐进",
    reading: "Xúnxù jiànjìn",
    meaning: "Maju selangkah demi selangkah secara teratur pasti berbuah hasil manis.",
  },
  {
    luck: "小吉 (Shō-kichi • Semangat Imut!)",
    japaneseOrChinese: "千里の道も一歩から",
    reading: "Senri no michi mo ippo kara",
    meaning: "Perjalanan seribu mil selalu dimulai dari satu langkah kecil hari ini.",
  },
];
