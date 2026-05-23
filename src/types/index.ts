export type Language = {
  id: string;
  name: string;
  nativeName: string;
  flag: string;
  isAvailable: boolean;
};

export type VocabCard = {
  word: string;
  translation: string;
  emoji: string;
  pronunciation?: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctIndex: number;
};

export type Lesson = {
  id: string;
  title: string;
  type: "vocabulary" | "audio" | "chat" | "video" | "quiz";
  xpReward: number;
  isLocked: boolean;
  vocabulary?: VocabCard[];
  questions?: QuizQuestion[];
  audioUrl?: string;
};

export type UserProgress = {
  xp: number;
  streak: number;
  completedLessons: string[];
  selectedLanguage: string | null;
};
