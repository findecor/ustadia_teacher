// lib/api/assignmentAnswers.ts
import { apiFetch } from "../api";
import type {
  CreateAssignmentAnswerData,
  UpdateAssignmentAnswerData,
  AssignmentAnswerResponse,
} from "./types";

const BASE = "/teacher/assignments";

export const assignmentAnswersApi = {
  // Create answer for a question
  // POST /teacher/assignments/questions/{questionId}/answers
  create: (
    questionId: string,
    data: CreateAssignmentAnswerData,
  ): Promise<AssignmentAnswerResponse> =>
    apiFetch<AssignmentAnswerResponse>(`${BASE}/questions/${questionId}/answers`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Get all answers for a question
  // GET /teacher/assignments/questions/{questionId}/answers
  getAllByQuestion: (questionId: string): Promise<AssignmentAnswerResponse[]> =>
    apiFetch<AssignmentAnswerResponse[]>(
      `${BASE}/questions/${questionId}/answers`,
    ),

  // Update answer
  // PATCH /teacher/assignments/questions/{questionId}/answers/{answerId}
  update: (
    questionId: string,
    answerId: string,
    data: UpdateAssignmentAnswerData,
  ): Promise<AssignmentAnswerResponse> =>
    apiFetch<AssignmentAnswerResponse>(
      `${BASE}/questions/${questionId}/answers/${answerId}`,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      },
    ),

  // Delete answer
  // DELETE /teacher/assignments/questions/{questionId}/answers/{answerId}
  remove: (questionId: string, answerId: string): Promise<void> =>
    apiFetch<void>(`${BASE}/questions/${questionId}/answers/${answerId}`, {
      method: "DELETE",
    }),
};
