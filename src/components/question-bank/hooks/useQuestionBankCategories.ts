import { useCallback, useEffect, useMemo, useState } from "react";
import { questionBankCategoriesApi } from "@/lib/api/index";
import type {
  CreateQuestionBankCategoryData,
  UpdateQuestionBankCategoryData,
  QuestionBankCategoryListResponse,
  QuestionBankCategoryResponse,
  QuestionBankCategoryCreateResponse,
} from "@/lib/api/types";

interface UseQuestionBankCategoriesParams {
  initialPage?: number;
  initialLimit?: number;
  initialSearch?: string;
  enabled?: boolean;
}

export function useQuestionBankCategories({
  initialPage = 1,
  initialLimit = 10,
  initialSearch = "",
  enabled = true,
}: UseQuestionBankCategoriesParams = {}) {
  const [categories, setCategories] = useState<QuestionBankCategoryResponse[]>(
    []
  );
  const [isLoading, setIsLoading] = useState(false);

  // pagination
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  // search
  const [search, setSearch] = useState(initialSearch);

  const params = useMemo(
    () => ({
      page,
      limit,
      search: search.trim() || undefined,
    }),
    [page, limit, search]
  );

  const load = useCallback(async () => {
    if (!enabled) return;

    setIsLoading(true);
    try {
      const res: QuestionBankCategoryListResponse =
        await questionBankCategoriesApi.getAll(params);

      // если у тебя не data, а categories — замени тут
      setCategories(res.categories);
      setTotalPages(res.totalPages);
      setTotal(res.total);
    } finally {
      setIsLoading(false);
    }
  }, [enabled, params]);

  useEffect(() => {
    load();
  }, [load]);

  // CREATE
  const createCategory = async (
    data: CreateQuestionBankCategoryData
  ): Promise<QuestionBankCategoryResponse> => {
    const created = await questionBankCategoriesApi.create(data);
    setCategories((prev) => {
      const next = [created.category, ...prev];
      return next;
    });

    return created.category;
  };

  // UPDATE
  const updateCategory = async (
    id: string,
    data: UpdateQuestionBankCategoryData
  ): Promise<QuestionBankCategoryResponse> => {
    const updated = await questionBankCategoriesApi.update(id, data);
    setCategories((prev) => prev.map((c) => (c.id === id ? updated.category : c)));
    return updated.category;
  };

  // DELETE
  const deleteCategory = async (id: string) => {
    await questionBankCategoriesApi.remove(id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const resetSearch = () => {
    setSearch("");
    setPage(1);
  };

  return {
    categories,
    isLoading,

    // pagination
    page,
    limit,
    total,
    totalPages,
    setPage,
    setLimit,

    // search
    search,
    setSearch,
    resetSearch,

    // actions
    createCategory,
    updateCategory,
    deleteCategory,
    reload: load,
  };
}
