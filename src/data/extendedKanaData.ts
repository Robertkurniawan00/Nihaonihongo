export interface ExtendedKanaItem {
  kana: string;
  katakana: string;
  romaji: string;
  row: string;
  type: "dakuten" | "handakuten" | "yoon" | "yoon_dakuten" | "yoon_handakuten";
  mnemonic: string;
}

export interface ExtendedKanjiItem {
  kanji: string;
  onyomi: string;
  kunyomi: string;
  meaningId: string;
  meaningEn: string;
  strokes: number;
  jlpt: "N5" | "N4" | "N3";
}

export interface VocabBankItem {
  word: string;
  reading: string;
  romaji: string;
  meaningId: string;
  meaningEn: string;
  jlpt: string;
  category: string;
}

export const EXTENDED_KANA_LIST: ExtendedKanaItem[] = [
  {
    "kana": "が",
    "katakana": "ガ",
    "romaji": "ga",
    "row": "k",
    "type": "dakuten",
    "mnemonic": "か with power marks - the 'ka' got angry and became 'ga'!"
  },
  {
    "kana": "ぎ",
    "katakana": "ギ",
    "romaji": "gi",
    "row": "k",
    "type": "dakuten",
    "mnemonic": "き with dakuten - the key turned into a gear - 'gi-ar'"
  },
  {
    "kana": "ぐ",
    "katakana": "グ",
    "romaji": "gu",
    "row": "k",
    "type": "dakuten",
    "mnemonic": "く powered up with battle marks - 'gu-ard up!'"
  },
  {
    "kana": "げ",
    "katakana": "ゲ",
    "romaji": "ge",
    "row": "k",
    "type": "dakuten",
    "mnemonic": "け with extra power - 'ge-t ready to fight!'"
  },
  {
    "kana": "ご",
    "katakana": "ゴ",
    "romaji": "go",
    "row": "k",
    "type": "dakuten",
    "mnemonic": "こ with battle marks - 'go, go, go!'"
  },
  {
    "kana": "ざ",
    "katakana": "ザ",
    "romaji": "za",
    "row": "s",
    "type": "dakuten",
    "mnemonic": "さ powered up - the samurai went 'za-p!'"
  },
  {
    "kana": "じ",
    "katakana": "ジ",
    "romaji": "ji",
    "row": "s",
    "type": "dakuten",
    "mnemonic": "し electrified - the hook became a 'ji-ngling' wire"
  },
  {
    "kana": "ず",
    "katakana": "ズ",
    "romaji": "zu",
    "row": "s",
    "type": "dakuten",
    "mnemonic": "す with power - the lasso is 'zu-oming' through the air"
  },
  {
    "kana": "ぜ",
    "katakana": "ゼ",
    "romaji": "ze",
    "row": "s",
    "type": "dakuten",
    "mnemonic": "せ charged up - 'ze-ro to hero!'"
  },
  {
    "kana": "ぞ",
    "katakana": "ゾ",
    "romaji": "zo",
    "row": "s",
    "type": "dakuten",
    "mnemonic": "そ with battle marks - like a 'zo-ne' of power"
  },
  {
    "kana": "だ",
    "katakana": "ダ",
    "romaji": "da",
    "row": "t",
    "type": "dakuten",
    "mnemonic": "た charged up - 'da-sh attack!'"
  },
  {
    "kana": "ぢ",
    "katakana": "ヂ",
    "romaji": "di",
    "row": "t",
    "type": "dakuten",
    "mnemonic": "ち with power marks - rare but powerful 'di' sound"
  },
  {
    "kana": "づ",
    "katakana": "ヅ",
    "romaji": "du",
    "row": "t",
    "type": "dakuten",
    "mnemonic": "つ electrified - the tsunami got even stronger"
  },
  {
    "kana": "で",
    "katakana": "デ",
    "romaji": "de",
    "row": "t",
    "type": "dakuten",
    "mnemonic": "て powered up - 'de-fend with your hands!'"
  },
  {
    "kana": "ど",
    "katakana": "ド",
    "romaji": "do",
    "row": "t",
    "type": "dakuten",
    "mnemonic": "と with battle marks - 'do-dge the attack!'"
  },
  {
    "kana": "ば",
    "katakana": "バ",
    "romaji": "ba",
    "row": "h",
    "type": "dakuten",
    "mnemonic": "は with power - laughing became a battle cry 'ba!'"
  },
  {
    "kana": "び",
    "katakana": "ビ",
    "romaji": "bi",
    "row": "h",
    "type": "dakuten",
    "mnemonic": "ひ charged up - the smile became a 'bi-g grin'"
  },
  {
    "kana": "ぶ",
    "katakana": "ブ",
    "romaji": "bu",
    "row": "h",
    "type": "dakuten",
    "mnemonic": "ふ powered up - Mount Fuji erupted with a 'bu-rst!'"
  },
  {
    "kana": "べ",
    "katakana": "ベ",
    "romaji": "be",
    "row": "h",
    "type": "dakuten",
    "mnemonic": "へ with power marks - the hill became a 'be-ast'"
  },
  {
    "kana": "ぼ",
    "katakana": "ボ",
    "romaji": "bo",
    "row": "h",
    "type": "dakuten",
    "mnemonic": "ほ charged up - Santa's 'bo-ld' battle mode"
  },
  {
    "kana": "ぱ",
    "katakana": "パ",
    "romaji": "pa",
    "row": "h",
    "type": "handakuten",
    "mnemonic": "は with a circle - popping like a 'pa-rty popper!'"
  },
  {
    "kana": "ぴ",
    "katakana": "ピ",
    "romaji": "pi",
    "row": "h",
    "type": "handakuten",
    "mnemonic": "ひ with a bubble - 'pi-ng!' like a radar"
  },
  {
    "kana": "ぷ",
    "katakana": "プ",
    "romaji": "pu",
    "row": "h",
    "type": "handakuten",
    "mnemonic": "ふ with a bubble - Fuji 'pu-ffing' steam"
  },
  {
    "kana": "ぺ",
    "katakana": "ペ",
    "romaji": "pe",
    "row": "h",
    "type": "handakuten",
    "mnemonic": "へ with a circle - a hill with a 'pe-arl' on top"
  },
  {
    "kana": "ぽ",
    "katakana": "ポ",
    "romaji": "po",
    "row": "h",
    "type": "handakuten",
    "mnemonic": "ほ with a bubble - Santa 'po-pping' presents"
  },
  {
    "kana": "きゃ",
    "katakana": "キャ",
    "romaji": "kya",
    "row": "k",
    "type": "yoon",
    "mnemonic": "Ki + ya combo - a cat's battle cry 'kya!'"
  },
  {
    "kana": "きゅ",
    "katakana": "キュ",
    "romaji": "kyu",
    "row": "k",
    "type": "yoon",
    "mnemonic": "Ki + yu combo - 'kyu-te' but deadly combo attack"
  },
  {
    "kana": "きょ",
    "katakana": "キョ",
    "romaji": "kyo",
    "row": "k",
    "type": "yoon",
    "mnemonic": "Ki + yo combo - 'Kyo-to' style fighting technique"
  },
  {
    "kana": "しゃ",
    "katakana": "シャ",
    "romaji": "sha",
    "row": "s",
    "type": "yoon",
    "mnemonic": "Shi + ya combo - 'sha-dow' strike technique"
  },
  {
    "kana": "しゅ",
    "katakana": "シュ",
    "romaji": "shu",
    "row": "s",
    "type": "yoon",
    "mnemonic": "Shi + yu combo - 'shu-riken' throwing attack"
  },
  {
    "kana": "しょ",
    "katakana": "ショ",
    "romaji": "sho",
    "row": "s",
    "type": "yoon",
    "mnemonic": "Shi + yo combo - 'sho-gun' power move"
  },
  {
    "kana": "ちゃ",
    "katakana": "チャ",
    "romaji": "cha",
    "row": "t",
    "type": "yoon",
    "mnemonic": "Chi + ya combo - 'cha' as in green tea power"
  },
  {
    "kana": "ちゅ",
    "katakana": "チュ",
    "romaji": "chu",
    "row": "t",
    "type": "yoon",
    "mnemonic": "Chi + yu combo - 'chu' kiss attack that stuns enemies"
  },
  {
    "kana": "ちょ",
    "katakana": "チョ",
    "romaji": "cho",
    "row": "t",
    "type": "yoon",
    "mnemonic": "Chi + yo combo - 'cho-p' karate strike"
  },
  {
    "kana": "にゃ",
    "katakana": "ニャ",
    "romaji": "nya",
    "row": "n",
    "type": "yoon",
    "mnemonic": "Ni + ya combo - 'nya' cat warrior sound"
  },
  {
    "kana": "にゅ",
    "katakana": "ニュ",
    "romaji": "nyu",
    "row": "n",
    "type": "yoon",
    "mnemonic": "Ni + yu combo - 'nyu-clear' fusion attack"
  },
  {
    "kana": "にょ",
    "katakana": "ニョ",
    "romaji": "nyo",
    "row": "n",
    "type": "yoon",
    "mnemonic": "Ni + yo combo - 'nyo-rai' Buddhist palm strike"
  },
  {
    "kana": "ひゃ",
    "katakana": "ヒャ",
    "romaji": "hya",
    "row": "h",
    "type": "yoon",
    "mnemonic": "Hi + ya combo - 'hya-ku' hundred-hit combo"
  },
  {
    "kana": "ひゅ",
    "katakana": "ヒュ",
    "romaji": "hyu",
    "row": "h",
    "type": "yoon",
    "mnemonic": "Hi + yu combo - 'hyu-ge' power blast"
  },
  {
    "kana": "ひょ",
    "katakana": "ヒョ",
    "romaji": "hyo",
    "row": "h",
    "type": "yoon",
    "mnemonic": "Hi + yo combo - 'hyo-ga' ice leopard technique"
  },
  {
    "kana": "みゃ",
    "katakana": "ミャ",
    "romaji": "mya",
    "row": "m",
    "type": "yoon",
    "mnemonic": "Mi + ya combo - 'mya-o' tiger spirit attack"
  },
  {
    "kana": "みゅ",
    "katakana": "ミュ",
    "romaji": "myu",
    "row": "m",
    "type": "yoon",
    "mnemonic": "Mi + yu combo - 'myu-sic' sonic wave attack"
  },
  {
    "kana": "みょ",
    "katakana": "ミョ",
    "romaji": "myo",
    "row": "m",
    "type": "yoon",
    "mnemonic": "Mi + yo combo - 'myo-sterious' shadow power"
  },
  {
    "kana": "りゃ",
    "katakana": "リャ",
    "romaji": "rya",
    "row": "r",
    "type": "yoon",
    "mnemonic": "Ri + ya combo - 'rya' dragon roar attack"
  },
  {
    "kana": "りゅ",
    "katakana": "リュ",
    "romaji": "ryu",
    "row": "r",
    "type": "yoon",
    "mnemonic": "Ri + yu combo - 'ryu' dragon warrior style"
  },
  {
    "kana": "りょ",
    "katakana": "リョ",
    "romaji": "ryo",
    "row": "r",
    "type": "yoon",
    "mnemonic": "Ri + yo combo - 'ryo-kan' rest and heal technique"
  },
  {
    "kana": "ぎゃ",
    "katakana": "ギャ",
    "romaji": "gya",
    "row": "k",
    "type": "yoon_dakuten",
    "mnemonic": "Gi + ya combo - 'gya!' surprised battle cry"
  },
  {
    "kana": "ぎゅ",
    "katakana": "ギュ",
    "romaji": "gyu",
    "row": "k",
    "type": "yoon_dakuten",
    "mnemonic": "Gi + yu combo - 'gyu-don' beef bowl power"
  },
  {
    "kana": "ぎょ",
    "katakana": "ギョ",
    "romaji": "gyo",
    "row": "k",
    "type": "yoon_dakuten",
    "mnemonic": "Gi + yo combo - 'gyo-za' dumpling bomb attack"
  },
  {
    "kana": "じゃ",
    "katakana": "ジャ",
    "romaji": "ja",
    "row": "s",
    "type": "yoon_dakuten",
    "mnemonic": "Ji + ya combo - 'ja-b' quick punch attack"
  },
  {
    "kana": "じゅ",
    "katakana": "ジュ",
    "romaji": "ju",
    "row": "s",
    "type": "yoon_dakuten",
    "mnemonic": "Ji + yu combo - 'ju-do' grapple throw"
  },
  {
    "kana": "じょ",
    "katakana": "ジョ",
    "romaji": "jo",
    "row": "s",
    "type": "yoon_dakuten",
    "mnemonic": "Ji + yo combo - 'jo-ker' wild card attack"
  },
  {
    "kana": "びゃ",
    "katakana": "ビャ",
    "romaji": "bya",
    "row": "h",
    "type": "yoon_dakuten",
    "mnemonic": "Bi + ya combo - 'bya' speed burst technique"
  },
  {
    "kana": "びゅ",
    "katakana": "ビュ",
    "romaji": "byu",
    "row": "h",
    "type": "yoon_dakuten",
    "mnemonic": "Bi + yu combo - 'byu-tiful' dazzle attack"
  },
  {
    "kana": "びょ",
    "katakana": "ビョ",
    "romaji": "byo",
    "row": "h",
    "type": "yoon_dakuten",
    "mnemonic": "Bi + yo combo - 'byo-in' hospital recovery"
  },
  {
    "kana": "ぴゃ",
    "katakana": "ピャ",
    "romaji": "pya",
    "row": "h",
    "type": "yoon_handakuten",
    "mnemonic": "Pi + ya combo - 'pya' popping spark attack"
  },
  {
    "kana": "ぴゅ",
    "katakana": "ピュ",
    "romaji": "pyu",
    "row": "h",
    "type": "yoon_handakuten",
    "mnemonic": "Pi + yu combo - 'pyu-re' pure energy beam"
  },
  {
    "kana": "ぴょ",
    "katakana": "ピョ",
    "romaji": "pyo",
    "row": "h",
    "type": "yoon_handakuten",
    "mnemonic": "Pi + yo combo - 'pyo-n' bouncing hop attack"
  }
];

