import { apiFetch } from "../api";
import { qs } from "./index";
import type {
  QuestionBankCategoryListResponse,
  QuestionBankCategoryResponse,
  QuestionBankCategoryStatsResponse,
  CreateQuestionBankCategoryData,
  UpdateQuestionBankCategoryData,
  QuestionBankCategoryCreateResponse,
} from "./types";

const BASE = "/teacher/questions_bank/categories";

export const questionBankCategoriesApi = {
  // Create a new category
  create: (
    data: CreateQuestionBankCategoryData
  ): Promise<QuestionBankCategoryCreateResponse> =>
    apiFetch<QuestionBankCategoryCreateResponse>(`${BASE}`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Get all categories (pagination + search)
  getAll: (params?: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<QuestionBankCategoryListResponse> =>
    apiFetch<QuestionBankCategoryListResponse>(`${BASE}${qs(params)}`),

  // Get category by id
  getById: (id: string): Promise<QuestionBankCategoryResponse> =>
    apiFetch<QuestionBankCategoryResponse>(`${BASE}/${id}`),

  // Update category
  update: (
    id: string,
    data: UpdateQuestionBankCategoryData
  ): Promise<QuestionBankCategoryCreateResponse> =>
    apiFetch<QuestionBankCategoryCreateResponse>(`${BASE}/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  // Delete category
  remove: (id: string): Promise<void> =>
    apiFetch<void>(`${BASE}/${id}`, {
      method: "DELETE",
    }),

  // Get category stats
  getStats: (id: string): Promise<QuestionBankCategoryStatsResponse> =>
    apiFetch<QuestionBankCategoryStatsResponse>(`${BASE}/${id}/stats`),
};
