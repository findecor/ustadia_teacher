import { useState } from "react";
import { useLanguage } from "@/lib/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Loader2 } from "lucide-react";
import { useAnswers } from "../hooks/useAnswers";
import { AnswerItem } from "./AnswerItem";
import { toast } from "@/components/ui/sonner";

interface AnswersBlockProps {
  questionId: string;
}

export function AnswersBlock({ questionId }: AnswersBlockProps) {
  const { t } = useLanguage();
  const { answers, isLoading, createAnswer, deleteAnswer } = useAnswers({
    questionId,
  });

  const [text, setText] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [isCreateing, setIsCreating] = useState(false);
  const [deletingAnswers, setDeletingAnswers] = useState<Set<string>>(
    new Set()
  );
  const maxOrderIndex = answers.length
    ? Math.max(...answers.map((u) => u.orderIndex))
    : 0;

  const handleAdd = async () => {
    if (!text.trim()) return;

    setIsCreating(true);
    try {
      await createAnswer({
        answer_text: text,
        is_correct: isCorrect,
        order_index: maxOrderIndex,
      });
      toast.success(t("answer.created"));

      setText("");
      setIsCorrect(false);
    } catch (error) {
      toast.error(t("answer.createError"));
      console.log(error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingAnswers((prev) => new Set(prev).add(id));
    try {
      await deleteAnswer(id);
      toast.success(t("answer.deleted"));

      setDeletingAnswers((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    } catch (error) {
      console.log(error);
      toast.error(t("answer.deleteError"));
    }
  };

  return (
    <div className="space-y-4 mt-4">
      {/* Add answer */}
      <div className="flex gap-2">
        <Input
          placeholder="Answer text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Button
          variant={isCorrect ? "default" : "outline"}
          onClick={() => setIsCorrect((v) => !v)}
        >
          {t("common.correct")}
        </Button>
        <Button disabled={!text.trim()} onClick={handleAdd}>
          {isCreateing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Plus className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Answers list */}
      <div className="space-y-2">
        {isLoading ? (
          <div className="flex justify-center py-1">
            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
          </div>
        ) : answers.length > 0 ? (
          answers.map((a, i) => (
            <AnswerItem
              key={a.id}
              answer={a}
              isDeleting={deletingAnswers.has(a.id)}
              index={i}
              onDelete={() => handleDelete(a.id)}
            />
          ))
        ) : (
          <p className="py-1 text-sm text-center text-muted-foreground">
            {t("answers.empty")}
          </p>
        )}
      </div>
    </div>
  );
}
