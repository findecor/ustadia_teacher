import { LessonResponse, CreateLessonData, UpdateLessonData, PaginatedResponse, GetLessonsParams } from "./types";
import { apiFetch } from "../api";

const BASE = "/teacher/lessons";

export const lessonsApi = {
  getAll: ({ page = 1, limit = 10, search }: GetLessonsParams = {}) => {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(limit),
    });

    if (search) {
      params.append("search", search);
    }

    return apiFetch<PaginatedResponse<LessonResponse>>(
      `${BASE}?${params.toString()}`
    );
  },


  getById: (id: string) =>
    apiFetch<LessonResponse>(`${BASE}/${id}`),

  create: (data: CreateLessonData) =>
    apiFetch<LessonResponse>(BASE, { method: "POST", body: JSON.stringify(data) }),

  update: (id: string, data: UpdateLessonData) =>
    apiFetch<LessonResponse>(`${BASE}/${id}`, { method: "PUT", body: JSON.stringify(data) }),

  remove: (id: string) =>
    apiFetch<void>(`${BASE}/${id}`, { method: "DELETE" }),
};
