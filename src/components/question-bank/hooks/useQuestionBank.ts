import { useEffect, useMemo, useState, useCallback } from "react";
import { questionBankApi } from "@/lib/api/index";
import type {
  CreateQuestionBankData,
  UpdateQuestionBankData,
  QuestionBankQuestionResponse,
  QuestionBankTagResponse,
  QuestionBankStatsResponse,
  QuestionBankStatsDifficulty,
  QuestionBankDifficulty,
} from "@/lib/api/types";

export type QuestionBankFilters = {
  search?: string;
  skill?: string;
  difficulty?: string;
  type?: string;
  tags?: string;
  categoryId?: string;
};

interface UseQuestionBankParams {
  initialPage?: number;
  initialLimit?: number;
  initialFilters?: QuestionBankFilters;
  enabled?: boolean;
}

const EMPTY_STATS: QuestionBankStatsResponse = {
  total: 0,
  bySkill: {
    reading: 0,
    listening: 0,
    speaking: 0,
    grammar: 0,
    vocabulary: 0,
  },
  byDifficulty: {
    easy: 0,
    medium: 0,
    hard: 0,
  },
  byType: {
    "multiple-choice": 0,
    "true-false": 0,
    "fill-blank": 0,
    "short-answer": 0,
    matching: 0,
    ordering: 0,
  },
  recentlyCreated: 0,
  mostUsed: [],
};

const difficultyToStatsKey: Record<QuestionBankDifficulty, QuestionBankStatsDifficulty> = {
  beginner: "easy",
  intermediate: "medium",
  advanced: "hard",
};

export function useQuestionBank({
  initialPage = 1,
  initialLimit = 20,
  initialFilters,
  enabled = true,
}: UseQuestionBankParams = {}) {
  const [questions, setQuestions] = useState<QuestionBankQuestionResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // pagination
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [totalPages, setTotalPages] = useState(1);

  // filters
  const [filters, setFilters] = useState<QuestionBankFilters>(
    initialFilters ?? {}
  );

  // optional meta
  const [stats, setStats] = useState<QuestionBankStatsResponse | null>(null);
  const [tags, setTags] = useState<QuestionBankTagResponse[]>([]);
  const [isTagsLoading, setIsTagsLoading] = useState(false);
  const [isStatsLoading, setIsStatsLoading] = useState(false);

  const safeStats = useMemo(
    () => stats ?? EMPTY_STATS,
    [stats]
  );

  const params = useMemo(
    () => ({
      page,
      limit,
      ...filters,
    }),
    [page, limit, filters]
  );

  const load = useCallback(async () => {
    if (!enabled) return;

    setIsLoading(true);
    try {
      const res = await questionBankApi.getAll(params);

      setQuestions(res.questions);
      setTotalPages(res.totalPages);
    } finally {
      setIsLoading(false);
    }
  }, [enabled, params]);

  // STATS
  const loadStats = useCallback(async () => {
    setIsStatsLoading(true);
    try {
      const res = await questionBankApi.getStats();
      setStats(res);
      return res;
    } finally {
      setIsStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    loadStats()
  }, [loadStats]);

  const createQuestion = async (
    data: CreateQuestionBankData
  ): Promise<QuestionBankQuestionResponse> => {
    const created = await questionBankApi.create(data);
    const question = created.question

    setQuestions((prev) => [question, ...prev]);

    loadStats()

    return question;
  };

  // UPDATE
  const updateQuestion = async (
    id: string,
    data: UpdateQuestionBankData
  ): Promise<QuestionBankQuestionResponse> => {
    const updated = await questionBankApi.update(id, data);

    setQuestions((prev) =>
      prev.map((q) => (q.id === id ? updated : q))
    );

    return updated;
  };

  // DELETE
  const deleteQuestion = async (id: string) => {
    await questionBankApi.remove(id);
    setQuestions((prev) => prev.filter((q) => q.id !== id));

    loadStats()
  };

  // BULK DELETE
  const bulkDelete = async (ids: string[]) => {
    if (!ids.length) return;

    await questionBankApi.bulkDelete({ questionIds: ids });
    setQuestions((prev) => prev.filter((q) => !ids.includes(q.id)));

    loadStats()
  };

  // DUPLICATE ONE
  const duplicate = async (id: string) => {
    const created = await questionBankApi.duplicate(id);
    setQuestions((prev) => [created.question, ...prev]);

    loadStats()
    return created.question;
  };

  // BULK DUPLICATE
  const bulkDuplicate = async (ids: string[]) => {
    if (!ids.length) return [];

    const created = await questionBankApi.bulkDuplicate({ questionIds: ids });
    setQuestions((prev) => [...created.questions, ...prev]);

    loadStats()
    return created.questions;
  };

  // TAGS
  const loadTags = useCallback(async () => {
    setIsTagsLoading(true);
    try {
      const res = await questionBankApi.getTags();
      setTags(res);
      return res;
    } finally {
      setIsTagsLoading(false);
    }
  }, []);

  const resetFilters = () => {
    setFilters({});
    setPage(1);
  };

  return {
    // list
    questions,
    isLoading,

    // pagination
    page,
    limit,
    totalPages,
    setPage,
    setLimit,

    // filters
    filters,
    setFilters,
    resetFilters,

    // meta
    tags,
    stats: safeStats,
    isTagsLoading,
    isStatsLoading,
    loadTags,
    loadStats,

    // actions
    createQuestion,
    updateQuestion,
    deleteQuestion,
    bulkDelete,
    duplicate,
    bulkDuplicate,
    reload: load,
  };
}
