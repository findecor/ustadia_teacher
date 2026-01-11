import { useEffect, useState, useCallback } from "react";
import { answersApi } from "@/lib/api/answers";
import {
  CreateAnswerData,
  UpdateAnswerData,
  AnswerResponse,
} from "@/lib/api/types";
import { Answer } from "../types";

function mapAnswer(a: AnswerResponse): Answer {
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
        await answersApi.getAllByQuestion(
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
    data: CreateAnswerData
  ): Promise<AnswerResponse> => {
    const created = await answersApi.create(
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
    data: UpdateAnswerData
  ) => {
    const updated = await answersApi.update(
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
    await answersApi.remove(answerId);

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
