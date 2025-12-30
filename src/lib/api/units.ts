import { apiFetch } from "../api";
import { UnitResponse, CreateUnitData, PaginatedResponse } from "./types";

const BASE = "/teacher/units";

export const unitsApi = {
  create: (data: CreateUnitData): Promise<UnitResponse> =>
    apiFetch<UnitResponse>(BASE, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getById: (id: string): Promise<UnitResponse> =>
    apiFetch<UnitResponse>(`${BASE}/${id}`),

  getByLesson: (lessonId: string): Promise<PaginatedResponse<UnitResponse>> =>
    apiFetch<PaginatedResponse<UnitResponse>>(`${BASE}?lessonId=${lessonId}`),

  update: (id: string, data: CreateUnitData): Promise<UnitResponse> =>
    apiFetch<UnitResponse>(`${BASE}/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  remove: (id: string): Promise<void> =>
    apiFetch<void>(`${BASE}/${id}`, {
      method: "DELETE",
    }),
};