export const EXTENDED_KANJI_LIST: ExtendedKanjiItem[] = [
  {
    "kanji": "火",
    "onyomi": "カ",
    "kunyomi": "ひ",
    "meaningId": "api",
    "meaningEn": "fire",
    "strokes": 4,
    "jlpt": "N5"
  },
  {
    "kanji": "水",
    "onyomi": "スイ",
    "kunyomi": "みず",
    "meaningId": "air",
    "meaningEn": "water",
    "strokes": 4,
    "jlpt": "N5"
  },
  {
    "kanji": "木",
    "onyomi": "モク",
    "kunyomi": "き",
    "meaningId": "pohon/kayu",
    "meaningEn": "tree/wood",
    "strokes": 4,
    "jlpt": "N5"
  },
  {
    "kanji": "金",
    "onyomi": "キン",
    "kunyomi": "かね",
    "meaningId": "emas/uang",
    "meaningEn": "gold/money",
    "strokes": 8,
    "jlpt": "N5"
  },
  {
    "kanji": "土",
    "onyomi": "ド",
    "kunyomi": "つち",
    "meaningId": "tanah",
    "meaningEn": "earth/soil",
    "strokes": 3,
    "jlpt": "N5"
  },
  {
    "kanji": "六",
    "onyomi": "ロク",
    "kunyomi": "む",
    "meaningId": "enam",
    "meaningEn": "six",
    "strokes": 4,
    "jlpt": "N5"
  },
  {
    "kanji": "七",
    "onyomi": "シチ",
    "kunyomi": "なな",
    "meaningId": "tujuh",
    "meaningEn": "seven",
    "strokes": 2,
    "jlpt": "N5"
  },
  {
    "kanji": "八",
    "onyomi": "ハチ",
    "kunyomi": "や",
    "meaningId": "delapan",
    "meaningEn": "eight",
    "strokes": 2,
    "jlpt": "N5"
  },
  {
    "kanji": "九",
    "onyomi": "キュウ",
    "kunyomi": "ここの",
    "meaningId": "sembilan",
    "meaningEn": "nine",
    "strokes": 2,
    "jlpt": "N5"
  },
  {
    "kanji": "十",
    "onyomi": "ジュウ",
    "kunyomi": "とお",
    "meaningId": "sepuluh",
    "meaningEn": "ten",
    "strokes": 2,
    "jlpt": "N5"
  },
  {
    "kanji": "円",
    "onyomi": "エン",
    "kunyomi": "まる",
    "meaningId": "yen/lingkaran",
    "meaningEn": "yen/circle",
    "strokes": 4,
    "jlpt": "N5"
  },
  {
    "kanji": "小",
    "onyomi": "ショウ",
    "kunyomi": "ちい",
    "meaningId": "kecil",
    "meaningEn": "small",
    "strokes": 3,
    "jlpt": "N5"
  },
  {
    "kanji": "上",
    "onyomi": "ジョウ",
    "kunyomi": "うえ",
    "meaningId": "atas",
    "meaningEn": "above",
    "strokes": 3,
    "jlpt": "N5"
  },
  {
    "kanji": "下",
    "onyomi": "カ",
    "kunyomi": "した",
    "meaningId": "bawah",
    "meaningEn": "below",
    "strokes": 3,
    "jlpt": "N5"
  },
  {
    "kanji": "中",
    "onyomi": "チュウ",
    "kunyomi": "なか",
    "meaningId": "tengah",
    "meaningEn": "middle",
    "strokes": 4,
    "jlpt": "N5"
  },
  {
    "kanji": "右",
    "onyomi": "ウ",
    "kunyomi": "みぎ",
    "meaningId": "kanan",
    "meaningEn": "right",
    "strokes": 5,
    "jlpt": "N5"
  },
  {
    "kanji": "左",
    "onyomi": "サ",
    "kunyomi": "ひだり",
    "meaningId": "kiri",
    "meaningEn": "left",
    "strokes": 5,
    "jlpt": "N5"
  },
  {
    "kanji": "田",
    "onyomi": "デン",
    "kunyomi": "た",
    "meaningId": "sawah",
    "meaningEn": "rice field",
    "strokes": 5,
    "jlpt": "N5"
  },
  {
    "kanji": "口",
    "onyomi": "コウ",
    "kunyomi": "くち",
    "meaningId": "mulut",
    "meaningEn": "mouth",
    "strokes": 3,
    "jlpt": "N5"
  },
  {
    "kanji": "目",
    "onyomi": "モク",
    "kunyomi": "め",
    "meaningId": "mata",
    "meaningEn": "eye",
    "strokes": 5,
    "jlpt": "N5"
  },
  {
    "kanji": "耳",
    "onyomi": "ジ",
    "kunyomi": "みみ",
    "meaningId": "telinga",
    "meaningEn": "ear",
    "strokes": 6,
    "jlpt": "N5"
  },
  {
    "kanji": "手",
    "onyomi": "シュ",
    "kunyomi": "て",
    "meaningId": "tangan",
    "meaningEn": "hand",
    "strokes": 4,
    "jlpt": "N5"
  },
  {
    "kanji": "足",
    "onyomi": "ソク",
    "kunyomi": "あし",
    "meaningId": "kaki",
    "meaningEn": "foot/leg",
    "strokes": 7,
    "jlpt": "N5"
  },
  {
    "kanji": "力",
    "onyomi": "リョク",
    "kunyomi": "ちから",
    "meaningId": "kekuatan",
    "meaningEn": "power",
    "strokes": 2,
    "jlpt": "N5"
  },
  {
    "kanji": "男",
    "onyomi": "ダン",
    "kunyomi": "おとこ",
    "meaningId": "pria",
    "meaningEn": "man",
    "strokes": 7,
    "jlpt": "N5"
  },
  {
    "kanji": "女",
    "onyomi": "ジョ",
    "kunyomi": "おんな",
    "meaningId": "wanita",
    "meaningEn": "woman",
    "strokes": 3,
    "jlpt": "N5"
  },
  {
    "kanji": "生",
    "onyomi": "セイ",
    "kunyomi": "い",
    "meaningId": "hidup/lahir",
    "meaningEn": "life/birth",
    "strokes": 5,
    "jlpt": "N5"
  },
  {
    "kanji": "先",
    "onyomi": "セン",
    "kunyomi": "さき",
    "meaningId": "sebelum/depan",
    "meaningEn": "previous/ahead",
    "strokes": 6,
    "jlpt": "N5"
  },
  {
    "kanji": "名",
    "onyomi": "メイ",
    "kunyomi": "な",
    "meaningId": "nama",
    "meaningEn": "name",
    "strokes": 6,
    "jlpt": "N5"
  },
  {
    "kanji": "間",
    "onyomi": "カン",
    "kunyomi": "あいだ",
    "meaningId": "antara",
    "meaningEn": "interval/between",
    "strokes": 12,
    "jlpt": "N5"
  },
  {
    "kanji": "今",
    "onyomi": "コン",
    "kunyomi": "いま",
    "meaningId": "sekarang",
    "meaningEn": "now",
    "strokes": 4,
    "jlpt": "N5"
  },
  {
    "kanji": "前",
    "onyomi": "ゼン",
    "kunyomi": "まえ",
    "meaningId": "depan/sebelum",
    "meaningEn": "front/before",
    "strokes": 9,
    "jlpt": "N5"
  },
  {
    "kanji": "後",
    "onyomi": "ゴ",
    "kunyomi": "うし",
    "meaningId": "setelah/belakang",
    "meaningEn": "after/behind",
    "strokes": 9,
    "jlpt": "N5"
  },
  {
    "kanji": "天",
    "onyomi": "テン",
    "kunyomi": "あめ",
    "meaningId": "langit",
    "meaningEn": "heaven/sky",
    "strokes": 4,
    "jlpt": "N5"
  },
  {
    "kanji": "気",
    "onyomi": "キ",
    "kunyomi": "-",
    "meaningId": "semangat/energi",
    "meaningEn": "spirit/energy",
    "strokes": 6,
    "jlpt": "N5"
  },
  {
    "kanji": "電",
    "onyomi": "デン",
    "kunyomi": "-",
    "meaningId": "listrik",
    "meaningEn": "electricity",
    "strokes": 13,
    "jlpt": "N5"
  },
  {
    "kanji": "食",
    "onyomi": "ショク",
    "kunyomi": "た",
    "meaningId": "makan",
    "meaningEn": "eat/food",
    "strokes": 9,
    "jlpt": "N5"
  },
  {
    "kanji": "飲",
    "onyomi": "イン",
    "kunyomi": "の",
    "meaningId": "minum",
    "meaningEn": "drink",
    "strokes": 12,
    "jlpt": "N5"
  },
  {
    "kanji": "言",
    "onyomi": "ゲン",
    "kunyomi": "い",
    "meaningId": "berkata",
    "meaningEn": "say/word",
    "strokes": 7,
    "jlpt": "N5"
  },
  {
    "kanji": "話",
    "onyomi": "ワ",
    "kunyomi": "はな",
    "meaningId": "berbicara",
    "meaningEn": "talk/story",
    "strokes": 13,
    "jlpt": "N5"
  },
  {
    "kanji": "出",
    "onyomi": "シュツ",
    "kunyomi": "で",
    "meaningId": "keluar",
    "meaningEn": "exit/go out",
    "strokes": 5,
    "jlpt": "N5"
  },
  {
    "kanji": "入",
    "onyomi": "ニュウ",
    "kunyomi": "はい",
    "meaningId": "masuk",
    "meaningEn": "enter",
    "strokes": 2,
    "jlpt": "N5"
  },
  {
    "kanji": "立",
    "onyomi": "リツ",
    "kunyomi": "た",
    "meaningId": "berdiri",
    "meaningEn": "stand",
    "strokes": 5,
    "jlpt": "N5"
  },
  {
    "kanji": "休",
    "onyomi": "キュウ",
    "kunyomi": "やす",
    "meaningId": "istirahat",
    "meaningEn": "rest",
    "strokes": 6,
    "jlpt": "N5"
  },
  {
    "kanji": "買",
    "onyomi": "バイ",
    "kunyomi": "か",
    "meaningId": "membeli",
    "meaningEn": "buy",
    "strokes": 12,
    "jlpt": "N5"
  },
  {
    "kanji": "売",
    "onyomi": "バイ",
    "kunyomi": "う",
    "meaningId": "menjual",
    "meaningEn": "sell",
    "strokes": 7,
    "jlpt": "N4"
  },
  {
    "kanji": "長",
    "onyomi": "チョウ",
    "kunyomi": "なが",
    "meaningId": "panjang",
    "meaningEn": "long",
    "strokes": 8,
    "jlpt": "N5"
  },
  {
    "kanji": "高",
    "onyomi": "コウ",
    "kunyomi": "たか",
    "meaningId": "tinggi/mahal",
    "meaningEn": "tall/expensive",
    "strokes": 10,
    "jlpt": "N5"
  },
  {
    "kanji": "安",
    "onyomi": "アン",
    "kunyomi": "やす",
    "meaningId": "murah/damai",
    "meaningEn": "cheap/peaceful",
    "strokes": 6,
    "jlpt": "N5"
  },
  {
    "kanji": "古",
    "onyomi": "コ",
    "kunyomi": "ふる",
    "meaningId": "tua/lama",
    "meaningEn": "old",
    "strokes": 5,
    "jlpt": "N5"
  },
  {
    "kanji": "白",
    "onyomi": "ハク",
    "kunyomi": "しろ",
    "meaningId": "putih",
    "meaningEn": "white",
    "strokes": 5,
    "jlpt": "N5"
  },
  {
    "kanji": "赤",
    "onyomi": "セキ",
    "kunyomi": "あか",
    "meaningId": "merah",
    "meaningEn": "red",
    "strokes": 7,
    "jlpt": "N5"
  },
  {
    "kanji": "青",
    "onyomi": "セイ",
    "kunyomi": "あお",
    "meaningId": "biru",
    "meaningEn": "blue",
    "strokes": 8,
    "jlpt": "N5"
  },
  {
    "kanji": "黒",
    "onyomi": "コク",
    "kunyomi": "くろ",
    "meaningId": "hitam",
    "meaningEn": "black",
    "strokes": 11,
    "jlpt": "N5"
  },
  {
    "kanji": "花",
    "onyomi": "カ",
    "kunyomi": "はな",
    "meaningId": "bunga",
    "meaningEn": "flower",
    "strokes": 7,
    "jlpt": "N5"
  },
  {
    "kanji": "雪",
    "onyomi": "セツ",
    "kunyomi": "ゆき",
    "meaningId": "salju",
    "meaningEn": "snow",
    "strokes": 11,
    "jlpt": "N4"
  },
  {
    "kanji": "風",
    "onyomi": "フウ",
    "kunyomi": "かぜ",
    "meaningId": "angin",
    "meaningEn": "wind",
    "strokes": 9,
    "jlpt": "N4"
  },
  {
    "kanji": "海",
    "onyomi": "カイ",
    "kunyomi": "うみ",
    "meaningId": "laut",
    "meaningEn": "sea",
    "strokes": 9,
    "jlpt": "N4"
  },
  {
    "kanji": "森",
    "onyomi": "シン",
    "kunyomi": "もり",
    "meaningId": "hutan",
    "meaningEn": "forest",
    "strokes": 12,
    "jlpt": "N4"
  },
  {
    "kanji": "石",
    "onyomi": "セキ",
    "kunyomi": "いし",
    "meaningId": "batu",
    "meaningEn": "stone",
    "strokes": 5,
    "jlpt": "N4"
  },
  {
    "kanji": "鳥",
    "onyomi": "チョウ",
    "kunyomi": "とり",
    "meaningId": "burung",
    "meaningEn": "bird",
    "strokes": 11,
    "jlpt": "N4"
  },
  {
    "kanji": "魚",
    "onyomi": "ギョ",
    "kunyomi": "さかな",
    "meaningId": "ikan",
    "meaningEn": "fish",
    "strokes": 11,
    "jlpt": "N5"
  },
  {
    "kanji": "犬",
    "onyomi": "ケン",
    "kunyomi": "いぬ",
    "meaningId": "anjing",
    "meaningEn": "dog",
    "strokes": 4,
    "jlpt": "N5"
  },
  {
    "kanji": "猫",
    "onyomi": "ビョウ",
    "kunyomi": "ねこ",
    "meaningId": "kucing",
    "meaningEn": "cat",
    "strokes": 11,
    "jlpt": "N4"
  },
  {
    "kanji": "馬",
    "onyomi": "バ",
    "kunyomi": "うま",
    "meaningId": "kuda",
    "meaningEn": "horse",
    "strokes": 10,
    "jlpt": "N4"
  },
  {
    "kanji": "牛",
    "onyomi": "ギュウ",
    "kunyomi": "うし",
    "meaningId": "sapi",
    "meaningEn": "cow",
    "strokes": 4,
    "jlpt": "N4"
  },
  {
    "kanji": "心",
    "onyomi": "シン",
    "kunyomi": "こころ",
    "meaningId": "hati/pikiran",
    "meaningEn": "heart/mind",
    "strokes": 4,
    "jlpt": "N4"
  },
  {
    "kanji": "思",
    "onyomi": "シ",
    "kunyomi": "おも",
    "meaningId": "berpikir",
    "meaningEn": "think",
    "strokes": 9,
    "jlpt": "N4"
  },
  {
    "kanji": "知",
    "onyomi": "チ",
    "kunyomi": "し",
    "meaningId": "tahu",
    "meaningEn": "know",
    "strokes": 8,
    "jlpt": "N4"
  },
  {
    "kanji": "答",
    "onyomi": "トウ",
    "kunyomi": "こた",
    "meaningId": "jawaban",
    "meaningEn": "answer",
    "strokes": 12,
    "jlpt": "N4"
  },
  {
    "kanji": "問",
    "onyomi": "モン",
    "kunyomi": "と",
    "meaningId": "pertanyaan",
    "meaningEn": "question",
    "strokes": 11,
    "jlpt": "N4"
  },
  {
    "kanji": "強",
    "onyomi": "キョウ",
    "kunyomi": "つよ",
    "meaningId": "kuat",
    "meaningEn": "strong",
    "strokes": 11,
    "jlpt": "N4"
  },
  {
    "kanji": "弱",
    "onyomi": "ジャク",
    "kunyomi": "よわ",
    "meaningId": "lemah",
    "meaningEn": "weak",
    "strokes": 10,
    "jlpt": "N4"
  },
  {
    "kanji": "速",
    "onyomi": "ソク",
    "kunyomi": "はや",
    "meaningId": "cepat",
    "meaningEn": "fast",
    "strokes": 10,
    "jlpt": "N4"
  },
  {
    "kanji": "遅",
    "onyomi": "チ",
    "kunyomi": "おそ",
    "meaningId": "lambat",
    "meaningEn": "slow/late",
    "strokes": 12,
    "jlpt": "N4"
  },
  {
    "kanji": "戦",
    "onyomi": "セン",
    "kunyomi": "たたか",
    "meaningId": "perang",
    "meaningEn": "war/battle",
    "strokes": 13,
    "jlpt": "N3"
  },
  {
    "kanji": "勝",
    "onyomi": "ショウ",
    "kunyomi": "か",
    "meaningId": "menang",
    "meaningEn": "win",
    "strokes": 12,
    "jlpt": "N4"
  },
  {
    "kanji": "負",
    "onyomi": "フ",
    "kunyomi": "ま",
    "meaningId": "kalah",
    "meaningEn": "lose",
    "strokes": 9,
    "jlpt": "N4"
  },
  {
    "kanji": "守",
    "onyomi": "シュ",
    "kunyomi": "まも",
    "meaningId": "melindungi",
    "meaningEn": "protect",
    "strokes": 6,
    "jlpt": "N4"
  },
  {
    "kanji": "攻",
    "onyomi": "コウ",
    "kunyomi": "せ",
    "meaningId": "menyerang",
    "meaningEn": "attack",
    "strokes": 7,
    "jlpt": "N3"
  },
  {
    "kanji": "剣",
    "onyomi": "ケン",
    "kunyomi": "つるぎ",
    "meaningId": "pedang",
    "meaningEn": "sword",
    "strokes": 10,
    "jlpt": "N3"
  },
  {
    "kanji": "刀",
    "onyomi": "トウ",
    "kunyomi": "かたな",
    "meaningId": "katana",
    "meaningEn": "katana",
    "strokes": 2,
    "jlpt": "N4"
  },
  {
    "kanji": "忍",
    "onyomi": "ニン",
    "kunyomi": "しの",
    "meaningId": "ninja/bertahan",
    "meaningEn": "ninja/endure",
    "strokes": 7,
    "jlpt": "N3"
  },
  {
    "kanji": "術",
    "onyomi": "ジュツ",
    "kunyomi": "-",
    "meaningId": "teknik",
    "meaningEn": "technique",
    "strokes": 11,
    "jlpt": "N3"
  },
  {
    "kanji": "道",
    "onyomi": "ドウ",
    "kunyomi": "みち",
    "meaningId": "jalan",
    "meaningEn": "path/way",
    "strokes": 12,
    "jlpt": "N5"
  },
  {
    "kanji": "春",
    "onyomi": "シュン",
    "kunyomi": "はる",
    "meaningId": "musim semi",
    "meaningEn": "spring",
    "strokes": 9,
    "jlpt": "N4"
  },
  {
    "kanji": "夏",
    "onyomi": "カ",
    "kunyomi": "なつ",
    "meaningId": "musim panas",
    "meaningEn": "summer",
    "strokes": 10,
    "jlpt": "N4"
  },
  {
    "kanji": "秋",
    "onyomi": "シュウ",
    "kunyomi": "あき",
    "meaningId": "musim gugur",
    "meaningEn": "autumn",
    "strokes": 9,
    "jlpt": "N4"
  },
  {
    "kanji": "冬",
    "onyomi": "トウ",
    "kunyomi": "ふゆ",
    "meaningId": "musim dingin",
    "meaningEn": "winter",
    "strokes": 5,
    "jlpt": "N4"
  },
  {
    "kanji": "朝",
    "onyomi": "チョウ",
    "kunyomi": "あさ",
    "meaningId": "pagi",
    "meaningEn": "morning",
    "strokes": 12,
    "jlpt": "N5"
  },
  {
    "kanji": "夜",
    "onyomi": "ヤ",
    "kunyomi": "よる",
    "meaningId": "malam",
    "meaningEn": "night",
    "strokes": 8,
    "jlpt": "N5"
  },
  {
    "kanji": "語",
    "onyomi": "ゴ",
    "kunyomi": "かた",
    "meaningId": "bahasa",
    "meaningEn": "language",
    "strokes": 14,
    "jlpt": "N5"
  },
  {
    "kanji": "英",
    "onyomi": "エイ",
    "kunyomi": "-",
    "meaningId": "Inggris",
    "meaningEn": "English/brilliant",
    "strokes": 8,
    "jlpt": "N4"
  },
  {
    "kanji": "友",
    "onyomi": "ユウ",
    "kunyomi": "とも",
    "meaningId": "teman",
    "meaningEn": "friend",
    "strokes": 4,
    "jlpt": "N5"
  },
  {
    "kanji": "父",
    "onyomi": "フ",
    "kunyomi": "ちち",
    "meaningId": "ayah",
    "meaningEn": "father",
    "strokes": 4,
    "jlpt": "N5"
  },
  {
    "kanji": "母",
    "onyomi": "ボ",
    "kunyomi": "はは",
    "meaningId": "ibu",
    "meaningEn": "mother",
    "strokes": 5,
    "jlpt": "N5"
  },
  {
    "kanji": "兄",
    "onyomi": "ケイ",
    "kunyomi": "あに",
    "meaningId": "kakak laki-laki",
    "meaningEn": "older brother",
    "strokes": 5,
    "jlpt": "N4"
  },
  {
    "kanji": "姉",
    "onyomi": "シ",
    "kunyomi": "あね",
    "meaningId": "kakak perempuan",
    "meaningEn": "older sister",
    "strokes": 8,
    "jlpt": "N4"
  },
  {
    "kanji": "弟",
    "onyomi": "テイ",
    "kunyomi": "おとうと",
    "meaningId": "adik laki-laki",
    "meaningEn": "younger brother",
    "strokes": 7,
    "jlpt": "N4"
  },
  {
    "kanji": "妹",
    "onyomi": "マイ",
    "kunyomi": "いもうと",
    "meaningId": "adik perempuan",
    "meaningEn": "younger sister",
    "strokes": 8,
    "jlpt": "N4"
  },
  {
    "kanji": "家",
    "onyomi": "カ",
    "kunyomi": "いえ",
    "meaningId": "rumah",
    "meaningEn": "house/home",
    "strokes": 10,
    "jlpt": "N5"
  },
  {
    "kanji": "店",
    "onyomi": "テン",
    "kunyomi": "みせ",
    "meaningId": "toko",
    "meaningEn": "shop",
    "strokes": 8,
    "jlpt": "N5"
  },
  {
    "kanji": "病",
    "onyomi": "ビョウ",
    "kunyomi": "やまい",
    "meaningId": "sakit",
    "meaningEn": "sick",
    "strokes": 10,
    "jlpt": "N4"
  },
  {
    "kanji": "院",
    "onyomi": "イン",
    "kunyomi": "-",
    "meaningId": "institusi",
    "meaningEn": "institution",
    "strokes": 10,
    "jlpt": "N4"
  },
  {
    "kanji": "工",
    "onyomi": "コウ",
    "kunyomi": "-",
    "meaningId": "kerajinan",
    "meaningEn": "craft/work",
    "strokes": 3,
    "jlpt": "N4"
  },
  {
    "kanji": "作",
    "onyomi": "サク",
    "kunyomi": "つく",
    "meaningId": "membuat",
    "meaningEn": "make/create",
    "strokes": 7,
    "jlpt": "N4"
  },
  {
    "kanji": "使",
    "onyomi": "シ",
    "kunyomi": "つか",
    "meaningId": "menggunakan",
    "meaningEn": "use",
    "strokes": 8,
    "jlpt": "N4"
  },
  {
    "kanji": "持",
    "onyomi": "ジ",
    "kunyomi": "も",
    "meaningId": "memegang",
    "meaningEn": "hold/have",
    "strokes": 9,
    "jlpt": "N4"
  },
  {
    "kanji": "走",
    "onyomi": "ソウ",
    "kunyomi": "はし",
    "meaningId": "berlari",
    "meaningEn": "run",
    "strokes": 7,
    "jlpt": "N4"
  },
  {
    "kanji": "飛",
    "onyomi": "ヒ",
    "kunyomi": "と",
    "meaningId": "terbang",
    "meaningEn": "fly",
    "strokes": 9,
    "jlpt": "N4"
  },
  {
    "kanji": "開",
    "onyomi": "カイ",
    "kunyomi": "あ",
    "meaningId": "membuka",
    "meaningEn": "open",
    "strokes": 12,
    "jlpt": "N4"
  },
  {
    "kanji": "閉",
    "onyomi": "ヘイ",
    "kunyomi": "し",
    "meaningId": "menutup",
    "meaningEn": "close",
    "strokes": 11,
    "jlpt": "N4"
  },
  {
    "kanji": "始",
    "onyomi": "シ",
    "kunyomi": "はじ",
    "meaningId": "mulai",
    "meaningEn": "begin",
    "strokes": 8,
    "jlpt": "N4"
  },
  {
    "kanji": "終",
    "onyomi": "シュウ",
    "kunyomi": "お",
    "meaningId": "selesai",
    "meaningEn": "end",
    "strokes": 11,
    "jlpt": "N4"
  },
  {
    "kanji": "死",
    "onyomi": "シ",
    "kunyomi": "し",
    "meaningId": "kematian",
    "meaningEn": "death",
    "strokes": 6,
    "jlpt": "N4"
  },
  {
    "kanji": "光",
    "onyomi": "コウ",
    "kunyomi": "ひかり",
    "meaningId": "cahaya",
    "meaningEn": "light/shine",
    "strokes": 6,
    "jlpt": "N4"
  },
  {
    "kanji": "闇",
    "onyomi": "アン",
    "kunyomi": "やみ",
    "meaningId": "kegelapan",
    "meaningEn": "darkness",
    "strokes": 17,
    "jlpt": "N3"
  },
  {
    "kanji": "氷",
    "onyomi": "ヒョウ",
    "kunyomi": "こおり",
    "meaningId": "es",
    "meaningEn": "ice",
    "strokes": 5,
    "jlpt": "N4"
  },
  {
    "kanji": "雷",
    "onyomi": "ライ",
    "kunyomi": "かみなり",
    "meaningId": "petir",
    "meaningEn": "thunder",
    "strokes": 13,
    "jlpt": "N3"
  },
  {
    "kanji": "炎",
    "onyomi": "エン",
    "kunyomi": "ほのお",
    "meaningId": "nyala api",
    "meaningEn": "flame",
    "strokes": 8,
    "jlpt": "N3"
  },
  {
    "kanji": "星",
    "onyomi": "セイ",
    "kunyomi": "ほし",
    "meaningId": "bintang",
    "meaningEn": "star",
    "strokes": 9,
    "jlpt": "N4"
  },
  {
    "kanji": "夢",
    "onyomi": "ム",
    "kunyomi": "ゆめ",
    "meaningId": "mimpi",
    "meaningEn": "dream",
    "strokes": 13,
    "jlpt": "N3"
  },
  {
    "kanji": "鬼",
    "onyomi": "キ",
    "kunyomi": "おに",
    "meaningId": "iblis",
    "meaningEn": "demon",
    "strokes": 10,
    "jlpt": "N3"
  },
  {
    "kanji": "神",
    "onyomi": "シン",
    "kunyomi": "かみ",
    "meaningId": "dewa",
    "meaningEn": "god",
    "strokes": 9,
    "jlpt": "N3"
  },
  {
    "kanji": "竜",
    "onyomi": "リュウ",
    "kunyomi": "たつ",
    "meaningId": "naga",
    "meaningEn": "dragon",
    "strokes": 10,
    "jlpt": "N3"
  },
  {
    "kanji": "王",
    "onyomi": "オウ",
    "kunyomi": "-",
    "meaningId": "raja",
    "meaningEn": "king",
    "strokes": 4,
    "jlpt": "N4"
  },
  {
    "kanji": "姫",
    "onyomi": "キ",
    "kunyomi": "ひめ",
    "meaningId": "putri",
    "meaningEn": "princess",
    "strokes": 10,
    "jlpt": "N3"
  }
];

