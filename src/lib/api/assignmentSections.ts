import { apiFetch } from "../api";
import { qs } from "./index";
import type {
  CreateAssignmentSectionData,
  AssignmentSectionResponse,
  AssignmentSectionListResponse,
} from "./types";

const BASE = "/teacher/assignments";

export const assignmentSectionsApi = {
  create: (
    assignmentId: string,
    data: CreateAssignmentSectionData,
  ): Promise<AssignmentSectionResponse> =>
    apiFetch<AssignmentSectionResponse>(`${BASE}/${assignmentId}/sections`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (
    sectionId: string,
    data: CreateAssignmentSectionData,
  ): Promise<AssignmentSectionResponse> =>
    apiFetch<AssignmentSectionResponse>(`${BASE}/sections/${sectionId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  getById: (sectionId: string): Promise<AssignmentSectionResponse> =>
    apiFetch<AssignmentSectionResponse>(`${BASE}/sections/${sectionId}`),

  remove: (assignmentId: string, sectionId: string): Promise<void> =>
    apiFetch<void>(`${BASE}/${assignmentId}/sections/${sectionId}`, {
      method: "DELETE",
    }),

  getAll: (
    assignmentId: string,
    params?: {
      page?: number;
      limit?: number;
    },
  ): Promise<AssignmentSectionListResponse> =>
    apiFetch<AssignmentSectionListResponse>(
      `${BASE}/${assignmentId}/sections${qs(params)}`,
    ),
};
