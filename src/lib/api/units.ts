import { apiFetch } from "../api";
import { UnitResponse, CreateUnitData, PaginatedResponse } from "./types";

const BASE = "/teacher/units";

export const unitsApi = {
  create: (data: CreateUnitData): Promise<UnitResponse> =>
    apiFetch<UnitResponse>(BASE, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getByLesson: (lessonId: string): Promise<PaginatedResponse<UnitResponse>> =>
    apiFetch<PaginatedResponse<UnitResponse>>(`${BASE}?lessonId=${lessonId}`),

  remove: (id: string): Promise<void> =>
    apiFetch<void>(`${BASE}/${id}`, {
      method: "DELETE",
    }),
};
