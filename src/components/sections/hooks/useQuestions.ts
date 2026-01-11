import { useEffect, useState, useCallback } from "react";
import { questionsApi } from "@/lib/api/index";
import {
  CreateQuestionData,
  UpdateQuestionData,
  QuestionResponse,
} from "@/lib/api/types";
import { Question } from "../types";

function mapQuestion(q: QuestionResponse): Question {
  return {
    id: q.id,
    title: q.title,
    description: q.description,
    xp: q.xp,
    difficulty: q.difficulty,
    type: q.type,
    orderIndex: q.order_index,
  };
}

interface UseQuestionsParams {
  unitId: string;
  sectionId: string;
}

export function useQuestions({
  unitId,
  sectionId,
}: UseQuestionsParams) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    if (!unitId || !sectionId) return;

    setIsLoading(true);
    try {
      const res = await questionsApi.getAll(
        unitId,
        sectionId
      );
      setQuestions(res.map(mapQuestion));
    } finally {
      setIsLoading(false);
    }
  }, [unitId, sectionId]);

  useEffect(() => {
    load();
  }, [load]);

  // CREATE
  const createQuestion = async (
    data: CreateQuestionData
  ): Promise<QuestionResponse> => {
    const created = await questionsApi.create(
      unitId,
      sectionId,
      data
    );

    setQuestions((prev) => [
      ...prev,
      mapQuestion(created),
    ]);

    return created;
  };

  // UPDATE
  const updateQuestion = async (
    questionId: string,
    data: UpdateQuestionData
  ) => {
    const updated = await questionsApi.update(
      questionId,
      data
    );

    setQuestions((prev) =>
      prev.map((q) =>
        q.id === questionId
          ? mapQuestion(updated)
          : q
      )
    );

    return updated;
  };

  // DELETE
  const deleteQuestion = async (questionId: string) => {
    await questionsApi.remove(questionId);

    setQuestions((prev) =>
      prev.filter((q) => q.id !== questionId)
    );
  };

  return {
    questions,
    isLoading,

    // actions
    createQuestion,
    updateQuestion,
    deleteQuestion,
    reload: load,
  };
}
