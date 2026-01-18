export type QuestionType =
  | "multiple-choice"
  | "true-false"
  | "fill-blank"
  | "short-answer"
  | "matching"
  | "ordering";

export type SkillType =
  | "reading"
  | "listening"
  | "speaking"
  | "grammar"
  | "vocabulary";

export type DifficultyLevel = "beginner" | "intermediate" | "advanced";

export type QuestionBankOption = {
  text: string;
  isCorrect: boolean;
  imageUrl?: string | null; // тут будет id загруженного файла (или url)
};

export interface QuestionBankQuestion {
  id: string;

  text: string;
  type: QuestionType;
  skill: SkillType;
  difficulty: DifficultyLevel;

  options?: QuestionBankOption[]; // для multiple-choice
  xp: number;

  tags: string[];
  categoryId?: string | null;

  audioUrl?: string | null; // id файла
  imageUrl?: string | null; // id файла

  explanation?: string | null;

  createdAt?: string;
  updatedAt?: string;
}
