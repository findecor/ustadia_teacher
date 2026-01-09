import { apiFetch } from "../api";
import { CreateSectionData, SectionResponse } from "./types";

const BASE = "/teacher/units";

export const sectionsApi = {
  create: (unitId: string, data: CreateSectionData): Promise<SectionResponse> =>
    apiFetch<SectionResponse>(`${BASE}/${unitId}/sections`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (
    sectionId: string,
    data: CreateSectionData
  ): Promise<SectionResponse> =>
    apiFetch<SectionResponse>(`${BASE}/sections/${sectionId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  getById: (sectionId: string): Promise<SectionResponse> =>
    apiFetch<SectionResponse>(`${BASE}/sections/${sectionId}`),

  remove: (sectionId: string): Promise<void> =>
    apiFetch<void>(`${BASE}/sections/${sectionId}`, {
      method: "DELETE",
    }),

  getAll: (unitId: string): Promise<SectionResponse[]> =>
    apiFetch<SectionResponse[]>(`${BASE}/${unitId}/sections`),
};
