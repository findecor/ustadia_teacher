import { apiFetch } from "../api";
import { qs } from "./index"
import {
  QuestionBankListResponse,
  QuestionBankQuestionResponse,
  QuestionBankStatsResponse,
  QuestionBankTagResponse,
  CreateQuestionBankData,
  UpdateQuestionBankData,
  BulkDeleteQuestionBankData,
  BulkDuplicateQuestionBankData,
} from "./types";

const BASE = "/teacher/questions_bank";

export const questionBankApi = {
  // Get all questions (filters + pagination)
  getAll: (params?: {
    page?: number;
    limit?: number;
    search?: string;
    skill?: string;
    difficulty?: string;
    type?: string;
    tags?: string;
    categoryId?: string;
  }): Promise<QuestionBankListResponse> =>
    apiFetch<QuestionBankListResponse>(`${BASE}${qs(params)}`),

  // Create a new question
  create: (data: CreateQuestionBankData): Promise<QuestionBankQuestionResponse> =>
    apiFetch<QuestionBankQuestionResponse>(`${BASE}`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Get question bank stats
  getStats: (): Promise<QuestionBankStatsResponse> =>
    apiFetch<QuestionBankStatsResponse>(`${BASE}/stats`),

  // Get all available tags
  getTags: (): Promise<QuestionBankTagResponse[]> =>
    apiFetch<QuestionBankTagResponse[]>(`${BASE}/tags`),

  // Get one question by id
  getById: (id: string): Promise<QuestionBankQuestionResponse> =>
    apiFetch<QuestionBankQuestionResponse>(`${BASE}/${id}`),

  // Update a question
  update: (
    id: string,
    data: UpdateQuestionBankData
  ): Promise<QuestionBankQuestionResponse> =>
    apiFetch<QuestionBankQuestionResponse>(`${BASE}/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  // Delete a question
  remove: (id: string): Promise<void> =>
    apiFetch<void>(`${BASE}/${id}`, {
      method: "DELETE",
    }),

  // Delete multiple questions at once
  bulkDelete: (data: BulkDeleteQuestionBankData): Promise<void> =>
    apiFetch<void>(`${BASE}/bulk`, {
      method: "DELETE",
      body: JSON.stringify(data),
    }),

  // Duplicate one question
  duplicate: (id: string): Promise<QuestionBankQuestionResponse> =>
    apiFetch<QuestionBankQuestionResponse>(`${BASE}/${id}/duplicate`, {
      method: "POST",
    }),

  // Duplicate multiple questions at once
  bulkDuplicate: (
    data: BulkDuplicateQuestionBankData
  ): Promise<QuestionBankQuestionResponse[]> =>
    apiFetch<QuestionBankQuestionResponse[]>(`${BASE}/bulk-duplicate`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Get usage history of a question
  // getUsage: (id: string): Promise<any> =>
  //   apiFetch<any>(`${BASE}/${id}/usage`),
};
