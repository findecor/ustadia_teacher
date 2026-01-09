import { apiFetch } from "../api";
import {
  CreateQuestionData,
  UpdateQuestionData,
  QuestionResponse,
} from "./types";

const BASE = "/teacher/units";

export const questionsApi = {
  // Create question in section
  create: (
    unitId: string,
    sectionId: string,
    data: CreateQuestionData
  ): Promise<QuestionResponse> =>
    apiFetch<QuestionResponse>(
      `${BASE}/${unitId}/sections/${sectionId}/questions`,
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    ),

  // Get all questions in section
  getAll: (
    unitId: string,
    sectionId: string
  ): Promise<QuestionResponse[]> =>
    apiFetch<QuestionResponse[]>(
      `${BASE}/${unitId}/sections/${sectionId}/questions`
    ),

  // Get question by id
  getById: (questionId: string): Promise<QuestionResponse> =>
    apiFetch<QuestionResponse>(
      `${BASE}/questions/${questionId}`
    ),

  // Update question
  update: (
    questionId: string,
    data: UpdateQuestionData
  ): Promise<QuestionResponse> =>
    apiFetch<QuestionResponse>(
      `${BASE}/questions/${questionId}`,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      }
    ),

  // Delete question
  remove: (questionId: string): Promise<void> =>
    apiFetch<void>(
      `${BASE}/questions/${questionId}`,
      {
        method: "DELETE",
      }
    ),
};
