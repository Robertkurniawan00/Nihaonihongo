import { MOCK_QUESTIONS, type MockQuestion } from "./curriculumData.ts";
import { GRAMMAR_MODULES, type GrammarModuleItem } from "./authenticModules.ts";
import {
  ENRICHED_GRAMMAR_MODULES,
  ENRICHED_MOCK_QUESTIONS,
} from "./enrichedQuestionBank.ts";

export const EXPANDED_MOCK_QUESTIONS: MockQuestion[] = [
  {
    "id": "jlpt-ex-n5-1",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "毎朝、公園を＿＿散歩＿＿します。",
    "q": "毎朝、公園を＿＿散歩＿＿します。\n「散歩」の読み方はどれですか。(Pilih cara baca kanji yang tepat)",
    "qEn": "毎朝、公園を＿＿散歩＿＿します。\n「散歩」の読み方はどれですか。(Select the correct Kanji reading)",
    "options": [
      "ざんぽ",
      "ざんぼ",
      "さんぽ",
      "さんぼ"
    ],
    "optionsEn": [
      "ざんぽ",
      "ざんぼ",
      "さんぽ",
      "さんぼ"
    ],
    "correct": 2,
    "explanation": "Pembahasan: 散歩 (さんぽ) = jalan-jalan santai. Kanji 散 (san) + 歩 (po).",
    "explanationEn": "Explanation: 散歩 (さんぽ) = stroll / walk. Kanji 散 (san) + 歩 (po)."
  },
  {
    "id": "jlpt-ex-n5-2",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "きょうは＿＿天気＿＿がいいですね。",
    "q": "きょうは＿＿天気＿＿がいいですね。\n「天気」の読み方はどれですか。",
    "qEn": "きょうは＿＿天気＿＿がいいですね。\n「天気」の読み方はどれですか。(Select the correct reading)",
    "options": [
      "てんき",
      "てんぎ",
      "げんき",
      "でんき"
    ],
    "optionsEn": [
      "てんき",
      "てんぎ",
      "げんき",
      "でんき"
    ],
    "correct": 0,
    "explanation": "Pembahasan: 天気 (てんき) = cuaca. Hati-hati jangan tertukar dengan 電気 (denki = listrik) atau 元気 (genki = sehat).",
    "explanationEn": "Explanation: 天気 (てんき) = weather. Do not confuse with 電気 (denki = electricity) or 元気 (genki = energetic)."
  },
  {
    "id": "jlpt-ex-n5-3",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "図書館で＿＿本＿＿を借りました。",
    "q": "図書館で＿＿本＿＿を借りました。\n「本」の読み方はどれですか。",
    "qEn": "図書館で＿＿本＿＿を借りました。\n「本」の読み方はどれですか。(Select the correct reading)",
    "options": [
      "ぽん",
      "ほんご",
      "ぼん",
      "ほん"
    ],
    "optionsEn": [
      "ぽん",
      "ほんご",
      "ぼん",
      "ほん"
    ],
    "correct": 3,
    "explanation": "Pembahasan: 本 (ほん) = buku.",
    "explanationEn": "Explanation: 本 (ほん) = book."
  },
  {
    "id": "jlpt-ex-n5-4",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "来週の＿＿水曜日＿＿にテストがあります。",
    "q": "来週の＿＿水曜日＿＿にテストがあります。\n「水曜日」の読み方はどれですか。",
    "qEn": "来週の＿＿水曜日＿＿にテストがあります。\n「水曜日」の読み方はどれですか。(Select the correct reading)",
    "options": [
      "すいようび",
      "かようび",
      "もくようび",
      "きんようび"
    ],
    "optionsEn": [
      "すいようび",
      "かようび",
      "もくようび",
      "きんようび"
    ],
    "correct": 0,
    "explanation": "Pembahasan: 水曜日 (すいようび) = hari Rabu (Kanji 水 = air).",
    "explanationEn": "Explanation: 水曜日 (すいようび) = Wednesday (水 = water)."
  },
  {
    "id": "jlpt-ex-n5-5",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "駅の＿＿南口＿＿で待っています。",
    "q": "駅の＿＿南口＿＿で待っています。\n「南口」の読み方はどれですか。",
    "qEn": "駅の＿＿南口＿＿で待っています。\n「南口」の読み方はどれですか。(Select the correct reading)",
    "options": [
      "きたぐち",
      "にしぐち",
      "みなみぐち",
      "ひがしぐち"
    ],
    "optionsEn": [
      "きたぐち",
      "にしぐち",
      "みなみぐち",
      "ひがしぐち"
    ],
    "correct": 2,
    "explanation": "Pembahasan: 南口 (みなみぐち) = pintu gerbang selatan. 南 (みなみ = selatan), 口 (ぐち = pintu masuk/keluar).",
    "explanationEn": "Explanation: 南口 (みなみぐち) = south exit. 南 (minami = south) + 口 (guchi = entrance/exit)."
  },
  {
    "id": "jlpt-ex-n5-6",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "毎晩、日本語を＿＿べんきょう＿＿します。",
    "q": "毎晩、日本語を＿＿べんきょう＿＿します。\n「べんきょう」の漢字はどれですか。(Pilih penulisan kanji yang tepat)",
    "qEn": "毎晩、日本語を＿＿べんきょう＿＿します。\n「べんきょう」の漢字はどれですか。(Select the correct Kanji)",
    "options": [
      "勉強",
      "便強",
      "勉協",
      "勉教"
    ],
    "optionsEn": [
      "勉強",
      "便強",
      "勉協",
      "勉教"
    ],
    "correct": 0,
    "explanation": "Pembahasan: 勉強 (べんきょう) = belajar. Kanji 勉 (usaha keras) + 強 (kuat).",
    "explanationEn": "Explanation: 勉強 (べんきょう) = study. Kanji 勉 (effort) + 強 (strong)."
  },
  {
    "id": "jlpt-ex-n5-7",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "あした、友達と映画を＿＿みます＿＿。",
    "q": "あした、友達と映画を＿＿みます＿＿。\n「みます」の漢字はどれですか。",
    "qEn": "あした、友達と映画を＿＿みます＿＿。\n「みます」の漢字はどれですか。(Select the correct Kanji)",
    "options": [
      "読みます",
      "書きます",
      "聞きます",
      "見ます"
    ],
    "optionsEn": [
      "読みます",
      "書きます",
      "聞きます",
      "見ます"
    ],
    "correct": 3,
    "explanation": "Pembahasan: 見ます (みます) = melihat/menonton. 聞きます (mendengar), 読みます (membaca), 書きます (menulis).",
    "explanationEn": "Explanation: 見ます (みます) = watch/see. 聞きます (listen), 読みます (read), 書きます (write)."
  },
  {
    "id": "jlpt-ex-n5-8",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "あには＿＿かいしゃいん＿＿です。",
    "q": "あには＿＿かいしゃいん＿＿です。\n「かいしゃいん」の漢字はどれですか。",
    "qEn": "あには＿＿かいしゃいん＿＿です。\n「かいしゃいん」の漢字はどれですか。(Select the correct Kanji)",
    "options": [
      "会社員",
      "会員社",
      "社会員",
      "会社人"
    ],
    "optionsEn": [
      "会社員",
      "会員社",
      "社会員",
      "会社人"
    ],
    "correct": 0,
    "explanation": "Pembahasan: 会社員 (かいしゃいん) = karyawan perusahaan. 会社 (perusahaan) + 員 (anggota/staf).",
    "explanationEn": "Explanation: 会社員 (かいしゃいん) = company employee. 会社 (company) + 員 (staff/member)."
  },
  {
    "id": "jlpt-ex-n5-9",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "あしたは テストが ありますから、きょうは しっかり ( 　 ) します。",
    "q": "あしたは テストが ありますから、きょうは しっかり ( 　 ) します。\n( 　 ) に入る最もよいものはどれですか。(Pilih kata yang paling sesuai konteks)",
    "qEn": "あしたは テストが ありますから、きょうは しっかり ( 　 ) します。\n(Choose the word that best fits the blank)",
    "options": [
      "散歩",
      "旅行",
      "勉強",
      "買い物"
    ],
    "optionsEn": [
      "散歩",
      "旅行",
      "勉強",
      "買い物"
    ],
    "correct": 2,
    "explanation": "Pembahasan: Konteks kalimat 'karena besok ada ujian', maka aktivitas yang logis adalah 勉強 (belajar).",
    "explanationEn": "Explanation: Because there is a test tomorrow, studying (勉強) is the logical choice."
  },
  {
    "id": "jlpt-ex-n5-10",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "部屋が 暗いですね。( 　 ) を つけてください。",
    "q": "部屋が 暗いですね。( 　 ) を つけてください。\n( 　 ) に入る最もよいものはどれですか。",
    "qEn": "部屋が 暗いですね。( 　 ) を つけてください。\n(Choose the word that best fits the blank)",
    "options": [
      "エアコン",
      "カーテン",
      "電気",
      "テレビ"
    ],
    "optionsEn": [
      "エアコン",
      "カーテン",
      "電気",
      "テレビ"
    ],
    "correct": 2,
    "explanation": "Pembahasan: 'Kamar gelap ya, tolong nyalakan ( )'. Yang dinyalakan saat gelap adalah lampu/listrik: 電気 (でんき).",
    "explanationEn": "Explanation: 'The room is dark, please turn on the ( ).' You turn on the lights: 電気 (でんき)."
  },
  {
    "id": "jlpt-ex-n5-11",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "お腹が すきましたね。レストランへ ( 　 ) を 食べに行きましょう。",
    "q": "お腹が すきましたね。レストランへ ( 　 ) を 食べに行きましょう。\n( 　 ) に入る最もよいものはどれですか。",
    "qEn": "お腹が すきましたね。レストランへ ( 　 ) を 食べに行きましょう。\n(Choose the word that best fits the blank)",
    "options": [
      "お茶",
      "水",
      "薬",
      "ご飯"
    ],
    "optionsEn": [
      "お茶",
      "水",
      "薬",
      "ご飯"
    ],
    "correct": 3,
    "explanation": "Pembahasan: 'Perut lapar, mari pergi ke restoran makan ( )'. Jawaban tepat: ご飯 (gohan = nasi/makanan).",
    "explanationEn": "Explanation: 'I'm hungry, let's go eat ( ) at a restaurant.' Answer: ご飯 (gohan = meal/rice)."
  },
  {
    "id": "jlpt-ex-n5-12",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "のどが かわきましたから、冷たい ( 　 ) が 飲みたいです。",
    "q": "のどが かわきましたから、冷たい ( 　 ) が 飲みたいです。\n( 　 ) に入る最もよいものはどれですか。",
    "qEn": "のどが かわきましたから、冷たい ( 　 ) が 飲みたいです。\n(Choose the word that best fits the blank)",
    "options": [
      "水",
      "パン",
      "りんご",
      "魚"
    ],
    "optionsEn": [
      "水",
      "パン",
      "りんご",
      "魚"
    ],
    "correct": 0,
    "explanation": "Pembahasan: のどがかわく = haus. Minuman dingin yang diminum adalah 水 (mizu = air).",
    "explanationEn": "Explanation: のどがかわく = thirsty. Cold drink consumed: 水 (mizu = water)."
  },
  {
    "id": "jlpt-ex-n5-13",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "昨日、友達に電話をかけました。",
    "q": "昨日、友達に電話をかけました。\n下線部のだいたい同じ意味の文はどれですか。(Pilih kalimat dengan makna serupa)",
    "qEn": "昨日、友達に電話をかけました。\n下線部のだいたい同じ意味の文はどれですか。(Choose the closest meaning)",
    "options": [
      "昨日、友達に手紙を書きました。",
      "昨日、友達からメールをもらいました。",
      "昨日、友達と電話で話しました。",
      "昨日、友達の家へ遊びに行きました。"
    ],
    "optionsEn": [
      "昨日、友達に手紙を書きました。",
      "昨日、友達からメールをもらいました。",
      "昨日、友達と電話で話しました。",
      "昨日、友達の家へ遊びに行きました。"
    ],
    "correct": 2,
    "explanation": "Pembahasan: 電話をかける (menelepon) memiliki makna serupa dengan 電話で話す (berbicara di telepon).",
    "explanationEn": "Explanation: 電話をかける (make a phone call) matches 電話で話す (talk on the phone)."
  },
  {
    "id": "jlpt-ex-n5-14",
    "program": "JLPT",
    "level": "N5",
    "section": "moji_goi",
    "speakText": "私は毎朝新聞に目を通します。",
    "q": "私は毎朝新聞に目を通します。\n下線部のだいたい同じ意味の文はどれですか。",
    "qEn": "私は毎朝新聞に目を通します。\n下線部のだいたい同じ意味の文はどれですか。(Choose the closest meaning)",
    "options": [
      "私は毎朝新聞を捨てます。",
      "私は毎朝新聞を配ります。",
      "私は毎朝新聞を読みます。",
      "私は毎朝新聞を買います。"
    ],
    "optionsEn": [
      "私は毎朝新聞を捨てます。",
      "私は毎朝新聞を配ります。",
      "私は毎朝新聞を読みます。",
      "私は毎朝新聞を買います。"
    ],
    "correct": 2,
    "explanation": "Pembahasan: 目を通す (melihat sekilas/membaca) sepadan maknanya dengan 読む (membaca).",
    "explanationEn": "Explanation: 目を通す (skim/read through) matches 読む (read)."
  },
  {
    "id": "jlpt-ex-n5-15",
    "program": "JLPT",
    "level": "N5",
    "section": "bunpo",
    "speakText": "わたしは 毎朝 7時 ( 　 ) 起きます。",
    "q": "わたしは 毎朝 7時 ( 　 ) 起きます。\n( 　 ) に入る助詞はどれですか。(Pilih partikel yang tepat)",
    "qEn": "わたしは 毎朝 7時 ( 　 ) 起きます。\n(Choose the correct particle)",
    "options": [
      "を",
      "へ",
      "で",
      "に"
    ],
    "optionsEn": [
      "を",
      "へ",
      "で",
      "に"
    ],
    "correct": 3,
    "explanation": "Pembahasan: Partikel に digunakan untuk menunjukkan waktu pasti terjadinya kegiatan (jam 7: 7時に).",
    "explanationEn": "Explanation: Particle に marks the specific time an action occurs (7時に = at 7 o'clock)."
  },
  {
    "id": "jlpt-ex-n5-16",
    "program": "JLPT",
    "level": "N5",
    "section": "bunpo",
    "speakText": "バス ( 　 ) 学校へ 行きます。",
    "q": "バス ( 　 ) 学校へ 行きます。\n( 　 ) に入る助詞はどれですか。",
    "qEn": "バス ( 　 ) 学校へ 行きます。\n(Choose the correct particle)",
    "options": [
      "で",
      "に",
      "を",
      "が"
    ],
    "optionsEn": [
      "で",
      "に",
      "を",
      "が"
    ],
    "correct": 0,
    "explanation": "Pembahasan: Partikel で digunakan untuk menyatakan sarana transportasi (naik bus = バスで).",
    "explanationEn": "Explanation: Particle で indicates the means of transportation (バスで = by bus)."
  },
  {
    "id": "jlpt-ex-n5-17",
    "program": "JLPT",
    "level": "N5",
    "section": "bunpo",
    "speakText": "きのう、スーパーで りんご ( 　 ) みかんを 買いました。",
    "q": "きのう、スーパーで りんご ( 　 ) みかんを 買いました。\n( 　 ) に入る助詞はどれですか。",
    "qEn": "きのう、スーパーで りんご ( 　 ) みかんを 買いました。\n(Choose the correct particle)",
    "options": [
      "や",
      "と",
      "か",
      "の"
    ],
    "optionsEn": [
      "や",
      "と",
      "か",
      "の"
    ],
    "correct": 1,
    "explanation": "Pembahasan: Partikel と menyambungkan kata benda secara tuntas ('apel dan jeruk').",
    "explanationEn": "Explanation: Particle と connects an exhaustive list of nouns ('apples and tangerines')."
  },
  {
    "id": "jlpt-ex-n5-18",
    "program": "JLPT",
    "level": "N5",
    "section": "bunpo",
    "speakText": "この部屋で たばこを 吸わ ( 　 ) ください。",
    "q": "この部屋で たばこを 吸わ ( 　 ) ください。\n( 　 ) に入る正しい形はどれですか。",
    "qEn": "この部屋で たばこを 吸わ ( 　 ) ください。\n(Choose the correct form)",
    "options": [
      "ない",
      "ずに",
      "ないで",
      "なくて"
    ],
    "optionsEn": [
      "ない",
      "ずに",
      "ないで",
      "なくて"
    ],
    "correct": 2,
    "explanation": "Pembahasan: Pola larangan sopan: [Kata Kerja Bentuk-Nai + でください] = 吸わないでください (Tolong jangan merokok).",
    "explanationEn": "Explanation: Polite prohibition pattern: [Verb Nai-form + でください] = 吸わないでください (Please do not smoke)."
  },
  {
    "id": "jlpt-ex-n5-19",
    "program": "JLPT",
    "level": "N5",
    "section": "bunpo",
    "speakText": "日本料理の なかで、すし ( 　 ) いちばん 好きです。",
    "q": "日本料理の なかで、すし ( 　 ) いちばん 好きです。\n( 　 ) に入る助詞はどれですか。",
    "qEn": "日本料理の なかで、すし ( 　 ) いちばん 好きです。\n(Choose the correct particle)",
    "options": [
      "を",
      "に",
      "は",
      "が"
    ],
    "optionsEn": [
      "を",
      "に",
      "は",
      "が"
    ],
    "correct": 3,
    "explanation": "Pembahasan: Dalam pola perbandingan [~の中で ~がいちばん], subjek pilihan menggunakan partikel が.",
    "explanationEn": "Explanation: In superlative pattern [~の中で ~がいちばん], the preferred item takes が."
  },
  {
    "id": "jlpt-ex-n5-20",
    "program": "JLPT",
    "level": "N5",
    "section": "bunpo",
    "speakText": "日曜日は 部屋を ( 　 )、洗濯をしたりしました。",
    "q": "日曜日は 部屋を ( 　 )、洗濯をしたりしました。\n( 　 ) に入る正しい形はどれですか。",
    "qEn": "日曜日は 部屋を ( 　 )、洗濯をしたりしました。\n(Choose the correct form)",
    "options": [
      "掃除したり",
      "掃除して",
      "掃除する",
      "掃除した"
    ],
    "optionsEn": [
      "掃除したり",
      "掃除して",
      "掃除する",
      "掃除した"
    ],
    "correct": 0,
    "explanation": "Pembahasan: Pola enumerasi tindakan: [~たり ~たりします] = 掃除したり、洗濯をしたりしました.",
    "explanationEn": "Explanation: Action listing pattern [~たり ~たりします] = 掃除したり、洗濯をしたりしました."
  },
  {
    "id": "jlpt-ex-n5-21",
    "program": "JLPT",
    "level": "N5",
    "section": "bunpo",
    "speakText": "きのう ＿＿ ＿＿ ★ ＿＿ 買いました。\n1: 本屋で　2: 面白い　3: 辞書を　4: 新しい",
    "q": "きのう ＿＿ ＿＿ ★ ＿＿ 買いました。\n1: 本屋で　2: 面白い　3: 辞書を　4: 新しい\n★に入る番号はどれですか？(Pilih nomor kata yang tepat pada posisi bintang ★)",
    "qEn": "きのう ＿＿ ＿＿ ★ ＿＿ 買いました。\n1: 本屋で　2: 面白い　3: 辞書を　4: 新しい\n★に入る番号はどれですか？(Select the item in position ★)",
    "options": [
      "1: 本屋で",
      "4: 新しい",
      "3: 辞書を",
      "2: 面白い"
    ],
    "optionsEn": [
      "1: 本屋で",
      "4: 新しい",
      "3: 辞書を",
      "2: 面白い"
    ],
    "correct": 1,
    "explanation": "Pembahasan Urutan Bintang: Susunan kalimat lengkap: きのう [1: 本屋で] [2: 面白い] [★ 4: 新しい] [3: 辞書を] 買いました。(Kemarin di toko buku saya membeli kamus baru yang menarik). Bintang berada pada urutan ke-3, yaitu nomor 4 (新しい).",
    "explanationEn": "Explanation (Star Order): Complete order is きのう [1: 本屋で] [2: 面白い] [★ 4: 新しい] [3: 辞書を] 買いました. Position ★ is 4 (新しい)."
  },
  {
    "id": "jlpt-ex-n5-22",
    "program": "JLPT",
    "level": "N5",
    "section": "bunpo",
    "speakText": "わたしは ＿＿ ＿＿ ★ ＿＿ 行きます。\n1: 友達と　2: 自転車で　3: 駅へ　4: いっしょに",
    "q": "わたしは ＿＿ ＿＿ ★ ＿＿ 行きます。\n1: 友達と　2: 自転車で　3: 駅へ　4: いっしょに\n★に入る番号はどれですか？",
    "qEn": "わたしは ＿＿ ＿＿ ★ ＿＿ 行きます。\n1: 友達と　2: 自転車で　3: 駅へ　4: いっしょに\n★に入る番号はどれですか？(Select the item in position ★)",
    "options": [
      "4: いっしょに",
      "3: 駅へ",
      "2: 自転車で",
      "1: 友達と"
    ],
    "optionsEn": [
      "4: いっしょに",
      "3: 駅へ",
      "2: 自転車で",
      "1: 友達と"
    ],
    "correct": 2,
    "explanation": "Pembahasan Susunan: わたしは [1: 友達と] [4: いっしょに] [★ 2: 自転車で] [3: 駅へ] 行きます。Posisi bintang adalah nomor 2 (自転車で).",
    "explanationEn": "Explanation: わたしは [1: 友達と] [4: いっしょに] [★ 2: 自転車で] [3: 駅へ] 行きます. Position ★ is 2 (自転車で)."
  },
  {
    "id": "jlpt-ex-n5-23",
    "program": "JLPT",
    "level": "N5",
    "section": "bunpo",
    "speakText": "机の ＿＿ ＿＿ ★ ＿＿ あります。\n1: 箱の　2: ペンが　3: 上に　4: 中に",
    "q": "机の ＿＿ ＿＿ ★ ＿＿ あります。\n1: 箱の　2: ペンが　3: 上に　4: 中に\n★に入る番号はどれですか？",
    "qEn": "机の ＿＿ ＿＿ ★ ＿＿ あります。\n1: 箱の　2: ペンが　3: 上に　4: 中に\n★に入る番号はどれですか？(Select the item in position ★)",
    "options": [
      "1: 箱の",
      "2: ペンが",
      "3: 上に",
      "4: 中に"
    ],
    "optionsEn": [
      "1: 箱の",
      "2: ペンが",
      "3: 上に",
      "4: 中に"
    ],
    "correct": 3,
    "explanation": "Pembahasan Susunan: 机の [3: 上に] [1: 箱の] [★ 4: 中に] [2: ペンが] あります。(Di atas meja, di dalam kotak ada pena). Posisi bintang adalah nomor 4 (中に).",
    "explanationEn": "Explanation: 机の [3: 上に] [1: 箱の] [★ 4: 中に] [2: ペンが] あります (Inside the box on top of the desk, there is a pen). Position ★ is 4."
  },
  {
    "id": "jlpt-ex-n5-24",
    "program": "JLPT",
    "level": "N5",
    "section": "dokkai",
    "speakText": "【メモ】\n田中さんへ\nお疲れ様です。今日の会議は午後2時からでしたが、部屋が使えないため午後3時から第2会議室に変更になりました。資料は机の上に置いてあります。\n佐藤より",
    "q": "【メモ】\n田中さんへ\nお疲れ様です。今日の会議は午後2時からでしたが、部屋が使えないため午後3時から第2会議室に変更になりました。資料は机の上に置いてあります。\n佐藤より\nメモの内容と合っているものはどれですか。(Pilih pernyataan yang benar sesuai memo)",
    "qEn": "【メモ】\n田中さんへ\nお疲れ様です。今日の会議は午後2時からでしたが、部屋が使えないため午後3時から第2会議室に変更になりました。資料は机の上に置いてあります。\n佐藤より\nメモの内容と合っているものはどれですか。(Choose the statement matching the memo)",
    "options": [
      "会議は午後3時から第2会議室で行われる",
      "会議室の場所は変わっていない",
      "会議は予定通り午後2時から始まる",
      "会議の資料は田中さんが持参する"
    ],
    "optionsEn": [
      "会議は午後3時から第2会議室で行われる",
      "会議室の場所は変わっていない",
      "会議は予定通り午後2時から始まる",
      "会議の資料は田中さんが持参する"
    ],
    "correct": 0,
    "explanation": "Pembahasan Dokkai: Memo menyebutkan '午後3時から第2会議室に変更になりました' (diubah menjadi jam 3 sore di ruang rapat ke-2).",
    "explanationEn": "Explanation (Reading): The memo clearly says '午後3時から第2会議室に変更になりました' (changed to 3 PM in Meeting Room 2)."
  },
  {
    "id": "jlpt-ex-n5-25",
    "program": "JLPT",
    "level": "N5",
    "section": "dokkai",
    "speakText": "【駅前食堂の営業時間】\n・昼: 11:30 〜 14:30 (ラストオーダー 14:00)\n・夜: 17:30 〜 21:30 (ラストオーダー 21:00)\n・定休日: 毎週水曜日\n※土日・祝日は終日全席禁煙です。",
    "q": "【駅前食堂の営業時間】\n・昼: 11:30 〜 14:30 (ラストオーダー 14:00)\n・夜: 17:30 〜 21:30 (ラストオーダー 21:00)\n・定休日: 毎週水曜日\n※土日・祝日は終日全席禁煙です。\nこの食堂について正しいものはどれですか。(Pilih informasi yang benar)",
    "qEn": "【駅前食堂の営業時間】\n・昼: 11:30 〜 14:30 (ラストオーダー 14:00)\n・夜: 17:30 〜 21:30 (ラストオーダー 21:00)\n・定休日: 毎週水曜日\n※土日・祝日は終日全席禁煙です。\nこの食堂について正しいものはどれですか。(Select the accurate info)",
    "options": [
      "昼は15:00まで注文できる",
      "水曜日は休みである",
      "夜は17:00から営業している",
      "土日はタバコが吸える"
    ],
    "optionsEn": [
      "昼は15:00まで注文できる",
      "水曜日は休みである",
      "夜は17:00から営業している",
      "土日はタバコが吸える"
    ],
    "correct": 1,
    "explanation": "Pembahasan Info Search: Jelas tertulis 定休日: 毎週水曜日 (Hari libur: setiap hari Rabu).",
    "explanationEn": "Explanation (Info Search): Notice states 定休日: 毎週水曜日 (Closed every Wednesday)."
  },
  {
    "id": "jlpt-ex-n5-26",
    "program": "JLPT",
    "level": "N5",
    "section": "dokkai",
    "speakText": "私は昨日、家族とデパートへ行きました。母は靴を買いました。父は帽子を買いました。私は本を買いました。デパートのレストランでみんなでおいしいカレーを食べました。楽しかったです。",
    "q": "私は昨日、家族とデパートへ行きました。母は靴を買いました。父は帽子を買いました。私は本を買いました。デパートのレストランでみんなでおいしいカレーを食べました。楽しかったです。\n「私」は何を買いましたか。(Apa yang dibeli oleh 'Watashi'?)",
    "qEn": "私は昨日、家族とデパートへ行きました。母は靴を買いました。父は帽子を買いました。私は本を買いました。デパートのレストランでみんなでおいしいカレーを食べました。楽しかったです。\n「私」は何を買いましたか。(What did 'Watashi' buy?)",
    "options": [
      "帽子 (Topi)",
      "カレー (Kari)",
      "本 (Buku)",
      "靴 (Sepatu)"
    ],
    "optionsEn": [
      "帽子 (Hat)",
      "カレー (Curry)",
      "本 (Book)",
      "靴 (Shoes)"
    ],
    "correct": 2,
    "explanation": "Pembahasan: Teks menuliskan: 母は靴、父は帽子、私は本を買いました (Ibu beli sepatu, ayah beli topi, saya beli buku).",
    "explanationEn": "Explanation: Text states: 母は靴、父は帽子、私は本を買いました (Mom bought shoes, Dad bought a hat, I bought a book)."
  },
  {
    "id": "jlpt-ex-n5-27",
    "program": "JLPT",
    "level": "N5",
    "section": "choukai",
    "speakText": "【リスニング会話】\n男の人: 「すみません、この近くにコンビニはありますか。」\n女の人: 「はい、この道をまっすぐ行って、最初の信号を右に曲がると、左側にありますよ。」\n男の人: 「ありがとうございます。」",
    "q": "【リスニング会話】\n男の人: 「すみません、この近くにコンビニはありますか。」\n女の人: 「はい、この道をまっすぐ行って、最初の信号を右に曲がると、左側にありますよ。」\n男の人: 「ありがとうございます。」\n男の人はこれからどこへ向かいますか。(Ke mana pria tersebut akan pergi?)",
    "qEn": "【リスニング会話】\n男の人: 「すみません、この近くにコンビニはありますか。」\n女の人: 「はい、この道をまっすぐ行って、最初の信号を右に曲がると、左側にありますよ。」\n男の人: 「ありがとうございます。」\n男の人はこれからどこへ向かいますか。(Where is the man going?)",
    "options": [
      "すぐ後ろの角を右に曲がる",
      "駅の改札口へ戻る",
      "信号を左に曲がって戻る",
      "道をまっすぐ行き、信号を右に曲がる"
    ],
    "optionsEn": [
      "すぐ後ろの角を右に曲がる",
      "駅の改札口へ戻る",
      "信号を左に曲がって戻る",
      "道をまっすぐ行き、信号を右に曲がる"
    ],
    "correct": 3,
    "explanation": "Pembahasan Choukai: Petunjuk wanita jelas: まっすぐ行って、最初の信号を右に曲がる (Jalan lurus, lalu belok kanan di lampu merah pertama).",
    "explanationEn": "Explanation (Listening): The woman directs: まっすぐ行って、最初の信号を右に曲がる (Go straight, then turn right at the first traffic light)."
  },
  {
    "id": "jlpt-ex-n5-28",
    "program": "JLPT",
    "level": "N5",
    "section": "choukai",
    "speakText": "A: 「はじめまして、どうぞよろしくお願いします。」",
    "q": "A: 「はじめまして、どうぞよろしくお願いします。」\n自然な返答として最もよいものはどれですか。(Pilih balasan percakapan paling natural)",
    "qEn": "A: 「はじめまして、どうぞよろしくお願いします。」\n自然な返答として最もよいものはどれですか。(Select the most natural response)",
    "options": [
      "こちらこそ、よろしくお願いいたします。",
      "ごちそうさまでした。",
      "はい、どういたしまして。",
      "いってらっしゃい。"
    ],
    "optionsEn": [
      "こちらこそ、よろしくお願いいたします。",
      "ごちそうさまでした。",
      "はい、どういたしまして。",
      "いってらっしゃい。"
    ],
    "correct": 0,
    "explanation": "Pembahasan Respons: Salam perkenalan よろしくお願いします dibalas dengan こちらこそ、よろしくお願いします (Saya juga, mohon bimbingannya).",
    "explanationEn": "Explanation: Greeting よろしくお願いします is naturally answered with こちらこそ、よろしくお願いいたします (Likewise, nice to meet you)."
  },
  {
    "id": "jlpt-ex-n5-29",
    "program": "JLPT",
    "level": "N5",
    "section": "choukai",
    "speakText": "【リスニング会話】\n先生: 「山田さん、授業が終わったら職員室に来てください。」\n山田: 「はい、わかりました。」",
    "q": "【リスニング会話】\n先生: 「山田さん、授業が終わったら職員室に来てください。」\n山田: 「はい、わかりました。」\n山田さんは授業のあと、まず何をしますか。",
    "qEn": "【リスニング会話】\n先生: 「山田さん、授業が終わったら職員室に来てください。」\n山田: 「はい、わかりました。」\n山田さんは授業のあと、まず何をしますか。(What will Yamada do first after class?)",
    "options": [
      "すぐ家に帰る",
      "職員室へ行く",
      "図書館へ行く",
      "食堂へご飯を食べに行く"
    ],
    "optionsEn": [
      "すぐ家に帰る",
      "職員室へ行く",
      "図書館へ行く",
      "食堂へご飯を食べに行く"
    ],
    "correct": 1,
    "explanation": "Pembahasan Choukai: Guru menginstruksikan '授業が終わったら職員室に来てください' (Setelah kelas selesai, datanglah ke ruang guru).",
    "explanationEn": "Explanation (Listening): The teacher instructs '授業が終わったら職員室に来てください' (Come to the staff room after class)."
  },
  {
    "id": "jlpt-ex-n5-30",
    "program": "JLPT",
    "level": "N5",
    "section": "choukai",
    "speakText": "A: 「このペン、使ってもいいですか。」",
    "q": "A: 「このペン、使ってもいいですか。」\n自然な返答として最もよいものはどれですか。",
    "qEn": "A: 「このペン、使ってもいいですか。」\n自然な返答として最もよいものはどれですか。(Select the most natural response)",
    "options": [
      "いいえ、ペンです。",
      "どういたしまして。",
      "ええ、どうぞ使ってください。",
      "はい、使いました。"
    ],
    "optionsEn": [
      "いいえ、ペンです。",
      "どういたしまして。",
      "ええ、どうぞ使ってください。",
      "はい、使いました。"
    ],
    "correct": 2,
    "explanation": "Pembahasan: Meminta izin [~てもいいですか] dibalas dengan persetujuan santun: ええ、どうぞ (Ya, silakan).",
    "explanationEn": "Explanation: Asking permission [~てもいいですか] is politely answered with ええ、どうぞ使ってください (Yes, please go ahead)."
  },
  {
    "id": "jlpt-ex-n4-31",
    "program": "JLPT",
    "level": "N4",
    "section": "moji_goi",
    "speakText": "工場の機械を＿＿点検＿＿してください。",
    "q": "工場の機械を＿＿点検＿＿してください。\n「点検」の読み方はどれですか。",
    "qEn": "工場の機械を＿＿点検＿＿してください。\n「点検」の読み方はどれですか。(Select the correct reading)",
    "options": [
      "てんげん",
      "でんけん",
      "てんかん",
      "てんけん"
    ],
    "optionsEn": [
      "てんげん",
      "でんけん",
      "てんかん",
      "てんけん"
    ],
    "correct": 3,
    "explanation": "Pembahasan: 点検 (てんけん) = inspeksi / pemeriksaan teliti.",
    "explanationEn": "Explanation: 点検 (てんけん) = thorough inspection / maintenance check."
  },
  {
    "id": "jlpt-ex-n4-32",
    "program": "JLPT",
    "level": "N4",
    "section": "moji_goi",
    "speakText": "約束の時間を＿＿まもって＿＿ください。",
    "q": "約束の時間を＿＿まもって＿＿ください。\n「まもって」の漢字はどれですか。",
    "qEn": "約束の時間を＿＿まもって＿＿ください。\n「まもって」の漢字はどれですか。(Select the correct Kanji)",
    "options": [
      "守って",
      "持って",
      "保って",
      "待って"
    ],
    "optionsEn": [
      "守って",
      "持って",
      "保って",
      "待って"
    ],
    "correct": 0,
    "explanation": "Pembahasan: 守る (まもる) = menepati / menjaga (janji: 約束を守る).",
    "explanationEn": "Explanation: 守る (まもる) = keep / abide by (e.g., 約束を守る = keep a promise)."
  },
  {
    "id": "jlpt-ex-n4-33",
    "program": "JLPT",
    "level": "N4",
    "section": "moji_goi",
    "speakText": "パスポートの ( 　 ) を延長するために大使館へ行った。",
    "q": "パスポートの ( 　 ) を延長するために大使館へ行った。\n( 　 ) に入る最もよいものはどれですか。",
    "qEn": "パスポートの ( 　 ) を延長するために大使館へ行った。\n( 　 ) に入る最もよいものはどれですか。(Choose the best word)",
    "options": [
      "期間",
      "期限",
      "時代",
      "時間"
    ],
    "optionsEn": [
      "期間",
      "期限",
      "時代",
      "時間"
    ],
    "correct": 1,
    "explanation": "Pembahasan: 期限 (きげん) = batas masa berlaku (deadline/expired date paspor).",
    "explanationEn": "Explanation: 期限 (きげん) = expiration date / deadline (e.g., passport validity)."
  },
  {
    "id": "jlpt-ex-n4-34",
    "program": "JLPT",
    "level": "N4",
    "section": "moji_goi",
    "speakText": "この仕事はとても＿＿複雑＿＿です。",
    "q": "この仕事はとても＿＿複雑＿＿です。\n下線部のだいたい同じ意味の文はどれですか。",
    "qEn": "この仕事はとても＿＿複雑＿＿です。\n下線部のだいたい同じ意味の文はどれですか。(Choose the closest meaning)",
    "options": [
      "この仕事は危険です。",
      "この仕事は人気があります。",
      "この仕事は簡単ではありません。",
      "この仕事はとても退屈です。"
    ],
    "optionsEn": [
      "この仕事は危険です。",
      "この仕事は人気があります。",
      "この仕事は簡単ではありません。",
      "この仕事はとても退屈です。"
    ],
    "correct": 2,
    "explanation": "Pembahasan: 複雑 (rumit/kompleks) = 簡単ではありません (tidak mudah/sederhana).",
    "explanationEn": "Explanation: 複雑 (complex/complicated) = 簡単ではありません (not easy/simple)."
  },
  {
    "id": "jlpt-ex-n4-35",
    "program": "JLPT",
    "level": "N4",
    "section": "moji_goi",
    "speakText": "【遠慮 (えんりょ)】の使い方で最も適切なものはどれですか。",
    "q": "【遠慮 (えんりょ)】の使い方で最も適切なものはどれですか。\n「遠慮」の使い方が正しいものはどれですか。(Pilih contoh penggunaan yang benar)",
    "qEn": "【遠慮 (えんりょ)】の使い方で最も適切なものはどれですか。(Choose the correct usage)",
    "options": [
      "毎日漢字を遠慮して覚えます。",
      "電車の切符を遠慮しました。",
      "友達と映画館へ遠慮に行きました。",
      "館内での写真撮影はご遠慮ください。"
    ],
    "optionsEn": [
      "毎日漢字を遠慮して覚えます。",
      "電車の切符を遠慮しました。",
      "友達と映画館へ遠慮に行きました。",
      "館内での写真撮影はご遠慮ください。"
    ],
    "correct": 3,
    "explanation": "Pembahasan: ご遠慮ください adalah frasa standar untuk 'harap menahan diri / mohon tidak mengambil foto'.",
    "explanationEn": "Explanation: ご遠慮ください is the standard polite phrase meaning 'please refrain from...'."
  },
  {
    "id": "jlpt-ex-n4-36",
    "program": "JLPT",
    "level": "N4",
    "section": "bunpo",
    "speakText": "雨が 降り ( 　 ) な 空ですね。傘を 持っていきましょう。",
    "q": "雨が 降り ( 　 ) な 空ですね。傘を 持っていきましょう。\n( 　 ) に入る正しい形はどれですか。",
    "qEn": "雨が 降り ( 　 ) な 空ですね。傘を 持っていきましょう。\n(Choose the correct grammar form)",
    "options": [
      "そう",
      "らしい",
      "よう",
      "みたい"
    ],
    "optionsEn": [
      "そう",
      "らしい",
      "よう",
      "みたい"
    ],
    "correct": 0,
    "explanation": "Pembahasan: [Kata kerja akar Masu + そう] menyatakan dugaan kondisi visual sebentar lagi akan terjadi (降りそう = sepertinya mau turun hujan).",
    "explanationEn": "Explanation: [Verb Masu-stem + そう] indicates visual appearance that something is about to happen (降りそう = looks like rain)."
  },
  {
    "id": "jlpt-ex-n4-37",
    "program": "JLPT",
    "level": "N4",
    "section": "bunpo",
    "speakText": "日本語が 上手に 話せる ( 　 )、毎日 ラジオを 聴いています。",
    "q": "日本語が 上手に 話せる ( 　 )、毎日 ラジオを 聴いています。\n( 　 ) に入る正しい表現はどれですか。",
    "qEn": "日本語が 上手に 話せる ( 　 )、毎日 ラジオを 聴いています。\n(Choose the correct expression)",
    "options": [
      "ために",
      "ように",
      "のに",
      "ので"
    ],
    "optionsEn": [
      "ために",
      "ように",
      "のに",
      "ので"
    ],
    "correct": 1,
    "explanation": "Pembahasan: [Kata Kerja Potensial (話せる) + ように] digunakan untuk tujuan ('supaya bisa lancar bicara'). Pola ために digunakan untuk kata kerja kehendak.",
    "explanationEn": "Explanation: [Potential Verb + ように] expresses a goal ('so that I can speak well'). ために pairs with volitional verbs."
  },
  {
    "id": "jlpt-ex-n4-38",
    "program": "JLPT",
    "level": "N4",
    "section": "bunpo",
    "speakText": "薬を 飲んだ ( 　 )、まだ 熱が 下がりません。",
    "q": "薬を 飲んだ ( 　 )、まだ 熱が 下がりません。\n( 　 ) に入る適切な助詞はどれですか。",
    "qEn": "薬を 飲んだ ( 　 )、まだ 熱が 下がりません。\n(Choose the correct particle)",
    "options": [
      "のに",
      "ても",
      "から",
      "ので"
    ],
    "optionsEn": [
      "のに",
      "ても",
      "から",
      "ので"
    ],
    "correct": 0,
    "explanation": "Pembahasan: [~のに] menyatakan kontradiksi / kekecewaan ('padahal sudah minum obat, tapi demam belum turun').",
    "explanationEn": "Explanation: [~のに] expresses contradiction ('even though I took medicine, the fever hasn't gone down')."
  },
  {
    "id": "jlpt-ex-n4-39",
    "program": "JLPT",
    "level": "N4",
    "section": "bunpo",
    "speakText": "先生に 推薦状を 書いて ( 　 ) ました。",
    "q": "先生に 推薦状を 書いて ( 　 ) ました。\n( 　 ) に入る敬語表現はどれですか。",
    "qEn": "先生に 推薦状を 書いて ( 　 ) ました。\n(Choose the appropriate keigo expression)",
    "options": [
      "あげ",
      "もらい",
      "くれ",
      "いただき"
    ],
    "optionsEn": [
      "あげ",
      "もらい",
      "くれ",
      "いただき"
    ],
    "correct": 3,
    "explanation": "Pembahasan: Menerima kebaikan dari orang yang dihormati (guru) menggunakan bentuk sopan: いただく (書いていただきました).",
    "explanationEn": "Explanation: Receiving a favor from a superior (teacher) uses humble いただく -> 書いていただきました."
  },
  {
    "id": "jlpt-ex-n4-40",
    "program": "JLPT",
    "level": "N4",
    "section": "bunpo",
    "speakText": "来週の ＿＿ ＿＿ ★ ＿＿ あります。\n1: テストの　2: について　3: 月曜日に　4: 説明が",
    "q": "来週の ＿＿ ＿＿ ★ ＿＿ あります。\n1: テストの　2: について　3: 月曜日に　4: 説明が\n★に入る番号はどれですか？",
    "qEn": "来週の ＿＿ ＿＿ ★ ＿＿ あります。\n1: テストの　2: について　3: 月曜日に　4: 説明が\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "1: テストの",
      "2: について",
      "3: 月曜日に",
      "4: 説明が"
    ],
    "optionsEn": [
      "1: テストの",
      "2: について",
      "3: 月曜日に",
      "4: 説明が"
    ],
    "correct": 0,
    "explanation": "Pembahasan Susunan: 来週の [3: 月曜日に] [★ 1: テストの] [2: について] [4: 説明が] あります。(Pada hari Senin minggu depan, ada penjelasan mengenai tes). Posisi bintang adalah nomor 1.",
    "explanationEn": "Explanation: 来週の [3: 月曜日に] [★ 1: テストの] [2: について] [4: 説明が] あります. Position ★ is 1."
  },
  {
    "id": "jlpt-ex-n4-41",
    "program": "JLPT",
    "level": "N4",
    "section": "bunpo",
    "speakText": "どんなに ＿＿ ＿＿ ★ ＿＿ あきらめません。\n1: 夢を　2: 大変でも　3: 私は　4: 決して",
    "q": "どんなに ＿＿ ＿＿ ★ ＿＿ あきらめません。\n1: 夢を　2: 大変でも　3: 私は　4: 決して\n★に入る番号はどれですか？",
    "qEn": "どんなに ＿＿ ＿＿ ★ ＿＿ あきらめません。\n1: 夢を　2: 大変でも　3: 私は　4: 決して\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "2: 大変でも",
      "4: 決して",
      "1: 夢を",
      "3: 私は"
    ],
    "optionsEn": [
      "2: 大変でも",
      "4: 決して",
      "1: 夢を",
      "3: 私は"
    ],
    "correct": 1,
    "explanation": "Pembahasan Susunan: どんなに [2: 大変でも] [3: 私は] [★ 4: 決して] [1: 夢を] あきらめません。(Sebesar apa pun kesulitannya, saya tidak akan pernah menyerah pada impian). Posisi bintang adalah nomor 4.",
    "explanationEn": "Explanation: どんなに [2: 大変でも] [3: 私は] [★ 4: 決して] [1: 夢を] あきらめません. Position ★ is 4."
  },
  {
    "id": "jlpt-ex-n4-42",
    "program": "JLPT",
    "level": "N4",
    "section": "dokkai",
    "speakText": "【社内連絡】\n社員各位\n健康診断の案内です。来週木曜日午前9時から会議室Aで行います。前日の夜9時以降は水とお茶以外の飲食は控えてください。朝食は抜いて来てください。\n総務部",
    "q": "【社内連絡】\n社員各位\n健康診断の案内です。来週木曜日午前9時から会議室Aで行います。前日の夜9時以降は水とお茶以外の飲食は控えてください。朝食は抜いて来てください。\n総務部\n健康診断を受ける社員は何をしなければなりませんか。",
    "qEn": "【社内連絡】\n社員各位\n健康診断の案内です。来週木曜日午前9時から会議室Aで行います。前日の夜9時以降は水とお茶以外の飲食は控えてください。朝食は抜いて来てください。\n総務部\n健康診断を受ける社員は何をしなければなりませんか。(What must employees do?)",
    "options": [
      "当日の朝ご飯を食べずに参加する",
      "朝食をしっかり食べてから来る",
      "金曜日の午後に会議室Aへ行く",
      "前日の夜から水も飲んではいけない"
    ],
    "optionsEn": [
      "当日の朝ご飯を食べずに参加する",
      "朝食をしっかり食べてから来る",
      "金曜日の午後に会議室Aへ行く",
      "前日の夜から水も飲んではいけない"
    ],
    "correct": 0,
    "explanation": "Pembahasan Dokkai: Memo jelas menuliskan: '朝食は抜いて来てください' (Harap datang tanpa sarapan / puasa pagi).",
    "explanationEn": "Explanation (Reading): Notice clearly states '朝食は抜いて来てください' (please come without eating breakfast)."
  },
  {
    "id": "jlpt-ex-n4-43",
    "program": "JLPT",
    "level": "N4",
    "section": "dokkai",
    "speakText": "【市役所からのお知らせ ゴミの分別】\n・燃えるゴミ: 火・金 (朝8:30まで)\n・プラスチック資源: 木曜日\n・ビン・缶・ペットボトル: 水曜日\n※祝日も収集を行います。年末年始 (12/31〜1/3) のみ収集はお休みです。",
    "q": "【市役所からのお知らせ ゴミの分別】\n・燃えるゴミ: 火・金 (朝8:30まで)\n・プラスチック資源: 木曜日\n・ビン・缶・ペットボトル: 水曜日\n※祝日も収集を行います。年末年始 (12/31〜1/3) のみ収集はお休みです。\nペットボトルのゴミはいつ出せばいいですか。",
    "qEn": "【市役所からのお知らせ ゴミの分別】\n・燃えるゴミ: 火・金 (朝8:30まで)\n・プラスチック資源: 木曜日\n・ビン・缶・ペットボトル: 水曜日\n※祝日も収集を行います。年末年始 (12/31〜1/3) のみ収集はお休みです。\nペットボトルのゴミはいつ出せばいいですか。(When should PET bottles be put out?)",
    "options": [
      "木曜日",
      "火曜日と金曜日",
      "祝日の翌日",
      "水曜日"
    ],
    "optionsEn": [
      "木曜日",
      "火曜日と金曜日",
      "祝日の翌日",
      "水曜日"
    ],
    "correct": 3,
    "explanation": "Pembahasan Info Search: Kategori 'ビン・缶・ペットボトル' dikumpulkan pada hari Rabu (水曜日).",
    "explanationEn": "Explanation (Info Search): 'ビン・缶・ペットボトル' is collected on Wednesday (水曜日)."
  },
  {
    "id": "jlpt-ex-n4-44",
    "program": "JLPT",
    "level": "N4",
    "section": "choukai",
    "speakText": "【リスニング会話】\n上司: 「佐藤さん、午後のクライアント向けのプレゼン資料、印刷できた？」\n佐藤: 「すみません、まだ5部しか刷れていません。」\n上司: 「出席者は8人だから、あと3部急いでコピーして会議室に並べておいて。」\n佐藤: 「かしこまりました。」",
    "q": "【リスニング会話】\n上司: 「佐藤さん、午後のクライアント向けのプレゼン資料、印刷できた？」\n佐藤: 「すみません、まだ5部しか刷れていません。」\n上司: 「出席者は8人だから、あと3部急いでコピーして会議室に並べておいて。」\n佐藤: 「かしこまりました。」\n佐藤さんはこの後まず何をしますか。",
    "qEn": "【リスニング会話】\n上司: 「佐藤さん、午後のクライアント向けのプレゼン資料、印刷できた？」\n佐藤: 「すみません、まだ5部しか刷れていません。」\n上司: 「出席者は8人だから、あと3部急いでコピーして会議室に並べておいて。」\n佐藤: 「かしこまりました。」\n佐藤さんはこの後まず何をしますか。(What will Sato do first next?)",
    "options": [
      "資料をあと3部印刷する",
      "会議室のプロジェクターを点検する",
      "クライアントに電話をかける",
      "資料を最初から作り直す"
    ],
    "optionsEn": [
      "資料をあと3部印刷する",
      "会議室のプロジェクターを点検する",
      "クライアントに電話をかける",
      "資料を最初から作り直す"
    ],
    "correct": 0,
    "explanation": "Pembahasan Choukai: Atasan menginstruksikan 'あと3部急いでコピーして' (Cepat cetak 3 rangkap lagi). Tindakan utama: print 3 rangkap.",
    "explanationEn": "Explanation (Listening): Manager instructs 'あと3部急いでコピーして' (quickly print 3 more copies)."
  },
  {
    "id": "jlpt-ex-n4-45",
    "program": "JLPT",
    "level": "N4",
    "section": "choukai",
    "speakText": "A: 「先輩、この書類のチェックをお願いしてもよろしいでしょうか。」",
    "q": "A: 「先輩、この書類のチェックをお願いしてもよろしいでしょうか。」\n自然な返答として最もよいものはどれですか。",
    "qEn": "A: 「先輩、この書類のチェックをお願いしてもよろしいでしょうか。」\n自然な返答として最もよいものはどれですか。(Select the most natural response)",
    "options": [
      "ごめん、チェックしてあげたよ。",
      "いいよ、今手が空いているから見せて。",
      "はい、チェックされました。",
      "いいえ、お願いしました。"
    ],
    "optionsEn": [
      "ごめん、チェックしてあげたよ。",
      "いいよ、今手が空いているから見せて。",
      "はい、チェックされました。",
      "いいえ、お願いしました。"
    ],
    "correct": 1,
    "explanation": "Pembahasan: Senior merespons permintaan santun junior dengan ramah: いいよ、今手が空いているから見せて (Boleh, kebetulan saya lagi senggang, perlihatkan sini).",
    "explanationEn": "Explanation: Senior responds warmly to a junior's polite request: いいよ、今手が空いているから見せて (Sure, I'm free now, let me see it)."
  },
  {
    "id": "jlpt-ex-n4-46",
    "program": "JLPT",
    "level": "N4",
    "section": "moji_goi",
    "speakText": "会議室の＿＿じゅんび＿＿をしてください。",
    "q": "会議室の＿＿じゅんび＿＿をしてください。\n「じゅんび」の漢字はどれですか。",
    "qEn": "会議室の＿＿じゅんび＿＿をしてください。\n「じゅんび」の漢字はどれですか。(Select the correct Kanji)",
    "options": [
      "準備",
      "準美",
      "順備",
      "準部"
    ],
    "optionsEn": [
      "準備",
      "準美",
      "順備",
      "準部"
    ],
    "correct": 0,
    "explanation": "Pembahasan: 準備 (じゅんび) = persiapan.",
    "explanationEn": "Explanation: 準備 (じゅんび) = preparation."
  },
  {
    "id": "jlpt-ex-n4-47",
    "program": "JLPT",
    "level": "N4",
    "section": "moji_goi",
    "speakText": "部屋の電気を＿＿消して＿＿から寝ます。",
    "q": "部屋の電気を＿＿消して＿＿から寝ます。\n「消して」の読み方はどれですか。",
    "qEn": "部屋の電気を＿＿消して＿＿から寝ます。\n「消して」の読み方はどれですか。(Select the correct reading)",
    "options": [
      "さして",
      "こわして",
      "おとして",
      "けして"
    ],
    "optionsEn": [
      "さして",
      "こわして",
      "おとして",
      "けして"
    ],
    "correct": 3,
    "explanation": "Pembahasan: 消す (けす) = mematikan (lampu, api).",
    "explanationEn": "Explanation: 消す (けす) = turn off / extinguish."
  },
  {
    "id": "jlpt-ex-n4-48",
    "program": "JLPT",
    "level": "N4",
    "section": "moji_goi",
    "speakText": "先生に質問があって、研究室を ( 　 ) した。",
    "q": "先生に質問があって、研究室を ( 　 ) した。\n( 　 ) に入る最もよいものはどれですか。",
    "qEn": "先生に質問があって、研究室を ( 　 ) した。\n(Choose the best word)",
    "options": [
      "訪問",
      "見学",
      "旅行",
      "出張"
    ],
    "optionsEn": [
      "訪問",
      "見学",
      "旅行",
      "出張"
    ],
    "correct": 0,
    "explanation": "Pembahasan: 訪問 (ほうもん) = berkunjung resmi.",
    "explanationEn": "Explanation: 訪問 (ほうもん) = formal visit."
  },
  {
    "id": "jlpt-ex-n4-49",
    "program": "JLPT",
    "level": "N4",
    "section": "bunpo",
    "speakText": "この本は小学生 ( 　 ) 書かれました。",
    "q": "この本は小学生 ( 　 ) 書かれました。\n( 　 ) に入る適切な表現はどれですか。",
    "qEn": "この本は小学生 ( 　 ) 書かれました。\n(Choose the appropriate expression)",
    "options": [
      "ために",
      "向けに",
      "向きに",
      "ように"
    ],
    "optionsEn": [
      "ために",
      "向けに",
      "向きに",
      "ように"
    ],
    "correct": 1,
    "explanation": "Pembahasan: 〜向けに = ditujukan khusus untuk kalangan tertentu (anak SD).",
    "explanationEn": "Explanation: 〜向けに = aimed at / created specifically for a target audience."
  },
  {
    "id": "jlpt-ex-n4-50",
    "program": "JLPT",
    "level": "N4",
    "section": "bunpo",
    "speakText": "彼は英語だけでなく、中国語 ( 　 ) 話せます。",
    "q": "彼は英語だけでなく、中国語 ( 　 ) 話せます。\n( 　 ) に入る助詞はどれですか。",
    "qEn": "彼は英語だけでなく、中国語 ( 　 ) 話せます。\n(Choose the correct particle)",
    "options": [
      "も",
      "に",
      "を",
      "が"
    ],
    "optionsEn": [
      "も",
      "に",
      "を",
      "が"
    ],
    "correct": 0,
    "explanation": "Pembahasan: [AだけでなくBも] = tidak hanya A, tetapi B juga.",
    "explanationEn": "Explanation: [AだけでなくBも] = not only A, but also B."
  },
  {
    "id": "jlpt-ex-n4-51",
    "program": "JLPT",
    "level": "N4",
    "section": "bunpo",
    "speakText": "雨が止んだら ＿＿ ＿＿ ★ ＿＿ 行きましょう。\n1: 散歩に　2: 公園へ　3: すぐに　4: みんなで",
    "q": "雨が止んだら ＿＿ ＿＿ ★ ＿＿ 行きましょう。\n1: 散歩に　2: 公園へ　3: すぐに　4: みんなで\n★に入る番号はどれですか？",
    "qEn": "雨が止んだら ＿＿ ＿＿ ★ ＿＿ 行きましょう。\n1: 散歩に　2: 公園へ　3: すぐに　4: みんなで\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "4: みんなで",
      "3: すぐに",
      "1: 散歩に",
      "2: 公園へ"
    ],
    "optionsEn": [
      "4: みんなで",
      "3: すぐに",
      "1: 散歩に",
      "2: 公園へ"
    ],
    "correct": 3,
    "explanation": "Pembahasan Susunan: 雨が止んだら [4: みんなで] [3: すぐに] [★ 2: 公園へ] [1: 散歩に] 行きましょう。Bintang adalah nomor 2.",
    "explanationEn": "Explanation: 雨が止んだら [4: みんなで] [3: すぐに] [★ 2: 公園へ] [1: 散歩に] 行きましょう. Position ★ is 2."
  },
  {
    "id": "jlpt-ex-n4-52",
    "program": "JLPT",
    "level": "N4",
    "section": "bunpo",
    "speakText": "この薬を ＿＿ ＿＿ ★ ＿＿ よくなりますよ。\n1: すぐに　2: 元気に　3: 飲めば　4: きっと",
    "q": "この薬を ＿＿ ＿＿ ★ ＿＿ よくなりますよ。\n1: すぐに　2: 元気に　3: 飲めば　4: きっと\n★に入る番号はどれですか？",
    "qEn": "この薬を ＿＿ ＿＿ ★ ＿＿ よくなりますよ。\n1: すぐに　2: 元気に　3: 飲めば　4: きっと\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "1: すぐに",
      "3: 飲めば",
      "4: きっと",
      "2: 元気に"
    ],
    "optionsEn": [
      "1: すぐに",
      "3: 飲めば",
      "4: きっと",
      "2: 元気に"
    ],
    "correct": 2,
    "explanation": "Pembahasan Susunan: この薬を [3: 飲めば] [1: すぐに] [★ 4: きっと] [2: 元気に] よくなりますよ。Bintang adalah nomor 4.",
    "explanationEn": "Explanation: この薬を [3: 飲めば] [1: すぐに] [★ 4: きっと] [2: 元気に] よくなりますよ. Position ★ is 4."
  },
  {
    "id": "jlpt-ex-n4-53",
    "program": "JLPT",
    "level": "N4",
    "section": "dokkai",
    "speakText": "【留学生センターからのお知らせ】\n日本文化体験ツアーの参加者を募集します。今回は茶道と着物の着付けを体験します。定員は先着20名です。参加希望者は今週金曜日までに1階の受付で申し込んでください。費用は無料ですが、タオルと靴下を持参してください。",
    "q": "【留学生センターからのお知らせ】\n日本文化体験ツアーの参加者を募集します。今回は茶道と着物の着付けを体験します。定員は先着20名です。参加希望者は今週金曜日までに1階の受付で申し込んでください。費用は無料ですが、タオルと靴下を持参してください。\n参加したい留学生はどうすればいいですか。",
    "qEn": "【留学生センターからのお知らせ】\n日本文化体験ツアーの参加者を募集します。今回は茶道と着物の着付けを体験します。定員は先着20名です。参加希望者は今週金曜日までに1階の受付で申し込んでください。費用は無料ですが、タオルと靴下を持参してください。\n参加したい留学生はどうすればいいですか。(What should students do to join?)",
    "options": [
      "来週の月曜日に直接会場へ行く",
      "金曜日までに1階受付で申し込み、タオルと靴下を持っていく",
      "参加費1000円を受付で支払う",
      "着物を自分で用意して持参する"
    ],
    "optionsEn": [
      "来週の月曜日に直接会場へ行く",
      "金曜日までに1階受付で申し込み、タオルと靴下を持っていく",
      "参加費1000円を受付で支払う",
      "着物を自分で用意して持参する"
    ],
    "correct": 1,
    "explanation": "Pembahasan Dokkai: Jelas tertera: daftar sebelum Jumat di lantai 1, biaya gratis, bawa handuk dan kaus kaki.",
    "explanationEn": "Explanation (Reading): Sign up at the 1st-floor reception by Friday, free entry, bring a towel and socks."
  },
  {
    "id": "jlpt-ex-n4-54",
    "program": "JLPT",
    "level": "N4",
    "section": "choukai",
    "speakText": "店員: 「いらっしゃいませ。店内でお召し上がりですか、それともお持ち帰りですか。」\n客: 「持ち帰りでお願いします。」\n店員: 「かしこまりました。袋はご利用になりますか。」\n客: 「はい、1枚お願いします。」",
    "q": "店員: 「いらっしゃいませ。店内でお召し上がりですか、それともお持ち帰りですか。」\n客: 「持ち帰りでお願いします。」\n店員: 「かしこまりました。袋はご利用になりますか。」\n客: 「はい、1枚お願いします。」\n客はこの後どうしますか。",
    "qEn": "店員: 「いらっしゃいませ。店内でお召し上がりですか、それともお持ち帰りですか。」\n客: 「持ち帰りでお願いします。」\n店員: 「かしこまりました。袋はご利用になりますか。」\n客: 「はい、1枚お願いします。」\n客はこの後どうしますか。(What will the customer do next?)",
    "options": [
      "持ち帰りの袋に入れてもらって商品を受け取る",
      "注文をキャンセルする",
      "袋はいらないと断る",
      "店内の席に座って食べる"
    ],
    "optionsEn": [
      "持ち帰りの袋に入れてもらって商品を受け取る",
      "注文をキャンセルする",
      "袋はいらないと断る",
      "店内の席に座って食べる"
    ],
    "correct": 0,
    "explanation": "Pembahasan Choukai: Pembeli memesan untuk takeaway (持ち帰り) dan meminta kantong plastik (袋).",
    "explanationEn": "Explanation (Listening): Customer chose takeaway (持ち帰り) and requested 1 shopping bag (袋)."
  },
  {
    "id": "jlpt-ex-n4-55",
    "program": "JLPT",
    "level": "N4",
    "section": "choukai",
    "speakText": "A: 「今日はお招きいただき、本当にありがとうございました。」",
    "q": "A: 「今日はお招きいただき、本当にありがとうございました。」\n自然な返答として最もよいものはどれですか。",
    "qEn": "A: 「今日はお招きいただき、本当にありがとうございました。」\n自然な返答として最もよいものはどれですか。(Select the most natural response)",
    "options": [
      "はい、招いてあげましたよ。",
      "ごちそうさまでした。",
      "どういたしまして、食べました。",
      "いいえ、お口に合いましたでしょうか。またいらしてくださいね。"
    ],
    "optionsEn": [
      "はい、招いてあげましたよ。",
      "ごちそうさまでした。",
      "どういたしまして、食べました。",
      "いいえ、お口に合いましたでしょうか。またいらしてくださいね。"
    ],
    "correct": 3,
    "explanation": "Pembahasan: Tuan rumah menyambut ucapan terima kasih tamu dengan ramah: 'またいらしてくださいね' (silakan datang berkunjung lagi ya).",
    "explanationEn": "Explanation: Host replies politely: いいえ、お口に合いましたでしょうか。またいらしてくださいね (Please come visit again)."
  },
  {
    "id": "jlpt-ex-n3-56",
    "program": "JLPT",
    "level": "N3",
    "section": "moji_goi",
    "speakText": "新システムの＿＿開発＿＿が計画通りに進んでいる。",
    "q": "新システムの＿＿開発＿＿が計画通りに進んでいる。\n「開発」の読み方はどれですか。",
    "qEn": "新システムの＿＿開発＿＿が計画通りに進んでいる。\n「開発」の読み方はどれですか。(Select the correct reading)",
    "options": [
      "かいばつ",
      "かいほつ",
      "かいはつ",
      "げんぱつ"
    ],
    "optionsEn": [
      "かいばつ",
      "かいほつ",
      "かいはつ",
      "げんぱつ"
    ],
    "correct": 2,
    "explanation": "Pembahasan: 開発 (かいはつ) = development / pengembangan software.",
    "explanationEn": "Explanation: 開発 (かいはつ) = development."
  },
  {
    "id": "jlpt-ex-n3-57",
    "program": "JLPT",
    "level": "N3",
    "section": "moji_goi",
    "speakText": "来月の＿＿のうき＿＿に間に合うよう残業した。",
    "q": "来月の＿＿のうき＿＿に間に合うよう残業した。\n「のうき」の漢字はどれですか。",
    "qEn": "来月の＿＿のうき＿＿に間に合うよう残業した。\n「のうき」の漢字はどれですか。(Select the correct Kanji)",
    "options": [
      "脳期",
      "納期",
      "納機",
      "納記"
    ],
    "optionsEn": [
      "脳期",
      "納期",
      "納機",
      "納記"
    ],
    "correct": 1,
    "explanation": "Pembahasan: 納期 (のうき) = deadline pengiriman proyek. 納 (setor/antar) + 期 (periode/tenggat).",
    "explanationEn": "Explanation: 納期 (のうき) = delivery deadline."
  },
  {
    "id": "jlpt-ex-n3-58",
    "program": "JLPT",
    "level": "N3",
    "section": "moji_goi",
    "speakText": "テスト環境で重大な ( 　 ) が発見されたため、修正パッチを適用した。",
    "q": "テスト環境で重大な ( 　 ) が発見されたため、修正パッチを適用した。\n( 　 ) に入る最も適切なIT専門用語はどれですか。",
    "qEn": "テスト環境で重大な ( 　 ) が発見されたため、修正パッチを適用した。\n(Select the best IT technical term)",
    "options": [
      "不具合",
      "都合上",
      "具合",
      "都合"
    ],
    "optionsEn": [
      "不具合",
      "都合上",
      "具合",
      "都合"
    ],
    "correct": 0,
    "explanation": "Pembahasan IT Vocab: 不具合 (ふぐあい) = bug / defect pada aplikasi.",
    "explanationEn": "Explanation: 不具合 (ふぐあい) = bug / software defect."
  },
  {
    "id": "jlpt-ex-n3-59",
    "program": "JLPT",
    "level": "N3",
    "section": "moji_goi",
    "speakText": "彼はいつも時間を＿＿きちょうめん＿＿に守る人だ。",
    "q": "彼はいつも時間を＿＿きちょうめん＿＿に守る人だ。\n下線部のだいたい同じ意味の表現はどれですか。",
    "qEn": "彼はいつも時間を＿＿きちょうめん＿＿に守る人だ。\n下線部のだいたい同じ意味の表現はどれですか。(Select the closest meaning)",
    "options": [
      "とてもせっかち",
      "のんびりしている",
      "おおざっぱ",
      "非常に正確でまじめ"
    ],
    "optionsEn": [
      "とてもせっかち",
      "のんびりしている",
      "おおざっぱ",
      "非常に正確でまじめ"
    ],
    "correct": 3,
    "explanation": "Pembahasan: 几帳面 (きちょうめん) = sangat disiplin, teliti, tepat waktu.",
    "explanationEn": "Explanation: 几帳面 (きちょうめん) = punctual, meticulous, and conscientious."
  },
  {
    "id": "jlpt-ex-n3-60",
    "program": "JLPT",
    "level": "N3",
    "section": "moji_goi",
    "speakText": "【仕様書 (しようしょ)】の使い方として最も適切なものはどれですか。",
    "q": "【仕様書 (しようしょ)】の使い方として最も適切なものはどれですか。\n「仕様書」の使い方が正しいものはどれですか。",
    "qEn": "【仕様書 (しようしょ)】の使い方として最も適切なものはどれですか。(Choose the correct usage)",
    "options": [
      "駅のホームで電車の仕様書を待った。",
      "今朝スーパーで野菜の仕様書をもらった。",
      "クライアントの要求に基づいてシステムの仕様書を作成した。",
      "友達とカフェで仕様書を一杯飲んだ。"
    ],
    "optionsEn": [
      "駅のホームで電車の仕様書を待った。",
      "今朝スーパーで野菜の仕様書をもらった。",
      "クライアントの要求に基づいてシステムの仕様書を作成した。",
      "友達とカフェで仕様書を一杯飲んだ。"
    ],
    "correct": 2,
    "explanation": "Pembahasan: 仕様書 (spesifikasi teknis software) dibuat berdasarkan kebutuhan klien.",
    "explanationEn": "Explanation: 仕様書 (technical specification document) is created based on client requirements."
  },
  {
    "id": "jlpt-ex-n3-61",
    "program": "JLPT",
    "level": "N3",
    "section": "bunpo",
    "speakText": "大事なプレゼンがあるから、今日ばかりは遅刻する ( 　 )。",
    "q": "大事なプレゼンがあるから、今日ばかりは遅刻する ( 　 )。\n( 　 ) に入る最も適切な文法はどれですか。",
    "qEn": "大事なプレゼンがあるから、今日ばかりは遅刻する ( 　 )。\n(Choose the appropriate N3 grammar)",
    "options": [
      "に違いない",
      "わけにはいかない",
      "わけがない",
      "はずがない"
    ],
    "optionsEn": [
      "に違いない",
      "わけにはいかない",
      "わけがない",
      "はずがない"
    ],
    "correct": 1,
    "explanation": "Pembahasan N3 Bunpo: 〜わけにはいかない = tidak mungkin / tidak bisa begitu saja karena tuntutan moral/tanggung jawab ('karena ada presentasi penting, saya tak boleh terlambat').",
    "explanationEn": "Explanation (N3 Grammar): 〜わけにはいかない = cannot afford to / out of responsibility cannot do X ('cannot be late today')."
  },
  {
    "id": "jlpt-ex-n3-62",
    "program": "JLPT",
    "level": "N3",
    "section": "bunpo",
    "speakText": "アンケート調査の結果 ( 　 )、新製品の機能を改善した。",
    "q": "アンケート調査の結果 ( 　 )、新製品の機能を改善した。\n( 　 ) に入る適切な文法表現はどれですか。",
    "qEn": "アンケート調査の結果 ( 　 )、新製品の機能を改善した。\n(Choose the appropriate expression)",
    "options": [
      "に基づいて",
      "にともなって",
      "にかけては",
      "をめぐって"
    ],
    "optionsEn": [
      "に基づいて",
      "にともなって",
      "にかけては",
      "をめぐって"
    ],
    "correct": 0,
    "explanation": "Pembahasan: [~に基づいて] = berlandaskan pada data / hasil kuesioner.",
    "explanationEn": "Explanation: [~に基づいて] = based on survey results or data."
  },
  {
    "id": "jlpt-ex-n3-63",
    "program": "JLPT",
    "level": "N3",
    "section": "bunpo",
    "speakText": "兄が外交的で活発な ( 　 )、弟は物静かで読書を好む。",
    "q": "兄が外交的で活発な ( 　 )、弟は物静かで読書を好む。\n( 　 ) に入る対比を表す表現はどれですか。",
    "qEn": "兄が外交的で活発な ( 　 )、弟は物静かで読書を好む。\n(Choose the expression of contrast)",
    "options": [
      "のおかげで",
      "のついでに",
      "のせいで",
      "のに対して"
    ],
    "optionsEn": [
      "のおかげで",
      "のついでに",
      "のせいで",
      "のに対して"
    ],
    "correct": 3,
    "explanation": "Pembahasan: [~のに対して] digunakan untuk membandingkan dua hal yang berkontras tajam.",
    "explanationEn": "Explanation: [~のに対して] = whereas / in contrast to."
  },
  {
    "id": "jlpt-ex-n3-64",
    "program": "JLPT",
    "level": "N3",
    "section": "bunpo",
    "speakText": "技術の向上 ＿＿ ＿＿ ★ ＿＿ なってきた。\n1: 高度な処理が　2: 可能に　3: に伴って　4: スマホでも",
    "q": "技術の向上 ＿＿ ＿＿ ★ ＿＿ なってきた。\n1: 高度な処理が　2: 可能に　3: に伴って　4: スマホでも\n★に入る番号はどれですか？",
    "qEn": "技術の向上 ＿＿ ＿＿ ★ ＿＿ なってきた。\n1: 高度な処理が　2: 可能に　3: に伴って　4: スマホでも\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "4: スマホでも",
      "3: に伴って",
      "1: 高度な処理が",
      "2: 可能に"
    ],
    "optionsEn": [
      "4: スマホでも",
      "3: に伴って",
      "1: 高度な処理が",
      "2: 可能に"
    ],
    "correct": 2,
    "explanation": "Pembahasan Susunan: 技術の向上 [3: に伴って] [4: スマホでも] [★ 1: 高度な処理が] [2: 可能に] なってきた。(Seiring kemajuan teknologi, pemrosesan canggih pun menjadi mungkin dilakukan di smartphone). Bintang adalah nomor 1.",
    "explanationEn": "Explanation: 技術の向上 [3: に伴って] [4: スマホでも] [★ 1: 高度な処理が] [2: 可能に] なってきた. Position ★ is 1."
  },
  {
    "id": "jlpt-ex-n3-65",
    "program": "JLPT",
    "level": "N3",
    "section": "bunpo",
    "speakText": "どんな困難が ＿＿ ＿＿ ★ ＿＿ やり遂げる。\n1: 最後まで　2: あろうとも　3: 私は　4: このプロジェクトを",
    "q": "どんな困難が ＿＿ ＿＿ ★ ＿＿ やり遂げる。\n1: 最後まで　2: あろうとも　3: 私は　4: このプロジェクトを\n★に入る番号はどれですか？",
    "qEn": "どんな困難が ＿＿ ＿＿ ★ ＿＿ やり遂げる。\n1: 最後まで　2: あろうとも　3: 私は　4: このプロジェクトを\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "1: 最後まで",
      "4: このプロジェクトを",
      "2: あろうとも",
      "3: 私は"
    ],
    "optionsEn": [
      "1: 最後まで",
      "4: このプロジェクトを",
      "2: あろうとも",
      "3: 私は"
    ],
    "correct": 1,
    "explanation": "Pembahasan Susunan: どんな困難が [2: あろうとも] [3: 私は] [★ 4: このプロジェクトを] [1: 最後まで] やり遂げる。Posisi bintang adalah nomor 4.",
    "explanationEn": "Explanation: どんな困難が [2: あろうとも] [3: 私は] [★ 4: このプロジェクトを] [1: 最後まで] やり遂げる. Position ★ is 4."
  },
  {
    "id": "jlpt-ex-n3-66",
    "program": "JLPT",
    "level": "N3",
    "section": "dokkai",
    "speakText": "【IT企業 開発部社内アナウンス】\n件名: 本番サーバー定期メンテナンスおよびデプロイに伴う停止予告\n来週土曜日23:00から翌日曜日の午前6:00にかけて、データベース冗長化工事と新バージョンのデプロイを実施します。この時間帯は本番サービスが全面停止します。外部API連携サービスもエラーを返しますので、各担当者はクライアントへの事前周知を金曜日17時までに完了させてください。",
    "q": "【IT企業 開発部社内アナウンス】\n件名: 本番サーバー定期メンテナンスおよびデプロイに伴う停止予告\n来週土曜日23:00から翌日曜日の午前6:00にかけて、データベース冗長化工事と新バージョンのデプロイを実施します。この時間帯は本番サービスが全面停止します。外部API連携サービスもエラーを返しますので、各担当者はクライアントへの事前周知を金曜日17時までに完了させてください。\nこのアナウンスで担当者が金曜日17時までに行わなければならないことは何ですか。",
    "qEn": "【IT企業 開発部社内アナウンス】\n件名: 本番サーバー定期メンテナンスおよびデプロイに伴う停止予告\n来週土曜日23:00から翌日曜日の午前6:00にかけて、データベース冗長化工事と新バージョンのデプロイを実施します。この時間帯は本番サービスが全面停止します。外部API連携サービスもエラーを返しますので、各担当者はクライアントへの事前周知を金曜日17時までに完了させてください。\nこのアナウンスで担当者が金曜日17時までに行わなければならないことは何ですか。(What must staff complete by Friday 17:00?)",
    "options": [
      "クライアントへサービス停止の事前案内を連絡しておくこと",
      "本番サーバーの電源を手動で切断すること",
      "新バージョンのデプロイを前倒しで実施すること",
      "データベースの冗長化工事を終わらせること"
    ],
    "optionsEn": [
      "クライアントへサービス停止の事前案内を連絡しておくこと",
      "本番サーバーの電源を手動で切断すること",
      "新バージョンのデプロイを前倒しで実施すること",
      "データベースの冗長化工事を終わらせること"
    ],
    "correct": 0,
    "explanation": "Pembahasan Dokkai: Tertulis tegas: 'クライアントへの事前周知を金曜日17時までに完了させてください' (selesaikan pemberitahuan ke klien sebelum Jumat 17:00).",
    "explanationEn": "Explanation (Reading): Notice explicitly requires completing advance notice to clients ('クライアントへの事前周知') before Friday 17:00."
  },
  {
    "id": "jlpt-ex-n3-67",
    "program": "JLPT",
    "level": "N3",
    "section": "choukai",
    "speakText": "【面接の場面】\n面接官: 「これまでのプロジェクトで最も困難だったことと、それをどう乗り越えたか教えていただけますか。」\n応募者: 「はい。前職では納期直前に仕様変更が発生しましたが、優先順位を再設計し、チーム内でタスクを分散することで期日通りにリリースを完了させました。」",
    "q": "【面接の場面】\n面接官: 「これまでのプロジェクトで最も困難だったことと、それをどう乗り越えたか教えていただけますか。」\n応募者: 「はい。前職では納期直前に仕様変更が発生しましたが、優先順位を再設計し、チーム内でタスクを分散することで期日通りにリリースを完了させました。」\n応募者は困難に対してどのような工夫をして解決しましたか。",
    "qEn": "【面接の場面】\n面接官: 「これまでのプロジェクトで最も困難だったことと、それをどう乗り越えたか教えていただけますか。」\n応募者: 「はい。前職では納期直前に仕様変更が発生しましたが、優先順位を再設計し、チーム内でタスクを分散することで期日通りにリリースを完了させました。」\n応募者は困難に対してどのような工夫をして解決しましたか。(How did the applicant solve the challenge?)",
    "options": [
      "クライアントからの仕様変更の要求を全て断った",
      "納期を2ヶ月延長してもらった",
      "1人だけで徹夜をして全部プログラミングした",
      "優先順位を整理し直し、チームで分担して作業を進めた"
    ],
    "optionsEn": [
      "クライアントからの仕様変更の要求を全て断った",
      "納期を2ヶ月延長してもらった",
      "1人だけで徹夜をして全部プログラミングした",
      "優先順位を整理し直し、チームで分担して作業を進めた"
    ],
    "correct": 3,
    "explanation": "Pembahasan Choukai Mensetsu: Pelamar menjawab: 優先順位を再設計し、チーム内でタスクを分散 (mendesain ulang prioritas dan membagi tugas dalam tim).",
    "explanationEn": "Explanation (Listening): Applicant redesigned priorities and distributed tasks across the team ('優先順位を再設計し、チーム内でタスクを分散')."
  },
  {
    "id": "jlpt-ex-n3-68",
    "program": "JLPT",
    "level": "N3",
    "section": "choukai",
    "speakText": "クライアント: 「先ほどお送りした設計書の修正案、ご確認いただけましたでしょうか。」",
    "q": "クライアント: 「先ほどお送りした設計書の修正案、ご確認いただけましたでしょうか。」\n相手に対するビジネス返答として最も適切な敬語はどれですか。",
    "qEn": "クライアント: 「先ほどお送りした設計書の修正案、ご確認いただけましたでしょうか。」\n相手に対するビジネス返答として最も適切な敬語はどれですか。(Select the proper business keigo)",
    "options": [
      "はい、見せてあげました。",
      "はい、ご覧になりました。",
      "はい、ただいま拝見いたしました。問題ございません。",
      "いいえ、確認させてあげます。"
    ],
    "optionsEn": [
      "はい、見せてあげました。",
      "はい、ご覧になりました。",
      "はい、ただいま拝見いたしました。問題ございません。",
      "いいえ、確認させてあげます。"
    ],
    "correct": 2,
    "explanation": "Pembahasan Keigo: Melihat dokumen sendiri di hadapan klien menggunakan Kenjougo (拝見いたしました).",
    "explanationEn": "Explanation (Keigo): Referring to your own act of looking at a client's document uses humble Kenjougo: 拝見いたしました."
  },
  {
    "id": "jlpt-ex-n3-69",
    "program": "JLPT",
    "level": "N3",
    "section": "moji_goi",
    "speakText": "クライアントの要求を＿＿満たす＿＿設計を行う。",
    "q": "クライアントの要求を＿＿満たす＿＿設計を行う。\n「満たす」の読み方はどれですか。",
    "qEn": "クライアントの要求を＿＿満たす＿＿設計を行う。\n「満たす」の読み方はどれですか。(Select the correct reading)",
    "options": [
      "まんす",
      "みたす",
      "はたす",
      "みつす"
    ],
    "optionsEn": [
      "まんす",
      "みたす",
      "はたす",
      "みつす"
    ],
    "correct": 1,
    "explanation": "Pembahasan: 満たす (みたす) = memenuhi (kriteria, kebutuhan klien).",
    "explanationEn": "Explanation: 満たす (みたす) = fulfill / satisfy (requirements)."
  },
  {
    "id": "jlpt-ex-n3-70",
    "program": "JLPT",
    "level": "N3",
    "section": "moji_goi",
    "speakText": "新製品の売れ行きは極めて＿＿順調＿＿だ。",
    "q": "新製品の売れ行きは極めて＿＿順調＿＿だ。\n「順調」の漢字の読みはどれですか。",
    "qEn": "新製品の売れ行きは極めて＿＿順調＿＿だ。\n「順調」の漢字の読みはどれですか。(Select the correct reading)",
    "options": [
      "じゅんちょう",
      "じゅんどう",
      "じゅんてい",
      "じゅんじょう"
    ],
    "optionsEn": [
      "じゅんちょう",
      "じゅんどう",
      "じゅんてい",
      "じゅんじょう"
    ],
    "correct": 0,
    "explanation": "Pembahasan: 順調 (じゅんちょう) = lancar / mulus tanpa kendala.",
    "explanationEn": "Explanation: 順調 (じゅんちょう) = going smoothly / on track."
  },
  {
    "id": "jlpt-ex-n3-71",
    "program": "JLPT",
    "level": "N3",
    "section": "moji_goi",
    "speakText": "朝礼で今日の作業工程をチーム全員に ( 　 ) した。",
    "q": "朝礼で今日の作業工程をチーム全員に ( 　 ) した。\n( 　 ) に入る最も適切なIT・ビジネス用語はどれですか。",
    "qEn": "朝礼で今日の作業工程をチーム全員に ( 　 ) した。\n(Select the appropriate business term)",
    "options": [
      "共感",
      "共同",
      "共通",
      "共有"
    ],
    "optionsEn": [
      "共感",
      "共同",
      "共通",
      "共有"
    ],
    "correct": 3,
    "explanation": "Pembahasan JTC Business Vocab: 情報や工程を共有する = men-share / berbagi info jadwal pekerjaan ke tim.",
    "explanationEn": "Explanation: 共有する = share (information/schedules with the team)."
  },
  {
    "id": "jlpt-ex-n3-72",
    "program": "JLPT",
    "level": "N3",
    "section": "bunpo",
    "speakText": "プログラミングの速さ ( 　 )、社内で彼に敵う者はいない。",
    "q": "プログラミングの速さ ( 　 )、社内で彼に敵う者はいない。\n( 　 ) に入る能力評価の表現はどれですか。",
    "qEn": "プログラミングの速さ ( 　 )、社内で彼に敵う者はいない。\n(Choose the expression highlighting skill)",
    "options": [
      "に際して",
      "にそって",
      "にかけては",
      "につれて"
    ],
    "optionsEn": [
      "に際して",
      "にそって",
      "にかけては",
      "につれて"
    ],
    "correct": 2,
    "explanation": "Pembahasan: [〜にかけては] = kalau bicara soal keahlian dalam bidang tertentu.",
    "explanationEn": "Explanation: [〜にかけては] = when it comes to ability/skill in a domain."
  },
  {
    "id": "jlpt-ex-n3-73",
    "program": "JLPT",
    "level": "N3",
    "section": "bunpo",
    "speakText": "台風が近づいているため、今夜は大雨になる ( 　 ) がある。",
    "q": "台風が近づいているため、今夜は大雨になる ( 　 ) がある。\n( 　 ) に入る懸念を表す文法はどれですか。",
    "qEn": "台風が近づいているため、今夜は大雨になる ( 　 ) がある。\n(Choose the grammar expressing risk)",
    "options": [
      "不安",
      "恐れ",
      "心配",
      "危険"
    ],
    "optionsEn": [
      "不安",
      "恐れ",
      "心配",
      "危険"
    ],
    "correct": 1,
    "explanation": "Pembahasan: [〜恐れがある] = dikhawatirkan / ada potensi bahaya terjadinya bencana.",
    "explanationEn": "Explanation: [〜恐れがある] = there is a risk / danger that X will happen."
  },
  {
    "id": "jlpt-ex-n3-74",
    "program": "JLPT",
    "level": "N3",
    "section": "bunpo",
    "speakText": "この映画は ＿＿ ＿＿ ★ ＿＿ 作られている。\n1: 実話に　2: 忠実に　3: 基づいて　4: 非常に",
    "q": "この映画は ＿＿ ＿＿ ★ ＿＿ 作られている。\n1: 実話に　2: 忠実に　3: 基づいて　4: 非常に\n★に入る番号はどれですか？",
    "qEn": "この映画は ＿＿ ＿＿ ★ ＿＿ 作られている。\n1: 実話に　2: 忠実に　3: 基づいて　4: 非常に\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "2: 忠実に",
      "3: 基づいて",
      "4: 非常に",
      "1: 実話に"
    ],
    "optionsEn": [
      "2: 忠実に",
      "3: 基づいて",
      "4: 非常に",
      "1: 実話に"
    ],
    "correct": 0,
    "explanation": "Pembahasan Susunan: この映画は [1: 実話に] [3: 基づいて] [4: 非常に] [★ 2: 忠実に] 作られている。Bintang adalah nomor 2.",
    "explanationEn": "Explanation: この映画は [1: 実話に] [3: 基づいて] [4: 非常に] [★ 2: 忠実に] 作られている. Position ★ is 2."
  },
  {
    "id": "jlpt-ex-n3-75",
    "program": "JLPT",
    "level": "N3",
    "section": "dokkai",
    "speakText": "【社内チャット 障害報告】\nエンジニアA: 「14:20頃より、決済サービスとのAPI通信でタイムアウトが頻発しています。原因は先方の認証サーバーの負荷集中と判明しました。現在、当方側でリトライ間隔を延長し、エラーハンドリングを強化する修正ブランチを作成中です。15:00にステージングへ反映します。」",
    "q": "【社内チャット 障害報告】\nエンジニアA: 「14:20頃より、決済サービスとのAPI通信でタイムアウトが頻発しています。原因は先方の認証サーバーの負荷集中と判明しました。現在、当方側でリトライ間隔を延長し、エラーハンドリングを強化する修正ブランチを作成中です。15:00にステージングへ反映します。」\nエンジニアAが現在行っている対応は何ですか。",
    "qEn": "【社内チャット 障害報告】\nエンジニアA: 「14:20頃より、決済サービスとのAPI通信でタイムアウトが頻発しています。原因は先方の認証サーバーの負荷集中と判明しました。現在、当方側でリトライ間隔を延長し、エラーハンドリングを強化する修正ブランチを作成中です。15:00にステージングへ反映します。」\nエンジニアAが現在行っている対応は何ですか。(What action is Engineer A currently taking?)",
    "options": [
      "先方の決済サーバーの電源を直接再起動している",
      "ユーザー全員に返金手続きを完了させた",
      "本番サービスを無期限に全面閉鎖している",
      "リトライ間隔を延長しエラー処理を強化する修正コードを作成している"
    ],
    "optionsEn": [
      "先方の決済サーバーの電源を直接再起動している",
      "ユーザー全員に返金手続きを完了させた",
      "本番サービスを無期限に全面閉鎖している",
      "リトライ間隔を延長しエラー処理を強化する修正コードを作成している"
    ],
    "correct": 3,
    "explanation": "Pembahasan JTC IT Reading: Engineer menyatakan jelas: 当方側でリトライ間隔を延長しエラーハンドリングを強化する修正ブランチを作成中.",
    "explanationEn": "Explanation (Reading): Engineer A is creating a fix branch that extends retry intervals and strengthens error handling."
  },
  {
    "id": "jlpt-ex-n3-76",
    "program": "JLPT",
    "level": "N3",
    "section": "choukai",
    "speakText": "A: 「田中さん、さっき頼んだ見積書、先方に送ってくれた？」\n田中: 「すみません、課長の承認印をいただいてから送ろうと思いまして、まだ机の上にあります。」\nA: 「あ、課長ならさっき外出から戻られたよ。すぐ印鑑もらってきて。」\n田中: 「承知いたしました。」",
    "q": "A: 「田中さん、さっき頼んだ見積書、先方に送ってくれた？」\n田中: 「すみません、課長の承認印をいただいてから送ろうと思いまして、まだ机の上にあります。」\nA: 「あ、課長ならさっき外出から戻られたよ。すぐ印鑑もらってきて。」\n田中: 「承知いたしました。」\n田中さんはこの後すぐに何をしますか。",
    "qEn": "A: 「田中さん、さっき頼んだ見積書、先方に送ってくれた？」\n田中: 「すみません、課長の承認印をいただいてから送ろうと思いまして、まだ机の上にあります。」\nA: 「あ、課長ならさっき外出から戻られたよ。すぐ印鑑もらってきて。」\n田中: 「承知いたしました。」\n田中さんはこの後すぐに何をしますか。(What will Tanaka do next?)",
    "options": [
      "見積書を最初から書き直す",
      "承認印なしで先方にそのままメールする",
      "課長に見積書の承認印をもらいに行く",
      "クライアントに電話して断る"
    ],
    "optionsEn": [
      "見積書を最初から書き直す",
      "承認印なしで先方にそのままメールする",
      "課長に見積書の承認印をもらいに行く",
      "クライアントに電話して断る"
    ],
    "correct": 2,
    "explanation": "Pembahasan Choukai: Instruksi jelas: 'すぐ印鑑もらってきて' -> segera minta stempel persetujuan kacho.",
    "explanationEn": "Explanation (Listening): Instructed 'すぐ印鑑もらってきて' — go get the section manager's approval seal for the quote."
  },
  {
    "id": "jlpt-ex-n2-77",
    "program": "JLPT",
    "level": "N2",
    "section": "moji_goi",
    "speakText": "システムの＿＿ぜいじゃくせい＿＿を特定し、緊急パッチを配信した。",
    "q": "システムの＿＿ぜいじゃくせい＿＿を特定し、緊急パッチを配信した。\n「ぜいじゃくせい」の漢字はどれですか。",
    "qEn": "システムの＿＿ぜいじゃくせい＿＿を特定し、緊急パッチを配信した。\n「ぜいじゃくせい」の漢字はどれですか。(Select the correct Kanji)",
    "options": [
      "脆若性",
      "脆弱正",
      "脆弱性",
      "危弱性"
    ],
    "optionsEn": [
      "脆若性",
      "脆弱正",
      "脆弱性",
      "危弱性"
    ],
    "correct": 2,
    "explanation": "Pembahasan: 脆弱性 (ぜいじゃくせい) = security vulnerability / celah keamanan sistem.",
    "explanationEn": "Explanation: 脆弱性 (ぜいじゃくせい) = system/security vulnerability."
  },
  {
    "id": "jlpt-ex-n2-78",
    "program": "JLPT",
    "level": "N2",
    "section": "moji_goi",
    "speakText": "今回の提携には双方の妥協が＿＿不可欠＿＿だ。",
    "q": "今回の提携には双方の妥協が＿＿不可欠＿＿だ。\n「不可欠」の読み方はどれですか。",
    "qEn": "今回の提携には双方の妥協が＿＿不可欠＿＿だ。\n「不可欠」の読み方はどれですか。(Select the correct reading)",
    "options": [
      "ふかけつ",
      "ふかげつ",
      "ふかけち",
      "ふかかん"
    ],
    "optionsEn": [
      "ふかけつ",
      "ふかげつ",
      "ふかけち",
      "ふかかん"
    ],
    "correct": 0,
    "explanation": "Pembahasan: 不可欠 (ふかけつ) = mutlak diperlukan / indispensable.",
    "explanationEn": "Explanation: 不可欠 (ふかけつ) = essential / indispensable."
  },
  {
    "id": "jlpt-ex-n2-79",
    "program": "JLPT",
    "level": "N2",
    "section": "moji_goi",
    "speakText": "急激な円安の進行に ( 　 )、輸出関連企業の業績が回復した。",
    "q": "急激な円安の進行に ( 　 )、輸出関連企業の業績が回復した。\n( 　 ) に入る最も適切な表現はどれですか。",
    "qEn": "急激な円安の進行に ( 　 )、輸出関連企業の業績が回復した。\n(Choose the best expression)",
    "options": [
      "従い",
      "沿って",
      "応じて",
      "伴って"
    ],
    "optionsEn": [
      "従い",
      "沿って",
      "応じて",
      "伴って"
    ],
    "correct": 3,
    "explanation": "Pembahasan: [~に伴って] = seiring dengan / sejalan dengan perubahan besar (depresiasi mata uang yen).",
    "explanationEn": "Explanation: [~に伴って] = along with / accompanying a major trend or change."
  },
  {
    "id": "jlpt-ex-n2-80",
    "program": "JLPT",
    "level": "N2",
    "section": "moji_goi",
    "speakText": "彼女の提案は非常に＿＿画期的＿＿だった。",
    "q": "彼女の提案は非常に＿＿画期的＿＿だった。\n下線部のだいたい同じ意味の表現はどれですか。",
    "qEn": "彼女の提案は非常に＿＿画期的＿＿だった。\n下線部のだいたい同じ意味の表現はどれですか。(Choose the closest meaning)",
    "options": [
      "実現可能性が極めて低い",
      "極めて保守的で伝統的",
      "これまでにないほど新しく革新的",
      "費用が膨大にかかる"
    ],
    "optionsEn": [
      "実現可能性が極めて低い",
      "極めて保守的で伝統的",
      "これまでにないほど新しく革新的",
      "費用が膨大にかかる"
    ],
    "correct": 2,
    "explanation": "Pembahasan: 画期的 (かっきてき) = sangat revolusioner / terobosan yang membuka babak baru.",
    "explanationEn": "Explanation: 画期的 (かっきてき) = groundbreaking / epoch-making."
  },
  {
    "id": "jlpt-ex-n2-81",
    "program": "JLPT",
    "level": "N2",
    "section": "bunpo",
    "speakText": "重大なセキュリティ事故が発生した以上、サービスを一時停止 ( 　 )。",
    "q": "重大なセキュリティ事故が発生した以上、サービスを一時停止 ( 　 )。\n( 　 ) に入る最も適切な文法はどれですか。",
    "qEn": "重大なセキュリティ事故が発生した以上、サービスを一時停止 ( 　 )。\n(Choose the appropriate N2 grammar)",
    "options": [
      "するわけにはいかない",
      "するべきではない",
      "せざるを得ない",
      "するっこない"
    ],
    "optionsEn": [
      "するわけにはいかない",
      "するべきではない",
      "せざるを得ない",
      "するっこない"
    ],
    "correct": 2,
    "explanation": "Pembahasan: 〜ざるを得ない = terpaksa / mau tidak mau harus dilakukan karena kondisi kritis.",
    "explanationEn": "Explanation: 〜ざるを得ない = have no choice but to / cannot help doing."
  },
  {
    "id": "jlpt-ex-n2-82",
    "program": "JLPT",
    "level": "N2",
    "section": "bunpo",
    "speakText": "大変恐縮ですが、お客様のご都合による返品には応じ ( 　 )。",
    "q": "大変恐縮ですが、お客様のご都合による返品には応じ ( 　 )。\n( 　 ) に入るビジネス拒否の敬語表現はどれですか。",
    "qEn": "大変恐縮ですが、お客様のご都合による返品には応じ ( 　 )。\n(Choose the polite business refusal expression)",
    "options": [
      "かねます",
      "えません",
      "きれません",
      "がたいです"
    ],
    "optionsEn": [
      "かねます",
      "えません",
      "きれません",
      "がたいです"
    ],
    "correct": 0,
    "explanation": "Pembahasan Keigo: [Kata kerja akar Masu + かねる] = dengan berat hati tidak dapat kami penuhi (penolakan santun bisnis).",
    "explanationEn": "Explanation (Keigo): [Verb Masu-stem + かねる] = regretfully unable to accommodate."
  },
  {
    "id": "jlpt-ex-n2-83",
    "program": "JLPT",
    "level": "N2",
    "section": "bunpo",
    "speakText": "新市場への進出を ＿＿ ＿＿ ★ ＿＿ 行われた。\n1: 激しい議論が　2: 重役たちの間で　3: めぐって　4: 連日",
    "q": "新市場への進出を ＿＿ ＿＿ ★ ＿＿ 行われた。\n1: 激しい議論が　2: 重役たちの間で　3: めぐって　4: 連日\n★に入る番号はどれですか？",
    "qEn": "新市場への進出を ＿＿ ＿＿ ★ ＿＿ 行われた。\n1: 激しい議論が　2: 重役たちの間で　3: めぐって　4: 連日\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "3: めぐって",
      "4: 連日",
      "2: 重役たちの間で",
      "1: 激しい議論が"
    ],
    "optionsEn": [
      "3: めぐって",
      "4: 連日",
      "2: 重役たちの間で",
      "1: 激しい議論が"
    ],
    "correct": 3,
    "explanation": "Pembahasan Susunan: 新市場への進出を [3: めぐって] [2: 重役たちの間で] [★ 1: 激しい議論が] [4: 連日] 行われた。(Mengenai ekspansi pasar baru, perdebatan sengit berlangsung berhari-hari di antara para eksekutif). Bintang adalah nomor 1.",
    "explanationEn": "Explanation: 新市場への進出を [3: めぐって] [2: 重役たちの間で] [★ 1: 激しい議論が] [4: 連日] 行われた. Position ★ is 1."
  },
  {
    "id": "jlpt-ex-n2-84",
    "program": "JLPT",
    "level": "N2",
    "section": "bunpo",
    "speakText": "プロジェクトが成功したのは ＿＿ ＿＿ ★ ＿＿ ほかならない。\n1: 努力と　2: チーム全員の　3: 団結に　4: たゆまぬ",
    "q": "プロジェクトが成功したのは ＿＿ ＿＿ ★ ＿＿ ほかならない。\n1: 努力と　2: チーム全員の　3: 団結に　4: たゆまぬ\n★に入る番号はどれですか？",
    "qEn": "プロジェクトが成功したのは ＿＿ ＿＿ ★ ＿＿ ほかならない。\n1: 努力と　2: チーム全員の　3: 団結に　4: たゆまぬ\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "3: 団結に",
      "2: チーム全員の",
      "4: たゆまぬ",
      "1: 努力と"
    ],
    "optionsEn": [
      "3: 団結に",
      "2: チーム全員の",
      "4: たゆまぬ",
      "1: 努力と"
    ],
    "correct": 0,
    "explanation": "Pembahasan Susunan: プロジェクトが成功したのは [2: チーム全員の] [4: たゆまぬ] [1: 努力と] [★ 3: 団結に] ほかならない。(Keberhasilan proyek tidak lain adalah berkat kerja keras tanpa henti dan kekompakan seluruh anggota tim). Bintang adalah nomor 3.",
    "explanationEn": "Explanation: プロジェクトが成功したのは [2: チーム全員の] [4: たゆまぬ] [1: 努力と] [★ 3: 団結に] ほかならない. Position ★ is 3."
  },
  {
    "id": "jlpt-ex-n2-85",
    "program": "JLPT",
    "level": "N2",
    "section": "dokkai",
    "speakText": "【現代のリーダーシップ論】\n近年、トップダウン型の指示命令ではなく、現場の自律性を重んじる「サーバントリーダーシップ」が脚光を浴びている。リーダーの役割は決定を下すこと以上に、メンバーが直面する障害を取り除き、能力を最大限発揮できる環境を整えることにシフトしているのである。しかし、緊急の危機対応においては依然として迅速果断な意思決定が不可欠であり、状況に応じた柔軟なリーダーシップの使い分けが求められる。",
    "q": "【現代のリーダーシップ論】\n近年、トップダウン型の指示命令ではなく、現場の自律性を重んじる「サーバントリーダーシップ」が脚光を浴びている。リーダーの役割は決定を下すこと以上に、メンバーが直面する障害を取り除き、能力を最大限発揮できる環境を整えることにシフトしているのである。しかし、緊急の危機対応においては依然として迅速果断な意思決定が不可欠であり、状況に応じた柔軟なリーダーシップの使い分けが求められる。\n筆者が主張する現代のリーダーシップとして最も合致するものはどれですか。",
    "qEn": "【現代のリーダーシップ論】\n近年、トップダウン型の指示命令ではなく、現場の自律性を重んじる「サーバントリーダーシップ」が脚光を浴びている。リーダーの役割は決定を下すこと以上に、メンバーが直面する障害を取り除き、能力を最大限発揮できる環境を整えることにシフトしているのである。しかし、緊急の危機対応においては依然として迅速果断な意思決定が不可欠であり、状況に応じた柔軟なリーダーシップの使い分けが求められる。\n筆者が主張する現代のリーダーシップとして最も合致するものはどれですか。(Which view matches the author's argument?)",
    "options": [
      "常にトップダウンで強い命令を下し続けることが最善である",
      "危機管理の場面では多数決でじっくり話し合うべきである",
      "日常は環境支援を重視しつつ、危機時には迅速果断に決断する柔軟性が必要である",
      "指示を一切出さず、すべての判断を現場に丸投げすべきである"
    ],
    "optionsEn": [
      "常にトップダウンで強い命令を下し続けることが最善である",
      "危機管理の場面では多数決でじっくり話し合うべきである",
      "日常は環境支援を重視しつつ、危機時には迅速果断に決断する柔軟性が必要である",
      "指示を一切出さず、すべての判断を現場に丸投げすべきである"
    ],
    "correct": 2,
    "explanation": "Pembahasan Dokkai: Paragraf menyimpulkan: fleksibilitas memadukan dukungan otonomi tim dengan keputusan tegas cepat saat krisis.",
    "explanationEn": "Explanation (Reading): Author emphasizes flexibly combining everyday team support with swift, decisive leadership in crises."
  },
  {
    "id": "jlpt-ex-n2-86",
    "program": "JLPT",
    "level": "N2",
    "section": "choukai",
    "speakText": "上司: 「君、先方の部長へのアポイント、来週の火曜日に取り付けられたかい？」\n部下: 「あいにく火曜日はご出張中とのことでして、水曜日の午後3時であればお時間をいただけるとのことでした。」\n上司: 「そうか、じゃあ水曜日で確定させておいてくれ。」",
    "q": "上司: 「君、先方の部長へのアポイント、来週の火曜日に取り付けられたかい？」\n部下: 「あいにく火曜日はご出張中とのことでして、水曜日の午後3時であればお時間をいただけるとのことでした。」\n上司: 「そうか、じゃあ水曜日で確定させておいてくれ。」\n部下は次に何をしますか。",
    "qEn": "上司: 「君、先方の部長へのアポイント、来週の火曜日に取り付けられたかい？」\n部下: 「あいにく火曜日はご出張中とのことでして、水曜日の午後3時であればお時間をいただけるとのことでした。」\n上司: 「そうか、じゃあ水曜日で確定させておいてくれ。」\n部下は次に何をしますか。(What will the subordinate do next?)",
    "options": [
      "水曜日午後3時の面談日程を正式に確定させる",
      "アポイントの約束をすべてキャンセルする",
      "先方の社長に別の連絡を入れる",
      "火曜日に出張先まで出向いて直談判する"
    ],
    "optionsEn": [
      "水曜日午後3時の面談日程を正式に確定させる",
      "アポイントの約束をすべてキャンセルする",
      "先方の社長に別の連絡を入れる",
      "火曜日に出張先まで出向いて直談判する"
    ],
    "correct": 0,
    "explanation": "Pembahasan Choukai: Atasan menyetujui: 'じゃあ水曜日で確定させておいてくれ' (Kalau begitu tolong jadwalkan fix di hari Rabu).",
    "explanationEn": "Explanation (Listening): Manager approves: 'じゃあ水曜日で確定させておいてくれ' (confirm Wednesday at 3 PM)."
  },
  {
    "id": "jlpt-ex-n2-87",
    "program": "JLPT",
    "level": "N2",
    "section": "moji_goi",
    "speakText": "プロジェクトの進捗に＿＿遅延＿＿が生じている。",
    "q": "プロジェクトの進捗に＿＿遅延＿＿が生じている。\n「遅延」の読み方はどれですか。",
    "qEn": "プロジェクトの進捗に＿＿遅延＿＿が生じている。\n「遅延」の読み方はどれですか。(Select the correct reading)",
    "options": [
      "おくれ",
      "ちえき",
      "ちかん",
      "ちえん"
    ],
    "optionsEn": [
      "おくれ",
      "ちえき",
      "ちかん",
      "ちえん"
    ],
    "correct": 3,
    "explanation": "Pembahasan: 遅延 (ちえん) = keterlambatan / delay.",
    "explanationEn": "Explanation: 遅延 (ちえん) = delay / falling behind schedule."
  },
  {
    "id": "jlpt-ex-n2-88",
    "program": "JLPT",
    "level": "N2",
    "section": "moji_goi",
    "speakText": "彼はチームの＿＿けんいんしゃ＿＿として活躍した。",
    "q": "彼はチームの＿＿けんいんしゃ＿＿として活躍した。\n「けんいんしゃ」の漢字はどれですか。",
    "qEn": "彼はチームの＿＿けんいんしゃ＿＿として活躍した。\n「けんいんしゃ」の漢字はどれですか。(Select the correct Kanji)",
    "options": [
      "牽引車",
      "牽引者",
      "兼引車",
      "検引者"
    ],
    "optionsEn": [
      "牽引車",
      "牽引者",
      "兼引車",
      "検引者"
    ],
    "correct": 0,
    "explanation": "Pembahasan: 牽引 (けんいん) = lokomotif pendorong / penggerak kemajuan tim.",
    "explanationEn": "Explanation: 牽引者 (けんいんしゃ) = driving force / trailblazer of a team."
  },
  {
    "id": "jlpt-ex-n2-89",
    "program": "JLPT",
    "level": "N2",
    "section": "bunpo",
    "speakText": "法律の規定 ( 　 )、厳正に対処いたします。",
    "q": "法律の規定 ( 　 )、厳正に対処いたします。\n( 　 ) に入る適切な表現はどれですか。",
    "qEn": "法律の規定 ( 　 )、厳正に対処いたします。\n(Choose the appropriate expression)",
    "options": [
      "に先立って",
      "を契機に",
      "に則って",
      "を限りに"
    ],
    "optionsEn": [
      "に先立って",
      "を契機に",
      "に則って",
      "を限りに"
    ],
    "correct": 2,
    "explanation": "Pembahasan: [〜に則って] = berlandaskan / sesuai dengan aturan hukum dan adat.",
    "explanationEn": "Explanation: [〜に則って] = in accordance with rules, customs, or law."
  },
  {
    "id": "jlpt-ex-n2-90",
    "program": "JLPT",
    "level": "N2",
    "section": "bunpo",
    "speakText": "時代の急速な変化 ＿＿ ＿＿ ★ ＿＿ ならない。\n1: ビジネスモデルも　2: に伴い　3: 変革せざるを　4: 我々の",
    "q": "時代の急速な変化 ＿＿ ＿＿ ★ ＿＿ ならない。\n1: ビジネスモデルも　2: に伴い　3: 変革せざるを　4: 我々の\n★に入る番号はどれですか？",
    "qEn": "時代の急速な変化 ＿＿ ＿＿ ★ ＿＿ ならない。\n1: ビジネスモデルも　2: に伴い　3: 変革せざるを　4: 我々の\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "1: ビジネスモデルも",
      "4: 我々の",
      "3: 変革せざるを",
      "2: に伴い"
    ],
    "optionsEn": [
      "1: ビジネスモデルも",
      "4: 我々の",
      "3: 変革せざるを",
      "2: に伴い"
    ],
    "correct": 0,
    "explanation": "Pembahasan Susunan: 時代の急速な変化 [2: に伴い] [4: 我々の] [★ 1: ビジネスモデルも] [3: 変革せざるを] ならない。Bintang adalah nomor 1.",
    "explanationEn": "Explanation: 時代の急速な変化 [2: に伴い] [4: 我々の] [★ 1: ビジネスモデルも] [3: 変革せざるを] ならない. Position ★ is 1."
  },
  {
    "id": "jlpt-ex-n2-91",
    "program": "JLPT",
    "level": "N2",
    "section": "dokkai",
    "speakText": "【DX推進に関する社内レポート】\nデジタルトランスフォーメーション (DX) の本質は、単に既存の業務を紙からクラウドツールへと置き換えることではない。真のDXとは、データとデジタル技術を活用して顧客体験を根本から再定義し、組織の意思決定スピードを劇的に加速させる企業文化の変革そのものである。ツール導入をゴールと錯覚する組織は、莫大なコストを投じながらも期待した成果を得られない罠に陥りやすい。",
    "q": "【DX推進に関する社内レポート】\nデジタルトランスフォーメーション (DX) の本質は、単に既存の業務を紙からクラウドツールへと置き換えることではない。真のDXとは、データとデジタル技術を活用して顧客体験を根本から再定義し、組織の意思決定スピードを劇的に加速させる企業文化の変革そのものである。ツール導入をゴールと錯覚する組織は、莫大なコストを投じながらも期待した成果を得られない罠に陥りやすい。\n筆者が警鐘を鳴らしている「DXの罠」とはどのようなことですか。",
    "qEn": "【DX推進に関する社内レポート】\nデジタルトランスフォーメーション (DX) の本質は、単に既存の業務を紙からクラウドツールへと置き換えることではない。真のDXとは、データとデジタル技術を活用して顧客体験を根本から再定義し、組織の意思決定スピードを劇的に加速させる企業文化の変革そのものである。ツール導入をゴールと錯覚する組織は、莫大なコストを投じながらも期待した成果を得られない罠に陥りやすい。\n筆者が警鐘を鳴らしている「DXの罠」とはどのようなことですか。(What is the 'DX trap' the author warns about?)",
    "options": [
      "社員全員にプログラミングを強制すること",
      "顧客の要望を完全に無視して開発を進めること",
      "クラウドツールに一切投資せず、すべての業務を紙に戻すこと",
      "ツールの導入自体を目的化してしまい、組織文化やビジネスの本質的変革を怠ること"
    ],
    "optionsEn": [
      "社員全員にプログラミングを強制すること",
      "顧客の要望を完全に無視して開発を進めること",
      "クラウドツールに一切投資せず、すべての業務を紙に戻すこと",
      "ツールの導入自体を目的化してしまい、組織文化やビジネスの本質的変革を怠ること"
    ],
    "correct": 3,
    "explanation": "Pembahasan Dokkai N2: 筆者批判: 'ツール導入をゴールと錯覚する組織は期待した成果を得られない' (terjebak menganggap adopsi tools sebagai tujuan akhir).",
    "explanationEn": "Explanation (N2 Reading): Treating tool adoption as the end goal instead of transforming organizational culture and business value."
  },
  {
    "id": "jlpt-ex-n2-92",
    "program": "JLPT",
    "level": "N2",
    "section": "choukai",
    "speakText": "役員: 「来期の新卒採用だが、エンジニア枠を前年比50%増員したいと考えている。採用チームの感触はどうかな。」\n採用責任者: 「国内の母集団形成には限界がございますので、東南アジアを中心とするグローバル人材のダイレクトリクルーティングを並行して強化すべきと存じます。」\n役員: 「なるほど、合理的だ。具体的な提案書を来週までにまとめてくれ。」",
    "q": "役員: 「来期の新卒採用だが、エンジニア枠を前年比50%増員したいと考えている。採用チームの感触はどうかな。」\n採用責任者: 「国内の母集団形成には限界がございますので、東南アジアを中心とするグローバル人材のダイレクトリクルーティングを並行して強化すべきと存じます。」\n役員: 「なるほど、合理的だ。具体的な提案書を来週までにまとめてくれ。」\n採用責任者はエンジニア増員のためにどのような方針を提案しましたか。",
    "qEn": "役員: 「来期の新卒採用だが、エンジニア枠を前年比50%増員したいと考えている。採用チームの感触はどうかな。」\n採用責任者: 「国内の母集団形成には限界がございますので、東南アジアを中心とするグローバル人材のダイレクトリクルーティングを並行して強化すべきと存じます。」\n役員: 「なるほど、合理的だ。具体的な提案書を来週までにまとめてくれ。」\n採用責任者はエンジニア増員のためにどのような方針を提案しましたか。(What hiring strategy was proposed?)",
    "options": [
      "国内だけでなく東南アジアなどグローバル人材の直接スカウトを強化する",
      "エンジニアの採用目標人数を大幅に削減する",
      "採用基準を極端に下げて未経験者のみを採用する",
      "国内の大学だけに限定して会社説明会を開く"
    ],
    "optionsEn": [
      "国内だけでなく東南アジアなどグローバル人材の直接スカウトを強化する",
      "エンジニアの採用目標人数を大幅に削減する",
      "採用基準を極端に下げて未経験者のみを採用する",
      "国内の大学だけに限定して会社説明会を開く"
    ],
    "correct": 0,
    "explanation": "Pembahasan Choukai N2: Tanggapan recruiter jelas: グローバル人材のダイレクトリクルーティングを並行して強化 (memperkuat direct recruiting talenta global Asia Tenggara).",
    "explanationEn": "Explanation (N2 Listening): Strengthen direct recruiting of global talent centered in Southeast Asia alongside domestic hiring."
  },
  {
    "id": "jlpt-ex-n1-93",
    "program": "JLPT",
    "level": "N1",
    "section": "moji_goi",
    "speakText": "過密なスケジュールのため、計画の変更を＿＿余儀なくされた＿＿。",
    "q": "過密なスケジュールのため、計画の変更を＿＿余儀なくされた＿＿。\n「余儀なくされた」の意味として最も適切なものはどれですか。",
    "qEn": "過密なスケジュールのため、計画の変更を＿＿余儀なくされた＿＿。\n「余儀なくされた」の意味として最も適切なものはどれですか。(Choose the closest meaning)",
    "options": [
      "予期していなかった喜ばしい展開になった",
      "自然消滅して何も行われなかった",
      "他の選択肢がなく、やむを得ずそうなった (terpaksa harus)",
      "周囲の強い反対を押し切って強行した"
    ],
    "optionsEn": [
      "予期していなかった喜ばしい展開になった",
      "自然消滅して何も行われなかった",
      "他の選択肢がなく、やむを得ずそうなった (was forced to / had no other option)",
      "周囲の強い反対を押し切って強行した"
    ],
    "correct": 2,
    "explanation": "Pembahasan N1 Moji-Goi: [〜を余儀なくされる] = terpaksa harus dilakukan tanpa ada pilihan lain.",
    "explanationEn": "Explanation (N1): [〜を余儀なくされる] = be forced/compelled to do X with no other choice."
  },
  {
    "id": "jlpt-ex-n1-94",
    "program": "JLPT",
    "level": "N1",
    "section": "moji_goi",
    "speakText": "彼の軽率な行動は非難されて＿＿しかるべき＿＿だ。",
    "q": "彼の軽率な行動は非難されて＿＿しかるべき＿＿だ。\n「しかるべき」の意味として最も適切なものはどれですか。",
    "qEn": "彼の軽率な行動は非難されて＿＿しかるべき＿＿だ。\n「しかるべき」の意味として最も適切なものはどれですか。(Choose the closest meaning)",
    "options": [
      "当然そうであるべきだ (wajar dan sudah sepatutnya)",
      "許容されるべきだ",
      "めったにないことだ",
      "絶対に避けるべきだ"
    ],
    "optionsEn": [
      "当然そうであるべきだ (naturally / rightly deserves to)",
      "許容されるべきだ",
      "めったにないことだ",
      "絶対に避けるべきだ"
    ],
    "correct": 0,
    "explanation": "Pembahasan: 然るべき (しかるべき) = sudah semestinya / sepatutnya demikian.",
    "explanationEn": "Explanation: 然るべき (しかるべき) = appropriate / rightly deserved."
  },
  {
    "id": "jlpt-ex-n1-95",
    "program": "JLPT",
    "level": "N1",
    "section": "moji_goi",
    "speakText": "顧客の信頼を裏切るような行為は、企業の存亡に ( 　 ) 重大な問題である。",
    "q": "顧客の信頼を裏切るような行為は、企業の存亡に ( 　 ) 重大な問題である。\n( 　 ) に入る最も適切な表現はどれですか。",
    "qEn": "顧客の信頼を裏切るような行為は、企業の存亡に ( 　 ) 重大な問題である。\n(Choose the best expression)",
    "options": [
      "則した",
      "沿った",
      "基づく",
      "関わる"
    ],
    "optionsEn": [
      "則した",
      "沿った",
      "基づく",
      "関わる"
    ],
    "correct": 3,
    "explanation": "Pembahasan: [~に関わる] = menyangkut / mempertaruhkan hal vital (存亡に関わる = menyangkut hidup matinya perusahaan).",
    "explanationEn": "Explanation: [~に関わる] = affect / have a crucial bearing on (存亡に関わる = affect a company's very survival)."
  },
  {
    "id": "jlpt-ex-n1-96",
    "program": "JLPT",
    "level": "N1",
    "section": "bunpo",
    "speakText": "公金を私的に流用するなど、言語道断であり、卑劣 ( 　 )。",
    "q": "公金を私的に流用するなど、言語道断であり、卑劣 ( 　 )。\n( 　 ) に入る極度を表すN1文法はどれですか。",
    "qEn": "公金を私的に流用するなど、言語道断であり、卑劣 ( 　 )。\n(Choose the N1 grammar indicating extreme degree)",
    "options": [
      "極まりない",
      "極まらない",
      "きわめる",
      "きわまりそう"
    ],
    "optionsEn": [
      "極まりない",
      "極まらない",
      "きわめる",
      "きわまりそう"
    ],
    "correct": 0,
    "explanation": "Pembahasan: [〜極まりない] = sangat amat / sungguh tak termaafkan (digunakan untuk emosi kecaman kuat).",
    "explanationEn": "Explanation: [〜極まりない] = exceedingly / utterly (often paired with strong criticism)."
  },
  {
    "id": "jlpt-ex-n1-97",
    "program": "JLPT",
    "level": "N1",
    "section": "bunpo",
    "speakText": "世界的な金融危機のあおりを受けて、業績不振の老舗企業が倒産を ＿＿ ＿＿ ★ ＿＿ 至った。\n1: 余儀なくされるに　2: 各地で　3: 相次いで　4: までに",
    "q": "世界的な金融危機のあおりを受けて、業績不振の老舗企業が倒産を ＿＿ ＿＿ ★ ＿＿ 至った。\n1: 余儀なくされるに　2: 各地で　3: 相次いで　4: までに\n★に入る番号はどれですか？",
    "qEn": "世界的な金融危機のあおりを受けて、業績不振の老舗企業が倒産を ＿＿ ＿＿ ★ ＿＿ 至った。\n1: 余儀なくされるに　2: 各地で　3: 相次いで　4: までに\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "2: 各地で",
      "4: までに",
      "1: 余儀なくされるに",
      "3: 相次いで"
    ],
    "optionsEn": [
      "2: 各地で",
      "4: までに",
      "1: 余儀なくされるに",
      "3: 相次いで"
    ],
    "correct": 2,
    "explanation": "Pembahasan Susunan: 世界的な金融危機のあおりを受けて、業績不振の老舗企業が [2: 各地で] [3: 相次いで] [倒産を] [★ 1: 余儀なくされるに] 至った。Posisi bintang adalah nomor 1.",
    "explanationEn": "Explanation: 世界的な金融危機のあおりを受けて、業績不振の老舗企業が [2: 各地で] [3: 相次いで] [4: までに / 倒産を] [★ 1: 余儀なくされるに] 至った. Position ★ is 1."
  },
  {
    "id": "jlpt-ex-n1-98",
    "program": "JLPT",
    "level": "N1",
    "section": "bunpo",
    "speakText": "彼一流のユーモアは、 ＿＿ ＿＿ ★ ＿＿ 絶妙なものである。\n1: 経験と洞察力が　2: あっての　3: 長年の　4: 豊かな",
    "q": "彼一流のユーモアは、 ＿＿ ＿＿ ★ ＿＿ 絶妙なものである。\n1: 経験と洞察力が　2: あっての　3: 長年の　4: 豊かな\n★に入る番号はどれですか？",
    "qEn": "彼一流のユーモアは、 ＿＿ ＿＿ ★ ＿＿ 絶妙なものである。\n1: 経験と洞察力が　2: あっての　3: 長年の　4: 豊かな\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "4: 豊かな",
      "2: あっての",
      "1: 経験と洞察力が",
      "3: 長年の"
    ],
    "optionsEn": [
      "4: 豊かな",
      "2: あっての",
      "1: 経験と洞察力が",
      "3: 長年の"
    ],
    "correct": 2,
    "explanation": "Pembahasan Susunan: 彼一流のユーモアは、 [3: 長年の] [4: 豊かな] [★ 1: 経験と洞察力が] [2: あっての] 絶妙なものである。(Humor khas kelas satunya hanya bisa terwujud berkat pengalaman bertahun-tahun dan daya wawasannya yang kaya). Bintang adalah nomor 1.",
    "explanationEn": "Explanation: 彼一流のユーモアは、[3: 長年の] [4: 豊かな] [★ 1: 経験と洞察力が] [2: あっての] 絶妙なものである. Position ★ is 1."
  },
  {
    "id": "jlpt-ex-n1-99",
    "program": "JLPT",
    "level": "N1",
    "section": "dokkai",
    "speakText": "【科学技術と倫理の相克】\n生成AIの飛躍的発展は、生産性の革命的向上をもたらす一方で、著作権の侵害、ディープフェイクによる世論誘導、さらには知的労働の根幹を揺るがす倫理的ジレンマを突きつけている。技術革新のスピードに法規制が追いつかない現状において、求められるのは単なる事後的な規制ではなく、開発思想そのものに人間中心の倫理規範を組み込む「インテグリティ・バイ・デザイン」の確立である。",
    "q": "【科学技術と倫理の相克】\n生成AIの飛躍的発展は、生産性の革命的向上をもたらす一方で、著作権の侵害、ディープフェイクによる世論誘導、さらには知的労働の根幹を揺るがす倫理的ジレンマを突きつけている。技術革新のスピードに法規制が追いつかない現状において、求められるのは単なる事後的な規制ではなく、開発思想そのものに人間中心の倫理規範を組み込む「インテグリティ・バイ・デザイン」の確立である。\n筆者が最も強調している現代のAI技術への向き合い方はどれですか。",
    "qEn": "【科学技術と倫理の相克】\n生成AIの飛躍的発展は、生産性の革命的向上をもたらす一方で、著作権の侵害、ディープフェイクによる世論誘導、さらには知的労働の根幹を揺るがす倫理的ジレンマを突きつけている。技術革新のスピードに法規制が追いつかない現状において、求められるのは単なる事後的な規制ではなく、開発思想そのものに人間中心の倫理規範を組み込む「インテグリティ・バイ・デザイン」の確立である。\n筆者が最も強調している現代のAI技術への向き合い方はどれですか。(Which stance does the author emphasize?)",
    "options": [
      "法規制が整うまでAIの社会実装を一切認めないこと",
      "市場原理にすべてを任せ、規制を一切撤廃すること",
      "すべてのAI研究開発を即座に全面禁止すること",
      "技術開発の初期構想段階から倫理的規範を設計に組み込むこと"
    ],
    "optionsEn": [
      "法規制が整うまでAIの社会実装を一切認めないこと",
      "市場原理にすべてを任せ、規制を一切撤廃すること",
      "すべてのAI研究開発を即座に全面禁止すること",
      "技術開発の初期構想段階から倫理的規範を設計に組み込むこと"
    ],
    "correct": 3,
    "explanation": "Pembahasan Dokkai N1: 筆者強調: '開発思想そのものに人間中心の倫理規範を組み込む「インテグリティ・バイ・デザイン」の確立' (menanamkan etika berpusat pada manusia sejak tahap desain).",
    "explanationEn": "Explanation (N1 Reading): Embedding human-centered ethical norms directly into design from the initial development stage ('Integrity by Design')."
  },
  {
    "id": "jlpt-ex-n1-100",
    "program": "JLPT",
    "level": "N1",
    "section": "choukai",
    "speakText": "役員: 「今回の不祥事に関する第三者委員会の調査報告書、目を通したが、ガバナンスの欠如を痛烈に批判されているね。」\n広報部長: 「はい。明日午前の記者会見におきましては、弁明に終始することなく、抜本的な再発防止策と経営責任の所在を真摯に表明すべきと存じます。」",
    "q": "役員: 「今回の不祥事に関する第三者委員会の調査報告書、目を通したが、ガバナンスの欠如を痛烈に批判されているね。」\n広報部長: 「はい。明日午前の記者会見におきましては、弁明に終始することなく、抜本的な再発防止策と経営責任の所在を真摯に表明すべきと存じます。」\n広報部長は明日の記者会見でどのような対応をとるべきだと進言していますか。",
    "qEn": "役員: 「今回の不祥事に関する第三者委員会の調査報告書、目を通したが、ガバナンスの欠如を痛烈に批判されているね。」\n広報部長: 「はい。明日午前の記者会見におきましては、弁明に終始することなく、抜本的な再発防止策と経営責任の所在を真摯に表明すべきと存じます。」\n広報部長は明日の記者会見でどのような対応をとるべきだと進言していますか。(What response does the PR director advise?)",
    "options": [
      "言い訳をせず、具体的な再発防止策と責任の所在を真摯に示すこと",
      "自社の正当性を主張して第三者委員会の報告書を否定すること",
      "記者会見を無期限に延期して騒ぎが収まるのを待つこと",
      "すべての責任を担当部署の社員個人に帰すること"
    ],
    "optionsEn": [
      "言い訳をせず、具体的な再発防止策と責任の所在を真摯に示すこと",
      "自社の正当性を主張して第三者委員会の報告書を否定すること",
      "記者会見を無期限に延期して騒ぎが収まるのを待つこと",
      "すべての責任を担当部署の社員個人に帰すること"
    ],
    "correct": 0,
    "explanation": "Pembahasan Choukai N1: 広報部長進言: '弁明に終始することなく、抜本的な再発防止策と経営責任の所在を真摯に表明' (tidak berfokus pada pembelaan diri, melainkan tindakan pencegahan nyata dan tanggung jawab).",
    "explanationEn": "Explanation (N1 Listening): Instead of making excuses, earnestly present fundamental preventive measures and clarify executive accountability."
  },
  {
    "id": "jlpt-ex-n1-101",
    "program": "JLPT",
    "level": "N1",
    "section": "moji_goi",
    "speakText": "長年の研究がついに実を結び、業界の＿＿礎＿＿を築いた。",
    "q": "長年の研究がついに実を結び、業界の＿＿礎＿＿を築いた。\n「礎」の読み方はどれですか。",
    "qEn": "長年の研究がついに実を結び、業界の＿＿礎＿＿を築いた。\n「礎」の読み方はどれですか。(Select the correct reading)",
    "options": [
      "もと",
      "きそ",
      "いしずえ",
      "かなめ"
    ],
    "optionsEn": [
      "もと",
      "きそ",
      "いしずえ",
      "かなめ"
    ],
    "correct": 2,
    "explanation": "Pembahasan N1 Kanji: 礎 (いしずえ) = fondasi / batu penjuru peradaban / industri.",
    "explanationEn": "Explanation (N1 Kanji): 礎 (いしずえ) = foundation / cornerstone."
  },
  {
    "id": "jlpt-ex-n1-102",
    "program": "JLPT",
    "level": "N1",
    "section": "moji_goi",
    "speakText": "新興勢力の台頭により、市場の勢力図が＿＿塗り替えられた＿＿。",
    "q": "新興勢力の台頭により、市場の勢力図が＿＿塗り替えられた＿＿。\n「塗り替えられた」の意味として最も適切なものはどれですか。",
    "qEn": "新興勢力の台頭により、市場の勢力図が＿＿塗り替えられた＿＿。\n「塗り替えられた」の意味として最も適切なものはどれですか。(Choose the closest meaning)",
    "options": [
      "過去の記録がすべて抹消された",
      "取引がすべて白紙撤回された",
      "情勢が劇的に一変した (peta kekuatan berubah drastis)",
      "表面の色だけが塗り直された"
    ],
    "optionsEn": [
      "過去の記録がすべて抹消された",
      "取引がすべて白紙撤回された",
      "情勢が劇的に一変した (the landscape was completely reshaped)",
      "表面の色だけが塗り直された"
    ],
    "correct": 2,
    "explanation": "Pembahasan: 勢力図が塗り替えられる = peta kekuatan pasar berubah total.",
    "explanationEn": "Explanation: 勢力図が塗り替えられる = the competitive map/balance of power changes dramatically."
  },
  {
    "id": "jlpt-ex-n1-103",
    "program": "JLPT",
    "level": "N1",
    "section": "bunpo",
    "speakText": "幾多の困難を ＿＿ ＿＿ ★ ＿＿ 成功を掴んだ。\n1: 乗り越えての　2: 末に　3: チームの執念が　4: あってこそ",
    "q": "幾多の困難を ＿＿ ＿＿ ★ ＿＿ 成功を掴んだ。\n1: 乗り越えての　2: 末に　3: チームの執念が　4: あってこそ\n★に入る番号はどれですか？",
    "qEn": "幾多の困難を ＿＿ ＿＿ ★ ＿＿ 成功を掴んだ。\n1: 乗り越えての　2: 末に　3: チームの執念が　4: あってこそ\n★に入る番号はどれですか？(Select position ★)",
    "options": [
      "4: あってこそ",
      "1: 乗り越えての",
      "2: 末に",
      "3: チームの執念が"
    ],
    "optionsEn": [
      "4: あってこそ",
      "1: 乗り越えての",
      "2: 末に",
      "3: チームの執念が"
    ],
    "correct": 3,
    "explanation": "Pembahasan Susunan: 幾多の困難を [1: 乗り越えての] [2: 末に] [★ 3: チームの執念が] [4: あってこそ] 成功を掴んだ。Bintang adalah nomor 3.",
    "explanationEn": "Explanation: 幾多の困難を [1: 乗り越えての] [2: 末に] [★ 3: チームの執念が] [4: あってこそ] 成功を掴んだ. Position ★ is 3."
  },
  {
    "id": "jlpt-ex-n1-104",
    "program": "JLPT",
    "level": "N1",
    "section": "bunpo",
    "speakText": "最高責任者たる者、いかなる緊急事態においても冷静さを失う ( 　 )。",
    "q": "最高責任者たる者、いかなる緊急事態においても冷静さを失う ( 　 )。\n( 　 ) に入る道義的禁止を表すN1文法はどれですか。",
    "qEn": "最高責任者たる者、いかなる緊急事態においても冷静さを失う ( 　 )。\n(Choose the N1 formal prohibition pattern)",
    "options": [
      "べからず",
      "まじき",
      "ものか",
      "ことなし"
    ],
    "optionsEn": [
      "べからず",
      "まじき",
      "ものか",
      "ことなし"
    ],
    "correct": 0,
    "explanation": "Pembahasan: 〜べからず = tidak boleh / pantang dilakukan (larangan keras formal).",
    "explanationEn": "Explanation: 〜べからず = must not / should never (formal prohibition)."
  },
  {
    "id": "jlpt-ex-n1-105",
    "program": "JLPT",
    "level": "N1",
    "section": "dokkai",
    "speakText": "【学術と批評: 言語の変容について】\n言語は固定された規範ではなく、話者の社会的実践の中で絶えず再構築される動的な生態系である。新語や俗語の発生を「乱れ」と断ずる純血主義的言語観は、言語が本来備えている時代適応の柔軟性を看過している。歴史を紐解けば、今日典雅とされる古典語の多くも、当時の日常語が精錬された結果にすぎない。言語の生命力は、規範の墨守ではなく、変容を許容する受容性にこそ宿るのである。",
    "q": "【学術と批評: 言語の変容について】\n言語は固定された規範ではなく、話者の社会的実践の中で絶えず再構築される動的な生態系である。新語や俗語の発生を「乱れ」と断ずる純血主義的言語観は、言語が本来備えている時代適応の柔軟性を看過している。歴史を紐解けば、今日典雅とされる古典語の多くも、当時の日常語が精錬された結果にすぎない。言語の生命力は、規範の墨守ではなく、変容を許容する受容性にこそ宿るのである。\n筆者の主張と最も合致するものはどれですか。",
    "qEn": "【学術と批評: 言語の変容について】\n言語は固定された規範ではなく、話者の社会的実践の中で絶えず再構築される動的な生態系である。新語や俗語の発生を「乱れ」と断ずる純血主義的言語観は、言語が本来備えている時代適応の柔軟性を看過している。歴史を紐解けば、今日典雅とされる古典語の多くも、当時の日常語が精錬された結果にすぎない。言語の生命力は、規範の墨守ではなく、変容を許容する受容性にこそ宿るのである。\n筆者の主張と最も合致するものはどれですか。(Which statement aligns best with the author?)",
    "options": [
      "すべての新語や俗語を厳格に排除し、古典の文法規則のみを永久に遵守すべきである",
      "言語の真の生命力は、時代や社会の変化に応じて柔軟に変容していく受容性にある",
      "言語の変化は文化の退廃を意味するため、政府が強制的に統制すべきである",
      "日常会話で使われる言葉には何の価値もなく、学術用語のみが研究に値する"
    ],
    "optionsEn": [
      "すべての新語や俗語を厳格に排除し、古典の文法規則のみを永久に遵守すべきである",
      "言語の真の生命力は、時代や社会の変化に応じて柔軟に変容していく受容性にある",
      "言語の変化は文化の退廃を意味するため、政府が強制的に統制すべきである",
      "日常会話で使われる言葉には何の価値もなく、学術用語のみが研究に値する"
    ],
    "correct": 1,
    "explanation": "Pembahasan Dokkai N1: 筆者結論: '言語の生命力は、規範の墨守ではなく、変容を許容する受容性にこそ宿る' (daya hidup bahasa terletak pada fleksibilitas beradaptasi dengan perubahan zaman).",
    "explanationEn": "Explanation (N1 Reading): Language vitality lies not in rigid purism, but in openness to evolving alongside era and society."
  },
  {
    "id": "jlpt-ex-n1-106",
    "program": "JLPT",
    "level": "N1",
    "section": "choukai",
    "speakText": "社長: 「経営企画部、新規事業の立ち上げに関して、社内公募制度の応募状況はどうなっているかね。」\n企画部長: 「予想を上回る若手社員からの応募が集まっております。ただ、事業計画の収益モデルに詰めが甘い提案も散見されるため、外部のインキュベーターによるメンターシップを導入し、ブラッシュアップを図る所存です。」\n社長: 「うむ、挑戦の芽を摘まぬよう、手厚い伴走体制を整えてくれたまえ。」",
    "q": "社長: 「経営企画部、新規事業の立ち上げに関して、社内公募制度の応募状況はどうなっているかね。」\n企画部長: 「予想を上回る若手社員からの応募が集まっております。ただ、事業計画の収益モデルに詰めが甘い提案も散見されるため、外部のインキュベーターによるメンターシップを導入し、ブラッシュアップを図る所存です。」\n社長: 「うむ、挑戦の芽を摘まぬよう、手厚い伴走体制を整えてくれたまえ。」\n企画部長は若手の新規事業提案に対してどのような支援策を行う予定ですか。",
    "qEn": "社長: 「経営企画部、新規事業の立ち上げに関して、社内公募制度の応募状況はどうなっているかね。」\n企画部長: 「予想を上回る若手社員からの応募が集まっております。ただ、事業計画の収益モデルに詰めが甘い提案も散見されるため、外部のインキュベーターによるメンターシップを導入し、ブラッシュアップを図る所存です。」\n社長: 「うむ、挑戦の芽を摘まぬよう、手厚い伴走体制を整えてくれたまえ。」\n企画部長は若手の新規事業提案に対してどのような支援策を行う予定ですか。(What support measure will the planning director introduce?)",
    "options": [
      "若手社員の応募を禁止し、管理職のみに限定する",
      "社内公募制度そのものを中止する",
      "外部の専門メンターによる指導を導入して計画の収益性を磨き上げる",
      "収益性が甘い提案をすべて即座に不合格として却下する"
    ],
    "optionsEn": [
      "若手社員の応募を禁止し、管理職のみに限定する",
      "社内公募制度そのものを中止する",
      "外部の専門メンターによる指導を導入して計画の収益性を磨き上げる",
      "収益性が甘い提案をすべて即座に不合格として却下する"
    ],
    "correct": 2,
    "explanation": "Pembahasan Choukai N1: 企画部長の対応: '外部のインキュベーターによるメンターシップを導入し、ブラッシュアップを図る' (membimbing dan mematangkan model bisnis bersama mentor profesional luar).",
    "explanationEn": "Explanation (N1 Listening): Bring in external incubator mentorship to polish the business plans' monetization models."
  },
  {
    "id": "jlpt-ex-n1-107",
    "program": "JLPT",
    "level": "N1",
    "section": "moji_goi",
    "speakText": "新技術の導入によって作業効率が飛躍的に ( 　 )。",
    "q": "新技術の導入によって作業効率が飛躍的に ( 　 )。\n( 　 ) に入る最も適切な漢字語はどれですか。",
    "qEn": "新技術の導入によって作業効率が飛躍的に ( 　 )。\n(Choose the best Kanji compound)",
    "options": [
      "停滞した",
      "喪失した",
      "低下した",
      "向上した"
    ],
    "optionsEn": [
      "停滞した",
      "喪失した",
      "低下した",
      "向上した"
    ],
    "correct": 3,
    "explanation": "Pembahasan N1: 向上 (こうじょう) = peningkatan/kemajuan kualitas maupun efisiensi.",
    "explanationEn": "Explanation (N1): 向上 (こうじょう) = improvement / elevation in quality or efficiency."
  },
  {
    "id": "jlpt-ex-n1-108",
    "program": "JLPT",
    "level": "N1",
    "section": "bunpo",
    "speakText": "彼の長年の努力を ( 　 )、今回の受賞は当然の結果と言える。",
    "q": "彼の長年の努力を ( 　 )、今回の受賞は当然の結果と言える。\nN1 formal: 'Mengingat / menimbang kerja kerasnya selama ini':",
    "qEn": "彼の長年の努力を ( 　 )、今回の受賞は当然の結果と言える。\n(Formal N1: 'Considering / given his years of effort:')",
    "options": [
      "思えばこそ",
      "思わんばかりに",
      "思いきや",
      "思うまじき"
    ],
    "optionsEn": [
      "思えばこそ",
      "思わんばかりに",
      "思いきや",
      "思うまじき"
    ],
    "correct": 0,
    "explanation": "Pembahasan N1: 〜を思えば / 〜ばこそ menandai alasan kuat di balik pencapaian.",
    "explanationEn": "Explanation (N1): 〜を思えば / 〜ばこそ highlights a compelling reason behind an outcome."
  },
  {
    "id": "jlpt-ex-n1-109",
    "program": "JLPT",
    "level": "N1",
    "section": "moji_goi",
    "speakText": "会議での発言は、客観的なデータに ( 　 ) ものでなければならない。",
    "q": "会議での発言は、客観的なデータに ( 　 ) ものでなければならない。\nKolokasi N1 'berlandaskan data objektif':",
    "qEn": "会議での発言は、客観的なデータに ( 　 ) ものでなければならない。\n(N1 Collocation: 'based on objective data:')",
    "options": [
      "背いた",
      "基づいた",
      "反した",
      "離れた"
    ],
    "optionsEn": [
      "背いた",
      "基づいた",
      "反した",
      "離れた"
    ],
    "correct": 1,
    "explanation": "Pembahasan N1: 〜に基づく (もとづく) = didasarkan / berlandaskan.",
    "explanationEn": "Explanation (N1): 〜に基づく (もとづく) = be grounded/based upon."
  },
  {
    "id": "jlpt-ex-n1-110",
    "program": "JLPT",
    "level": "N1",
    "section": "bunpo",
    "speakText": "どんなに困難な状況に陥ろう ( 　 )、諦めるわけにはいかない。",
    "q": "どんなに困難な状況に陥ろう ( 　 )、諦めるわけにはいかない。\nPola konsesif klasik N1 pasangan kata kerja bentuk Volitional (陥ろう〜):",
    "qEn": "どんなに困難な状況に陥ろう ( 　 )、諦めるわけにはいかない。\n(Classical N1 concessive paired with volitional form:)",
    "options": [
      "なり",
      "がてら",
      "とも",
      "つつ"
    ],
    "optionsEn": [
      "なり",
      "がてら",
      "とも",
      "つつ"
    ],
    "correct": 2,
    "explanation": "Pembahasan N1: Volitional + とも / と = bagaimanapun / sekalipun terjadi demikian.",
    "explanationEn": "Explanation (N1): Volitional + とも / と = no matter what / even if X occurs."
  },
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

