import { apiFetch } from "./api";

export interface Lesson {
  id: string;
  teacher_id: string;
  name: string;
  description: string;
  totalUnits: number;
  totalSections: number;
  created_at: string;
  updated_at: string;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  order_index: number | null;
  created_at: string;
  updated_at?: string;
  ispublic: boolean;
  teacher_id: string;
  sections: Section[]; // use specific `Section` type if available
  totalSections: number | string;
}

export interface Section {
  id: string;
  title: string;
  type: "reading" | "listening" | "speaking" | "grammar" | "writing";
  content: string;
  order_index: number | null;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}


export interface CreateLessonData {
  name: string;
  description: string;
}

export interface UpdateLessonData {
  name: string;
  description: string;
}

export interface CreateUnitData {
  title: string;
  description: string;
  order_index: number;
  lesson_id: string;
}

export interface CreateSectionData {
  type: string;
  title: string;
  order_index: number;
}

export async function getLessons(page: number = 1, limit: number = 10): Promise<PaginatedResponse<Lesson>> {
  return apiFetch<PaginatedResponse<Lesson>>(`/teacher/lessons?page=${page}&limit=${limit}`);
}

export async function getLesson(id: string): Promise<Lesson> {
  return apiFetch<Lesson>(`/teacher/lessons/${id}`);
}

export async function createLesson(data: CreateLessonData): Promise<Lesson> {
  return apiFetch<Lesson>("/teacher/lessons", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateLesson(id: string, data: UpdateLessonData): Promise<Lesson> {
  return apiFetch<Lesson>(`/teacher/lessons/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteLesson(id: string): Promise<void> {
  return apiFetch<void>(`/teacher/lessons/${id}`, {
    method: "DELETE",
  });
}

export async function createUnit(data: CreateUnitData): Promise<void> {
  return apiFetch<void>(`/teacher/units`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function getUnits(lessonId: string): Promise<PaginatedResponse<Unit>> {
  return apiFetch<PaginatedResponse<Unit>>(`/teacher/units?lessonId=${lessonId}`);
}

export async function deleteUnit(id: string): Promise<void> {
  return apiFetch<void>(`/teacher/units/${id}`, {
    method: "DELETE",
  });
}

export async function createSection(unitId: string, data: CreateSectionData): Promise<void> {
  return apiFetch<void>(`/teacher/units/${unitId}/sections`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function deleteSection(id: string): Promise<void> {
  return apiFetch<void>(`/teacher/units/sections/${id}`, {
    method: "DELETE",
  });
}