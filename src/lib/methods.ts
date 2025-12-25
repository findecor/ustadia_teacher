import { apiFetch } from "./api";

export interface Lesson {
  id: string;
  teacher_id: string;
  name: string;
  description: string;
  totalUnits: number;
  created_at: string;
  updated_at: string;
}

export interface LessonsResponse {
  items: Lesson[];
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

export async function getLessons(page: number = 1, limit: number = 10): Promise<LessonsResponse> {
  return apiFetch<LessonsResponse>(`/teacher/lessons?page=${page}&limit=${limit}`);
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

