import { apiFetch } from "../api";
import { CreateSectionData } from "./types";

const BASE = "/teacher/units";

export const sectionsApi = {
  create: (unitId: string, data: CreateSectionData): Promise<void> =>
    apiFetch<void>(`${BASE}/${unitId}/sections`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  remove: (sectionId: string): Promise<void> =>
    apiFetch<void>(`${BASE}/sections/${sectionId}`, {
      method: "DELETE",
    }),
};
