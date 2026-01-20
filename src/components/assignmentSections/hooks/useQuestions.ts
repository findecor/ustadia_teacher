import { useEffect, useState, useCallback } from "react";
import { assignmentQuestionsApi } from "@/lib/api/index";
import {
  CreateAssignmentQuestionData,
  UpdateAssignmentQuestionData,
  AssignmentQuestionResponse,
} from "@/lib/api/types";
import { Question } from "../types";

function mapQuestion(q: AssignmentQuestionResponse): Question {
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
  sectionId: string;
}

export function useQuestions({
  sectionId,
}: UseQuestionsParams) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    if (!sectionId) return;

    setIsLoading(true);
    try {
      const res = await assignmentQuestionsApi.getAll(
        sectionId
      );
      setQuestions(res.items.map(mapQuestion));
    } finally {
      setIsLoading(false);
    }
  }, [sectionId]);

  useEffect(() => {
    load();
  }, [load]);

  // CREATE
  const createQuestion = async (
    data: CreateAssignmentQuestionData
  ): Promise<AssignmentQuestionResponse> => {
    const created = await assignmentQuestionsApi.create(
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
    data: UpdateAssignmentQuestionData
  ) => {
    const updated = await assignmentQuestionsApi.update(
      sectionId,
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
    await assignmentQuestionsApi.remove(sectionId, questionId);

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
