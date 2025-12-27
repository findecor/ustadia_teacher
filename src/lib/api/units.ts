import { apiFetch } from "../api";
import { Unit, CreateUnitData, PaginatedResponse } from "./types";

const BASE = "/teacher/units";

export const unitsApi = {
  create: (data: CreateUnitData): Promise<void> =>
    apiFetch<void>(BASE, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getByLesson: (lessonId: string): Promise<PaginatedResponse<Unit>> =>
    apiFetch<PaginatedResponse<Unit>>(`${BASE}?lessonId=${lessonId}`),

  remove: (id: string): Promise<void> =>
    apiFetch<void>(`${BASE}/${id}`, {
      method: "DELETE",
    }),
};
