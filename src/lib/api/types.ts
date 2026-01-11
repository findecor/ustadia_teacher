export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Lesson, Unit, and Section types for API responses and requests
export interface LessonResponse {
  id: string;
  teacher_id: string;
  name: string;
  description: string;
  totalUnits: number;
  totalSections: number;
  created_at: string;
  updated_at: string;
  isPublished: boolean;
}

export interface GetLessonsParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface UnitResponse {
  id: string;
  title: string;
  description: string;
  order_index: number | null;
  created_at: string;
  ispublic: boolean;
  teacher_id: string;
  sections: Section[];
  totalSections: number;
}

export type SectionType =
  | "reading"
  | "listening"
  | "speaking"
  | "grammar"
  | "writing";

export interface Section {
  id: string;
  title: string;
  type: SectionType;
  content: string;
  order_index: number | null;
}

export interface CreateLessonData {
  name: string;
  description: string;
}

export interface UpdateLessonData {
  name: string;
  description: string;
  isPublished: boolean;
}

export interface CreateUnitData {
  title: string;
  description: string;
  lesson_id: string;
  order_index: number;
}

export interface CreateSectionData {
  title: string;
  type: SectionType;
  content?: string
  audio_file_id?: string
  order_index: number;
}

export interface SectionResponse {
  id: string;
  unit_id: string;
  type: SectionType;
  title: string;
  content: string;
  audio_file_id?: string;
  order_index: number;
}

export interface UploadResponse {
  id: string;
  filename: string;
  path: string;
  mimetype: string;
  url: string;
}

export interface SectionResourceResponse {
  id: string;
  mimetype: string;
  filename: string;
  path: string;
  url: string;
  created_at: string;
}

export interface SectionResourceListResponse {
  resources: SectionResourceResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateSectionResourceResponse {
  message: string;
  resource: SectionResourceResponse;
  success: string;
}

export interface QuestionResponse {
  id: string;
  title: string;
  description: string;
  xp: number;
  type: QuestionType;
  difficulty: QuestionDifficulty;
  order_index: number;
}

export interface CreateQuestionData {
  title: string;
  description: string;
  xp: number;
  type: QuestionType;
  difficulty: QuestionDifficulty;
}

export interface UpdateQuestionData {
  title: string;
  description: string;
  xp: number;
  type: QuestionType;
  difficulty: QuestionDifficulty;
}

export type QuestionType =
  "multiple-choice" |
  "true-false" |
  "fill-blank" |
  "short-answer" |
  "matching" |
  "ordering"

export type QuestionDifficulty = "beginner" | "intermediate" | "advanced";

export interface AnswerResponse {
  id: string;
  question_id: string;
  answer_text: string;
  is_correct: boolean;
  order_index: number;
}

export interface CreateAnswerData {
  answer_text: string;
  is_correct: boolean;
  order_index: number;
}

export interface UpdateAnswerData {
  answer_text: string;
  is_correct: boolean;
  order_index: number;
}