// lib/api/assignmentQuestions.ts
import { apiFetch } from "../api";
import type {
  CreateAssignmentQuestionData,
  UpdateAssignmentQuestionData,
  AssignmentQuestionResponse,
  AssignmentQuestionListResponse
} from "./types";

const BASE = "/teacher/assignments";

export const assignmentQuestionsApi = {
  // Create question in assignment section
  // POST /teacher/assignments/sections/{sectionId}/questions
  create: (
    sectionId: string,
    data: CreateAssignmentQuestionData,
  ): Promise<AssignmentQuestionResponse> =>
    apiFetch<AssignmentQuestionResponse>(
      `${BASE}/sections/${sectionId}/questions`,
      {
        method: "POST",
        body: JSON.stringify(data),
      },
    ),

  // Get all questions in assignment section
  // GET /teacher/assignments/sections/{sectionId}/questions
  getAll: (sectionId: string): Promise<AssignmentQuestionListResponse> =>
    apiFetch<AssignmentQuestionListResponse>(
      `${BASE}/sections/${sectionId}/questions`,
    ),

  // Update question
  // PATCH /teacher/assignments/sections/{sectionId}/questions/{questionId}
  update: (
    sectionId: string,
    questionId: string,
    data: UpdateAssignmentQuestionData,
  ): Promise<AssignmentQuestionResponse> =>
    apiFetch<AssignmentQuestionResponse>(
      `${BASE}/sections/${sectionId}/questions/${questionId}`,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      },
    ),

  // Delete question
  // DELETE /teacher/assignments/sections/{sectionId}/questions/{questionId}
  remove: (sectionId: string, questionId: string): Promise<void> =>
    apiFetch<void>(`${BASE}/sections/${sectionId}/questions/${questionId}`, {
      method: "DELETE",
    }),
};
