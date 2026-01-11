import { QuestionType, QuestionDifficulty } from "@/lib/api/types";

export interface Section {
  id: string;
  unitId: string;
  type: SectionType;
  title: string;
  content?: string;
  audioFileId?: string;
  // resources: Resource[];
  orderIndex: number;
  // Type-specific data
  // listeningData?: ListeningSectionData;
  // speakingData?: SpeakingSectionData;
  // writingData?: WritingSectionData;
  // readingData?: ReadingSectionData;
  // grammarData?: GrammarSectionData;
}

export type SectionType =
  | "reading"
  | "listening"
  | "speaking"
  | "grammar"
  | "writing";

export interface SectionResource {
  id: string;
  mimetype: string;
  filename: string;
  path: string;
  url: string;
  created_at: string;
}

export interface Question {
  id: string;
  title: string;
  description: string;
  xp: number;
  difficulty: QuestionDifficulty;
  type: QuestionType;
  orderIndex: number;
}

export interface Answer {
  id: string;
  questionId: string;
  answerText: string;
  isCorrect: boolean;
  orderIndex: number;
}