export const EXPANDED_GRAMMAR_MODULES: GrammarModuleItem[] = [
  {
    "id": "jlpt-gx-n5-1",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜は〜です",
    "structure": "〜は〜です (X is Y)",
    "meaning": "X adalah Y",
    "example": "私は学生です",
    "reading": "わたしはがくせいです",
    "translation": "I am a student",
    "drillQuestion": "Apa fungsi / arti pola 「〜は〜です」 pada: 私は学生です?",
    "drillOptions": [
      "diawali dengan / bermula dari...",
      "dikhawatirkan / ada bahaya bahwa...",
      "dari X sampai Y",
      "X adalah Y"
    ],
    "drillAnswer": 3,
    "meaningEn": "X is Y",
    "drillQuestionEn": "What is the function / meaning of 「〜は〜です」 in: 私は学生です?",
    "drillOptionsEn": [
      "starting with / beginning with",
      "there is a risk/fear that",
      "from X to Y",
      "X is Y"
    ]
  },
  {
    "id": "jlpt-gx-n5-2",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜じゃありません",
    "structure": "〜じゃありません (X is not Y)",
    "meaning": "X bukan Y",
    "example": "猫じゃありません",
    "reading": "ねこじゃありません",
    "translation": "It is not a cat",
    "drillQuestion": "Apa fungsi / arti pola 「〜じゃありません」 pada: 猫じゃありません?",
    "drillOptions": [
      "X bukan Y",
      "katanya X",
      "dari X sampai Y",
      "berusaha X"
    ],
    "drillAnswer": 0,
    "meaningEn": "X is not Y",
    "drillQuestionEn": "What is the function / meaning of 「〜じゃありません」 in: 猫じゃありません?",
    "drillOptionsEn": [
      "X is not Y",
      "I heard X",
      "from X to Y",
      "try to do X"
    ]
  },
  {
    "id": "jlpt-gx-n5-3",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜が好きです",
    "structure": "〜が好きです (like X)",
    "meaning": "suka X",
    "example": "音楽が好きです",
    "reading": "おんがくがすきです",
    "translation": "I like music",
    "drillQuestion": "Apa fungsi / arti pola 「〜が好きです」 pada: 音楽が好きです?",
    "drillOptions": [
      "tepat di tengah-tengah sedang melakukan...",
      "untuk X",
      "suka X",
      "seharusnya X"
    ],
    "drillAnswer": 2,
    "meaningEn": "like X",
    "drillQuestionEn": "What is the function / meaning of 「〜が好きです」 in: 音楽が好きです?",
    "drillOptionsEn": [
      "in the middle of doing",
      "in order to X",
      "like X",
      "should/expected X"
    ]
  },
  {
    "id": "jlpt-gx-n5-4",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜がほしい",
    "structure": "〜がほしい (want X)",
    "meaning": "ingin X",
    "example": "水がほしい",
    "reading": "みずがほしい",
    "translation": "I want water",
    "drillQuestion": "Apa fungsi / arti pola 「〜がほしい」 pada: 水がほしい?",
    "drillOptions": [
      "daripada X",
      "terlalu X",
      "ingin X",
      "tolong X"
    ],
    "drillAnswer": 2,
    "meaningEn": "want X",
    "drillQuestionEn": "What is the function / meaning of 「〜がほしい」 in: 水がほしい?",
    "drillOptionsEn": [
      "more than X",
      "too much X",
      "want X",
      "please do X"
    ]
  },
  {
    "id": "jlpt-gx-n5-5",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜を〜ます",
    "structure": "〜を〜ます (do X (polite))",
    "meaning": "melakukan X (sopan)",
    "example": "本を読みます",
    "reading": "ほんをよみます",
    "translation": "I read a book",
    "drillQuestion": "Apa fungsi / arti pola 「〜を〜ます」 pada: 本を読みます?",
    "drillOptions": [
      "pernah X",
      "kalau bicara soal keahlian dalam hal...",
      "mudah untuk... / sulit untuk...",
      "melakukan X (sopan)"
    ],
    "drillAnswer": 3,
    "meaningEn": "do X (polite)",
    "drillQuestionEn": "What is the function / meaning of 「〜を〜ます」 in: 本を読みます?",
    "drillOptionsEn": [
      "have done X",
      "when it comes to / regarding skill in",
      "easy to do / hard to do",
      "do X (polite)"
    ]
  },
  {
    "id": "jlpt-gx-n5-6",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜に行きます",
    "structure": "〜に行きます (go to X)",
    "meaning": "pergi ke X",
    "example": "学校に行きます",
    "reading": "がっこうにいきます",
    "translation": "I go to school",
    "drillQuestion": "Apa fungsi / arti pola 「〜に行きます」 pada: 学校に行きます?",
    "drillOptions": [
      "pergi ke X",
      "bisa X",
      "tidak X",
      "tepat di tengah-tengah sedang melakukan..."
    ],
    "drillAnswer": 0,
    "meaningEn": "go to X",
    "drillQuestionEn": "What is the function / meaning of 「〜に行きます」 in: 学校に行きます?",
    "drillOptionsEn": [
      "go to X",
      "can do X",
      "not do X",
      "in the middle of doing"
    ]
  },
  {
    "id": "jlpt-gx-n5-7",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜で〜ます",
    "structure": "〜で〜ます (do at/by X)",
    "meaning": "di/dengan X",
    "example": "電車で行きます",
    "reading": "でんしゃでいきます",
    "translation": "I go by train",
    "drillQuestion": "Apa fungsi / arti pola 「〜で〜ます」 pada: 電車で行きます?",
    "drillOptions": [
      "sambil / sekalian mengerjakan tujuan lain",
      "di/dengan X",
      "pergi ke X",
      "ketika X"
    ],
    "drillAnswer": 1,
    "meaningEn": "do at/by X",
    "drillQuestionEn": "What is the function / meaning of 「〜で〜ます」 in: 電車で行きます?",
    "drillOptionsEn": [
      "while doing ... at the same time",
      "do at/by X",
      "go to X",
      "when X"
    ]
  },
  {
    "id": "jlpt-gx-n5-8",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜から〜まで",
    "structure": "〜から〜まで (from X to Y)",
    "meaning": "dari X sampai Y",
    "example": "9時から5時まで",
    "reading": "くじからごじまで",
    "translation": "from 9 to 5",
    "drillQuestion": "Apa fungsi / arti pola 「〜から〜まで」 pada: 9時から5時まで?",
    "drillOptions": [
      "dari X sampai Y",
      "terlanjur X",
      "minta tolong X",
      "melakukan X (sopan)"
    ],
    "drillAnswer": 0,
    "meaningEn": "from X to Y",
    "drillQuestionEn": "What is the function / meaning of 「〜から〜まで」 in: 9時から5時まで?",
    "drillOptionsEn": [
      "from X to Y",
      "end up doing X",
      "have someone do X",
      "do X (polite)"
    ]
  },
  {
    "id": "jlpt-gx-n5-9",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜ている",
    "structure": "〜ている (doing X (progressive))",
    "meaning": "sedang X",
    "example": "食べている",
    "reading": "たべている",
    "translation": "I am eating",
    "drillQuestion": "Apa fungsi / arti pola 「〜ている」 pada: 食べている?",
    "drillOptions": [
      "tidak boleh X",
      "ketika X",
      "tepat di tengah-tengah sedang melakukan...",
      "sedang X"
    ],
    "drillAnswer": 3,
    "meaningEn": "be doing X",
    "drillQuestionEn": "What is the function / meaning of 「〜ている」 in: 食べている?",
    "drillOptionsEn": [
      "must not do X",
      "when X",
      "in the middle of doing",
      "be doing X"
    ]
  },
  {
    "id": "jlpt-gx-n5-10",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜た (past)",
    "structure": "〜た (past) (did X)",
    "meaning": "telah X",
    "example": "食べた",
    "reading": "たべた",
    "translation": "I ate",
    "drillQuestion": "Apa fungsi / arti pola 「〜た (past)」 pada: 食べた?",
    "drillOptions": [
      "telah X",
      "seharusnya X",
      "seiring dengan / bersamaan dengan perubahan...",
      "padahal X"
    ],
    "drillAnswer": 0,
    "meaningEn": "did X",
    "drillQuestionEn": "What is the function / meaning of 「〜た (past)」 in: 食べた?",
    "drillOptionsEn": [
      "did X",
      "should/expected X",
      "as ... changes / along with",
      "despite X"
    ]
  },
  {
    "id": "jlpt-gx-n5-11",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜ない (negative)",
    "structure": "〜ない (negative) (not do X)",
    "meaning": "tidak X",
    "example": "食べない",
    "reading": "たべない",
    "translation": "I don't eat",
    "drillQuestion": "Apa fungsi / arti pola 「〜ない (negative)」 pada: 食べない?",
    "drillOptions": [
      "kelihatannya X",
      "tidak X",
      "X dilakukan pada saya",
      "ingin X"
    ],
    "drillAnswer": 1,
    "meaningEn": "not do X",
    "drillQuestionEn": "What is the function / meaning of 「〜ない (negative)」 in: 食べない?",
    "drillOptionsEn": [
      "looks like X",
      "not do X",
      "X is done to me",
      "want X"
    ]
  },
  {
    "id": "jlpt-gx-n5-12",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜てください",
    "structure": "〜てください (please do X)",
    "meaning": "tolong X",
    "example": "見てください",
    "reading": "みてください",
    "translation": "please look",
    "drillQuestion": "Apa fungsi / arti pola 「〜てください」 pada: 見てください?",
    "drillOptions": [
      "tolong X",
      "sebelum X",
      "kalau bicara soal keahlian dalam hal...",
      "X adalah Y"
    ],
    "drillAnswer": 0,
    "meaningEn": "please do X",
    "drillQuestionEn": "What is the function / meaning of 「〜てください」 in: 見てください?",
    "drillOptionsEn": [
      "please do X",
      "before X",
      "when it comes to / regarding skill in",
      "X is Y"
    ]
  },
  {
    "id": "jlpt-gx-n5-13",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜てもいいですか",
    "structure": "〜てもいいですか (may I do X?)",
    "meaning": "bolehkah X?",
    "example": "写真を撮ってもいいですか",
    "reading": "しゃしんをとってもいいですか",
    "translation": "May I take a photo?",
    "drillQuestion": "Apa fungsi / arti pola 「〜てもいいですか」 pada: 写真を撮ってもいいですか?",
    "drillOptions": [
      "harus X",
      "ingin X",
      "tidak mungkin / tidak bisa begitu saja (alasan moral/tanggung jawab)",
      "bolehkah X?"
    ],
    "drillAnswer": 3,
    "meaningEn": "may I do X?",
    "drillQuestionEn": "What is the function / meaning of 「〜てもいいですか」 in: 写真を撮ってもいいですか?",
    "drillOptionsEn": [
      "must do X",
      "want X",
      "cannot afford to / impossible due to social/moral reasons",
      "may I do X?"
    ]
  },
  {
    "id": "jlpt-gx-n5-14",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜てはいけません",
    "structure": "〜てはいけません (must not do X)",
    "meaning": "tidak boleh X",
    "example": "走ってはいけません",
    "reading": "はしってはいけません",
    "translation": "You must not run",
    "drillQuestion": "Apa fungsi / arti pola 「〜てはいけません」 pada: 走ってはいけません?",
    "drillOptions": [
      "bisa X",
      "padahal X",
      "tidak boleh X",
      "kalau bicara soal keahlian dalam hal..."
    ],
    "drillAnswer": 2,
    "meaningEn": "must not do X",
    "drillQuestionEn": "What is the function / meaning of 「〜てはいけません」 in: 走ってはいけません?",
    "drillOptionsEn": [
      "can do X",
      "despite X",
      "must not do X",
      "when it comes to / regarding skill in"
    ]
  },
  {
    "id": "jlpt-gx-n5-15",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜なければなりません",
    "structure": "〜なければなりません (must do X)",
    "meaning": "harus X",
    "example": "勉強しなければなりません",
    "reading": "べんきょうしなければなりません",
    "translation": "I must study",
    "drillQuestion": "Apa fungsi / arti pola 「〜なければなりません」 pada: 勉強しなければなりません?",
    "drillOptions": [
      "tidak mungkin / tidak bisa begitu saja (alasan moral/tanggung jawab)",
      "harus X",
      "X adalah Y",
      "tidak X"
    ],
    "drillAnswer": 1,
    "meaningEn": "must do X",
    "drillQuestionEn": "What is the function / meaning of 「〜なければなりません」 in: 勉強しなければなりません?",
    "drillOptionsEn": [
      "cannot afford to / impossible due to social/moral reasons",
      "must do X",
      "X is Y",
      "not do X"
    ]
  },
  {
    "id": "jlpt-gx-n5-16",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜ことができる",
    "structure": "〜ことができる (can do X)",
    "meaning": "bisa X",
    "example": "泳ぐことができる",
    "reading": "およぐことができる",
    "translation": "I can swim",
    "drillQuestion": "Apa fungsi / arti pola 「〜ことができる」 pada: 泳ぐことができる?",
    "drillOptions": [
      "bisa X",
      "suka X",
      "katanya X",
      "di/dengan X"
    ],
    "drillAnswer": 0,
    "meaningEn": "can do X",
    "drillQuestionEn": "What is the function / meaning of 「〜ことができる」 in: 泳ぐことができる?",
    "drillOptionsEn": [
      "can do X",
      "like X",
      "I heard X",
      "do at/by X"
    ]
  },
  {
    "id": "jlpt-gx-n5-17",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜のほうが",
    "structure": "〜のほうが (X is more)",
    "meaning": "X lebih",
    "example": "犬のほうが好き",
    "reading": "いぬのほうがすき",
    "translation": "I prefer dogs",
    "drillQuestion": "Apa fungsi / arti pola 「〜のほうが」 pada: 犬のほうが好き?",
    "drillOptions": [
      "terlalu X",
      "melakukan X untuk orang lain",
      "khusus terbatas hanya untuk...",
      "X lebih"
    ],
    "drillAnswer": 3,
    "meaningEn": "X is more",
    "drillQuestionEn": "What is the function / meaning of 「〜のほうが」 in: 犬のほうが好き?",
    "drillOptionsEn": [
      "too much X",
      "do X for someone",
      "limited to / only for",
      "X is more"
    ]
  },
  {
    "id": "jlpt-gx-n5-18",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜より",
    "structure": "〜より (more than X)",
    "meaning": "daripada X",
    "example": "猫より犬",
    "reading": "ねこよりいぬ",
    "translation": "dogs more than cats",
    "drillQuestion": "Apa fungsi / arti pola 「〜より」 pada: 猫より犬?",
    "drillOptions": [
      "daripada X",
      "melakukan X (sopan)",
      "X adalah Y",
      "bolehkah X?"
    ],
    "drillAnswer": 0,
    "meaningEn": "more than X",
    "drillQuestionEn": "What is the function / meaning of 「〜より」 in: 猫より犬?",
    "drillOptionsEn": [
      "more than X",
      "do X (polite)",
      "X is Y",
      "may I do X?"
    ]
  },
  {
    "id": "jlpt-gx-n5-19",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜と思います",
    "structure": "〜と思います (I think X)",
    "meaning": "saya pikir X",
    "example": "面白いと思います",
    "reading": "おもしろいとおもいます",
    "translation": "I think it's interesting",
    "drillQuestion": "Apa fungsi / arti pola 「〜と思います」 pada: 面白いと思います?",
    "drillOptions": [
      "telah X",
      "tolong X",
      "saya pikir X",
      "bolehkah X?"
    ],
    "drillAnswer": 2,
    "meaningEn": "I think X",
    "drillQuestionEn": "What is the function / meaning of 「〜と思います」 in: 面白いと思います?",
    "drillOptionsEn": [
      "did X",
      "please do X",
      "I think X",
      "may I do X?"
    ]
  },
  {
    "id": "jlpt-gx-n5-20",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜つもりです",
    "structure": "〜つもりです (intend to X)",
    "meaning": "berencana X",
    "example": "行くつもりです",
    "reading": "いくつもりです",
    "translation": "I intend to go",
    "drillQuestion": "Apa fungsi / arti pola 「〜つもりです」 pada: 行くつもりです?",
    "drillOptions": [
      "berencana X",
      "jika X maka Y",
      "sedang X",
      "melakukan X dan Y"
    ],
    "drillAnswer": 0,
    "meaningEn": "intend to X",
    "drillQuestionEn": "What is the function / meaning of 「〜つもりです」 in: 行くつもりです?",
    "drillOptionsEn": [
      "intend to X",
      "if X then Y",
      "be doing X",
      "do things like X and Y"
    ]
  },
  {
    "id": "jlpt-gx-n5-21",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜たことがある",
    "structure": "〜たことがある (have done X)",
    "meaning": "pernah X",
    "example": "日本に行ったことがある",
    "reading": "にほんにいったことがある",
    "translation": "I have been to Japan",
    "drillQuestion": "Apa fungsi / arti pola 「〜たことがある」 pada: 日本に行ったことがある?",
    "drillOptions": [
      "suka X",
      "luar biasa tak terkatakan (sangat tak terlukiskan)",
      "ingin X",
      "pernah X"
    ],
    "drillAnswer": 3,
    "meaningEn": "have done X",
    "drillQuestionEn": "What is the function / meaning of 「〜たことがある」 in: 日本に行ったことがある?",
    "drillOptionsEn": [
      "like X",
      "indescribably / words cannot describe",
      "want X",
      "have done X"
    ]
  },
  {
    "id": "jlpt-gx-n5-22",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜たり〜たりする",
    "structure": "〜たり〜たりする (do things like X and Y)",
    "meaning": "melakukan X dan Y",
    "example": "歌ったり踊ったりする",
    "reading": "うたったりおどったりする",
    "translation": "sing, dance, etc.",
    "drillQuestion": "Apa fungsi / arti pola 「〜たり〜たりする」 pada: 歌ったり踊ったりする?",
    "drillOptions": [
      "melakukan X dan Y",
      "sulit X",
      "tidak mungkin / tidak bisa begitu saja (alasan moral/tanggung jawab)",
      "X lebih"
    ],
    "drillAnswer": 0,
    "meaningEn": "do things like X and Y",
    "drillQuestionEn": "What is the function / meaning of 「〜たり〜たりする」 in: 歌ったり踊ったりする?",
    "drillOptionsEn": [
      "do things like X and Y",
      "hard to X",
      "cannot afford to / impossible due to social/moral reasons",
      "X is more"
    ]
  },
  {
    "id": "jlpt-gx-n5-23",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜とき",
    "structure": "〜とき (when X)",
    "meaning": "ketika X",
    "example": "子供のとき",
    "reading": "こどものとき",
    "translation": "when I was a child",
    "drillQuestion": "Apa fungsi / arti pola 「〜とき」 pada: 子供のとき?",
    "drillOptions": [
      "sulit X",
      "ketika X",
      "padahal X",
      "mudah untuk... / sulit untuk..."
    ],
    "drillAnswer": 1,
    "meaningEn": "when X",
    "drillQuestionEn": "What is the function / meaning of 「〜とき」 in: 子供のとき?",
    "drillOptionsEn": [
      "hard to X",
      "when X",
      "despite X",
      "easy to do / hard to do"
    ]
  },
  {
    "id": "jlpt-gx-n5-24",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜前に",
    "structure": "〜前に (before X)",
    "meaning": "sebelum X",
    "example": "食べる前に",
    "reading": "たべるまえに",
    "translation": "before eating",
    "drillQuestion": "Apa fungsi / arti pola 「〜前に」 pada: 食べる前に?",
    "drillOptions": [
      "suka X",
      "berdasarkan pada (data, fakta, hukum)",
      "sebelum X",
      "kalau bicara soal keahlian dalam hal..."
    ],
    "drillAnswer": 2,
    "meaningEn": "before X",
    "drillQuestionEn": "What is the function / meaning of 「〜前に」 in: 食べる前に?",
    "drillOptionsEn": [
      "like X",
      "based on / on the basis of",
      "before X",
      "when it comes to / regarding skill in"
    ]
  },
  {
    "id": "jlpt-gx-n5-25",
    "program": "JLPT",
    "level": "N5",
    "pattern": "〜あとで",
    "structure": "〜あとで (after X)",
    "meaning": "setelah X",
    "example": "食べたあとで",
    "reading": "たべたあとで",
    "translation": "after eating",
    "drillQuestion": "Apa fungsi / arti pola 「〜あとで」 pada: 食べたあとで?",
    "drillOptions": [
      "suka X",
      "sambil / sekalian mengerjakan tujuan lain",
      "membuat/membiarkan X",
      "setelah X"
    ],
    "drillAnswer": 3,
    "meaningEn": "after X",
    "drillQuestionEn": "What is the function / meaning of 「〜あとで」 in: 食べたあとで?",
    "drillOptionsEn": [
      "like X",
      "while doing ... at the same time",
      "make/let do X",
      "after X"
    ]
  },
  {
    "id": "jlpt-gx-n4-26",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜ようにする",
    "structure": "〜ようにする (try to do X)",
    "meaning": "berusaha X",
    "example": "早く寝るようにする",
    "reading": "はやくねるようにする",
    "translation": "try to sleep early",
    "drillQuestion": "Apa fungsi / arti pola 「〜ようにする」 pada: 早く寝るようにする?",
    "drillOptions": [
      "berusaha X",
      "tidak mungkin / tidak bisa begitu saja (alasan moral/tanggung jawab)",
      "coba X",
      "kelihatannya X"
    ],
    "drillAnswer": 0,
    "meaningEn": "try to do X",
    "drillQuestionEn": "What is the function / meaning of 「〜ようにする」 in: 早く寝るようにする?",
    "drillOptionsEn": [
      "try to do X",
      "cannot afford to / impossible due to social/moral reasons",
      "try doing X",
      "looks like X"
    ]
  },
  {
    "id": "jlpt-gx-n4-27",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜そうです (looks)",
    "structure": "〜そうです (looks) (looks like X)",
    "meaning": "kelihatannya X",
    "example": "おいしそうです",
    "reading": "おいしそうです",
    "translation": "It looks delicious",
    "drillQuestion": "Apa fungsi / arti pola 「〜そうです (looks)」 pada: おいしそうです?",
    "drillOptions": [
      "katanya X",
      "kelihatannya X",
      "mudah untuk... / sulit untuk...",
      "coba X"
    ],
    "drillAnswer": 1,
    "meaningEn": "looks like X",
    "drillQuestionEn": "What is the function / meaning of 「〜そうです (looks)」 in: おいしそうです?",
    "drillOptionsEn": [
      "I heard X",
      "looks like X",
      "easy to do / hard to do",
      "try doing X"
    ]
  },
  {
    "id": "jlpt-gx-n4-28",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜そうです (hearsay)",
    "structure": "〜そうです (hearsay) (I heard X)",
    "meaning": "katanya X",
    "example": "明日雨が降るそうです",
    "reading": "あしたあめがふるそうです",
    "translation": "I heard it will rain tomorrow",
    "drillQuestion": "Apa fungsi / arti pola 「〜そうです (hearsay)」 pada: 明日雨が降るそうです?",
    "drillOptions": [
      "katanya X",
      "mungkin X",
      "pasti / tidak diragukan lagi",
      "padahal X"
    ],
    "drillAnswer": 0,
    "meaningEn": "I heard X",
    "drillQuestionEn": "What is the function / meaning of 「〜そうです (hearsay)」 in: 明日雨が降るそうです?",
    "drillOptionsEn": [
      "I heard X",
      "might X",
      "must be / without doubt",
      "despite X"
    ]
  },
  {
    "id": "jlpt-gx-n4-29",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜かもしれない",
    "structure": "〜かもしれない (might X)",
    "meaning": "mungkin X",
    "example": "遅れるかもしれない",
    "reading": "おくれるかもしれない",
    "translation": "I might be late",
    "drillQuestion": "Apa fungsi / arti pola 「〜かもしれない」 pada: 遅れるかもしれない?",
    "drillOptions": [
      "berlumuran / belepotan seluruhnya dengan (lumpur, darah, hutang)",
      "sangat amat / sungguh keterlaluan (emosi kuat)",
      "seputar perdebatan / menyangkut perselisihan",
      "mungkin X"
    ],
    "drillAnswer": 3,
    "meaningEn": "might X",
    "drillQuestionEn": "What is the function / meaning of 「〜かもしれない」 in: 遅れるかもしれない?",
    "drillOptionsEn": [
      "be covered/soaked all over with (mud, blood, debt)",
      "extremely / completely lacking / scandalous",
      "concerning / surrounding a dispute or debate",
      "might X"
    ]
  },
  {
    "id": "jlpt-gx-n4-30",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜はずです",
    "structure": "〜はずです (should/expected X)",
    "meaning": "seharusnya X",
    "example": "もう届くはずです",
    "reading": "もうとどくはずです",
    "translation": "It should arrive by now",
    "drillQuestion": "Apa fungsi / arti pola 「〜はずです」 pada: もう届くはずです?",
    "drillOptions": [
      "mudah untuk... / sulit untuk...",
      "mudah X",
      "seharusnya X",
      "bisa X"
    ],
    "drillAnswer": 2,
    "meaningEn": "should/expected X",
    "drillQuestionEn": "What is the function / meaning of 「〜はずです」 in: もう届くはずです?",
    "drillOptionsEn": [
      "easy to do / hard to do",
      "easy to X",
      "should/expected X",
      "can do X"
    ]
  },
  {
    "id": "jlpt-gx-n4-31",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜てあげる",
    "structure": "〜てあげる (do X for someone)",
    "meaning": "melakukan X untuk orang lain",
    "example": "教えてあげる",
    "reading": "おしえてあげる",
    "translation": "I'll teach you",
    "drillQuestion": "Apa fungsi / arti pola 「〜てあげる」 pada: 教えてあげる?",
    "drillOptions": [
      "sulit / tidak dapat kami penuhi (penolakan sopan bisnis)",
      "melakukan X untuk orang lain",
      "tepat di tengah-tengah sedang melakukan...",
      "minta tolong X"
    ],
    "drillAnswer": 1,
    "meaningEn": "do X for someone",
    "drillQuestionEn": "What is the function / meaning of 「〜てあげる」 in: 教えてあげる?",
    "drillOptionsEn": [
      "cannot do / unable to do politely",
      "do X for someone",
      "in the middle of doing",
      "have someone do X"
    ]
  },
  {
    "id": "jlpt-gx-n4-32",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜てもらう",
    "structure": "〜てもらう (have someone do X)",
    "meaning": "minta tolong X",
    "example": "手伝ってもらう",
    "reading": "てつだってもらう",
    "translation": "have someone help me",
    "drillQuestion": "Apa fungsi / arti pola 「〜てもらう」 pada: 手伝ってもらう?",
    "drillOptions": [
      "minta tolong X",
      "bolehkah X?",
      "berusaha X",
      "tanpa X"
    ],
    "drillAnswer": 0,
    "meaningEn": "have someone do X",
    "drillQuestionEn": "What is the function / meaning of 「〜てもらう」 in: 手伝ってもらう?",
    "drillOptionsEn": [
      "have someone do X",
      "may I do X?",
      "try to do X",
      "without doing X"
    ]
  },
  {
    "id": "jlpt-gx-n4-33",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜てくれる",
    "structure": "〜てくれる (someone does X for me)",
    "meaning": "seseorang X untuk saya",
    "example": "友達が教えてくれた",
    "reading": "ともだちがおしえてくれた",
    "translation": "My friend taught me",
    "drillQuestion": "Apa fungsi / arti pola 「〜てくれる」 pada: 友達が教えてくれた?",
    "drillOptions": [
      "diawali dengan / bermula dari...",
      "kalau bicara soal keahlian dalam hal...",
      "kelihatannya X",
      "seseorang X untuk saya"
    ],
    "drillAnswer": 3,
    "meaningEn": "someone does X for me",
    "drillQuestionEn": "What is the function / meaning of 「〜てくれる」 in: 友達が教えてくれた?",
    "drillOptionsEn": [
      "starting with / beginning with",
      "when it comes to / regarding skill in",
      "looks like X",
      "someone does X for me"
    ]
  },
  {
    "id": "jlpt-gx-n4-34",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜受身 (passive)",
    "structure": "〜受身 (passive) (X is done to me)",
    "meaning": "X dilakukan pada saya",
    "example": "先生に褒められた",
    "reading": "せんせいにほめられた",
    "translation": "I was praised by the teacher",
    "drillQuestion": "Apa fungsi / arti pola 「〜受身 (passive)」 pada: 先生に褒められた?",
    "drillOptions": [
      "coba X",
      "katanya X",
      "X dilakukan pada saya",
      "berusaha X"
    ],
    "drillAnswer": 2,
    "meaningEn": "X is done to me",
    "drillQuestionEn": "What is the function / meaning of 「〜受身 (passive)」 in: 先生に褒められた?",
    "drillOptionsEn": [
      "try doing X",
      "I heard X",
      "X is done to me",
      "try to do X"
    ]
  },
  {
    "id": "jlpt-gx-n4-35",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜使役 (causative)",
    "structure": "〜使役 (causative) (make/let do X)",
    "meaning": "membuat/membiarkan X",
    "example": "子供を遊ばせる",
    "reading": "こどもをあそばせる",
    "translation": "Let the children play",
    "drillQuestion": "Apa fungsi / arti pola 「〜使役 (causative)」 pada: 子供を遊ばせる?",
    "drillOptions": [
      "sulit / tidak dapat kami penuhi (penolakan sopan bisnis)",
      "melakukan X (sopan)",
      "membuat/membiarkan X",
      "berpusat pada... / fokus utamanya adalah..."
    ],
    "drillAnswer": 2,
    "meaningEn": "make/let do X",
    "drillQuestionEn": "What is the function / meaning of 「〜使役 (causative)」 in: 子供を遊ばせる?",
    "drillOptionsEn": [
      "cannot do / unable to do politely",
      "do X (polite)",
      "make/let do X",
      "centered around / primarily focusing on"
    ]
  },
  {
    "id": "jlpt-gx-n4-36",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜ば/〜たら",
    "structure": "〜ば/〜たら (if X then Y)",
    "meaning": "jika X maka Y",
    "example": "安ければ買います",
    "reading": "やすければかいます",
    "translation": "If it's cheap, I'll buy it",
    "drillQuestion": "Apa fungsi / arti pola 「〜ば/〜たら」 pada: 安ければ買います?",
    "drillOptions": [
      "jika X maka Y",
      "berlumuran / belepotan seluruhnya dengan (lumpur, darah, hutang)",
      "tanpa X",
      "berdasarkan pada (data, fakta, hukum)"
    ],
    "drillAnswer": 0,
    "meaningEn": "if X then Y",
    "drillQuestionEn": "What is the function / meaning of 「〜ば/〜たら」 in: 安ければ買います?",
    "drillOptionsEn": [
      "if X then Y",
      "be covered/soaked all over with (mud, blood, debt)",
      "without doing X",
      "based on / on the basis of"
    ]
  },
  {
    "id": "jlpt-gx-n4-37",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜ても",
    "structure": "〜ても (even if X)",
    "meaning": "meskipun X",
    "example": "雨が降っても行きます",
    "reading": "あめがふってもいきます",
    "translation": "Even if it rains, I'll go",
    "drillQuestion": "Apa fungsi / arti pola 「〜ても」 pada: 雨が降っても行きます?",
    "drillOptions": [
      "pergi ke X",
      "melakukan X untuk orang lain",
      "kelihatannya X",
      "meskipun X"
    ],
    "drillAnswer": 3,
    "meaningEn": "even if X",
    "drillQuestionEn": "What is the function / meaning of 「〜ても」 in: 雨が降っても行きます?",
    "drillOptionsEn": [
      "go to X",
      "do X for someone",
      "looks like X",
      "even if X"
    ]
  },
  {
    "id": "jlpt-gx-n4-38",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜のに",
    "structure": "〜のに (despite X)",
    "meaning": "padahal X",
    "example": "約束したのに来なかった",
    "reading": "やくそくしたのにこなかった",
    "translation": "Despite promising, they didn't come",
    "drillQuestion": "Apa fungsi / arti pola 「〜のに」 pada: 約束したのに来なかった?",
    "drillOptions": [
      "padahal X",
      "seiring dengan / bersamaan dengan perubahan...",
      "begitu... seketika langsung...",
      "berusaha X"
    ],
    "drillAnswer": 0,
    "meaningEn": "despite X",
    "drillQuestionEn": "What is the function / meaning of 「〜のに」 in: 約束したのに来なかった?",
    "drillOptionsEn": [
      "despite X",
      "as ... changes / along with",
      "the moment that / as soon as",
      "try to do X"
    ]
  },
  {
    "id": "jlpt-gx-n4-39",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜ために",
    "structure": "〜ために (in order to X)",
    "meaning": "untuk X",
    "example": "日本語を学ぶために",
    "reading": "にほんごをまなぶために",
    "translation": "in order to learn Japanese",
    "drillQuestion": "Apa fungsi / arti pola 「〜ために」 pada: 日本語を学ぶために?",
    "drillOptions": [
      "membuat/membiarkan X",
      "mungkin X",
      "untuk X",
      "berlawanan dengan... / terhadap..."
    ],
    "drillAnswer": 2,
    "meaningEn": "in order to X",
    "drillQuestionEn": "What is the function / meaning of 「〜ために」 in: 日本語を学ぶために?",
    "drillOptionsEn": [
      "make/let do X",
      "might X",
      "in order to X",
      "in contrast to / towards"
    ]
  },
  {
    "id": "jlpt-gx-n4-40",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜てしまう",
    "structure": "〜てしまう (end up doing X)",
    "meaning": "terlanjur X",
    "example": "食べてしまった",
    "reading": "たべてしまった",
    "translation": "I ended up eating it all",
    "drillQuestion": "Apa fungsi / arti pola 「〜てしまう」 pada: 食べてしまった?",
    "drillOptions": [
      "minta tolong X",
      "berusaha X",
      "terlanjur X",
      "khusus terbatas hanya untuk..."
    ],
    "drillAnswer": 2,
    "meaningEn": "end up doing X",
    "drillQuestionEn": "What is the function / meaning of 「〜てしまう」 in: 食べてしまった?",
    "drillOptionsEn": [
      "have someone do X",
      "try to do X",
      "end up doing X",
      "limited to / only for"
    ]
  },
  {
    "id": "jlpt-gx-n4-41",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜てみる",
    "structure": "〜てみる (try doing X)",
    "meaning": "coba X",
    "example": "食べてみる",
    "reading": "たべてみる",
    "translation": "try eating it",
    "drillQuestion": "Apa fungsi / arti pola 「〜てみる」 pada: 食べてみる?",
    "drillOptions": [
      "pernah X",
      "serba / penuh dengan (kebaikan, pakaian hitam, kebahagiaan)",
      "melakukan X dan Y",
      "coba X"
    ],
    "drillAnswer": 3,
    "meaningEn": "try doing X",
    "drillQuestionEn": "What is the function / meaning of 「〜てみる」 in: 食べてみる?",
    "drillOptionsEn": [
      "have done X",
      "entirely full of / nothing but",
      "do things like X and Y",
      "try doing X"
    ]
  },
  {
    "id": "jlpt-gx-n4-42",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜にくい",
    "structure": "〜にくい (hard to X)",
    "meaning": "sulit X",
    "example": "読みにくい",
    "reading": "よみにくい",
    "translation": "hard to read",
    "drillQuestion": "Apa fungsi / arti pola 「〜にくい」 pada: 読みにくい?",
    "drillOptions": [
      "sulit X",
      "setelah X",
      "bisa X",
      "mudah X"
    ],
    "drillAnswer": 0,
    "meaningEn": "hard to X",
    "drillQuestionEn": "What is the function / meaning of 「〜にくい」 in: 読みにくい?",
    "drillOptionsEn": [
      "hard to X",
      "after X",
      "can do X",
      "easy to X"
    ]
  },
  {
    "id": "jlpt-gx-n4-43",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜やすい",
    "structure": "〜やすい (easy to X)",
    "meaning": "mudah X",
    "example": "分かりやすい",
    "reading": "わかりやすい",
    "translation": "easy to understand",
    "drillQuestion": "Apa fungsi / arti pola 「〜やすい」 pada: 分かりやすい?",
    "drillOptions": [
      "sebelum X",
      "mudah X",
      "tolong X",
      "berusaha X"
    ],
    "drillAnswer": 1,
    "meaningEn": "easy to X",
    "drillQuestionEn": "What is the function / meaning of 「〜やすい」 in: 分かりやすい?",
    "drillOptionsEn": [
      "before X",
      "easy to X",
      "please do X",
      "try to do X"
    ]
  },
  {
    "id": "jlpt-gx-n4-44",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜すぎる",
    "structure": "〜すぎる (too much X)",
    "meaning": "terlalu X",
    "example": "食べすぎた",
    "reading": "たべすぎた",
    "translation": "I ate too much",
    "drillQuestion": "Apa fungsi / arti pola 「〜すぎる」 pada: 食べすぎた?",
    "drillOptions": [
      "minta tolong X",
      "katanya X",
      "terlalu X",
      "berencana X"
    ],
    "drillAnswer": 2,
    "meaningEn": "too much X",
    "drillQuestionEn": "What is the function / meaning of 「〜すぎる」 in: 食べすぎた?",
    "drillOptionsEn": [
      "have someone do X",
      "I heard X",
      "too much X",
      "intend to X"
    ]
  },
  {
    "id": "jlpt-gx-n4-45",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜ないで",
    "structure": "〜ないで (without doing X)",
    "meaning": "tanpa X",
    "example": "朝ごはんを食べないで",
    "reading": "あさごはんをたべないで",
    "translation": "without eating breakfast",
    "drillQuestion": "Apa fungsi / arti pola 「〜ないで」 pada: 朝ごはんを食べないで?",
    "drillOptions": [
      "kelihatannya X",
      "sesuai dengan / berpedoman pada garis panduan",
      "mungkin X",
      "tanpa X"
    ],
    "drillAnswer": 3,
    "meaningEn": "without doing X",
    "drillQuestionEn": "What is the function / meaning of 「〜ないで」 in: 朝ごはんを食べないで?",
    "drillOptionsEn": [
      "looks like X",
      "along / in line with guidelines",
      "might X",
      "without doing X"
    ]
  },
  {
    "id": "jlpt-gx-n4-46",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜らしい",
    "structure": "〜らしい (seems like X)",
    "meaning": "sepertinya X",
    "example": "彼は学生らしい",
    "reading": "かれはがくせいらしい",
    "translation": "He seems to be a student",
    "drillQuestion": "Apa fungsi / arti pola 「〜らしい」 pada: 彼は学生らしい?",
    "drillOptions": [
      "sepertinya X",
      "seharusnya X",
      "daripada X",
      "seiring dengan / bersamaan dengan perubahan..."
    ],
    "drillAnswer": 0,
    "meaningEn": "seems like X",
    "drillQuestionEn": "What is the function / meaning of 「〜らしい」 in: 彼は学生らしい?",
    "drillOptionsEn": [
      "seems like X",
      "should/expected X",
      "more than X",
      "as ... changes / along with"
    ]
  },
  {
    "id": "jlpt-gx-n4-47",
    "program": "JLPT",
    "level": "N4",
    "pattern": "〜やすい / 〜にくい",
    "structure": "〜やすい / 〜にくい (easy to do / hard to do)",
    "meaning": "mudah untuk... / sulit untuk...",
    "example": "このペンは書きやすいです。",
    "reading": "このペンはかきやすいです。",
    "translation": "This pen is easy to write with.",
    "drillQuestion": "Apa fungsi / arti pola 「〜やすい / 〜にくい」 pada: このペンは書きやすいです。?",
    "drillOptions": [
      "bisa X",
      "mudah untuk... / sulit untuk...",
      "berlumuran / belepotan seluruhnya dengan (lumpur, darah, hutang)",
      "sedang X"
    ],
    "drillAnswer": 1,
    "meaningEn": "easy to do / hard to do",
    "drillQuestionEn": "What is the function / meaning of 「〜やすい / 〜にくい」 in: このペンは書きやすいです。?",
    "drillOptionsEn": [
      "can do X",
      "easy to do / hard to do",
      "be covered/soaked all over with (mud, blood, debt)",
      "be doing X"
    ]
  },
  {
    "id": "jlpt-gx-n3-48",
    "program": "JLPT",
    "level": "N3",
    "pattern": "〜わけにはいかない",
    "structure": "〜わけにはいかない (cannot afford to / impossible due to social/moral reasons)",
    "meaning": "tidak mungkin / tidak bisa begitu saja (alasan moral/tanggung jawab)",
    "example": "大事な試験があるから、休むわけにはいかない。",
    "reading": "だいじなしけんがあるから、やすむわけにはいかない。",
    "translation": "Because there is an important exam, I cannot afford to take a day off.",
    "drillQuestion": "Apa fungsi / arti pola 「〜わけにはいかない」 pada: 大事な試験があるから、休むわけにはいかない。?",
    "drillOptions": [
      "tidak mungkin / tidak bisa begitu saja (alasan moral/tanggung jawab)",
      "setelah X",
      "X adalah Y",
      "berlawanan dengan... / terhadap..."
    ],
    "drillAnswer": 0,
    "meaningEn": "cannot afford to / impossible due to social/moral reasons",
    "drillQuestionEn": "What is the function / meaning of 「〜わけにはいかない」 in: 大事な試験があるから、休むわけにはいかない。?",
    "drillOptionsEn": [
      "cannot afford to / impossible due to social/moral reasons",
      "after X",
      "X is Y",
      "in contrast to / towards"
    ]
  },
  {
    "id": "jlpt-gx-n3-49",
    "program": "JLPT",
    "level": "N3",
    "pattern": "〜に対して",
    "structure": "〜に対して (in contrast to / towards)",
    "meaning": "berlawanan dengan... / terhadap...",
    "example": "兄が活発なのに対して、弟は物静かだ。",
    "reading": "あにがかっぱつなのに対して、おとうとはものしずかだ。",
    "translation": "In contrast to my active older brother, my younger brother is quiet.",
    "drillQuestion": "Apa fungsi / arti pola 「〜に対して」 pada: 兄が活発なのに対して、弟は物静かだ。?",
    "drillOptions": [
      "berdasarkan pada (data, fakta, hukum)",
      "saya pikir X",
      "berusaha X",
      "berlawanan dengan... / terhadap..."
    ],
    "drillAnswer": 3,
    "meaningEn": "in contrast to / towards",
    "drillQuestionEn": "What is the function / meaning of 「〜に対して」 in: 兄が活発なのに対して、弟は物静かだ。?",
    "drillOptionsEn": [
      "based on / on the basis of",
      "I think X",
      "try to do X",
      "in contrast to / towards"
    ]
  },
  {
    "id": "jlpt-gx-n3-50",
    "program": "JLPT",
    "level": "N3",
    "pattern": "〜に基づいて",
    "structure": "〜に基づいて (based on / on the basis of)",
    "meaning": "berdasarkan pada (data, fakta, hukum)",
    "example": "アンケートの結果に基づいて新しいサービスを開発する。",
    "reading": "アンケートのけっかにもとづいてあたらしいサービスをかいはつする。",
    "translation": "Develop new services based on the survey results.",
    "drillQuestion": "Apa fungsi / arti pola 「〜に基づいて」 pada: アンケートの結果に基づいて新しいサービスを開発する。?",
    "drillOptions": [
      "X adalah Y",
      "bolehkah X?",
      "berdasarkan pada (data, fakta, hukum)",
      "berpusat pada... / fokus utamanya adalah..."
    ],
    "drillAnswer": 2,
    "meaningEn": "based on / on the basis of",
    "drillQuestionEn": "What is the function / meaning of 「〜に基づいて」 in: アンケートの結果に基づいて新しいサービスを開発する。?",
    "drillOptionsEn": [
      "X is Y",
      "may I do X?",
      "based on / on the basis of",
      "centered around / primarily focusing on"
    ]
  },
  {
    "id": "jlpt-gx-n3-51",
    "program": "JLPT",
    "level": "N3",
    "pattern": "〜を中心として",
    "structure": "〜を中心として (centered around / primarily focusing on)",
    "meaning": "berpusat pada... / fokus utamanya adalah...",
    "example": "若者を中心としてSNSが急速に普及している。",
    "reading": "わかものをちゅうしんとしてエスエヌエスがきゅうそくにふきゅうしている。",
    "translation": "SNS is rapidly spreading, primarily centered around young people.",
    "drillQuestion": "Apa fungsi / arti pola 「〜を中心として」 pada: 若者を中心としてSNSが急速に普及している。?",
    "drillOptions": [
      "coba X",
      "berpusat pada... / fokus utamanya adalah...",
      "dari X sampai Y",
      "harus X"
    ],
    "drillAnswer": 1,
    "meaningEn": "centered around / primarily focusing on",
    "drillQuestionEn": "What is the function / meaning of 「〜を中心として」 in: 若者を中心としてSNSが急速に普及している。?",
    "drillOptionsEn": [
      "try doing X",
      "centered around / primarily focusing on",
      "from X to Y",
      "must do X"
    ]
  },
  {
    "id": "jlpt-gx-n3-52",
    "program": "JLPT",
    "level": "N3",
    "pattern": "〜に違いない",
    "structure": "〜に違いない (must be / without doubt)",
    "meaning": "pasti / tidak diragukan lagi",
    "example": "明かりがついているから、彼は家にいるに違いない。",
    "reading": "あかりがついているから、かれはいえにいるにちがいない。",
    "translation": "The lights are on, so he must be at home without a doubt.",
    "drillQuestion": "Apa fungsi / arti pola 「〜に違いない」 pada: 明かりがついているから、彼は家にいるに違いない。?",
    "drillOptions": [
      "pasti / tidak diragukan lagi",
      "suka X",
      "sesuai dengan / berpedoman pada garis panduan",
      "di/dengan X"
    ],
    "drillAnswer": 0,
    "meaningEn": "must be / without doubt",
    "drillQuestionEn": "What is the function / meaning of 「〜に違いない」 in: 明かりがついているから、彼は家にいるに違いない。?",
    "drillOptionsEn": [
      "must be / without doubt",
      "like X",
      "along / in line with guidelines",
      "do at/by X"
    ]
  },
  {
    "id": "jlpt-gx-n3-53",
    "program": "JLPT",
    "level": "N3",
    "pattern": "〜恐れがある",
    "structure": "〜恐れがある (there is a risk/fear that)",
    "meaning": "dikhawatirkan / ada bahaya bahwa...",
    "example": "大雨で川が氾濫する恐れがある。",
    "reading": "おおあめでかわがはんらんするおそれがある。",
    "translation": "There is a risk that the river will flood due to heavy rain.",
    "drillQuestion": "Apa fungsi / arti pola 「〜恐れがある」 pada: 大雨で川が氾濫する恐れがある。?",
    "drillOptions": [
      "kalau bicara soal keahlian dalam hal...",
      "ingin X",
      "luar biasa tak terkatakan (sangat tak terlukiskan)",
      "dikhawatirkan / ada bahaya bahwa..."
    ],
    "drillAnswer": 3,
    "meaningEn": "there is a risk/fear that",
    "drillQuestionEn": "What is the function / meaning of 「〜恐れがある」 in: 大雨で川が氾濫する恐れがある。?",
    "drillOptionsEn": [
      "when it comes to / regarding skill in",
      "want X",
      "indescribably / words cannot describe",
      "there is a risk/fear that"
    ]
  },
  {
    "id": "jlpt-gx-n3-54",
    "program": "JLPT",
    "level": "N3",
    "pattern": "〜にかけては",
    "structure": "〜にかけては (when it comes to / regarding skill in)",
    "meaning": "kalau bicara soal keahlian dalam hal...",
    "example": "プログラミングの速さにかけては誰にも負けない。",
    "reading": "プログラミングのはやさにかけてはだれにもまけない。",
    "translation": "When it comes to coding speed, I lose to no one.",
    "drillQuestion": "Apa fungsi / arti pola 「〜にかけては」 pada: プログラミングの速さにかけては誰にも負けない。?",
    "drillOptions": [
      "suka X",
      "mungkin X",
      "kalau bicara soal keahlian dalam hal...",
      "pasti / tidak diragukan lagi"
    ],
    "drillAnswer": 2,
    "meaningEn": "when it comes to / regarding skill in",
    "drillQuestionEn": "What is the function / meaning of 「〜にかけては」 in: プログラミングの速さにかけては誰にも負けない。?",
    "drillOptionsEn": [
      "like X",
      "might X",
      "when it comes to / regarding skill in",
      "must be / without doubt"
    ]
  },
  {
    "id": "jlpt-gx-n3-55",
    "program": "JLPT",
    "level": "N3",
    "pattern": "〜たびに",
    "structure": "〜たびに (every time / whenever)",
    "meaning": "setiap kali (selalu menghasilkan hal yang sama)",
    "example": "この曲を聴くたびに、故郷を思い出す。",
    "reading": "このきょくをきくたびに、こきょうをおもいだす。",
    "translation": "Every time I listen to this song, I remember my hometown.",
    "drillQuestion": "Apa fungsi / arti pola 「〜たびに」 pada: この曲を聴くたびに、故郷を思い出す。?",
    "drillOptions": [
      "sebelum X",
      "berlawanan dengan... / terhadap...",
      "setiap kali (selalu menghasilkan hal yang sama)",
      "dikhawatirkan / ada bahaya bahwa..."
    ],
    "drillAnswer": 2,
    "meaningEn": "every time / whenever",
    "drillQuestionEn": "What is the function / meaning of 「〜たびに」 in: この曲を聴くたびに、故郷を思い出す。?",
    "drillOptionsEn": [
      "before X",
      "in contrast to / towards",
      "every time / whenever",
      "there is a risk/fear that"
    ]
  },
  {
    "id": "jlpt-gx-n3-56",
    "program": "JLPT",
    "level": "N3",
    "pattern": "〜最中に",
    "structure": "〜最中に (in the middle of doing)",
    "meaning": "tepat di tengah-tengah sedang melakukan...",
    "example": "大事な会議の最中にスマホが鳴ってしまった。",
    "reading": "だいじなかいぎのさいちゅうにスマホがなってしまった。",
    "translation": "My smartphone rang right in the middle of an important meeting.",
    "drillQuestion": "Apa fungsi / arti pola 「〜最中に」 pada: 大事な会議の最中にスマホが鳴ってしまった。?",
    "drillOptions": [
      "tepat di tengah-tengah sedang melakukan...",
      "tidak mungkin / tidak bisa begitu saja (alasan moral/tanggung jawab)",
      "di/dengan X",
      "sulit / tidak dapat kami penuhi (penolakan sopan bisnis)"
    ],
    "drillAnswer": 0,
    "meaningEn": "in the middle of doing",
    "drillQuestionEn": "What is the function / meaning of 「〜最中に」 in: 大事な会議の最中にスマホが鳴ってしまった。?",
    "drillOptionsEn": [
      "in the middle of doing",
      "cannot afford to / impossible due to social/moral reasons",
      "do at/by X",
      "cannot do / unable to do politely"
    ]
  },
  {
    "id": "jlpt-gx-n2-57",
    "program": "JLPT",
    "level": "N2",
    "pattern": "〜ざるを得ない",
    "structure": "〜ざるを得ない (have no choice but to)",
    "meaning": "terpaksa / mau tidak mau harus melakukan",
    "example": "証拠が揃っている以上、事実を認めざるを得ない。",
    "reading": "しょうこがそろっているいじょう、じじつをみとめざるをえない。",
    "translation": "Since all the evidence is present, I have no choice but to admit the truth.",
    "drillQuestion": "Apa fungsi / arti pola 「〜ざるを得ない」 pada: 証拠が揃っている以上、事実を認めざるを得ない。?",
    "drillOptions": [
      "serba / penuh dengan (kebaikan, pakaian hitam, kebahagiaan)",
      "mungkin X",
      "tidak lain dan tidak bukan adalah karena...",
      "terpaksa / mau tidak mau harus melakukan"
    ],
    "drillAnswer": 3,
    "meaningEn": "have no choice but to",
    "drillQuestionEn": "What is the function / meaning of 「〜ざるを得ない」 in: 証拠が揃っている以上、事実を認めざるを得ない。?",
    "drillOptionsEn": [
      "entirely full of / nothing but",
      "might X",
      "nothing other than / none other than",
      "have no choice but to"
    ]
  },
  {
    "id": "jlpt-gx-n2-58",
    "program": "JLPT",
    "level": "N2",
    "pattern": "〜をめぐって",
    "structure": "〜をめぐって (concerning / surrounding a dispute or debate)",
    "meaning": "seputar perdebatan / menyangkut perselisihan",
    "example": "新しい方針をめぐって激しい議論が行われた。",
    "reading": "あたらしいほうしんをめぐってはげしいぎろんがおこなわれた。",
    "translation": "A fierce debate was conducted concerning the new policy.",
    "drillQuestion": "Apa fungsi / arti pola 「〜をめぐって」 pada: 新しい方針をめぐって激しい議論が行われた。?",
    "drillOptions": [
      "seputar perdebatan / menyangkut perselisihan",
      "tolong X",
      "terlalu X",
      "begitu... seketika langsung..."
    ],
    "drillAnswer": 0,
    "meaningEn": "concerning / surrounding a dispute or debate",
    "drillQuestionEn": "What is the function / meaning of 「〜をめぐって」 in: 新しい方針をめぐって激しい議論が行われた。?",
    "drillOptionsEn": [
      "concerning / surrounding a dispute or debate",
      "please do X",
      "too much X",
      "the moment that / as soon as"
    ]
  },
  {
    "id": "jlpt-gx-n2-59",
    "program": "JLPT",
    "level": "N2",
    "pattern": "〜かねる",
    "structure": "〜かねる (cannot do / unable to do politely)",
    "meaning": "sulit / tidak dapat kami penuhi (penolakan sopan bisnis)",
    "example": "申し訳ございませんが、そのご要望には応じかねます。",
    "reading": "もうしわけございませんが、そのごようぼうにはおうじかねます。",
    "translation": "We are deeply sorry, but we are unable to comply with that request.",
    "drillQuestion": "Apa fungsi / arti pola 「〜かねる」 pada: 申し訳ございませんが、そのご要望には応じかねます。?",
    "drillOptions": [
      "kalau bicara soal keahlian dalam hal...",
      "tidak boleh X",
      "sulit / tidak dapat kami penuhi (penolakan sopan bisnis)",
      "berencana X"
    ],
    "drillAnswer": 2,
    "meaningEn": "cannot do / unable to do politely",
    "drillQuestionEn": "What is the function / meaning of 「〜かねる」 in: 申し訳ございませんが、そのご要望には応じかねます。?",
    "drillOptionsEn": [
      "when it comes to / regarding skill in",
      "must not do X",
      "cannot do / unable to do politely",
      "intend to X"
    ]
  },
  {
    "id": "jlpt-gx-n2-60",
    "program": "JLPT",
    "level": "N2",
    "pattern": "〜に限り",
    "structure": "〜に限り (limited to / only for)",
    "meaning": "khusus terbatas hanya untuk...",
    "example": "本日ご来店のお客様に限り、全品20%引きといたします。",
    "reading": "ほんじつごらいてんのおきゃくさまにかぎり、ぜんぴん20パーセントびきといたします。",
    "translation": "Only for customers visiting today, all items will be 20% off.",
    "drillQuestion": "Apa fungsi / arti pola 「〜に限り」 pada: 本日ご来店のお客様に限り、全品20%引きといたします。?",
    "drillOptions": [
      "berencana X",
      "tepat di tengah-tengah sedang melakukan...",
      "khusus terbatas hanya untuk...",
      "luar biasa tak terkatakan (sangat tak terlukiskan)"
    ],
    "drillAnswer": 2,
    "meaningEn": "limited to / only for",
    "drillQuestionEn": "What is the function / meaning of 「〜に限り」 in: 本日ご来店のお客様に限り、全品20%引きといたします。?",
    "drillOptionsEn": [
      "intend to X",
      "in the middle of doing",
      "limited to / only for",
      "indescribably / words cannot describe"
    ]
  },
  {
    "id": "jlpt-gx-n2-61",
    "program": "JLPT",
    "level": "N2",
    "pattern": "〜にほかならない",
    "structure": "〜にほかならない (nothing other than / none other than)",
    "meaning": "tidak lain dan tidak bukan adalah karena...",
    "example": "プロジェクトが成功したのは、全員の努力にほかならない。",
    "reading": "プロジェクトがせいこうしたのは、ぜんいんのどりょくにほかならない。",
    "translation": "The success of the project is none other than the result of everyone's effort.",
    "drillQuestion": "Apa fungsi / arti pola 「〜にほかならない」 pada: プロジェクトが成功したのは、全員の努力にほかならない。?",
    "drillOptions": [
      "sesuai dengan / berpedoman pada garis panduan",
      "tanpa X",
      "begitu... seketika langsung...",
      "tidak lain dan tidak bukan adalah karena..."
    ],
    "drillAnswer": 3,
    "meaningEn": "nothing other than / none other than",
    "drillQuestionEn": "What is the function / meaning of 「〜にほかならない」 in: プロジェクトが成功したのは、全員の努力にほかならない。?",
    "drillOptionsEn": [
      "along / in line with guidelines",
      "without doing X",
      "the moment that / as soon as",
      "nothing other than / none other than"
    ]
  },
  {
    "id": "jlpt-gx-n2-62",
    "program": "JLPT",
    "level": "N2",
    "pattern": "〜に伴って",
    "structure": "〜に伴って (as ... changes / along with)",
    "meaning": "seiring dengan / bersamaan dengan perubahan...",
    "example": "時代の変化に伴って、働き方も多様化している。",
    "reading": "じだいのへんかにともなって、はたらきかたもたようかしている。",
    "translation": "Along with changes in the era, working styles are also diversifying.",
    "drillQuestion": "Apa fungsi / arti pola 「〜に伴って」 pada: 時代の変化に伴って、働き方も多様化している。?",
    "drillOptions": [
      "seiring dengan / bersamaan dengan perubahan...",
      "tolong X",
      "sulit / tidak dapat kami penuhi (penolakan sopan bisnis)",
      "diawali dengan / bermula dari..."
    ],
    "drillAnswer": 0,
    "meaningEn": "as ... changes / along with",
    "drillQuestionEn": "What is the function / meaning of 「〜に伴って」 in: 時代の変化に伴って、働き方も多様化している。?",
    "drillOptionsEn": [
      "as ... changes / along with",
      "please do X",
      "cannot do / unable to do politely",
      "starting with / beginning with"
    ]
  },
  {
    "id": "jlpt-gx-n2-63",
    "program": "JLPT",
    "level": "N2",
    "pattern": "〜に沿って",
    "structure": "〜に沿って (along / in line with guidelines)",
    "meaning": "sesuai dengan / berpedoman pada garis panduan",
    "example": "計画書に沿って業務を進めてください。",
    "reading": "けいかくしょにそってぎょうむをすすめてください。",
    "translation": "Please advance operations in line with the project plan.",
    "drillQuestion": "Apa fungsi / arti pola 「〜に沿って」 pada: 計画書に沿って業務を進めてください。?",
    "drillOptions": [
      "X adalah Y",
      "sesuai dengan / berpedoman pada garis panduan",
      "sepertinya X",
      "membuat/membiarkan X"
    ],
    "drillAnswer": 1,
    "meaningEn": "along / in line with guidelines",
    "drillQuestionEn": "What is the function / meaning of 「〜に沿って」 in: 計画書に沿って業務を進めてください。?",
    "drillOptionsEn": [
      "X is Y",
      "along / in line with guidelines",
      "seems like X",
      "make/let do X"
    ]
  },
  {
    "id": "jlpt-gx-n2-64",
    "program": "JLPT",
    "level": "N2",
    "pattern": "〜を皮切りに",
    "structure": "〜を皮切りに (starting with / beginning with)",
    "meaning": "diawali dengan / bermula dari...",
    "example": "東京公演を皮切りに、全国ツアーがスタートした。",
    "reading": "とうきょうこうえんをかわきりに、ぜんこくツアーがスタートした。",
    "translation": "Starting with the Tokyo concert, the nationwide tour kicked off.",
    "drillQuestion": "Apa fungsi / arti pola 「〜を皮切りに」 pada: 東京公演を皮切りに、全国ツアーがスタートした。?",
    "drillOptions": [
      "diawali dengan / bermula dari...",
      "sulit / tidak dapat kami penuhi (penolakan sopan bisnis)",
      "bisa X",
      "pergi ke X"
    ],
    "drillAnswer": 0,
    "meaningEn": "starting with / beginning with",
    "drillQuestionEn": "What is the function / meaning of 「〜を皮切りに」 in: 東京公演を皮切りに、全国ツアーがスタートした。?",
    "drillOptionsEn": [
      "starting with / beginning with",
      "cannot do / unable to do politely",
      "can do X",
      "go to X"
    ]
  },
  {
    "id": "jlpt-gx-n1-65",
    "program": "JLPT",
    "level": "N1",
    "pattern": "〜極まりない / 〜極まる",
    "structure": "〜極まりない / 〜極まる (extremely / completely lacking / scandalous)",
    "meaning": "sangat amat / sungguh keterlaluan (emosi kuat)",
    "example": "そのような無責任な態度は不愉快極まりない。",
    "reading": "そのようなむせきにんなたいどはふゆかいきわまりない。",
    "translation": "Such an irresponsible attitude is extremely unpleasant.",
    "drillQuestion": "Apa fungsi / arti pola 「〜極まりない / 〜極まる」 pada: そのような無責任な態度は不愉快極まりない。?",
    "drillOptions": [
      "saya pikir X",
      "mudah X",
      "dari X sampai Y",
      "sangat amat / sungguh keterlaluan (emosi kuat)"
    ],
    "drillAnswer": 3,
    "meaningEn": "extremely / completely lacking / scandalous",
    "drillQuestionEn": "What is the function / meaning of 「〜極まりない / 〜極まる」 in: そのような無責任な態度は不愉快極まりない。?",
    "drillOptionsEn": [
      "I think X",
      "easy to X",
      "from X to Y",
      "extremely / completely lacking / scandalous"
    ]
  },
  {
    "id": "jlpt-gx-n1-66",
    "program": "JLPT",
    "level": "N1",
    "pattern": "〜といったらない",
    "structure": "〜といったらない (indescribably / words cannot describe)",
    "meaning": "luar biasa tak terkatakan (sangat tak terlukiskan)",
    "example": "合格の知らせを聞いたときの嬉しさといったらない。",
    "reading": "ごうかくのしらせをきいたときのうれしさといったらない。",
    "translation": "Words cannot describe the joy when hearing news of passing.",
    "drillQuestion": "Apa fungsi / arti pola 「〜といったらない」 pada: 合格の知らせを聞いたときの嬉しさといったらない。?",
    "drillOptions": [
      "luar biasa tak terkatakan (sangat tak terlukiskan)",
      "mungkin X",
      "dikhawatirkan / ada bahaya bahwa...",
      "sangat amat / sungguh keterlaluan (emosi kuat)"
    ],
    "drillAnswer": 0,
    "meaningEn": "indescribably / words cannot describe",
    "drillQuestionEn": "What is the function / meaning of 「〜といったらない」 in: 合格の知らせを聞いたときの嬉しさといったらない。?",
    "drillOptionsEn": [
      "indescribably / words cannot describe",
      "might X",
      "there is a risk/fear that",
      "extremely / completely lacking / scandalous"
    ]
  },
  {
    "id": "jlpt-gx-n1-67",
    "program": "JLPT",
    "level": "N1",
    "pattern": "〜ならではの",
    "structure": "〜ならではの (uniquely possible for / only possible thanks to)",
    "meaning": "ciri khas istimewa yang hanya bisa dimiliki oleh...",
    "example": "京都ならではの伝統的な風景に感動した。",
    "reading": "きょうとならではのでんとうてきなふうけいにかんどうした。",
    "translation": "I was moved by the traditional scenery uniquely characteristic of Kyoto.",
    "drillQuestion": "Apa fungsi / arti pola 「〜ならではの」 pada: 京都ならではの伝統的な風景に感動した。?",
    "drillOptions": [
      "terlalu X",
      "ciri khas istimewa yang hanya bisa dimiliki oleh...",
      "serba / penuh dengan (kebaikan, pakaian hitam, kebahagiaan)",
      "coba X"
    ],
    "drillAnswer": 1,
    "meaningEn": "uniquely possible for / only possible thanks to",
    "drillQuestionEn": "What is the function / meaning of 「〜ならではの」 in: 京都ならではの伝統的な風景に感動した。?",
    "drillOptionsEn": [
      "too much X",
      "uniquely possible for / only possible thanks to",
      "entirely full of / nothing but",
      "try doing X"
    ]
  },
  {
    "id": "jlpt-gx-n1-68",
    "program": "JLPT",
    "level": "N1",
    "pattern": "〜まみれ",
    "structure": "〜まみれ (covered completely with something undesirable (mud, blood, dust))",
    "meaning": "berlumuran / belepotan seluruhnya dengan (lumpur, darah, hutang)",
    "example": "泥まみれになりながらサッカーを続けた。",
    "reading": "どろまみれになりながらサッカーをつづけた。",
    "translation": "We kept playing soccer while covered entirely in mud.",
    "drillQuestion": "Apa fungsi / arti pola 「〜まみれ」 pada: 泥まみれになりながらサッカーを続けた。?",
    "drillOptions": [
      "berlumuran / belepotan seluruhnya dengan (lumpur, darah, hutang)",
      "pernah X",
      "ketika X",
      "ciri khas istimewa yang hanya bisa dimiliki oleh..."
    ],
    "drillAnswer": 0,
    "meaningEn": "be covered/soaked all over with (mud, blood, debt)",
    "drillQuestionEn": "What is the function / meaning of 「〜まみれ」 in: 泥まみれになりながらサッカーを続けた。?",
    "drillOptionsEn": [
      "be covered/soaked all over with (mud, blood, debt)",
      "have done X",
      "when X",
      "uniquely possible for / only possible thanks to"
    ]
  },
  {
    "id": "jlpt-gx-n1-69",
    "program": "JLPT",
    "level": "N1",
    "pattern": "〜ずくめ",
    "structure": "〜ずくめ (entirely full of / nothing but)",
    "meaning": "serba / penuh dengan (kebaikan, pakaian hitam, kebahagiaan)",
    "example": "今年は良いことずくめの素晴らしい一年だった。",
    "reading": "ことしはよいことずくめのすばらしいいちねんだった。",
    "translation": "This year was a wonderful year filled entirely with good things.",
    "drillQuestion": "Apa fungsi / arti pola 「〜ずくめ」 pada: 今年は良いことずくめの素晴らしい一年だった。?",
    "drillOptions": [
      "tolong X",
      "sesuai dengan / berpedoman pada garis panduan",
      "ingin X",
      "serba / penuh dengan (kebaikan, pakaian hitam, kebahagiaan)"
    ],
    "drillAnswer": 3,
    "meaningEn": "entirely full of / nothing but",
    "drillQuestionEn": "What is the function / meaning of 「〜ずくめ」 in: 今年は良いことずくめの素晴らしい一年だった。?",
    "drillOptionsEn": [
      "please do X",
      "along / in line with guidelines",
      "want X",
      "entirely full of / nothing but"
    ]
  },
  {
    "id": "jlpt-gx-n1-70",
    "program": "JLPT",
    "level": "N1",
    "pattern": "〜や否や",
    "structure": "〜や否や (the moment that / as soon as)",
    "meaning": "begitu... seketika langsung...",
    "example": "ベルが鳴るや否や、生徒たちは教室から飛び出した。",
    "reading": "ベルがなるやいなや、せいとたちはきょうしつからとびだした。",
    "translation": "The moment the bell rang, the students rushed out of the classroom.",
    "drillQuestion": "Apa fungsi / arti pola 「〜や否や」 pada: ベルが鳴るや否や、生徒たちは教室から飛び出した。?",
    "drillOptions": [
      "dari X sampai Y",
      "berpusat pada... / fokus utamanya adalah...",
      "begitu... seketika langsung...",
      "sangat amat / sungguh keterlaluan (emosi kuat)"
    ],
    "drillAnswer": 2,
    "meaningEn": "the moment that / as soon as",
    "drillQuestionEn": "What is the function / meaning of 「〜や否や」 in: ベルが鳴るや否や、生徒たちは教室から飛び出した。?",
    "drillOptionsEn": [
      "from X to Y",
      "centered around / primarily focusing on",
      "the moment that / as soon as",
      "extremely / completely lacking / scandalous"
    ]
  },
  {
    "id": "jlpt-gx-n1-71",
    "program": "JLPT",
    "level": "N1",
    "pattern": "〜がてら",
    "structure": "〜がてら (while doing ... at the same time)",
    "meaning": "sambil / sekalian mengerjakan tujuan lain",
    "example": "散歩がてら、駅前のコンビニでパンを買ってきた。",
    "reading": "さんぽがてら、えきまえのコンビニでパンをかってきた。",
    "translation": "While out for a walk, I bought some bread at the convenience store in front of the station.",
    "drillQuestion": "Apa fungsi / arti pola 「〜がてら」 pada: 散歩がてら、駅前のコンビニでパンを買ってきた。?",
    "drillOptions": [
      "luar biasa tak terkatakan (sangat tak terlukiskan)",
      "sambil / sekalian mengerjakan tujuan lain",
      "khusus terbatas hanya untuk...",
      "seharusnya X"
    ],
    "drillAnswer": 1,
    "meaningEn": "while doing ... at the same time",
    "drillQuestionEn": "What is the function / meaning of 「〜がてら」 in: 散歩がてら、駅前のコンビニでパンを買ってきた。?",
    "drillOptionsEn": [
      "indescribably / words cannot describe",
      "while doing ... at the same time",
      "limited to / only for",
      "should/expected X"
    ]
  }
];

export const ALL_MOCK_QUESTIONS: MockQuestion[] = [
  ...MOCK_QUESTIONS,
  ...EXPANDED_MOCK_QUESTIONS,
  ...ENRICHED_MOCK_QUESTIONS,
];

export const ALL_GRAMMAR_MODULES: GrammarModuleItem[] = [
  ...GRAMMAR_MODULES,
  ...EXPANDED_GRAMMAR_MODULES,
  ...ENRICHED_GRAMMAR_MODULES,
];
