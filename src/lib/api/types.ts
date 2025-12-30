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
  isPublic: boolean;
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
  isPublic: boolean;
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
  order_index: number;
}