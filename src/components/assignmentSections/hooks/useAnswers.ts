import { useEffect, useState, useCallback } from "react";
import { assignmentAnswersApi } from "@/lib/api/index";
import {
  CreateAssignmentAnswerData,
  UpdateAssignmentAnswerData,
  AssignmentAnswerResponse,
} from "@/lib/api/types";
import { Answer } from "../types";

function mapAnswer(a: AssignmentAnswerResponse): Answer {
  return {
    id: a.id,
    questionId: a.question_id,
    answerText: a.answer_text,
    isCorrect: a.is_correct,
    orderIndex: a.order_index,
  };
}

interface UseAnswersParams {
  questionId: string;
}

export function useAnswers({
  questionId,
}: UseAnswersParams) {
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    if (!questionId) return;

    setIsLoading(true);
    try {
      const res =
        await assignmentAnswersApi.getAllByQuestion(
          questionId
        );
      setAnswers(res.map(mapAnswer));
    } finally {
      setIsLoading(false);
    }
  }, [questionId]);

  useEffect(() => {
    load();
  }, [load]);

  // CREATE
  const createAnswer = async (
    data: CreateAssignmentAnswerData
  ): Promise<AssignmentAnswerResponse> => {
    const created = await assignmentAnswersApi.create(
      questionId,
      data
    );

    setAnswers((prev) => [
      ...prev,
      mapAnswer(created),
    ]);

    return created;
  };

  // UPDATE
  const updateAnswer = async (
    answerId: string,
    data: UpdateAssignmentAnswerData
  ) => {
    const updated = await assignmentAnswersApi.update(
      questionId,
      answerId,
      data
    );

    setAnswers((prev) =>
      prev.map((a) =>
        a.id === answerId
          ? mapAnswer(updated)
          : a
      )
    );

    return updated;
  };

  // DELETE
  const deleteAnswer = async (
    answerId: string
  ) => {
    await assignmentAnswersApi.remove(questionId, answerId);

    setAnswers((prev) =>
      prev.filter((a) => a.id !== answerId)
    );
  };

  return {
    answers,
    isLoading,

    // actions
    createAnswer,
    updateAnswer,
    deleteAnswer,
    reload: load,
  };
}
