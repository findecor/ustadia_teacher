import { apiFetch } from "../api";
import {
  CreateAnswerData,
  UpdateAnswerData,
  AnswerResponse,
} from "./types";

const BASE = "/teacher/units";

export const answersApi = {
  // Create answer for a question
  create: (
    questionId: string,
    data: CreateAnswerData
  ): Promise<AnswerResponse> =>
    apiFetch<AnswerResponse>(
      `${BASE}/questions/${questionId}/answers`,
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    ),

  // Get all answers for a question
  getAllByQuestion: (
    questionId: string
  ): Promise<AnswerResponse[]> =>
    apiFetch<AnswerResponse[]>(
      `${BASE}/questions/${questionId}/answers`
    ),

  // Get answer by id
  getById: (
    answerId: string
  ): Promise<AnswerResponse> =>
    apiFetch<AnswerResponse>(
      `${BASE}/answers/${answerId}`
    ),

  // Update answer
  update: (
    answerId: string,
    data: UpdateAnswerData
  ): Promise<AnswerResponse> =>
    apiFetch<AnswerResponse>(
      `${BASE}/answers/${answerId}`,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      }
    ),

  // Delete answer
  remove: (
    answerId: string
  ): Promise<void> =>
    apiFetch<void>(
      `${BASE}/answers/${answerId}`,
      {
        method: "DELETE",
      }
    ),
};
