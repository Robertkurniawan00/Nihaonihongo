import type { ProgramType } from "./curriculumData";

export interface VocabularyItem {
  id: string;
  program: ProgramType;
  level: string;
  character: string;
  reading: string;
  meaning: string;
  audioText: string;
  fileUrl?: string;
}

export const LISTENING_AUDIO_TRACKS: VocabularyItem[] = [
  {
    id: "jp-1",
    program: "JLPT",
    level: "N5",
    character: "おはようございます",
    reading: "Ohayou gozaimasu",
    meaning: "Selamat pagi (Sopan)",
    audioText: "おはようございます。今日も頑張りましょう。",
  },
  {
    id: "jp-2",
    program: "JLPT",
    level: "N4",
    character: "お疲れ様でした",
    reading: "Otsukaresama deshita",
    meaning: "Terima kasih atas kerja kerasnya",
    audioText: "お疲れ様でした。明日もよろしくお願いします。",
  },
  {
    id: "jp-3",
    program: "JLPT",
    level: "N3",
    character: "諦めないでください",
    reading: "Akiramenaide kudasai",
    meaning: "Jangan menyerah",
    audioText: "諦めないでください。あなたならできるから。",
  },
  {
    id: "jp-4",
    program: "JLPT",
    level: "N2",
    character: "継続は力なり",
    reading: "Keizoku wa chikara nari",
    meaning: "Konsistensi adalah kekuatan",
    audioText: "継続は力なり。毎日少しずつ前進しましょう。",
  },
  {
    id: "cn-1",
    program: "HSK",
    level: "HSK1",
    character: "早上好",
    reading: "Zǎoshang hǎo",
    meaning: "Selamat pagi",
    audioText: "早上好！今天我们学习汉语。",
  },
  {
    id: "cn-2",
    program: "HSK",
    level: "HSK3",
    character: "坚持就是胜利",
    reading: "Jiānchí jiù shì shènglì",
    meaning: "Konsistensi adalah kemenangan",
    audioText: "坚持就是胜利。每天训练十个小时。",
  },
  {
    id: "cn-3",
    program: "HSK",
    level: "HSK5",
    character: "谋事在人，成事在天",
    reading: "Móu shì zài rén, chéng shì zài tiān",
    meaning: "Manusia berikhtiar, Tuhan yang menentukan",
    audioText: "谋事在人，成事在天。努力就有回报。",
  },
  {
    id: "cn-4",
    program: "HSK",
    level: "HSK6",
    character: "克服一切困难",
    reading: "Kèfú yīqiè kùnnan",
    meaning: "Mengatasi segala kesulitan",
    audioText: "只要不放弃，我们就能克服一切困难。",
  },
];
