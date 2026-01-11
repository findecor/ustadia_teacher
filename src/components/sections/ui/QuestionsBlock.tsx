import { useState } from "react";
import { useQuestions } from "../hooks/useQuestions";
import { useLanguage } from "@/lib/LanguageProvider";

import { toast } from "@/components/ui/sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { QuestionItem } from "./QuestionItem";
import { UpdateQuestionDialog } from "./UpdateQuestionDialog";
import {
  CreateQuestionData,
  QuestionType,
  QuestionDifficulty,
  UpdateQuestionData,
} from "@/lib/api/types";
import { Question } from "../types";

interface QuestionsBlockProps {
  sectionId: string;
  unitId: string;
}

export function QuestionsBlock({ sectionId, unitId }: QuestionsBlockProps) {
  const { t } = useLanguage();
  const {
    questions,
    createQuestion,
    deleteQuestion,
    updateQuestion,
    isLoading,
  } = useQuestions({
    unitId: unitId,
    sectionId: sectionId,
  });

  const [deletingQuestions, setDeletingQuestions] = useState<Set<string>>(
    new Set()
  );
  const [isCreating, setIsCreating] = useState(false);
  const [form, setForm] = useState<CreateQuestionData>({
    title: "",
    description: "",
    xp: 5,
    type: "fill-blank",
    difficulty: "beginner",
  });
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

  const handleCreate = async () => {
    setIsCreating(true);
    try {
      await createQuestion(form);
      setForm({
        title: "",
        description: "",
        xp: 5,
        type: "fill-blank",
        difficulty: "beginner",
      });
      toast.success(t("question.created"));
    } catch (error) {
      toast.error(t("question.createError"));
      console.log(error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingQuestions((prev) => new Set(prev).add(id));
    try {
      await deleteQuestion(id);
      toast.success(t("question.deleted"));

      setDeletingQuestions((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    } catch (error) {
      toast.error(t("question.deleteError"));
      console.log(error);
    }
  };

  const handleUpdate = async (id: string, data: UpdateQuestionData) => {
    try {
      await updateQuestion(id, data);
      toast.success(t("question.updated"));
      setEditingQuestion(null);
    } catch (error) {
      toast.error(t("question.updateError"));
      console.error(error);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <h2 className="text-sm font-semibold text-foreground">
        {t("question.title")}
      </h2>

      {/* Create form */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="grid gap-2">
            <Label>{t("common.title")}</Label>
            <Input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder={t("question.enterTitle")}
            />
          </div>

          <div className="grid gap-2">
            <Label>{t("common.description")}</Label>
            <Textarea
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder={t("question.enterDescription")}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>{t("common.type")}</Label>
              <Select
                value={form.type}
                onValueChange={(value: QuestionType) =>
                  setForm({ ...form, type: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fill-blank">Fill blank</SelectItem>
                  <SelectItem value="multiple-choice">
                    Multiple choice
                  </SelectItem>
                  <SelectItem value="true-false">True / False</SelectItem>
                  <SelectItem value="short-answer">Short answer</SelectItem>
                  <SelectItem value="matching">Matching</SelectItem>
                  <SelectItem value="ordering">Ordering</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>XP</Label>
              <Input
                type="number"
                min={0}
                value={form.xp}
                onChange={(e) =>
                  setForm({
                    ...form,
                    xp: Number(e.target.value) || 0,
                  })
                }
              />
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <Label>{t("common.difficulty")}</Label>
            <Select
              value={form.difficulty}
              onValueChange={(value: QuestionDifficulty) =>
                setForm({ ...form, difficulty: value })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">
                  {t("difficulty.beginner")}
                </SelectItem>
                <SelectItem value="intermediate">
                  {t("difficulty.intermediate")}
                </SelectItem>
                <SelectItem value="advanced">
                  {t("difficulty.advanced")}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end">
            <Button
              onClick={handleCreate}
              disabled={
                !form.title.trim() || !form.description.trim() || isCreating
              }
            >
              {isCreating ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                t("question.add")
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Questions list */}
      <div className="rounded-lg border border-dashed p-4">
        <div className="space-y-3 w-full">
          {isLoading ? (
            <div className="flex justify-center">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          ) : questions.length > 0 ? (
            questions.map((q, index) => (
              <QuestionItem
                key={q.id}
                question={q}
                index={index}
                isDeleting={deletingQuestions.has(q.id)}
                onDelete={() => handleDelete(q.id)}
                onEdit={() => setEditingQuestion(q)}
              />
            ))
          ) : (
            <p className="text-sm text-muted-foreground text-center">
              {t("question.empty")}
            </p>
          )}
        </div>
      </div>

      <UpdateQuestionDialog
        open={!!editingQuestion}
        question={editingQuestion}
        onOpenChange={() => setEditingQuestion(null)}
        onUpdate={(data) => handleUpdate(editingQuestion!.id, data)}
      />
    </div>
  );
}