export const VOCAB_EXTENDED_BANK: VocabBankItem[] = [
  {
    "word": "こんにちは",
    "reading": "こんにちは",
    "romaji": "konnichiwa",
    "meaningId": "halo",
    "meaningEn": "hello",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "おはよう",
    "reading": "おはよう",
    "romaji": "ohayou",
    "meaningId": "selamat pagi",
    "meaningEn": "good morning",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "こんばんは",
    "reading": "こんばんは",
    "romaji": "konbanwa",
    "meaningId": "selamat malam",
    "meaningEn": "good evening",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "さようなら",
    "reading": "さようなら",
    "romaji": "sayounara",
    "meaningId": "selamat tinggal",
    "meaningEn": "goodbye",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "ありがとう",
    "reading": "ありがとう",
    "romaji": "arigatou",
    "meaningId": "terima kasih",
    "meaningEn": "thank you",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "すみません",
    "reading": "すみません",
    "romaji": "sumimasen",
    "meaningId": "permisi",
    "meaningEn": "excuse me",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "はい",
    "reading": "はい",
    "romaji": "hai",
    "meaningId": "ya",
    "meaningEn": "yes",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "いいえ",
    "reading": "いいえ",
    "romaji": "iie",
    "meaningId": "tidak",
    "meaningEn": "no",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "おねがいします",
    "reading": "おねがいします",
    "romaji": "onegaishimasu",
    "meaningId": "tolong",
    "meaningEn": "please",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "ごめんなさい",
    "reading": "ごめんなさい",
    "romaji": "gomennasai",
    "meaningId": "maaf",
    "meaningEn": "sorry",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "いただきます",
    "reading": "いただきます",
    "romaji": "itadakimasu",
    "meaningId": "selamat makan",
    "meaningEn": "bon appetit",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "おやすみなさい",
    "reading": "おやすみなさい",
    "romaji": "oyasuminasai",
    "meaningId": "selamat tidur",
    "meaningEn": "good night",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "食べる",
    "reading": "たべる",
    "romaji": "taberu",
    "meaningId": "makan",
    "meaningEn": "to eat",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "飲む",
    "reading": "のむ",
    "romaji": "nomu",
    "meaningId": "minum",
    "meaningEn": "to drink",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "水",
    "reading": "みず",
    "romaji": "mizu",
    "meaningId": "air",
    "meaningEn": "water",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "ご飯",
    "reading": "ごはん",
    "romaji": "gohan",
    "meaningId": "nasi/makanan",
    "meaningEn": "rice/meal",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "肉",
    "reading": "にく",
    "romaji": "niku",
    "meaningId": "daging",
    "meaningEn": "meat",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "魚",
    "reading": "さかな",
    "romaji": "sakana",
    "meaningId": "ikan",
    "meaningEn": "fish",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "野菜",
    "reading": "やさい",
    "romaji": "yasai",
    "meaningId": "sayur",
    "meaningEn": "vegetable",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "果物",
    "reading": "くだもの",
    "romaji": "kudamono",
    "meaningId": "buah",
    "meaningEn": "fruit",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "卵",
    "reading": "たまご",
    "romaji": "tamago",
    "meaningId": "telur",
    "meaningEn": "egg",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "パン",
    "reading": "パン",
    "romaji": "pan",
    "meaningId": "roti",
    "meaningEn": "bread",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "牛乳",
    "reading": "ぎゅうにゅう",
    "romaji": "gyuunyuu",
    "meaningId": "susu",
    "meaningEn": "milk",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "お茶",
    "reading": "おちゃ",
    "romaji": "ocha",
    "meaningId": "teh",
    "meaningEn": "tea",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "料理",
    "reading": "りょうり",
    "romaji": "ryouri",
    "meaningId": "masakan",
    "meaningEn": "cooking",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "目",
    "reading": "め",
    "romaji": "me",
    "meaningId": "mata",
    "meaningEn": "eye",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "耳",
    "reading": "みみ",
    "romaji": "mimi",
    "meaningId": "telinga",
    "meaningEn": "ear",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "口",
    "reading": "くち",
    "romaji": "kuchi",
    "meaningId": "mulut",
    "meaningEn": "mouth",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "手",
    "reading": "て",
    "romaji": "te",
    "meaningId": "tangan",
    "meaningEn": "hand",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "足",
    "reading": "あし",
    "romaji": "ashi",
    "meaningId": "kaki",
    "meaningEn": "foot/leg",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "頭",
    "reading": "あたま",
    "romaji": "atama",
    "meaningId": "kepala",
    "meaningEn": "head",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "顔",
    "reading": "かお",
    "romaji": "kao",
    "meaningId": "wajah",
    "meaningEn": "face",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "体",
    "reading": "からだ",
    "romaji": "karada",
    "meaningId": "tubuh",
    "meaningEn": "body",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "心",
    "reading": "こころ",
    "romaji": "kokoro",
    "meaningId": "hati",
    "meaningEn": "heart/mind",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "歯",
    "reading": "は",
    "romaji": "ha",
    "meaningId": "gigi",
    "meaningEn": "tooth",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "犬",
    "reading": "いぬ",
    "romaji": "inu",
    "meaningId": "anjing",
    "meaningEn": "dog",
    "jlpt": "N5",
    "category": "animals"
  },
  {
    "word": "猫",
    "reading": "ねこ",
    "romaji": "neko",
    "meaningId": "kucing",
    "meaningEn": "cat",
    "jlpt": "N5",
    "category": "animals"
  },
  {
    "word": "鳥",
    "reading": "とり",
    "romaji": "tori",
    "meaningId": "burung",
    "meaningEn": "bird",
    "jlpt": "N5",
    "category": "animals"
  },
  {
    "word": "馬",
    "reading": "うま",
    "romaji": "uma",
    "meaningId": "kuda",
    "meaningEn": "horse",
    "jlpt": "N5",
    "category": "animals"
  },
  {
    "word": "牛",
    "reading": "うし",
    "romaji": "ushi",
    "meaningId": "sapi",
    "meaningEn": "cow",
    "jlpt": "N5",
    "category": "animals"
  },
  {
    "word": "虫",
    "reading": "むし",
    "romaji": "mushi",
    "meaningId": "serangga",
    "meaningEn": "insect",
    "jlpt": "N5",
    "category": "animals"
  },
  {
    "word": "象",
    "reading": "ぞう",
    "romaji": "zou",
    "meaningId": "gajah",
    "meaningEn": "elephant",
    "jlpt": "N4",
    "category": "animals"
  },
  {
    "word": "猿",
    "reading": "さる",
    "romaji": "saru",
    "meaningId": "monyet",
    "meaningEn": "monkey",
    "jlpt": "N4",
    "category": "animals"
  },
  {
    "word": "赤",
    "reading": "あか",
    "romaji": "aka",
    "meaningId": "merah",
    "meaningEn": "red",
    "jlpt": "N5",
    "category": "colors"
  },
  {
    "word": "青",
    "reading": "あお",
    "romaji": "ao",
    "meaningId": "biru",
    "meaningEn": "blue",
    "jlpt": "N5",
    "category": "colors"
  },
  {
    "word": "白",
    "reading": "しろ",
    "romaji": "shiro",
    "meaningId": "putih",
    "meaningEn": "white",
    "jlpt": "N5",
    "category": "colors"
  },
  {
    "word": "黒",
    "reading": "くろ",
    "romaji": "kuro",
    "meaningId": "hitam",
    "meaningEn": "black",
    "jlpt": "N5",
    "category": "colors"
  },
  {
    "word": "黄色",
    "reading": "きいろ",
    "romaji": "kiiro",
    "meaningId": "kuning",
    "meaningEn": "yellow",
    "jlpt": "N5",
    "category": "colors"
  },
  {
    "word": "緑",
    "reading": "みどり",
    "romaji": "midori",
    "meaningId": "hijau",
    "meaningEn": "green",
    "jlpt": "N5",
    "category": "colors"
  },
  {
    "word": "茶色",
    "reading": "ちゃいろ",
    "romaji": "chairo",
    "meaningId": "coklat",
    "meaningEn": "brown",
    "jlpt": "N5",
    "category": "colors"
  },
  {
    "word": "紫",
    "reading": "むらさき",
    "romaji": "murasaki",
    "meaningId": "ungu",
    "meaningEn": "purple",
    "jlpt": "N4",
    "category": "colors"
  },
  {
    "word": "一",
    "reading": "いち",
    "romaji": "ichi",
    "meaningId": "satu",
    "meaningEn": "one",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "二",
    "reading": "に",
    "romaji": "ni",
    "meaningId": "dua",
    "meaningEn": "two",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "三",
    "reading": "さん",
    "romaji": "san",
    "meaningId": "tiga",
    "meaningEn": "three",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "四",
    "reading": "よん",
    "romaji": "yon",
    "meaningId": "empat",
    "meaningEn": "four",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "五",
    "reading": "ご",
    "romaji": "go",
    "meaningId": "lima",
    "meaningEn": "five",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "六",
    "reading": "ろく",
    "romaji": "roku",
    "meaningId": "enam",
    "meaningEn": "six",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "七",
    "reading": "なな",
    "romaji": "nana",
    "meaningId": "tujuh",
    "meaningEn": "seven",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "八",
    "reading": "はち",
    "romaji": "hachi",
    "meaningId": "delapan",
    "meaningEn": "eight",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "九",
    "reading": "きゅう",
    "romaji": "kyuu",
    "meaningId": "sembilan",
    "meaningEn": "nine",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "十",
    "reading": "じゅう",
    "romaji": "juu",
    "meaningId": "sepuluh",
    "meaningEn": "ten",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "百",
    "reading": "ひゃく",
    "romaji": "hyaku",
    "meaningId": "seratus",
    "meaningEn": "hundred",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "千",
    "reading": "せん",
    "romaji": "sen",
    "meaningId": "seribu",
    "meaningEn": "thousand",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "父",
    "reading": "ちち",
    "romaji": "chichi",
    "meaningId": "ayah",
    "meaningEn": "father",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "母",
    "reading": "はは",
    "romaji": "haha",
    "meaningId": "ibu",
    "meaningEn": "mother",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "兄",
    "reading": "あに",
    "romaji": "ani",
    "meaningId": "kakak laki-laki",
    "meaningEn": "older brother",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "姉",
    "reading": "あね",
    "romaji": "ane",
    "meaningId": "kakak perempuan",
    "meaningEn": "older sister",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "弟",
    "reading": "おとうと",
    "romaji": "otouto",
    "meaningId": "adik laki-laki",
    "meaningEn": "younger brother",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "妹",
    "reading": "いもうと",
    "romaji": "imouto",
    "meaningId": "adik perempuan",
    "meaningEn": "younger sister",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "家族",
    "reading": "かぞく",
    "romaji": "kazoku",
    "meaningId": "keluarga",
    "meaningEn": "family",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "子供",
    "reading": "こども",
    "romaji": "kodomo",
    "meaningId": "anak",
    "meaningEn": "child",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "友達",
    "reading": "ともだち",
    "romaji": "tomodachi",
    "meaningId": "teman",
    "meaningEn": "friend",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "先生",
    "reading": "せんせい",
    "romaji": "sensei",
    "meaningId": "guru",
    "meaningEn": "teacher",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "学生",
    "reading": "がくせい",
    "romaji": "gakusei",
    "meaningId": "pelajar",
    "meaningEn": "student",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "学校",
    "reading": "がっこう",
    "romaji": "gakkou",
    "meaningId": "sekolah",
    "meaningEn": "school",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "本",
    "reading": "ほん",
    "romaji": "hon",
    "meaningId": "buku",
    "meaningEn": "book",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "勉強",
    "reading": "べんきょう",
    "romaji": "benkyou",
    "meaningId": "belajar",
    "meaningEn": "study",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "教室",
    "reading": "きょうしつ",
    "romaji": "kyoushitsu",
    "meaningId": "ruang kelas",
    "meaningEn": "classroom",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "試験",
    "reading": "しけん",
    "romaji": "shiken",
    "meaningId": "ujian",
    "meaningEn": "exam",
    "jlpt": "N4",
    "category": "school"
  },
  {
    "word": "宿題",
    "reading": "しゅくだい",
    "romaji": "shukudai",
    "meaningId": "PR",
    "meaningEn": "homework",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "天気",
    "reading": "てんき",
    "romaji": "tenki",
    "meaningId": "cuaca",
    "meaningEn": "weather",
    "jlpt": "N5",
    "category": "weather"
  },
  {
    "word": "雨",
    "reading": "あめ",
    "romaji": "ame",
    "meaningId": "hujan",
    "meaningEn": "rain",
    "jlpt": "N5",
    "category": "weather"
  },
  {
    "word": "雪",
    "reading": "ゆき",
    "romaji": "yuki",
    "meaningId": "salju",
    "meaningEn": "snow",
    "jlpt": "N5",
    "category": "weather"
  },
  {
    "word": "風",
    "reading": "かぜ",
    "romaji": "kaze",
    "meaningId": "angin",
    "meaningEn": "wind",
    "jlpt": "N5",
    "category": "weather"
  },
  {
    "word": "空",
    "reading": "そら",
    "romaji": "sora",
    "meaningId": "langit",
    "meaningEn": "sky",
    "jlpt": "N5",
    "category": "weather"
  },
  {
    "word": "太陽",
    "reading": "たいよう",
    "romaji": "taiyou",
    "meaningId": "matahari",
    "meaningEn": "sun",
    "jlpt": "N4",
    "category": "weather"
  },
  {
    "word": "雲",
    "reading": "くも",
    "romaji": "kumo",
    "meaningId": "awan",
    "meaningEn": "cloud",
    "jlpt": "N4",
    "category": "weather"
  },
  {
    "word": "暑い",
    "reading": "あつい",
    "romaji": "atsui",
    "meaningId": "panas",
    "meaningEn": "hot",
    "jlpt": "N5",
    "category": "weather"
  },
  {
    "word": "寒い",
    "reading": "さむい",
    "romaji": "samui",
    "meaningId": "dingin",
    "meaningEn": "cold",
    "jlpt": "N5",
    "category": "weather"
  },
  {
    "word": "電車",
    "reading": "でんしゃ",
    "romaji": "densha",
    "meaningId": "kereta",
    "meaningEn": "train",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "駅",
    "reading": "えき",
    "romaji": "eki",
    "meaningId": "stasiun",
    "meaningEn": "station",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "飛行機",
    "reading": "ひこうき",
    "romaji": "hikouki",
    "meaningId": "pesawat",
    "meaningEn": "airplane",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "車",
    "reading": "くるま",
    "romaji": "kuruma",
    "meaningId": "mobil",
    "meaningEn": "car",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "道",
    "reading": "みち",
    "romaji": "michi",
    "meaningId": "jalan",
    "meaningEn": "road",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "地図",
    "reading": "ちず",
    "romaji": "chizu",
    "meaningId": "peta",
    "meaningEn": "map",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "旅行",
    "reading": "りょこう",
    "romaji": "ryokou",
    "meaningId": "perjalanan",
    "meaningEn": "travel",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "ホテル",
    "reading": "ホテル",
    "romaji": "hoteru",
    "meaningId": "hotel",
    "meaningEn": "hotel",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "嬉しい",
    "reading": "うれしい",
    "romaji": "ureshii",
    "meaningId": "senang",
    "meaningEn": "happy",
    "jlpt": "N5",
    "category": "emotions"
  },
  {
    "word": "悲しい",
    "reading": "かなしい",
    "romaji": "kanashii",
    "meaningId": "sedih",
    "meaningEn": "sad",
    "jlpt": "N5",
    "category": "emotions"
  },
  {
    "word": "怒る",
    "reading": "おこる",
    "romaji": "okoru",
    "meaningId": "marah",
    "meaningEn": "to get angry",
    "jlpt": "N4",
    "category": "emotions"
  },
  {
    "word": "怖い",
    "reading": "こわい",
    "romaji": "kowai",
    "meaningId": "menakutkan",
    "meaningEn": "scary",
    "jlpt": "N5",
    "category": "emotions"
  },
  {
    "word": "楽しい",
    "reading": "たのしい",
    "romaji": "tanoshii",
    "meaningId": "menyenangkan",
    "meaningEn": "fun",
    "jlpt": "N5",
    "category": "emotions"
  },
  {
    "word": "好き",
    "reading": "すき",
    "romaji": "suki",
    "meaningId": "suka",
    "meaningEn": "like",
    "jlpt": "N5",
    "category": "emotions"
  },
  {
    "word": "嫌い",
    "reading": "きらい",
    "romaji": "kirai",
    "meaningId": "benci",
    "meaningEn": "dislike",
    "jlpt": "N5",
    "category": "emotions"
  },
  {
    "word": "寂しい",
    "reading": "さびしい",
    "romaji": "sabishii",
    "meaningId": "kesepian",
    "meaningEn": "lonely",
    "jlpt": "N4",
    "category": "emotions"
  },
  {
    "word": "戦う",
    "reading": "たたかう",
    "romaji": "tatakau",
    "meaningId": "bertarung",
    "meaningEn": "to fight",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "攻撃",
    "reading": "こうげき",
    "romaji": "kougeki",
    "meaningId": "serangan",
    "meaningEn": "attack",
    "jlpt": "N3",
    "category": "battle"
  },
  {
    "word": "防御",
    "reading": "ぼうぎょ",
    "romaji": "bougyo",
    "meaningId": "pertahanan",
    "meaningEn": "defense",
    "jlpt": "N3",
    "category": "battle"
  },
  {
    "word": "勝つ",
    "reading": "かつ",
    "romaji": "katsu",
    "meaningId": "menang",
    "meaningEn": "to win",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "負ける",
    "reading": "まける",
    "romaji": "makeru",
    "meaningId": "kalah",
    "meaningEn": "to lose",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "力",
    "reading": "ちから",
    "romaji": "chikara",
    "meaningId": "kekuatan",
    "meaningEn": "power",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "剣",
    "reading": "けん",
    "romaji": "ken",
    "meaningId": "pedang",
    "meaningEn": "sword",
    "jlpt": "N3",
    "category": "battle"
  },
  {
    "word": "炎",
    "reading": "ほのお",
    "romaji": "honoo",
    "meaningId": "api",
    "meaningEn": "flame",
    "jlpt": "N3",
    "category": "battle"
  },
  {
    "word": "雷",
    "reading": "かみなり",
    "romaji": "kaminari",
    "meaningId": "petir",
    "meaningEn": "thunder",
    "jlpt": "N3",
    "category": "battle"
  },
  {
    "word": "氷",
    "reading": "こおり",
    "romaji": "koori",
    "meaningId": "es",
    "meaningEn": "ice",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "闇",
    "reading": "やみ",
    "romaji": "yami",
    "meaningId": "kegelapan",
    "meaningEn": "darkness",
    "jlpt": "N3",
    "category": "battle"
  },
  {
    "word": "光",
    "reading": "ひかり",
    "romaji": "hikari",
    "meaningId": "cahaya",
    "meaningEn": "light",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "木",
    "reading": "き",
    "romaji": "ki",
    "meaningId": "pohon",
    "meaningEn": "tree",
    "jlpt": "N5",
    "category": "nature"
  },
  {
    "word": "花",
    "reading": "はな",
    "romaji": "hana",
    "meaningId": "bunga",
    "meaningEn": "flower",
    "jlpt": "N5",
    "category": "nature"
  },
  {
    "word": "山",
    "reading": "やま",
    "romaji": "yama",
    "meaningId": "gunung",
    "meaningEn": "mountain",
    "jlpt": "N5",
    "category": "nature"
  },
  {
    "word": "川",
    "reading": "かわ",
    "romaji": "kawa",
    "meaningId": "sungai",
    "meaningEn": "river",
    "jlpt": "N5",
    "category": "nature"
  },
  {
    "word": "海",
    "reading": "うみ",
    "romaji": "umi",
    "meaningId": "laut",
    "meaningEn": "sea",
    "jlpt": "N5",
    "category": "nature"
  },
  {
    "word": "森",
    "reading": "もり",
    "romaji": "mori",
    "meaningId": "hutan",
    "meaningEn": "forest",
    "jlpt": "N4",
    "category": "nature"
  },
  {
    "word": "石",
    "reading": "いし",
    "romaji": "ishi",
    "meaningId": "batu",
    "meaningEn": "stone",
    "jlpt": "N4",
    "category": "nature"
  },
  {
    "word": "星",
    "reading": "ほし",
    "romaji": "hoshi",
    "meaningId": "bintang",
    "meaningEn": "star",
    "jlpt": "N5",
    "category": "nature"
  },
  {
    "word": "月",
    "reading": "つき",
    "romaji": "tsuki",
    "meaningId": "bulan",
    "meaningEn": "moon",
    "jlpt": "N5",
    "category": "nature"
  },
  {
    "word": "火",
    "reading": "ひ",
    "romaji": "hi",
    "meaningId": "api",
    "meaningEn": "fire",
    "jlpt": "N5",
    "category": "nature"
  },
  {
    "word": "今日",
    "reading": "きょう",
    "romaji": "kyou",
    "meaningId": "hari ini",
    "meaningEn": "today",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "明日",
    "reading": "あした",
    "romaji": "ashita",
    "meaningId": "besok",
    "meaningEn": "tomorrow",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "昨日",
    "reading": "きのう",
    "romaji": "kinou",
    "meaningId": "kemarin",
    "meaningEn": "yesterday",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "朝",
    "reading": "あさ",
    "romaji": "asa",
    "meaningId": "pagi",
    "meaningEn": "morning",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "昼",
    "reading": "ひる",
    "romaji": "hiru",
    "meaningId": "siang",
    "meaningEn": "noon",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "夜",
    "reading": "よる",
    "romaji": "yoru",
    "meaningId": "malam",
    "meaningEn": "night",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "時間",
    "reading": "じかん",
    "romaji": "jikan",
    "meaningId": "waktu",
    "meaningEn": "time",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "今",
    "reading": "いま",
    "romaji": "ima",
    "meaningId": "sekarang",
    "meaningEn": "now",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "服",
    "reading": "ふく",
    "romaji": "fuku",
    "meaningId": "baju",
    "meaningEn": "clothes",
    "jlpt": "N5",
    "category": "clothing"
  },
  {
    "word": "靴",
    "reading": "くつ",
    "romaji": "kutsu",
    "meaningId": "sepatu",
    "meaningEn": "shoes",
    "jlpt": "N5",
    "category": "clothing"
  },
  {
    "word": "帽子",
    "reading": "ぼうし",
    "romaji": "boushi",
    "meaningId": "topi",
    "meaningEn": "hat",
    "jlpt": "N5",
    "category": "clothing"
  },
  {
    "word": "鞄",
    "reading": "かばん",
    "romaji": "kaban",
    "meaningId": "tas",
    "meaningEn": "bag",
    "jlpt": "N5",
    "category": "clothing"
  },
  {
    "word": "行く",
    "reading": "いく",
    "romaji": "iku",
    "meaningId": "pergi",
    "meaningEn": "to go",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "来る",
    "reading": "くる",
    "romaji": "kuru",
    "meaningId": "datang",
    "meaningEn": "to come",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "帰る",
    "reading": "かえる",
    "romaji": "kaeru",
    "meaningId": "pulang",
    "meaningEn": "to return",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "見る",
    "reading": "みる",
    "romaji": "miru",
    "meaningId": "melihat",
    "meaningEn": "to see",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "聞く",
    "reading": "きく",
    "romaji": "kiku",
    "meaningId": "mendengar",
    "meaningEn": "to hear",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "話す",
    "reading": "はなす",
    "romaji": "hanasu",
    "meaningId": "berbicara",
    "meaningEn": "to speak",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "読む",
    "reading": "よむ",
    "romaji": "yomu",
    "meaningId": "membaca",
    "meaningEn": "to read",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "書く",
    "reading": "かく",
    "romaji": "kaku",
    "meaningId": "menulis",
    "meaningEn": "to write",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "走る",
    "reading": "はしる",
    "romaji": "hashiru",
    "meaningId": "berlari",
    "meaningEn": "to run",
    "jlpt": "N5",
    "category": "battle"
  },
  {
    "word": "歩く",
    "reading": "あるく",
    "romaji": "aruku",
    "meaningId": "berjalan",
    "meaningEn": "to walk",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "泳ぐ",
    "reading": "およぐ",
    "romaji": "oyogu",
    "meaningId": "berenang",
    "meaningEn": "to swim",
    "jlpt": "N5",
    "category": "nature"
  },
  {
    "word": "立つ",
    "reading": "たつ",
    "romaji": "tatsu",
    "meaningId": "berdiri",
    "meaningEn": "to stand",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "座る",
    "reading": "すわる",
    "romaji": "suwaru",
    "meaningId": "duduk",
    "meaningEn": "to sit",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "寝る",
    "reading": "ねる",
    "romaji": "neru",
    "meaningId": "tidur",
    "meaningEn": "to sleep",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "起きる",
    "reading": "おきる",
    "romaji": "okiru",
    "meaningId": "bangun",
    "meaningEn": "to wake up",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "買う",
    "reading": "かう",
    "romaji": "kau",
    "meaningId": "membeli",
    "meaningEn": "to buy",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "売る",
    "reading": "うる",
    "romaji": "uru",
    "meaningId": "menjual",
    "meaningEn": "to sell",
    "jlpt": "N4",
    "category": "travel"
  },
  {
    "word": "作る",
    "reading": "つくる",
    "romaji": "tsukuru",
    "meaningId": "membuat",
    "meaningEn": "to make",
    "jlpt": "N5",
    "category": "food"
  },
  {
    "word": "使う",
    "reading": "つかう",
    "romaji": "tsukau",
    "meaningId": "menggunakan",
    "meaningEn": "to use",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "待つ",
    "reading": "まつ",
    "romaji": "matsu",
    "meaningId": "menunggu",
    "meaningEn": "to wait",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "知る",
    "reading": "しる",
    "romaji": "shiru",
    "meaningId": "mengetahui",
    "meaningEn": "to know",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "思う",
    "reading": "おもう",
    "romaji": "omou",
    "meaningId": "berpikir",
    "meaningEn": "to think",
    "jlpt": "N5",
    "category": "emotions"
  },
  {
    "word": "遊ぶ",
    "reading": "あそぶ",
    "romaji": "asobu",
    "meaningId": "bermain",
    "meaningEn": "to play",
    "jlpt": "N5",
    "category": "emotions"
  },
  {
    "word": "笑う",
    "reading": "わらう",
    "romaji": "warau",
    "meaningId": "tertawa",
    "meaningEn": "to laugh",
    "jlpt": "N4",
    "category": "emotions"
  },
  {
    "word": "泣く",
    "reading": "なく",
    "romaji": "naku",
    "meaningId": "menangis",
    "meaningEn": "to cry",
    "jlpt": "N4",
    "category": "emotions"
  },
  {
    "word": "大きい",
    "reading": "おおきい",
    "romaji": "ookii",
    "meaningId": "besar",
    "meaningEn": "big",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "小さい",
    "reading": "ちいさい",
    "romaji": "chiisai",
    "meaningId": "kecil",
    "meaningEn": "small",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "新しい",
    "reading": "あたらしい",
    "romaji": "atarashii",
    "meaningId": "baru",
    "meaningEn": "new",
    "jlpt": "N5",
    "category": "clothing"
  },
  {
    "word": "古い",
    "reading": "ふるい",
    "romaji": "furui",
    "meaningId": "lama",
    "meaningEn": "old",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "高い",
    "reading": "たかい",
    "romaji": "takai",
    "meaningId": "tinggi/mahal",
    "meaningEn": "tall/expensive",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "安い",
    "reading": "やすい",
    "romaji": "yasui",
    "meaningId": "murah",
    "meaningEn": "cheap",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "長い",
    "reading": "ながい",
    "romaji": "nagai",
    "meaningId": "panjang",
    "meaningEn": "long",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "短い",
    "reading": "みじかい",
    "romaji": "mijikai",
    "meaningId": "pendek",
    "meaningEn": "short",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "強い",
    "reading": "つよい",
    "romaji": "tsuyoi",
    "meaningId": "kuat",
    "meaningEn": "strong",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "弱い",
    "reading": "よわい",
    "romaji": "yowai",
    "meaningId": "lemah",
    "meaningEn": "weak",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "速い",
    "reading": "はやい",
    "romaji": "hayai",
    "meaningId": "cepat",
    "meaningEn": "fast",
    "jlpt": "N5",
    "category": "battle"
  },
  {
    "word": "遅い",
    "reading": "おそい",
    "romaji": "osoi",
    "meaningId": "lambat",
    "meaningEn": "slow",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "美しい",
    "reading": "うつくしい",
    "romaji": "utsukushii",
    "meaningId": "indah",
    "meaningEn": "beautiful",
    "jlpt": "N4",
    "category": "nature"
  },
  {
    "word": "難しい",
    "reading": "むずかしい",
    "romaji": "muzukashii",
    "meaningId": "sulit",
    "meaningEn": "difficult",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "易しい",
    "reading": "やさしい",
    "romaji": "yasashii",
    "meaningId": "mudah",
    "meaningEn": "easy",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "忙しい",
    "reading": "いそがしい",
    "romaji": "isogashii",
    "meaningId": "sibuk",
    "meaningEn": "busy",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "静か",
    "reading": "しずか",
    "romaji": "shizuka",
    "meaningId": "tenang",
    "meaningEn": "quiet",
    "jlpt": "N5",
    "category": "nature"
  },
  {
    "word": "元気",
    "reading": "げんき",
    "romaji": "genki",
    "meaningId": "sehat/semangat",
    "meaningEn": "healthy/energetic",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "有名",
    "reading": "ゆうめい",
    "romaji": "yuumei",
    "meaningId": "terkenal",
    "meaningEn": "famous",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "危ない",
    "reading": "あぶない",
    "romaji": "abunai",
    "meaningId": "berbahaya",
    "meaningEn": "dangerous",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "家",
    "reading": "いえ",
    "romaji": "ie",
    "meaningId": "rumah",
    "meaningEn": "house",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "部屋",
    "reading": "へや",
    "romaji": "heya",
    "meaningId": "kamar",
    "meaningEn": "room",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "窓",
    "reading": "まど",
    "romaji": "mado",
    "meaningId": "jendela",
    "meaningEn": "window",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "門",
    "reading": "もん",
    "romaji": "mon",
    "meaningId": "gerbang",
    "meaningEn": "gate",
    "jlpt": "N4",
    "category": "travel"
  },
  {
    "word": "店",
    "reading": "みせ",
    "romaji": "mise",
    "meaningId": "toko",
    "meaningEn": "shop",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "病院",
    "reading": "びょういん",
    "romaji": "byouin",
    "meaningId": "rumah sakit",
    "meaningEn": "hospital",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "公園",
    "reading": "こうえん",
    "romaji": "kouen",
    "meaningId": "taman",
    "meaningEn": "park",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "映画",
    "reading": "えいが",
    "romaji": "eiga",
    "meaningId": "film",
    "meaningEn": "movie",
    "jlpt": "N5",
    "category": "emotions"
  },
  {
    "word": "音楽",
    "reading": "おんがく",
    "romaji": "ongaku",
    "meaningId": "musik",
    "meaningEn": "music",
    "jlpt": "N5",
    "category": "emotions"
  },
  {
    "word": "写真",
    "reading": "しゃしん",
    "romaji": "shashin",
    "meaningId": "foto",
    "meaningEn": "photo",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "電話",
    "reading": "でんわ",
    "romaji": "denwa",
    "meaningId": "telepon",
    "meaningEn": "telephone",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "新聞",
    "reading": "しんぶん",
    "romaji": "shinbun",
    "meaningId": "koran",
    "meaningEn": "newspaper",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "傘",
    "reading": "かさ",
    "romaji": "kasa",
    "meaningId": "payung",
    "meaningEn": "umbrella",
    "jlpt": "N5",
    "category": "weather"
  },
  {
    "word": "時計",
    "reading": "とけい",
    "romaji": "tokei",
    "meaningId": "jam",
    "meaningEn": "clock/watch",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "お金",
    "reading": "おかね",
    "romaji": "okane",
    "meaningId": "uang",
    "meaningEn": "money",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "仕事",
    "reading": "しごと",
    "romaji": "shigoto",
    "meaningId": "pekerjaan",
    "meaningEn": "work/job",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "名前",
    "reading": "なまえ",
    "romaji": "namae",
    "meaningId": "nama",
    "meaningEn": "name",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "言葉",
    "reading": "ことば",
    "romaji": "kotoba",
    "meaningId": "kata/bahasa",
    "meaningEn": "word/language",
    "jlpt": "N4",
    "category": "school"
  },
  {
    "word": "意味",
    "reading": "いみ",
    "romaji": "imi",
    "meaningId": "arti",
    "meaningEn": "meaning",
    "jlpt": "N4",
    "category": "school"
  },
  {
    "word": "答え",
    "reading": "こたえ",
    "romaji": "kotae",
    "meaningId": "jawaban",
    "meaningEn": "answer",
    "jlpt": "N4",
    "category": "school"
  },
  {
    "word": "質問",
    "reading": "しつもん",
    "romaji": "shitsumon",
    "meaningId": "pertanyaan",
    "meaningEn": "question",
    "jlpt": "N4",
    "category": "school"
  },
  {
    "word": "練習",
    "reading": "れんしゅう",
    "romaji": "renshuu",
    "meaningId": "latihan",
    "meaningEn": "practice",
    "jlpt": "N4",
    "category": "school"
  },
  {
    "word": "春",
    "reading": "はる",
    "romaji": "haru",
    "meaningId": "musim semi",
    "meaningEn": "spring",
    "jlpt": "N5",
    "category": "weather"
  },
  {
    "word": "夏",
    "reading": "なつ",
    "romaji": "natsu",
    "meaningId": "musim panas",
    "meaningEn": "summer",
    "jlpt": "N5",
    "category": "weather"
  },
  {
    "word": "秋",
    "reading": "あき",
    "romaji": "aki",
    "meaningId": "musim gugur",
    "meaningEn": "autumn",
    "jlpt": "N5",
    "category": "weather"
  },
  {
    "word": "冬",
    "reading": "ふゆ",
    "romaji": "fuyu",
    "meaningId": "musim dingin",
    "meaningEn": "winter",
    "jlpt": "N5",
    "category": "weather"
  },
  {
    "word": "上",
    "reading": "うえ",
    "romaji": "ue",
    "meaningId": "atas",
    "meaningEn": "above",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "下",
    "reading": "した",
    "romaji": "shita",
    "meaningId": "bawah",
    "meaningEn": "below",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "右",
    "reading": "みぎ",
    "romaji": "migi",
    "meaningId": "kanan",
    "meaningEn": "right",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "左",
    "reading": "ひだり",
    "romaji": "hidari",
    "meaningId": "kiri",
    "meaningEn": "left",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "前",
    "reading": "まえ",
    "romaji": "mae",
    "meaningId": "depan/sebelum",
    "meaningEn": "front/before",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "後ろ",
    "reading": "うしろ",
    "romaji": "ushiro",
    "meaningId": "belakang",
    "meaningEn": "behind",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "中",
    "reading": "なか",
    "romaji": "naka",
    "meaningId": "dalam",
    "meaningEn": "inside",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "外",
    "reading": "そと",
    "romaji": "soto",
    "meaningId": "luar",
    "meaningEn": "outside",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "男",
    "reading": "おとこ",
    "romaji": "otoko",
    "meaningId": "pria",
    "meaningEn": "man",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "女",
    "reading": "おんな",
    "romaji": "onna",
    "meaningId": "wanita",
    "meaningEn": "woman",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "人",
    "reading": "ひと",
    "romaji": "hito",
    "meaningId": "orang",
    "meaningEn": "person",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "国",
    "reading": "くに",
    "romaji": "kuni",
    "meaningId": "negara",
    "meaningEn": "country",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "日本",
    "reading": "にほん",
    "romaji": "nihon",
    "meaningId": "Jepang",
    "meaningEn": "Japan",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "世界",
    "reading": "せかい",
    "romaji": "sekai",
    "meaningId": "dunia",
    "meaningEn": "world",
    "jlpt": "N4",
    "category": "travel"
  },
  {
    "word": "土",
    "reading": "つち",
    "romaji": "tsuchi",
    "meaningId": "tanah",
    "meaningEn": "earth/soil",
    "jlpt": "N4",
    "category": "nature"
  },
  {
    "word": "鉄",
    "reading": "てつ",
    "romaji": "tetsu",
    "meaningId": "besi",
    "meaningEn": "iron",
    "jlpt": "N3",
    "category": "battle"
  },
  {
    "word": "金",
    "reading": "きん",
    "romaji": "kin",
    "meaningId": "emas",
    "meaningEn": "gold",
    "jlpt": "N5",
    "category": "battle"
  },
  {
    "word": "銀",
    "reading": "ぎん",
    "romaji": "gin",
    "meaningId": "perak",
    "meaningEn": "silver",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "守る",
    "reading": "まもる",
    "romaji": "mamoru",
    "meaningId": "melindungi",
    "meaningEn": "to protect",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "倒す",
    "reading": "たおす",
    "romaji": "taosu",
    "meaningId": "mengalahkan",
    "meaningEn": "to defeat",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "投げる",
    "reading": "なげる",
    "romaji": "nageru",
    "meaningId": "melempar",
    "meaningEn": "to throw",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "切る",
    "reading": "きる",
    "romaji": "kiru",
    "meaningId": "memotong",
    "meaningEn": "to cut",
    "jlpt": "N5",
    "category": "battle"
  },
  {
    "word": "持つ",
    "reading": "もつ",
    "romaji": "motsu",
    "meaningId": "memegang",
    "meaningEn": "to hold",
    "jlpt": "N5",
    "category": "body"
  },
  {
    "word": "入る",
    "reading": "はいる",
    "romaji": "hairu",
    "meaningId": "masuk",
    "meaningEn": "to enter",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "出る",
    "reading": "でる",
    "romaji": "deru",
    "meaningId": "keluar",
    "meaningEn": "to exit",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "開ける",
    "reading": "あける",
    "romaji": "akeru",
    "meaningId": "membuka",
    "meaningEn": "to open",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "閉める",
    "reading": "しめる",
    "romaji": "shimeru",
    "meaningId": "menutup",
    "meaningEn": "to close",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "始まる",
    "reading": "はじまる",
    "romaji": "hajimaru",
    "meaningId": "mulai",
    "meaningEn": "to begin",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "終わる",
    "reading": "おわる",
    "romaji": "owaru",
    "meaningId": "selesai",
    "meaningEn": "to end",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "教える",
    "reading": "おしえる",
    "romaji": "oshieru",
    "meaningId": "mengajar",
    "meaningEn": "to teach",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "習う",
    "reading": "ならう",
    "romaji": "narau",
    "meaningId": "belajar",
    "meaningEn": "to learn",
    "jlpt": "N4",
    "category": "school"
  },
  {
    "word": "忘れる",
    "reading": "わすれる",
    "romaji": "wasureru",
    "meaningId": "lupa",
    "meaningEn": "to forget",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "覚える",
    "reading": "おぼえる",
    "romaji": "oboeru",
    "meaningId": "mengingat",
    "meaningEn": "to remember",
    "jlpt": "N4",
    "category": "school"
  },
  {
    "word": "選ぶ",
    "reading": "えらぶ",
    "romaji": "erabu",
    "meaningId": "memilih",
    "meaningEn": "to choose",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "消す",
    "reading": "けす",
    "romaji": "kesu",
    "meaningId": "menghapus",
    "meaningEn": "to erase",
    "jlpt": "N5",
    "category": "school"
  },
  {
    "word": "飛ぶ",
    "reading": "とぶ",
    "romaji": "tobu",
    "meaningId": "terbang",
    "meaningEn": "to fly",
    "jlpt": "N4",
    "category": "nature"
  },
  {
    "word": "落ちる",
    "reading": "おちる",
    "romaji": "ochiru",
    "meaningId": "jatuh",
    "meaningEn": "to fall",
    "jlpt": "N4",
    "category": "nature"
  },
  {
    "word": "上がる",
    "reading": "あがる",
    "romaji": "agaru",
    "meaningId": "naik",
    "meaningEn": "to rise",
    "jlpt": "N4",
    "category": "travel"
  },
  {
    "word": "下がる",
    "reading": "さがる",
    "romaji": "sagaru",
    "meaningId": "turun",
    "meaningEn": "to descend",
    "jlpt": "N4",
    "category": "travel"
  },
  {
    "word": "着る",
    "reading": "きる",
    "romaji": "kiru",
    "meaningId": "memakai",
    "meaningEn": "to wear",
    "jlpt": "N5",
    "category": "clothing"
  },
  {
    "word": "脱ぐ",
    "reading": "ぬぐ",
    "romaji": "nugu",
    "meaningId": "melepas",
    "meaningEn": "to undress",
    "jlpt": "N4",
    "category": "clothing"
  },
  {
    "word": "洗う",
    "reading": "あらう",
    "romaji": "arau",
    "meaningId": "mencuci",
    "meaningEn": "to wash",
    "jlpt": "N5",
    "category": "clothing"
  },
  {
    "word": "いつ",
    "reading": "いつ",
    "romaji": "itsu",
    "meaningId": "kapan",
    "meaningEn": "when",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "どこ",
    "reading": "どこ",
    "romaji": "doko",
    "meaningId": "di mana",
    "meaningEn": "where",
    "jlpt": "N5",
    "category": "travel"
  },
  {
    "word": "なぜ",
    "reading": "なぜ",
    "romaji": "naze",
    "meaningId": "mengapa",
    "meaningEn": "why",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "どう",
    "reading": "どう",
    "romaji": "dou",
    "meaningId": "bagaimana",
    "meaningEn": "how",
    "jlpt": "N5",
    "category": "greetings"
  },
  {
    "word": "とても",
    "reading": "とても",
    "romaji": "totemo",
    "meaningId": "sangat",
    "meaningEn": "very",
    "jlpt": "N5",
    "category": "emotions"
  },
  {
    "word": "まだ",
    "reading": "まだ",
    "romaji": "mada",
    "meaningId": "masih/belum",
    "meaningEn": "still/not yet",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "もう",
    "reading": "もう",
    "romaji": "mou",
    "meaningId": "sudah",
    "meaningEn": "already",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "いつも",
    "reading": "いつも",
    "romaji": "itsumo",
    "meaningId": "selalu",
    "meaningEn": "always",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "時々",
    "reading": "ときどき",
    "romaji": "tokidoki",
    "meaningId": "kadang-kadang",
    "meaningEn": "sometimes",
    "jlpt": "N5",
    "category": "time"
  },
  {
    "word": "全部",
    "reading": "ぜんぶ",
    "romaji": "zenbu",
    "meaningId": "semua",
    "meaningEn": "all/everything",
    "jlpt": "N5",
    "category": "numbers"
  },
  {
    "word": "一緒に",
    "reading": "いっしょに",
    "romaji": "issho ni",
    "meaningId": "bersama",
    "meaningEn": "together",
    "jlpt": "N5",
    "category": "family"
  },
  {
    "word": "必ず",
    "reading": "かならず",
    "romaji": "kanarazu",
    "meaningId": "pasti",
    "meaningEn": "certainly",
    "jlpt": "N4",
    "category": "battle"
  },
  {
    "word": "良い",
    "reading": "いい",
    "romaji": "ii",
    "meaningId": "Baik, Bagus",
    "meaningEn": "Baik, Bagus",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "悪い",
    "reading": "わるい",
    "romaji": "warui",
    "meaningId": "Buruk",
    "meaningEn": "Buruk",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "いい（お）天気",
    "reading": "いい（お）てんき",
    "romaji": "ii otenki",
    "meaningId": "Cuaca yang baik",
    "meaningEn": "Cuaca yang baik",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "降る",
    "reading": "ふる",
    "romaji": "furu",
    "meaningId": "Turun （Hujan,Salju）",
    "meaningEn": "Turun （Hujan,Salju）",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "涼しい",
    "reading": "すずしい",
    "romaji": "suzushii",
    "meaningId": "Sejuk",
    "meaningEn": "Sejuk",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "暖かい",
    "reading": "あたたかい",
    "romaji": "atatakai",
    "meaningId": "Hangat",
    "meaningEn": "Hangat",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "多い",
    "reading": "おおい",
    "romaji": "ooi",
    "meaningId": "Banyak",
    "meaningEn": "Banyak",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "少ない",
    "reading": "すくない",
    "romaji": "sukunai",
    "meaningId": "Sedikit",
    "meaningEn": "Sedikit",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "多分",
    "reading": "たぶん",
    "romaji": "tabun",
    "meaningId": "Mungkin",
    "meaningEn": "Mungkin",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "きっと",
    "reading": "きっと",
    "romaji": "kitto",
    "meaningId": "Pasti, tentu",
    "meaningEn": "Pasti, tentu",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "持ってくる",
    "reading": "もってくる",
    "romaji": "mottekuru",
    "meaningId": "Datang membawa",
    "meaningEn": "Datang membawa",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "持っていく",
    "reading": "もっていく",
    "romaji": "motteiku",
    "meaningId": "Membawa pergi",
    "meaningEn": "Membawa pergi",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "番組",
    "reading": "ばんぐみ",
    "romaji": "bangumi",
    "meaningId": "Program TV",
    "meaningEn": "Program TV",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "去年",
    "reading": "きょねん",
    "romaji": "kyonen",
    "meaningId": "Tahun lalu",
    "meaningEn": "Tahun lalu",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "今年",
    "reading": "ことし",
    "romaji": "kotoshi",
    "meaningId": "Tahun ini",
    "meaningEn": "Tahun ini",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "来年",
    "reading": "らいねん",
    "romaji": "rainen",
    "meaningId": "Tahun depan",
    "meaningEn": "Tahun depan",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "季節",
    "reading": "きせつ",
    "romaji": "kisetsu",
    "meaningId": "Musim",
    "meaningEn": "Musim",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "一番",
    "reading": "いちばん",
    "romaji": "ichiban",
    "meaningId": "Paling, Top",
    "meaningEn": "Paling, Top",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "なる",
    "reading": "なる",
    "romaji": "naru",
    "meaningId": "Menjadi",
    "meaningEn": "Menjadi",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "お花見",
    "reading": "（お）はなみ",
    "romaji": "ohanami",
    "meaningId": "Melihat Bunga Sakura",
    "meaningEn": "Melihat Bunga Sakura",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "桜",
    "reading": "さくら",
    "romaji": "sakura",
    "meaningId": "Sakura",
    "meaningEn": "Sakura",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "花火",
    "reading": "はなび",
    "romaji": "hanabi",
    "meaningId": "Kembang api",
    "meaningEn": "Kembang api",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "紅葉",
    "reading": "もみじ",
    "romaji": "momiji",
    "meaningId": "Daun musim gugur",
    "meaningEn": "Daun musim gugur",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "初めて",
    "reading": "はじめて",
    "romaji": "hajimete",
    "meaningId": "Pertama kali",
    "meaningEn": "Pertama kali",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "一度",
    "reading": "いちど",
    "romaji": "ichido",
    "meaningId": "Sekali（Satu kali）",
    "meaningEn": "Sekali（Satu kali）",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "何回も",
    "reading": "なんかいも",
    "romaji": "nankaimo",
    "meaningId": "Berkali-kali",
    "meaningEn": "Berkali-kali",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "一度も",
    "reading": "いちども",
    "romaji": "ichidomo",
    "meaningId": "Sekali pun tidak～",
    "meaningEn": "Sekali pun tidak～",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "散歩する",
    "reading": "さんぽする",
    "romaji": "sanposuru",
    "meaningId": "Jalan santai",
    "meaningEn": "Jalan santai",
    "jlpt": "N5",
    "category": "jtc_cuaca"
  },
  {
    "word": "病気",
    "reading": "びょうき",
    "romaji": "byouki",
    "meaningId": "Sakit; penyakit",
    "meaningEn": "Sakit; penyakit",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "どうしましたか",
    "reading": "どうしましたか",
    "romaji": "dou shimashita ka",
    "meaningId": "Ada apa? / ada keluhan apa? (biasa ditanyakan dokter)",
    "meaningEn": "Ada apa? / ada keluhan apa? (biasa ditanyakan dokter)",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "熱",
    "reading": "ねつ",
    "romaji": "netsu",
    "meaningId": "Demam; panas (suhu tubuh)",
    "meaningEn": "Demam; panas (suhu tubuh)",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "インフルエンザ",
    "reading": "インフルエンザ",
    "romaji": "infuruenza",
    "meaningId": "Influenza",
    "meaningEn": "Influenza",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "薬",
    "reading": "くすり",
    "romaji": "kusuri",
    "meaningId": "Obat",
    "meaningEn": "Obat",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "喉",
    "reading": "のど",
    "romaji": "nodo",
    "meaningId": "Tenggorokan",
    "meaningEn": "Tenggorokan",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "お腹",
    "reading": "おなか",
    "romaji": "onaka",
    "meaningId": "Perut",
    "meaningEn": "Perut",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "お大事に",
    "reading": "おだいじに",
    "romaji": "o-daiji ni",
    "meaningId": "Semoga lekas sembuh",
    "meaningEn": "Semoga lekas sembuh",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "二、三日",
    "reading": "に、さんにち",
    "romaji": "ni, san-nichi",
    "meaningId": "Dua-tiga hari",
    "meaningEn": "Dua-tiga hari",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "～が痛い",
    "reading": "～がいたい",
    "romaji": "～ga itai",
    "meaningId": "～ sakit (bagian tubuh)",
    "meaningEn": "～ sakit (bagian tubuh)",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "歯医者（さん）",
    "reading": "はいしゃ（さん）",
    "romaji": "haisha (san)",
    "meaningId": "Dokter gigi",
    "meaningEn": "Dokter gigi",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "一人で",
    "reading": "ひとりで",
    "romaji": "hitori de",
    "meaningId": "Sendirian, seorang diri",
    "meaningEn": "Sendirian, seorang diri",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "健康",
    "reading": "けんこう",
    "romaji": "kenkou",
    "meaningId": "Kesehatan; sehat",
    "meaningEn": "Kesehatan; sehat",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "（健康）保険証",
    "reading": "（けんこう）ほけんしょう",
    "romaji": "(kenkou) hokenshou",
    "meaningId": "Kartu asuransi kesehatan",
    "meaningEn": "Kartu asuransi kesehatan",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "体にいい",
    "reading": "からだにいい",
    "romaji": "karada ni ii",
    "meaningId": "Baik untuk tubuh, menyehatkan",
    "meaningEn": "Baik untuk tubuh, menyehatkan",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "調子",
    "reading": "ちょうし",
    "romaji": "choushi",
    "meaningId": "Kondisi, keadaan",
    "meaningEn": "Kondisi, keadaan",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "疲れる",
    "reading": "つかれる",
    "romaji": "tsukareru",
    "meaningId": "Lelah, capek",
    "meaningEn": "Lelah, capek",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "眠い",
    "reading": "ねむい",
    "romaji": "nemui",
    "meaningId": "Mengantuk",
    "meaningEn": "Mengantuk",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "早く",
    "reading": "はやく",
    "romaji": "hayaku",
    "meaningId": "Cepat, lekas; lebih awal",
    "meaningEn": "Cepat, lekas; lebih awal",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "大変な",
    "reading": "たいへんな",
    "romaji": "taihen na",
    "meaningId": "Berat, susah; gawat",
    "meaningEn": "Berat, susah; gawat",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "最近",
    "reading": "さいきん",
    "romaji": "saikin",
    "meaningId": "Akhir-akhir ini, belakangan ini",
    "meaningEn": "Akhir-akhir ini, belakangan ini",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "心配する",
    "reading": "しんぱいする",
    "romaji": "shinpai suru",
    "meaningId": "Khawatir, cemas",
    "meaningEn": "Khawatir, cemas",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "たばこ",
    "reading": "たばこ",
    "romaji": "tabako",
    "meaningId": "Rokok",
    "meaningEn": "Rokok",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "吸う",
    "reading": "すう",
    "romaji": "suu",
    "meaningId": "Mengisap (rokok); menghirup",
    "meaningEn": "Mengisap (rokok); menghirup",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "禁煙",
    "reading": "きんえん",
    "romaji": "kin'en",
    "meaningId": "Dilarang merokok; berhenti merokok",
    "meaningEn": "Dilarang merokok; berhenti merokok",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "大丈夫な",
    "reading": "だいじょうぶな",
    "romaji": "daijoubu na",
    "meaningId": "Tidak apa-apa, baik-baik saja",
    "meaningEn": "Tidak apa-apa, baik-baik saja",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "無理な",
    "reading": "むりな",
    "romaji": "muri na",
    "meaningId": "Mustahil, tidak mungkin; memaksakan diri",
    "meaningEn": "Mustahil, tidak mungkin; memaksakan diri",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "ダイエット",
    "reading": "ダイエット",
    "romaji": "daietto",
    "meaningId": "Diet",
    "meaningEn": "Diet",
    "jlpt": "N5",
    "category": "jtc_kesehatan"
  },
  {
    "word": "ドア",
    "reading": "ドア",
    "romaji": "doa",
    "meaningId": "pintu",
    "meaningEn": "pintu",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "鍵",
    "reading": "かぎ",
    "romaji": "kagi",
    "meaningId": "kunci",
    "meaningEn": "kunci",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "ベッド",
    "reading": "ベッド",
    "romaji": "beddo",
    "meaningId": "tempat tidur, ranjang",
    "meaningEn": "tempat tidur, ranjang",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "ダイニングキッチン",
    "reading": "ダイニングキッチン",
    "romaji": "dainingu kicchin",
    "meaningId": "dapur sekaligus ruang makan",
    "meaningEn": "dapur sekaligus ruang makan",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "和室",
    "reading": "わしつ",
    "romaji": "washitsu",
    "meaningId": "kamar bergaya Jepang (beralas tatami)",
    "meaningEn": "kamar bergaya Jepang (beralas tatami)",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "-・お手洗い",
    "reading": "トイレ・おてあらい",
    "romaji": "toire / otearai",
    "meaningId": "toilet, kamar kecil",
    "meaningEn": "toilet, kamar kecil",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "布団",
    "reading": "ふとん",
    "romaji": "futon",
    "meaningId": "futon, kasur lipat Jepang",
    "meaningEn": "futon, kasur lipat Jepang",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "テーブル",
    "reading": "テーブル",
    "romaji": "tēburu",
    "meaningId": "meja (makan)",
    "meaningEn": "meja (makan)",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "机",
    "reading": "つくえ",
    "romaji": "tsukue",
    "meaningId": "meja (belajar/kerja)",
    "meaningEn": "meja (belajar/kerja)",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "椅子",
    "reading": "いす",
    "romaji": "isu",
    "meaningId": "kursi",
    "meaningEn": "kursi",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "洗濯する",
    "reading": "せんたくする",
    "romaji": "sentaku suru",
    "meaningId": "mencuci (pakaian)",
    "meaningEn": "mencuci (pakaian)",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "掃除する",
    "reading": "そうじする",
    "romaji": "sōji suru",
    "meaningId": "membersihkan, bersih-bersih",
    "meaningEn": "membersihkan, bersih-bersih",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "ごみ",
    "reading": "ごみ",
    "romaji": "gomi",
    "meaningId": "sampah",
    "meaningEn": "sampah",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "捨てる",
    "reading": "すてる",
    "romaji": "suteru",
    "meaningId": "membuang",
    "meaningEn": "membuang",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "置く",
    "reading": "おく",
    "romaji": "oku",
    "meaningId": "menaruh, meletakkan",
    "meaningEn": "menaruh, meletakkan",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "住所",
    "reading": "じゅうしょ",
    "romaji": "jūsho",
    "meaningId": "alamat",
    "meaningEn": "alamat",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "冷蔵庫",
    "reading": "れいぞうこ",
    "romaji": "reizōko",
    "meaningId": "kulkas",
    "meaningEn": "kulkas",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "洗濯機",
    "reading": "せんたくき",
    "romaji": "sentakuki",
    "meaningId": "mesin cuci",
    "meaningEn": "mesin cuci",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "掃除機",
    "reading": "そうじき",
    "romaji": "sōjiki",
    "meaningId": "penyedot debu (vacuum cleaner)",
    "meaningEn": "penyedot debu (vacuum cleaner)",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "建物",
    "reading": "たてもの",
    "romaji": "tatemono",
    "meaningId": "bangunan, gedung",
    "meaningEn": "bangunan, gedung",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "アパート",
    "reading": "アパート",
    "romaji": "apāto",
    "meaningId": "apartemen",
    "meaningEn": "apartemen",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "寮",
    "reading": "りょう",
    "romaji": "ryō",
    "meaningId": "asrama, mes",
    "meaningEn": "asrama, mes",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "ビル",
    "reading": "ビル",
    "romaji": "biru",
    "meaningId": "gedung (bertingkat)",
    "meaningEn": "gedung (bertingkat)",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "階段",
    "reading": "かいだん",
    "romaji": "kaidan",
    "meaningId": "tangga",
    "meaningEn": "tangga",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "エスカレーター",
    "reading": "エスカレーター",
    "romaji": "esukarētā",
    "meaningId": "eskalator",
    "meaningEn": "eskalator",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "エレベーター",
    "reading": "エレベーター",
    "romaji": "erebētā",
    "meaningId": "lift",
    "meaningEn": "lift",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "何階",
    "reading": "なんかい・がい",
    "romaji": "nankai / nangai",
    "meaningId": "lantai berapa",
    "meaningEn": "lantai berapa",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "一階",
    "reading": "いっかい",
    "romaji": "ikkai",
    "meaningId": "lantai 1",
    "meaningEn": "lantai 1",
    "jlpt": "N5",
    "category": "jtc_kediaman"
  },
  {
    "word": "どうやって",
    "reading": "どうやって",
    "romaji": "douyatte",
    "meaningId": "Bagaimana cara",
    "meaningEn": "Bagaimana cara",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "まっすぐ",
    "reading": "まっすぐ",
    "romaji": "massugu",
    "meaningId": "Jalan terus",
    "meaningEn": "Jalan terus",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "曲がる",
    "reading": "まがる",
    "romaji": "magaru",
    "meaningId": "Belok",
    "meaningEn": "Belok",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "渡る",
    "reading": "わたる",
    "romaji": "wataru",
    "meaningId": "Menyeberang",
    "meaningEn": "Menyeberang",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "説明する",
    "reading": "せつめいする",
    "romaji": "setsumei suru",
    "meaningId": "Menjelaskan",
    "meaningEn": "Menjelaskan",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "角",
    "reading": "かど",
    "romaji": "kado",
    "meaningId": "Sudut",
    "meaningEn": "Sudut",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "交差点",
    "reading": "こうさてん",
    "romaji": "kousaten",
    "meaningId": "Persimpangan",
    "meaningEn": "Persimpangan",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "信号",
    "reading": "しんごう",
    "romaji": "shingou",
    "meaningId": "Lampu lalu lintas",
    "meaningEn": "Lampu lalu lintas",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "はし",
    "reading": "はし",
    "romaji": "hashi",
    "meaningId": "Jembatan",
    "meaningEn": "Jembatan",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "東",
    "reading": "ひがし",
    "romaji": "higashi",
    "meaningId": "Timur",
    "meaningEn": "Timur",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "西",
    "reading": "にし",
    "romaji": "nishi",
    "meaningId": "Barat",
    "meaningEn": "Barat",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "南",
    "reading": "みなみ",
    "romaji": "minami",
    "meaningId": "Selatan",
    "meaningEn": "Selatan",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "北",
    "reading": "きた",
    "romaji": "kita",
    "meaningId": "Utara",
    "meaningEn": "Utara",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "いくつめ",
    "reading": "いくつめ",
    "romaji": "ikutsume",
    "meaningId": "Yang ke-berapa",
    "meaningEn": "Yang ke-berapa",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "一つ目",
    "reading": "ひとつめ",
    "romaji": "hitotsume",
    "meaningId": "Yang pertama",
    "meaningEn": "Yang pertama",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "二つ目",
    "reading": "ふたつめ",
    "romaji": "futatsume",
    "meaningId": "Yang kedua",
    "meaningEn": "Yang kedua",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "三つ目",
    "reading": "みっつめ",
    "romaji": "mittsume",
    "meaningId": "Yang ketiga",
    "meaningEn": "Yang ketiga",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "なんメートル",
    "reading": "なんメートル",
    "romaji": "nan meetoru",
    "meaningId": "Berapa meter？",
    "meaningEn": "Berapa meter？",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "～メートル",
    "reading": "～メートル",
    "romaji": "～meetoru",
    "meaningId": "Meter",
    "meaningEn": "Meter",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "となり",
    "reading": "となり",
    "romaji": "tonari",
    "meaningId": "Di sebelah",
    "meaningEn": "Di sebelah",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "間",
    "reading": "あいだ",
    "romaji": "aida",
    "meaningId": "Di antara",
    "meaningEn": "Di antara",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "近く",
    "reading": "ちかく",
    "romaji": "chikaku",
    "meaningId": "Di dekat",
    "meaningEn": "Di dekat",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "あそこ",
    "reading": "あそこ",
    "romaji": "asoko",
    "meaningId": "Di sana",
    "meaningEn": "Di sana",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "ここ",
    "reading": "ここ",
    "romaji": "koko",
    "meaningId": "Di sini",
    "meaningEn": "Di sini",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "そこ",
    "reading": "そこ",
    "romaji": "soko",
    "meaningId": "Di situ",
    "meaningEn": "Di situ",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "出かける",
    "reading": "でかける",
    "romaji": "dekakeru",
    "meaningId": "Keluar rumah",
    "meaningEn": "Keluar rumah",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "着く",
    "reading": "つく",
    "romaji": "tsuku",
    "meaningId": "Sampai",
    "meaningEn": "Sampai",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "会う",
    "reading": "あう",
    "romaji": "au",
    "meaningId": "Bertemu",
    "meaningEn": "Bertemu",
    "jlpt": "N5",
    "category": "jtc_perjalanan_dan_arah"
  },
  {
    "word": "乗る",
    "reading": "のる",
    "romaji": "noru",
    "meaningId": "Naik kendaraan",
    "meaningEn": "Naik kendaraan",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "降りる",
    "reading": "おりる",
    "romaji": "oriru",
    "meaningId": "Turun kendaraan",
    "meaningEn": "Turun kendaraan",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "きっぷ",
    "reading": "きっぷ",
    "romaji": "kippu",
    "meaningId": "Tiket",
    "meaningEn": "Tiket",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "次の",
    "reading": "つぎの",
    "romaji": "tsugi no",
    "meaningId": "Selanjutnya",
    "meaningEn": "Selanjutnya",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "乗り換える",
    "reading": "のりかえる",
    "romaji": "norikaeru",
    "meaningId": "Pindah kereta/bus",
    "meaningEn": "Pindah kereta/bus",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "各駅",
    "reading": "かくえき",
    "romaji": "kakueki",
    "meaningId": "Kereta lokal yang berhenti di tiap stasiun",
    "meaningEn": "Kereta lokal yang berhenti di tiap stasiun",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "急行",
    "reading": "きゅうこう",
    "romaji": "kyuukou",
    "meaningId": "Kereta ekspres yang berhenti tiap 2-3 stasiun",
    "meaningEn": "Kereta ekspres yang berhenti tiap 2-3 stasiun",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "特急",
    "reading": "とっきゅう",
    "romaji": "tokkyuu",
    "meaningId": "Kereta Ekspres yang pemberhentiannya di tujuan akhir/yang diinfokan",
    "meaningEn": "Kereta Ekspres yang pemberhentiannya di tujuan akhir/yang diinfokan",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "新幹線",
    "reading": "しんかんせん",
    "romaji": "shinkansen",
    "meaningId": "Kereta super cepat",
    "meaningEn": "Kereta super cepat",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "地下鉄",
    "reading": "ちかてつ",
    "romaji": "chikatetsu",
    "meaningId": "Kereta Bawah Tanah",
    "meaningEn": "Kereta Bawah Tanah",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "～番線",
    "reading": "～ばんせん",
    "romaji": "～bansen",
    "meaningId": "Jalur～",
    "meaningEn": "Jalur～",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "何番線",
    "reading": "なんばんせん",
    "romaji": "nanbansen",
    "meaningId": "Jalur nomor berapa",
    "meaningEn": "Jalur nomor berapa",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "自動車",
    "reading": "じどうしゃ",
    "romaji": "jidousha",
    "meaningId": "Mobil",
    "meaningEn": "Mobil",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "運転する",
    "reading": "うんてんする",
    "romaji": "untensuru",
    "meaningId": "Mengemudi",
    "meaningEn": "Mengemudi",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "送る",
    "reading": "おくる",
    "romaji": "okuru",
    "meaningId": "Mengirim; mengantar (seseorang)",
    "meaningEn": "Mengirim; mengantar (seseorang)",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "駐車場",
    "reading": "ちゅうしゃじょう",
    "romaji": "chuushajou",
    "meaningId": "Tempat parkir",
    "meaningEn": "Tempat parkir",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "止める",
    "reading": "とめる",
    "romaji": "tomeru",
    "meaningId": "Memarkir",
    "meaningEn": "Memarkir",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "自転車",
    "reading": "じてんしゃ",
    "romaji": "jitensha",
    "meaningId": "Sepeda",
    "meaningEn": "Sepeda",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "バイク",
    "reading": "バイク",
    "romaji": "baiku",
    "meaningId": "Sepeda Motor",
    "meaningEn": "Sepeda Motor",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "バス",
    "reading": "バス",
    "romaji": "basu",
    "meaningId": "Bus",
    "meaningEn": "Bus",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "タクシー",
    "reading": "タクシー",
    "romaji": "takushii",
    "meaningId": "Taksi",
    "meaningEn": "Taksi",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "船",
    "reading": "ふね",
    "romaji": "fune",
    "meaningId": "Kapal",
    "meaningEn": "Kapal",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "乗り場",
    "reading": "のりば",
    "romaji": "noriba",
    "meaningId": "Tempat naik",
    "meaningEn": "Tempat naik",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "空港",
    "reading": "くうこう",
    "romaji": "kuukou",
    "meaningId": "Bandara",
    "meaningEn": "Bandara",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "時刻表",
    "reading": "じこくひょう",
    "romaji": "jikokuhyou",
    "meaningId": "Jadwal Keberangkatan",
    "meaningEn": "Jadwal Keberangkatan",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "急ぐ",
    "reading": "いそぐ",
    "romaji": "isogu",
    "meaningId": "Buru-buru",
    "meaningEn": "Buru-buru",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "どのくらい・ぐらい",
    "reading": "どのくらい・ぐらい",
    "romaji": "donokurai",
    "meaningId": "Berapa lama",
    "meaningEn": "Berapa lama",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "かかる",
    "reading": "かかる",
    "romaji": "kakaru",
    "meaningId": "Membutuhkan waktu",
    "meaningEn": "Membutuhkan waktu",
    "jlpt": "N5",
    "category": "jtc_hari_libur"
  },
  {
    "word": "何日",
    "reading": "なんにち",
    "romaji": "nannichi",
    "meaningId": "Tanggal berapa",
    "meaningEn": "Tanggal berapa",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "一日",
    "reading": "ついたち",
    "romaji": "tsuitachi",
    "meaningId": "Tanggal 1",
    "meaningEn": "Tanggal 1",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "二日",
    "reading": "ふつか",
    "romaji": "futsuka",
    "meaningId": "Tanggal 2",
    "meaningEn": "Tanggal 2",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "三日",
    "reading": "みっか",
    "romaji": "mikka",
    "meaningId": "Tanggal 3",
    "meaningEn": "Tanggal 3",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "四日",
    "reading": "よっか",
    "romaji": "yokka",
    "meaningId": "Tanggal 4",
    "meaningEn": "Tanggal 4",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "五日",
    "reading": "いつか",
    "romaji": "itsuka",
    "meaningId": "Tanggal 5",
    "meaningEn": "Tanggal 5",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "六日",
    "reading": "むいか",
    "romaji": "muika",
    "meaningId": "Tanggal 6",
    "meaningEn": "Tanggal 6",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "七日",
    "reading": "なのか",
    "romaji": "nanoka",
    "meaningId": "Tanggal 7",
    "meaningEn": "Tanggal 7",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "八日",
    "reading": "ようか",
    "romaji": "youka",
    "meaningId": "Tanggal 8",
    "meaningEn": "Tanggal 8",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "九日",
    "reading": "ここのか",
    "romaji": "kokonoka",
    "meaningId": "Tanggal 9",
    "meaningEn": "Tanggal 9",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "十日",
    "reading": "とおか",
    "romaji": "tooka",
    "meaningId": "Tanggal 10",
    "meaningEn": "Tanggal 10",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "十一日",
    "reading": "じゅういちにち",
    "romaji": "juuichinichi",
    "meaningId": "Tanggal 11",
    "meaningEn": "Tanggal 11",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "十二日",
    "reading": "じゅうににち",
    "romaji": "juuninichi",
    "meaningId": "Tanggal 12",
    "meaningEn": "Tanggal 12",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "十三日",
    "reading": "じゅうさんにち",
    "romaji": "juusannichi",
    "meaningId": "Tanggal 13",
    "meaningEn": "Tanggal 13",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "十四日",
    "reading": "じゅうよっか",
    "romaji": "juuyokka",
    "meaningId": "Tanggal 14",
    "meaningEn": "Tanggal 14",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "十五日",
    "reading": "じゅうごにち",
    "romaji": "juugonichi",
    "meaningId": "Tanggal 15",
    "meaningEn": "Tanggal 15",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "十六日",
    "reading": "じゅうろくにち",
    "romaji": "juurokunichi",
    "meaningId": "Tanggal 16",
    "meaningEn": "Tanggal 16",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "十七日",
    "reading": "じゅうしちにち",
    "romaji": "juushichinichi",
    "meaningId": "Tanggal 17",
    "meaningEn": "Tanggal 17",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "十八日",
    "reading": "じゅうはちにち",
    "romaji": "juuhachinichi",
    "meaningId": "Tanggal 18",
    "meaningEn": "Tanggal 18",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "十九日",
    "reading": "じゅうくにち",
    "romaji": "juukunichi",
    "meaningId": "Tanggal 19",
    "meaningEn": "Tanggal 19",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "二十日",
    "reading": "はつか",
    "romaji": "hatsuka",
    "meaningId": "Tanggal 20",
    "meaningEn": "Tanggal 20",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "二十一日",
    "reading": "にじゅういちにち",
    "romaji": "nijuuichinichi",
    "meaningId": "Tanggal 21",
    "meaningEn": "Tanggal 21",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "二十二日",
    "reading": "にじゅうににち",
    "romaji": "nijuuninichi",
    "meaningId": "Tanggal 22",
    "meaningEn": "Tanggal 22",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "二十三日",
    "reading": "にじゅうさんにち",
    "romaji": "nijuusannichi",
    "meaningId": "Tanggal 23",
    "meaningEn": "Tanggal 23",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "二十四日",
    "reading": "にじゅうよっか",
    "romaji": "nijuuyokka",
    "meaningId": "Tanggal 24",
    "meaningEn": "Tanggal 24",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "二十五日",
    "reading": "にじゅうごにち",
    "romaji": "nijuugonichi",
    "meaningId": "Tanggal 25",
    "meaningEn": "Tanggal 25",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "二十六日",
    "reading": "にじゅうろくにち",
    "romaji": "nijuurokunichi",
    "meaningId": "Tanggal 26",
    "meaningEn": "Tanggal 26",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "二十七日",
    "reading": "にじゅうしちにち",
    "romaji": "nijuushichinichi",
    "meaningId": "Tanggal 27",
    "meaningEn": "Tanggal 27",
    "jlpt": "N5",
    "category": "jtc_hari_dan_tanggal"
  },
  {
    "word": "あげる",
    "reading": "あげる",
    "romaji": "ageru",
    "meaningId": "Memberi",
    "meaningEn": "Memberi",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "もらう",
    "reading": "もらう",
    "romaji": "morau",
    "meaningId": "Menerima",
    "meaningEn": "Menerima",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "くれる",
    "reading": "くれる",
    "romaji": "kureru",
    "meaningId": "Memberi",
    "meaningEn": "Memberi",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "プレゼント",
    "reading": "プレゼント",
    "romaji": "purezento",
    "meaningId": "Hadiah",
    "meaningEn": "Hadiah",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "物",
    "reading": "もの",
    "romaji": "mono",
    "meaningId": "Benda",
    "meaningEn": "Benda",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "パーティー",
    "reading": "パーティー",
    "romaji": "paatii",
    "meaningId": "Pesta",
    "meaningEn": "Pesta",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "始める",
    "reading": "はじめる",
    "romaji": "hajimeru",
    "meaningId": "Memulai",
    "meaningEn": "Memulai",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "だれ",
    "reading": "だれ",
    "romaji": "dare",
    "meaningId": "Siapa",
    "meaningEn": "Siapa",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "どなた",
    "reading": "どなた",
    "romaji": "donata",
    "meaningId": "Siapa",
    "meaningEn": "Siapa",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "あのかた",
    "reading": "あのかた",
    "romaji": "anokata",
    "meaningId": "Orang itu",
    "meaningEn": "Orang itu",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "クリスマス",
    "reading": "クリスマス",
    "romaji": "kurisumasu",
    "meaningId": "Natal",
    "meaningEn": "Natal",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "お誕生日",
    "reading": "（お）たんじょうび",
    "romaji": "otanjoubi",
    "meaningId": "Ulang tahun",
    "meaningEn": "Ulang tahun",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "生まれる",
    "reading": "うまれる",
    "romaji": "umareru",
    "meaningId": "Lahir",
    "meaningEn": "Lahir",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "おめでとうございます",
    "reading": "おめでとうございます",
    "romaji": "omedetou gozaimasu",
    "meaningId": "Selamat",
    "meaningEn": "Selamat",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "わあ",
    "reading": "わあ",
    "romaji": "waa",
    "meaningId": "Wah",
    "meaningEn": "Wah",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "何歳",
    "reading": "なんさい",
    "romaji": "nansai",
    "meaningId": "Berapa umur",
    "meaningEn": "Berapa umur",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "（お）いくつ",
    "reading": "（お）いくつ",
    "romaji": "oikutsu",
    "meaningId": "Berapa umur （Anda）",
    "meaningEn": "Berapa umur （Anda）",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "一歳",
    "reading": "いっさい",
    "romaji": "issai",
    "meaningId": "Umur 1 tahun",
    "meaningEn": "Umur 1 tahun",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "二歳",
    "reading": "にさい",
    "romaji": "nisai",
    "meaningId": "Umur 2 tahun",
    "meaningEn": "Umur 2 tahun",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "三歳",
    "reading": "さんさい",
    "romaji": "sansai",
    "meaningId": "Umur 3 tahun",
    "meaningEn": "Umur 3 tahun",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "四歳",
    "reading": "よんさい",
    "romaji": "yonsai",
    "meaningId": "Umur 4 tahun",
    "meaningEn": "Umur 4 tahun",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "五歳",
    "reading": "ごさい",
    "romaji": "gosai",
    "meaningId": "Umur 5 tahun",
    "meaningEn": "Umur 5 tahun",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "六歳",
    "reading": "ろくさい",
    "romaji": "rokusai",
    "meaningId": "Umur 6 tahun",
    "meaningEn": "Umur 6 tahun",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "七歳",
    "reading": "ななさい",
    "romaji": "nanasai",
    "meaningId": "Umur 7 tahun",
    "meaningEn": "Umur 7 tahun",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "八歳",
    "reading": "はっさい",
    "romaji": "hassai",
    "meaningId": "Umur 8 tahun",
    "meaningEn": "Umur 8 tahun",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "九歳",
    "reading": "きゅうさい",
    "romaji": "kyuusai",
    "meaningId": "Umur 9 tahun",
    "meaningEn": "Umur 9 tahun",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "十歳",
    "reading": "じゅっさい",
    "romaji": "jussai",
    "meaningId": "Umur 10 tahun",
    "meaningEn": "Umur 10 tahun",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "二十歳",
    "reading": "はたち",
    "romaji": "hatachi",
    "meaningId": "Umur 20 tahun",
    "meaningEn": "Umur 20 tahun",
    "jlpt": "N5",
    "category": "jtc_hadiah"
  },
  {
    "word": "郵便局",
    "reading": "ゆうびんきょく",
    "romaji": "yuubinkyoku",
    "meaningId": "Kantor pos",
    "meaningEn": "Kantor pos",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "ポスト",
    "reading": "ポスト",
    "romaji": "posuto",
    "meaningId": "Kotak Pos",
    "meaningEn": "Kotak Pos",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "手紙",
    "reading": "てがみ",
    "romaji": "tegami",
    "meaningId": "Surat",
    "meaningEn": "Surat",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "はがき",
    "reading": "はがき",
    "romaji": "hagaki",
    "meaningId": "Kartu pos",
    "meaningEn": "Kartu pos",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "年賀状",
    "reading": "ねんがじょう",
    "romaji": "nengajou",
    "meaningId": "Kartu ucapan tahun baru",
    "meaningEn": "Kartu ucapan tahun baru",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "出す",
    "reading": "だす",
    "romaji": "dasu",
    "meaningId": "Mengirimkan",
    "meaningEn": "Mengirimkan",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "メール",
    "reading": "メール",
    "romaji": "meeru",
    "meaningId": "Email",
    "meaningEn": "Email",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "切手",
    "reading": "きって",
    "romaji": "kitte",
    "meaningId": "Perangko",
    "meaningEn": "Perangko",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "集める",
    "reading": "あつめる",
    "romaji": "atsumeru",
    "meaningId": "Mengoleksi, mengumpulkan",
    "meaningEn": "Mengoleksi, mengumpulkan",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "ふうとう",
    "reading": "ふうとう",
    "romaji": "fuutou",
    "meaningId": "Amplop",
    "meaningEn": "Amplop",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "外国",
    "reading": "がいこく",
    "romaji": "gaikoku",
    "meaningId": "Luar negeri",
    "meaningEn": "Luar negeri",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "エアメール",
    "reading": "エアメール",
    "romaji": "eameeru",
    "meaningId": "Airmail/Pos udara",
    "meaningEn": "Airmail/Pos udara",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "航空便",
    "reading": "こうくうびん",
    "romaji": "koukuubin",
    "meaningId": "Pos udara",
    "meaningEn": "Pos udara",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "船便",
    "reading": "ふなびん",
    "romaji": "funabin",
    "meaningId": "Pos laut",
    "meaningEn": "Pos laut",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "荷物",
    "reading": "にもつ",
    "romaji": "nimotsu",
    "meaningId": "Paket",
    "meaningEn": "Paket",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "重い",
    "reading": "おもい",
    "romaji": "omoi",
    "meaningId": "Berat",
    "meaningEn": "Berat",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "軽い",
    "reading": "かるい",
    "romaji": "karui",
    "meaningId": "Ringan",
    "meaningEn": "Ringan",
    "jlpt": "N5",
    "category": "jtc_transaksi_(barang)"
  },
  {
    "word": "～方",
    "reading": "～かた",
    "romaji": "kata",
    "meaningId": "Cara",
    "meaningEn": "Cara",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "おひきだしですか",
    "reading": "おひきだしですか",
    "romaji": "ohikidashidesuka",
    "meaningId": "Apakah kamu mau menarik uang？",
    "meaningEn": "Apakah kamu mau menarik uang？",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "現金",
    "reading": "げんきん",
    "romaji": "genkin",
    "meaningId": "Uang tunai",
    "meaningEn": "Uang tunai",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "ATM",
    "reading": "ATM",
    "romaji": "eitiiemu",
    "meaningId": "ATM",
    "meaningEn": "ATM",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "下ろす",
    "reading": "おろす",
    "romaji": "orosu",
    "meaningId": "Menarik （Uang）",
    "meaningEn": "Menarik （Uang）",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "まず",
    "reading": "まず",
    "romaji": "mazu",
    "meaningId": "Pertama-tama",
    "meaningEn": "Pertama-tama",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "キャッシュカード",
    "reading": "キャッシュカード",
    "romaji": "kyasshu kaado",
    "meaningId": "Kartu ATM",
    "meaningEn": "Kartu ATM",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "次に",
    "reading": "つぎに",
    "romaji": "tsugi ni",
    "meaningId": "Selanjutnya",
    "meaningEn": "Selanjutnya",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "暗証番号",
    "reading": "（あんしょう）ばんごう",
    "romaji": "anshoubangou",
    "meaningId": "Pin ATM",
    "meaningEn": "Pin ATM",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "押す",
    "reading": "おす",
    "romaji": "osu",
    "meaningId": "Menekan, memencet",
    "meaningEn": "Menekan, memencet",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "それから",
    "reading": "それから",
    "romaji": "sorekara",
    "meaningId": "Setelah itu",
    "meaningEn": "Setelah itu",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "金額",
    "reading": "きんがく",
    "romaji": "kingaku",
    "meaningId": "Jumlah uang",
    "meaningEn": "Jumlah uang",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "確認する",
    "reading": "かくにん（する）",
    "romaji": "kakunin",
    "meaningId": "Konfirmasi",
    "meaningEn": "Konfirmasi",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "ボタン",
    "reading": "ボタン",
    "romaji": "botan",
    "meaningId": "Tombol",
    "meaningEn": "Tombol",
    "jlpt": "N5",
    "category": "jtc_transaksi_uang"
  },
  {
    "word": "買い物",
    "reading": "かいもの",
    "romaji": "kaimono",
    "meaningId": "Belanja, shopping",
    "meaningEn": "Belanja, shopping",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "～をください",
    "reading": "～をください",
    "romaji": "o kudasai",
    "meaningId": "Tolong～",
    "meaningEn": "Tolong～",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "～と",
    "reading": "～と",
    "romaji": "～to",
    "meaningId": "Dan",
    "meaningEn": "Dan",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "～や～（など）",
    "reading": "～や～（など）",
    "romaji": "～ya～nado",
    "meaningId": "～Dan～Lain-lain",
    "meaningEn": "～Dan～Lain-lain",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "いくら",
    "reading": "いくら",
    "romaji": "ikura",
    "meaningId": "Berapa （Harga）",
    "meaningEn": "Berapa （Harga）",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "円",
    "reading": "えん",
    "romaji": "en",
    "meaningId": "Yen",
    "meaningEn": "Yen",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "万",
    "reading": "まん",
    "romaji": "man",
    "meaningId": "１００００",
    "meaningEn": "１００００",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "ちょっと",
    "reading": "ちょっと",
    "romaji": "chotto",
    "meaningId": "Sedikit",
    "meaningEn": "Sedikit",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "では・じゃ",
    "reading": "では・じゃ",
    "romaji": "dewa",
    "meaningId": "Kalau begitu",
    "meaningEn": "Kalau begitu",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "払う",
    "reading": "はらう",
    "romaji": "harau",
    "meaningId": "Membayar",
    "meaningEn": "Membayar",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "お釣り",
    "reading": "おつり",
    "romaji": "otsuri",
    "meaningId": "Uang kembalian",
    "meaningEn": "Uang kembalian",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "細かい（お）金",
    "reading": "こまかい（お）かね",
    "romaji": "komakai okane",
    "meaningId": "Uang receh",
    "meaningEn": "Uang receh",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "足りる",
    "reading": "たりる",
    "romaji": "tariru",
    "meaningId": "Cukup",
    "meaningEn": "Cukup",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "生活",
    "reading": "せいかつ",
    "romaji": "seikatsu",
    "meaningId": "Kehidupan sehari-hari",
    "meaningEn": "Kehidupan sehari-hari",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "物価",
    "reading": "ぶっか",
    "romaji": "bukka",
    "meaningId": "Harga barang-barang, biaya hidup",
    "meaningEn": "Harga barang-barang, biaya hidup",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "いくつ",
    "reading": "いくつ",
    "romaji": "ikutsu",
    "meaningId": "Berapa banyak",
    "meaningEn": "Berapa banyak",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "全部で",
    "reading": "ぜんぶで",
    "romaji": "zenbude",
    "meaningId": "Keseluruhannya",
    "meaningEn": "Keseluruhannya",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "一つ",
    "reading": "ひとつ",
    "romaji": "hitotsu",
    "meaningId": "Satu Buah",
    "meaningEn": "Satu Buah",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "二つ",
    "reading": "ふたつ",
    "romaji": "futatsu",
    "meaningId": "Dua Buah",
    "meaningEn": "Dua Buah",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "三つ",
    "reading": "みっつ",
    "romaji": "mittsu",
    "meaningId": "Tiga Buah",
    "meaningEn": "Tiga Buah",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "四つ",
    "reading": "よっつ",
    "romaji": "yottsu",
    "meaningId": "Empat Buah",
    "meaningEn": "Empat Buah",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "五つ",
    "reading": "いつつ",
    "romaji": "itsutsu",
    "meaningId": "Lima Buah",
    "meaningEn": "Lima Buah",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "六つ",
    "reading": "むっつ",
    "romaji": "muttsu",
    "meaningId": "Enam Buah",
    "meaningEn": "Enam Buah",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "七つ",
    "reading": "ななつ",
    "romaji": "nanatsu",
    "meaningId": "Tujuh Buah",
    "meaningEn": "Tujuh Buah",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "八つ",
    "reading": "やっつ",
    "romaji": "yattsu",
    "meaningId": "Delapan Buah",
    "meaningEn": "Delapan Buah",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "九つ",
    "reading": "ここのつ",
    "romaji": "kokonotsu",
    "meaningId": "Sembilan Buah",
    "meaningEn": "Sembilan Buah",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "屋",
    "reading": "～や",
    "romaji": "～ya",
    "meaningId": "Toko～",
    "meaningEn": "Toko～",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "デパート",
    "reading": "デパート",
    "romaji": "depaato",
    "meaningId": "Departmen Store/Toserba",
    "meaningEn": "Departmen Store/Toserba",
    "jlpt": "N5",
    "category": "jtc_berbelanja"
  },
  {
    "word": "私",
    "reading": "わたし",
    "romaji": "watashi",
    "meaningId": "Saya",
    "meaningEn": "Saya",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "あなた",
    "reading": "あなた",
    "romaji": "anata",
    "meaningId": "Kamu",
    "meaningEn": "Kamu",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "彼",
    "reading": "かれ",
    "romaji": "kare",
    "meaningId": "Dia laki-laki",
    "meaningEn": "Dia laki-laki",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "彼女",
    "reading": "かのじょ",
    "romaji": "kanojo",
    "meaningId": "Dia perempuan",
    "meaningEn": "Dia perempuan",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "お名前",
    "reading": "おなまえ",
    "romaji": "onamae",
    "meaningId": "Nama",
    "meaningEn": "Nama",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "そうです",
    "reading": "そうです",
    "romaji": "soudesu",
    "meaningId": "Benar",
    "meaningEn": "Benar",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "違います",
    "reading": "ちがいます",
    "romaji": "chigaimasu",
    "meaningId": "Salah/Bukan",
    "meaningEn": "Salah/Bukan",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "おはようございます",
    "reading": "おはようございます",
    "romaji": "ohayou gozaimasu",
    "meaningId": "Selamat pagi",
    "meaningEn": "Selamat pagi",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "じゃ、また",
    "reading": "じゃ、また",
    "romaji": "ja,mata",
    "meaningId": "Selamat jalan",
    "meaningEn": "Selamat jalan",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "ありがとうございます",
    "reading": "ありがとうございます",
    "romaji": "arigatou gozaimasu",
    "meaningId": "Terima kasih",
    "meaningEn": "Terima kasih",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "どういたしまして",
    "reading": "どういたしまして",
    "romaji": "douitashimashite",
    "meaningId": "Sama-sama",
    "meaningEn": "Sama-sama",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "どうぞ",
    "reading": "どうぞ",
    "romaji": "douzo",
    "meaningId": "Silahkan",
    "meaningEn": "Silahkan",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "どうも",
    "reading": "どうも",
    "romaji": "doumo",
    "meaningId": "Terima kasih",
    "meaningEn": "Terima kasih",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "初めまして",
    "reading": "はじめまして",
    "romaji": "hajimemashite",
    "meaningId": "Perkenalkan",
    "meaningEn": "Perkenalkan",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "どうぞよろしく",
    "reading": "どうぞよろしく",
    "romaji": "douzo yoroshiku",
    "meaningId": "Mohon kerja samanya",
    "meaningEn": "Mohon kerja samanya",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "こちらこそ",
    "reading": "こちらこそ",
    "romaji": "kochira koso",
    "meaningId": "Saya pun begitu (sama)",
    "meaningEn": "Saya pun begitu (sama)",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "両親",
    "reading": "りょうしん",
    "romaji": "ryoushin",
    "meaningId": "Kedua orang tua（Saya）",
    "meaningEn": "Kedua orang tua（Saya）",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "兄弟",
    "reading": "きょうだい",
    "romaji": "kyoudai",
    "meaningId": "Saudara",
    "meaningEn": "Saudara",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "いる",
    "reading": "いる",
    "romaji": "iru",
    "meaningId": "Ada（Untuk makhluk hidup）",
    "meaningEn": "Ada（Untuk makhluk hidup）",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "おじいさん",
    "reading": "おじいさん",
    "romaji": "ojiisan",
    "meaningId": "Kakek",
    "meaningEn": "Kakek",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "おばあさん",
    "reading": "おばあさん",
    "romaji": "obaasan",
    "meaningId": "Nenek",
    "meaningEn": "Nenek",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "お父さん",
    "reading": "おとうさん",
    "romaji": "otousan",
    "meaningId": "Ayah",
    "meaningEn": "Ayah",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "お母さん",
    "reading": "おかあさん",
    "romaji": "okaasan",
    "meaningId": "Ibu",
    "meaningEn": "Ibu",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "ご両親",
    "reading": "ごりょうしん",
    "romaji": "goryoushin",
    "meaningId": "Kedua orang tua（Kamu）",
    "meaningEn": "Kedua orang tua（Kamu）",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "お姉さん",
    "reading": "おねえさん",
    "romaji": "oneesan",
    "meaningId": "Kakak Perempuan （Kamu）",
    "meaningEn": "Kakak Perempuan （Kamu）",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "お兄さん",
    "reading": "おにいさん",
    "romaji": "oniisan",
    "meaningId": "Kakak laki-laki",
    "meaningEn": "Kakak laki-laki",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "弟さん",
    "reading": "おとうとさん",
    "romaji": "otoutosan",
    "meaningId": "Adik laki-laki (Kamu)",
    "meaningEn": "Adik laki-laki (Kamu)",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "妹さん",
    "reading": "いもうとさん",
    "romaji": "imoutosan",
    "meaningId": "Adik perempuan (Kamu)",
    "meaningEn": "Adik perempuan (Kamu)",
    "jlpt": "N5",
    "category": "jtc_perkenalan_diri"
  },
  {
    "word": "趣味",
    "reading": "しゅみ",
    "romaji": "shumi",
    "meaningId": "Hobi",
    "meaningEn": "Hobi",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "好きな",
    "reading": "すきな",
    "romaji": "sukina",
    "meaningId": "Suka",
    "meaningEn": "Suka",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "あまり",
    "reading": "あまり",
    "romaji": "amari",
    "meaningId": "Tidak terlalu",
    "meaningEn": "Tidak terlalu",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "どちら",
    "reading": "どちら",
    "romaji": "dochira",
    "meaningId": "Yang mana",
    "meaningEn": "Yang mana",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "どちらも",
    "reading": "どちらも",
    "romaji": "dochiramo",
    "meaningId": "Yang mana pun",
    "meaningEn": "Yang mana pun",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "どっち",
    "reading": "どっち",
    "romaji": "docchi",
    "meaningId": "Yang mana",
    "meaningEn": "Yang mana",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "上手",
    "reading": "じょうずな",
    "romaji": "jouzu",
    "meaningId": "Hebat, mahir",
    "meaningEn": "Hebat, mahir",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "下手",
    "reading": "へたな",
    "romaji": "heta",
    "meaningId": "Tidah hebat, lemah",
    "meaningEn": "Tidah hebat, lemah",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "まだまだです",
    "reading": "まだまだです",
    "romaji": "mada mada desu",
    "meaningId": "Belum",
    "meaningEn": "Belum",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "生け花",
    "reading": "いけばな",
    "romaji": "ikebana",
    "meaningId": "Seni merangkai bunga",
    "meaningEn": "Seni merangkai bunga",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "作動",
    "reading": "さどう",
    "romaji": "sadou",
    "meaningId": "Upacara minum teh",
    "meaningEn": "Upacara minum teh",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "簡単",
    "reading": "かんたんな",
    "romaji": "kantan",
    "meaningId": "Mudah",
    "meaningEn": "Mudah",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "撮る",
    "reading": "とる",
    "romaji": "toru",
    "meaningId": "Mengambil",
    "meaningEn": "Mengambil",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "カメラ",
    "reading": "カメラ",
    "romaji": "kamera",
    "meaningId": "Kamera",
    "meaningEn": "Kamera",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "え",
    "reading": "え",
    "romaji": "e",
    "meaningId": "Gambar",
    "meaningEn": "Gambar",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "美術館",
    "reading": "びじゅつかん",
    "romaji": "bijutsukan",
    "meaningId": "Museum",
    "meaningEn": "Museum",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "カラオケ",
    "reading": "カラオケ",
    "romaji": "karaoke",
    "meaningId": "Karaoke",
    "meaningEn": "Karaoke",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "みんなで",
    "reading": "みんなで",
    "romaji": "minnade",
    "meaningId": "Bersama-sama",
    "meaningEn": "Bersama-sama",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "歌",
    "reading": "うた",
    "romaji": "uta",
    "meaningId": "Lagu",
    "meaningEn": "Lagu",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "歌う",
    "reading": "うたう",
    "romaji": "utau",
    "meaningId": "Bernyanyi",
    "meaningEn": "Bernyanyi",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "コンサート",
    "reading": "コンサート",
    "romaji": "konsaato",
    "meaningId": "Konser",
    "meaningEn": "Konser",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "クラシック",
    "reading": "クラシック",
    "romaji": "kurashikku",
    "meaningId": "Klasik",
    "meaningEn": "Klasik",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "ジャズ",
    "reading": "ジャズ",
    "romaji": "jyazu",
    "meaningId": "Jazz",
    "meaningEn": "Jazz",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "ポップス",
    "reading": "ポップス",
    "romaji": "poppusu",
    "meaningId": "Pop",
    "meaningEn": "Pop",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "ロック",
    "reading": "ロック",
    "romaji": "rokku",
    "meaningId": "Rock",
    "meaningEn": "Rock",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "ピアノ",
    "reading": "ピアノ",
    "romaji": "piano",
    "meaningId": "Piano",
    "meaningEn": "Piano",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "ギター",
    "reading": "ギター",
    "romaji": "gitaa",
    "meaningId": "Gitar",
    "meaningEn": "Gitar",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "弾く",
    "reading": "ひく",
    "romaji": "hiku",
    "meaningId": "Memetik/Memainkan",
    "meaningEn": "Memetik/Memainkan",
    "jlpt": "N5",
    "category": "jtc_hobi"
  },
  {
    "word": "毎朝",
    "reading": "まいあさ",
    "romaji": "maiasa",
    "meaningId": "Setiap Pagi",
    "meaningEn": "Setiap Pagi",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "毎晩",
    "reading": "まいばん",
    "romaji": "maiban",
    "meaningId": "Setiap Malam",
    "meaningEn": "Setiap Malam",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "今朝",
    "reading": "けさ",
    "romaji": "kesa",
    "meaningId": "Tadi pagi",
    "meaningEn": "Tadi pagi",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "今晩",
    "reading": "こんばん",
    "romaji": "konban",
    "meaningId": "Malam ini",
    "meaningEn": "Malam ini",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "ニュース",
    "reading": "ニュース",
    "romaji": "nyuusu",
    "meaningId": "Berita",
    "meaningEn": "Berita",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "ラジオ",
    "reading": "ラジオ",
    "romaji": "rajio",
    "meaningId": "Radio",
    "meaningEn": "Radio",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "テレビ",
    "reading": "テレビ",
    "romaji": "terebi",
    "meaningId": "TV",
    "meaningEn": "TV",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "鏡",
    "reading": "かがみ",
    "romaji": "kagami",
    "meaningId": "Cermin",
    "meaningEn": "Cermin",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "お風呂",
    "reading": "（お）ふろ",
    "romaji": "ofuro",
    "meaningId": "Mandi",
    "meaningEn": "Mandi",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "シャワー",
    "reading": "シャワー",
    "romaji": "shawaa",
    "meaningId": "Shower",
    "meaningEn": "Shower",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "浴びる",
    "reading": "あびる",
    "romaji": "abiru",
    "meaningId": "Menyiram/Mandi",
    "meaningEn": "Menyiram/Mandi",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "磨く",
    "reading": "みがく",
    "romaji": "migaku",
    "meaningId": "Menggosok",
    "meaningEn": "Menggosok",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "食べ物",
    "reading": "たべもの",
    "romaji": "tabemono",
    "meaningId": "Makanan",
    "meaningEn": "Makanan",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "朝ごはん",
    "reading": "あさごはん",
    "romaji": "asagohan",
    "meaningId": "Sarapan",
    "meaningEn": "Sarapan",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "昼ご飯",
    "reading": "ひるごはん",
    "romaji": "hirugohan",
    "meaningId": "Makan siang",
    "meaningEn": "Makan siang",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "晩ご飯",
    "reading": "ばんごはん",
    "romaji": "bangohan",
    "meaningId": "Makan malam",
    "meaningEn": "Makan malam",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "沢山",
    "reading": "たくさん",
    "romaji": "takusan",
    "meaningId": "Banyak",
    "meaningEn": "Banyak",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "スーパー",
    "reading": "スーパー",
    "romaji": "suupaa",
    "meaningId": "Supermarket",
    "meaningEn": "Supermarket",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "牛肉",
    "reading": "ぎゅうにく",
    "romaji": "gyuuniku",
    "meaningId": "Daging sapi",
    "meaningEn": "Daging sapi",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "豚肉",
    "reading": "ぶたにく",
    "romaji": "butaniku",
    "meaningId": "Daging Babi",
    "meaningEn": "Daging Babi",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "鶏肉",
    "reading": "とりにく",
    "romaji": "toriniku",
    "meaningId": "Daging Ayam",
    "meaningEn": "Daging Ayam",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "バナナ",
    "reading": "バナナ",
    "romaji": "banana",
    "meaningId": "Pisang",
    "meaningEn": "Pisang",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "リンゴ",
    "reading": "りんご",
    "romaji": "ringo",
    "meaningId": "Apel",
    "meaningEn": "Apel",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "レモン",
    "reading": "レモン",
    "romaji": "remon",
    "meaningId": "Lemon",
    "meaningEn": "Lemon",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "みかん",
    "reading": "みかん",
    "romaji": "mikan",
    "meaningId": "Jeruk",
    "meaningEn": "Jeruk",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "お菓子",
    "reading": "（お）かし",
    "romaji": "okashi",
    "meaningId": "Cemilan, kue",
    "meaningEn": "Cemilan, kue",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "チョコレート",
    "reading": "チョコレート",
    "romaji": "chokoreeto",
    "meaningId": "Cokelat",
    "meaningEn": "Cokelat",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "飲み物",
    "reading": "のみもの",
    "romaji": "nomimono",
    "meaningId": "Minuman",
    "meaningEn": "Minuman",
    "jlpt": "N5",
    "category": "jtc_aktivitas_makan"
  },
  {
    "word": "町",
    "reading": "まち",
    "romaji": "machi",
    "meaningId": "Kota",
    "meaningEn": "Kota",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "東京",
    "reading": "とうきょう",
    "romaji": "toukyou",
    "meaningId": "Tokyo",
    "meaningEn": "Tokyo",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "成田",
    "reading": "なりた",
    "romaji": "narita",
    "meaningId": "Narita",
    "meaningEn": "Narita",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "上野",
    "reading": "うえの",
    "romaji": "ueno",
    "meaningId": "Ueno",
    "meaningEn": "Ueno",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "浅草",
    "reading": "あさくさ",
    "romaji": "asakusa",
    "meaningId": "Asakusa",
    "meaningEn": "Asakusa",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "新宿",
    "reading": "しんじゅく",
    "romaji": "shinjuku",
    "meaningId": "Shinjuku",
    "meaningEn": "Shinjuku",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "秋葉原",
    "reading": "あきはばら",
    "romaji": "akihabara",
    "meaningId": "Akihabara",
    "meaningEn": "Akihabara",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "渋谷",
    "reading": "しぶや",
    "romaji": "shibuya",
    "meaningId": "Shibuya",
    "meaningEn": "Shibuya",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "銀座",
    "reading": "ぎんざ",
    "romaji": "ginza",
    "meaningId": "Ginza",
    "meaningEn": "Ginza",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "羽田",
    "reading": "はねだ",
    "romaji": "haneda",
    "meaningId": "Haneda",
    "meaningEn": "Haneda",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "横浜",
    "reading": "よこはま",
    "romaji": "yokohama",
    "meaningId": "Yokohama",
    "meaningEn": "Yokohama",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "鎌倉",
    "reading": "かまくら",
    "romaji": "kamakura",
    "meaningId": "Kamakura",
    "meaningEn": "Kamakura",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "北海道",
    "reading": "ほっかいどう",
    "romaji": "hokkaidou",
    "meaningId": "Hokkaido",
    "meaningEn": "Hokkaido",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "奈良",
    "reading": "なら",
    "romaji": "nara",
    "meaningId": "Nara",
    "meaningEn": "Nara",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "札幌",
    "reading": "さっぽろ",
    "romaji": "sapporo",
    "meaningId": "Sapporo",
    "meaningEn": "Sapporo",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "大阪",
    "reading": "おおさか",
    "romaji": "oosaka",
    "meaningId": "Osaka",
    "meaningEn": "Osaka",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "仙台",
    "reading": "せんだい",
    "romaji": "sendai",
    "meaningId": "Sendai",
    "meaningEn": "Sendai",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "神戸",
    "reading": "こうべ",
    "romaji": "koube",
    "meaningId": "Kobe",
    "meaningEn": "Kobe",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "日光",
    "reading": "にっこう",
    "romaji": "nikkou",
    "meaningId": "Nikko",
    "meaningEn": "Nikko",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "広島",
    "reading": "ひろしま",
    "romaji": "hiroshima",
    "meaningId": "Hiroshima",
    "meaningEn": "Hiroshima",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "富士山",
    "reading": "ふじさん",
    "romaji": "fujisan",
    "meaningId": "Gunung Fuji",
    "meaningEn": "Gunung Fuji",
    "jlpt": "N5",
    "category": "jtc_kota"
  },
  {
    "word": "仕様書",
    "reading": "しようしょ",
    "romaji": "shiyousho",
    "meaningId": "dokumen spesifikasi sistem",
    "meaningEn": "specification document / spec sheet",
    "jlpt": "N3",
    "category": "it_tech"
  },
  {
    "word": "要件定義",
    "reading": "ようけんていぎ",
    "romaji": "youken teigi",
    "meaningId": "definisi kebutuhan pengguna / analisis requirement",
    "meaningEn": "requirements definition / analysis",
    "jlpt": "N2",
    "category": "it_tech"
  },
  {
    "word": "設計書",
    "reading": "せっけいしょ",
    "romaji": "sekkeisho",
    "meaningId": "dokumen desain / rancangan arsitektur software",
    "meaningEn": "design document / architecture sheet",
    "jlpt": "N3",
    "category": "it_tech"
  },
  {
    "word": "実装",
    "reading": "じっそう",
    "romaji": "jissou",
    "meaningId": "implementasi fitur / pengkodean (coding)",
    "meaningEn": "implementation / coding",
    "jlpt": "N3",
    "category": "it_tech"
  },
  {
    "word": "開発",
    "reading": "かいはつ",
    "romaji": "kaihatsu",
    "meaningId": "pengembangan software / aplikasi",
    "meaningEn": "development / engineering",
    "jlpt": "N3",
    "category": "it_tech"
  },
  {
    "word": "不具合",
    "reading": "ふぐあい",
    "romaji": "fuguai",
    "meaningId": "bug / kecacatan sistem / kerusakan fungsi",
    "meaningEn": "bug / defect / glitch",
    "jlpt": "N3",
    "category": "it_tech"
  },
  {
    "word": "修正",
    "reading": "しゅうせい",
    "romaji": "shuusei",
    "meaningId": "perbaikan / revisi kode",
    "meaningEn": "bugfix / modification",
    "jlpt": "N3",
    "category": "it_tech"
  },
  {
    "word": "デプロイ",
    "reading": "デプロイ",
    "romaji": "depuroi",
    "meaningId": "deploy / meluncurkan aplikasi ke server",
    "meaningEn": "deployment / deploy",
    "jlpt": "N3",
    "category": "it_tech"
  },
  {
    "word": "本番環境",
    "reading": "ほんばんかんきょう",
    "romaji": "honban kankyou",
    "meaningId": "lingkungan production / live environment",
    "meaningEn": "production environment",
    "jlpt": "N2",
    "category": "it_tech"
  },
  {
    "word": "開発環境",
    "reading": "かいはつかんきょう",
    "romaji": "kaihatsu kankyou",
    "meaningId": "lingkungan development / lokal",
    "meaningEn": "development environment (dev)",
    "jlpt": "N3",
    "category": "it_tech"
  },
  {
    "word": "単体テスト",
    "reading": "たんたいてすと",
    "romaji": "tantai tesuto",
    "meaningId": "unit test / pengujian modul tunggal",
    "meaningEn": "unit test",
    "jlpt": "N3",
    "category": "it_tech"
  },
  {
    "word": "結合テスト",
    "reading": "けつごうてすと",
    "romaji": "ketsugou tesuto",
    "meaningId": "integration test / pengujian integrasi antar modul",
    "meaningEn": "integration test",
    "jlpt": "N2",
    "category": "it_tech"
  },
  {
    "word": "納期",
    "reading": "のうき",
    "romaji": "nouki",
    "meaningId": "tenggat waktu pengiriman / deadline proyek",
    "meaningEn": "delivery deadline / release date",
    "jlpt": "N3",
    "category": "it_tech"
  },
  {
    "word": "進捗",
    "reading": "しんちょく",
    "romaji": "shinchoku",
    "meaningId": "progres / kemajuan pekerjaan",
    "meaningEn": "progress / status update",
    "jlpt": "N3",
    "category": "it_tech"
  },
  {
    "word": "障害対応",
    "reading": "しょうがいたいおう",
    "romaji": "shougai taiou",
    "meaningId": "penanganan insiden / troubleshooting gangguan server",
    "meaningEn": "incident response / troubleshooting",
    "jlpt": "N2",
    "category": "it_tech"
  },
  {
    "word": "脆弱性",
    "reading": "ぜいじゃくせい",
    "romaji": "zeijakusei",
    "meaningId": "kerentanan keamanan sistem (vulnerability)",
    "meaningEn": "vulnerability / security flaw",
    "jlpt": "N1",
    "category": "it_tech"
  },
  {
    "word": "権限",
    "reading": "けんげん",
    "romaji": "kengen",
    "meaningId": "hak akses / wewenang otorisasi pengguna",
    "meaningEn": "permission / authority / privileges",
    "jlpt": "N2",
    "category": "it_tech"
  },
  {
    "word": "画面遷移",
    "reading": "がめんせんい",
    "romaji": "gamen sen'i",
    "meaningId": "transisi layar / perpindahan halaman antarmuka",
    "meaningEn": "screen transition / routing",
    "jlpt": "N2",
    "category": "it_tech"
  },
  {
    "word": "データベース",
    "reading": "データベース",
    "romaji": "de-tabe-su",
    "meaningId": "database / basis data",
    "meaningEn": "database",
    "jlpt": "N4",
    "category": "it_tech"
  },
  {
    "word": "コードレビュー",
    "reading": "コードレビュー",
    "romaji": "ko-do rebyu-",
    "meaningId": "code review / peninjauan kode rekan kerja",
    "meaningEn": "code review",
    "jlpt": "N3",
    "category": "it_tech"
  },
  {
    "word": "負荷分散",
    "reading": "ふかぶんさん",
    "romaji": "fuka bunsan",
    "meaningId": "load balancing / pembagian beban trafik server",
    "meaningEn": "load balancing",
    "jlpt": "N1",
    "category": "it_tech"
  },
  {
    "word": "冗長化",
    "reading": "じょうちょうか",
    "romaji": "jouchouka",
    "meaningId": "redundansi sistem / sistem cadangan siaga",
    "meaningEn": "redundancy / high availability",
    "jlpt": "N1",
    "category": "it_tech"
  },
  {
    "word": "移行",
    "reading": "いこう",
    "romaji": "ikou",
    "meaningId": "migrasi data atau sistem",
    "meaningEn": "migration / transition",
    "jlpt": "N2",
    "category": "it_tech"
  },
  {
    "word": "認証",
    "reading": "にんしょう",
    "romaji": "ninshou",
    "meaningId": "autentikasi / verifikasi identitas pengguna",
    "meaningEn": "authentication",
    "jlpt": "N2",
    "category": "it_tech"
  },
  {
    "word": "保守",
    "reading": "ほしゅ",
    "romaji": "hoshu",
    "meaningId": "pemeliharaan / maintenance sistem berkala",
    "meaningEn": "maintenance",
    "jlpt": "N2",
    "category": "it_tech"
  },
  {
    "word": "志望動機",
    "reading": "しぼうどうき",
    "romaji": "shibou douki",
    "meaningId": "motivasi melamar pekerjaan (alasan melamar)",
    "meaningEn": "motivation for applying / reason for application",
    "jlpt": "N2",
    "category": "mensetsu"
  },
  {
    "word": "自己PR",
    "reading": "じこピーアール",
    "romaji": "jiko pi-a-ru",
    "meaningId": "promosi diri / memaparkan keunggulan diri",
    "meaningEn": "self-promotion / pitching oneself",
    "jlpt": "N3",
    "category": "mensetsu"
  },
  {
    "word": "職務経歴書",
    "reading": "しょくむけいれきしょ",
    "romaji": "shokumu keirekisho",
    "meaningId": "riwayat pengalaman kerja (CV profesional)",
    "meaningEn": "work experience resume / CV",
    "jlpt": "N2",
    "category": "mensetsu"
  },
  {
    "word": "長所",
    "reading": "ちょうしょ",
    "romaji": "chousho",
    "meaningId": "kelebihan / keunggulan pribadi",
    "meaningEn": "strong point / merit",
    "jlpt": "N3",
    "category": "mensetsu"
  },
  {
    "word": "短所",
    "reading": "たんしょ",
    "romaji": "tansho",
    "meaningId": "kelemahan / kekurangan diri",
    "meaningEn": "weak point / flaw",
    "jlpt": "N3",
    "category": "mensetsu"
  },
  {
    "word": "御社",
    "reading": "おんしゃ",
    "romaji": "onsha",
    "meaningId": "perusahaan Bapak/Ibu (ragam lisan sopan)",
    "meaningEn": "your company (spoken Keigo honorific)",
    "jlpt": "N3",
    "category": "mensetsu"
  },
  {
    "word": "弊社",
    "reading": "へいしゃ",
    "romaji": "heisha",
    "meaningId": "perusahaan kami (ragam rendah hati)",
    "meaningEn": "our company (humble Kenjougo)",
    "jlpt": "N3",
    "category": "business"
  },
  {
    "word": "承知いたしました",
    "reading": "しょうちいたしました",
    "romaji": "shouchi itashimashita",
    "meaningId": "baik, saya mengerti / dipahami (sopan)",
    "meaningEn": "understood / acknowledged (humble)",
    "jlpt": "N3",
    "category": "business"
  },
  {
    "word": "失礼いたします",
    "reading": "しつれいいたします",
    "romaji": "shitsurei itashimasu",
    "meaningId": "permisi (saat masuk/keluar ruangan wawancara)",
    "meaningEn": "excuse me / goodbye (formal)",
    "jlpt": "N4",
    "category": "mensetsu"
  },
  {
    "word": "ご査収ください",
    "reading": "ごさしゅうください",
    "romaji": "gosashuu kudasai",
    "meaningId": "harap periksa lampiran berkas ini (keigo email)",
    "meaningEn": "please examine and accept (formal email)",
    "jlpt": "N2",
    "category": "business"
  },
  {
    "word": "お世話になっております",
    "reading": "おせわになっております",
    "romaji": "osewa ni natte orimasu",
    "meaningId": "terima kasih atas kerja samanya (salam pembuka email)",
    "meaningEn": "thank you for your continuous support",
    "jlpt": "N3",
    "category": "business"
  },
  {
    "word": "恐縮ですが",
    "reading": "きょうしゅくですが",
    "romaji": "kyoushuku desu ga",
    "meaningId": "mohon maaf merepotkan, namun... (pembuka santun)",
    "meaningEn": "I am terribly sorry to bother you, but...",
    "jlpt": "N2",
    "category": "business"
  }
];
