import { apiFetch } from "../api";
import type {
  CreateAssignmentData,
  UpdateAssignmentData,
  AssignmentResponse,
  AssignmentsWithStatsResponse,
} from "./types";
import { qs } from "./index"

const BASE = "/teacher/assignments";

export const assignmentsApi = {
  create: (data: CreateAssignmentData): Promise<AssignmentResponse> =>
    apiFetch<AssignmentResponse>(BASE, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getAll: (params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
  }): Promise<AssignmentsWithStatsResponse> =>
    apiFetch<AssignmentsWithStatsResponse>(`${BASE}${qs(params)}`),

  getById: (assignmentId: string): Promise<AssignmentResponse> =>
    apiFetch<AssignmentResponse>(`${BASE}/${assignmentId}`),

  update: (
    assignmentId: string,
    data: UpdateAssignmentData,
  ): Promise<AssignmentResponse> =>
    apiFetch<AssignmentResponse>(`${BASE}/${assignmentId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  remove: (assignmentId: string): Promise<void> =>
    apiFetch<void>(`${BASE}/${assignmentId}`, { method: "DELETE" }),
};
