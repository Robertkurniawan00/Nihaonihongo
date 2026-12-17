export interface ShopAccessoryItem {
  id: string;
  name: string;
  nameEn: string;
  emoji: string;
  cost: number;
  description: string;
  descriptionEn: string;
  slot: "hat" | "face" | "aura";
}

export interface FortuneQuote {
  luck: string;
  luckEn: string;
  japaneseOrChinese: string;
  reading: string;
  meaning: string;
  meaningEn: string;
}

export const MASCOT_SHOP_ITEMS: ShopAccessoryItem[] = [
  {
    id: "hat-cap",
    name: "Topi Pelajar (Gakusei Cap)",
    nameEn: "Student Cap (Gakusei Cap)",
    emoji: "🎓",
    cost: 80,
    description: "Topi pelajar klasik untuk semangat belajar JLPT & HSK!",
    descriptionEn: "Classic student cap to boost your JLPT & HSK focus!",
    slot: "hat",
  },
  {
    id: "face-glasses",
    name: "Kacamata Fokus",
    nameEn: "Focus Glasses",
    emoji: "🤓",
    cost: 120,
    description: "Membuat maskot terlihat makin pintar saat sesi Deep Work.",
    descriptionEn: "Gives your mascot a sharp study look during Deep Work sessions.",
    slot: "face",
  },
  {
    id: "hat-ribbon",
    name: "Pita Sakura / Festival",
    nameEn: "Sakura Festival Ribbon",
    emoji: "🎀",
    cost: 150,
    description: "Aksesoris imut edisi musim semi yang ceria.",
    descriptionEn: "Cheerful spring festival ribbon accessory.",
    slot: "hat",
  },
  {
    id: "hat-crown",
    name: "Mahkota NihaoNihongo",
    nameEn: "NihaoNihongo Crown",
    emoji: "👑",
    cost: 250,
    description: "Simbol penguasa Kanji & Hanzi sejati!",
    descriptionEn: "Emblem of true Kanji & Hanzi mastery!",
    slot: "hat",
  },
  {
    id: "aura-sparkle",
    name: "Aura Bintang Emas",
    nameEn: "Golden Star Aura",
    emoji: "✨",
    cost: 300,
    description: "Kilau bintang mengelilingi maskot kesayanganmu.",
    descriptionEn: "Golden sparkles surrounding your study buddy.",
    slot: "aura",
  },
];

export const FORTUNE_GACHA_POOL: FortuneQuote[] = [
  {
    luck: "大吉 (Dai-kichi • Super Hoki!)",
    luckEn: "大吉 (Dai-kichi • Great Blessing!)",
    japaneseOrChinese: "継続は力なり",
    reading: "Keizoku wa chikara nari",
    meaning: "Konsistensi adalah kekuatan. Hari ini hafalanmu bakal menempel super cepat!",
    meaningEn: "Continuity is strength. Today's flashcards will stick faster than ever!",
  },
  {
    luck: "大吉 (Dàjí • Keberuntungan Besar!)",
    luckEn: "大吉 (Dàjí • Great Fortune!)",
    japaneseOrChinese: "坚持就是胜利",
    reading: "Jiānchí jiù shì shènglì",
    meaning: "Bertahan & konsisten adalah kemenangan. Satu blok lagi menuju level berikutnya!",
    meaningEn: "Perseverance is victory. One more block toward the next level!",
  },
  {
    luck: "中吉 (Chū-kichi • Hoki Baik!)",
    luckEn: "中吉 (Chū-kichi • Middle Blessing!)",
    japaneseOrChinese: "七転び八起き",
    reading: "Nanakorobi yaoki",
    meaning: "Jatuh tujuh kali, bangkit delapan kali. Salah di kuis itu tanda otak sedang belajar!",
    meaningEn: "Fall seven times, get up eight. Quiz mistakes mean your brain is adapting!",
  },
  {
    luck: "吉 (Jí • Keberuntungan Baik!)",
    luckEn: "吉 (Jí • Good Luck!)",
    japaneseOrChinese: "循序渐进",
    reading: "Xúnxù jiànjìn",
    meaning: "Maju selangkah demi selangkah secara teratur pasti berbuah hasil manis.",
    meaningEn: "Advancing step by step in order always brings lasting results.",
  },
  {
    luck: "小吉 (Shō-kichi • Kemajuan Stabil)",
    luckEn: "小吉 (Shō-kichi • Steady Blessing)",
    japaneseOrChinese: "千里の道も一歩から",
    reading: "Senri no michi mo ippo kara",
    meaning: "Perjalanan seribu mil selalu dimulai dari satu langkah kecil hari ini.",
    meaningEn: "A journey of a thousand miles starts with a single step today.",
  },
];
