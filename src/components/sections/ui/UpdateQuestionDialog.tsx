import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/LanguageProvider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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
import {
  QuestionType,
  UpdateQuestionData,
  QuestionDifficulty,
} from "@/lib/api/types";
import { Question } from "../types";

interface UpdateQuestionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  question: Question | null;
  onUpdate: (data: UpdateQuestionData) => Promise<void>;
}

export function UpdateQuestionDialog({
  open,
  onOpenChange,
  question,
  onUpdate,
}: UpdateQuestionDialogProps) {
  const { t } = useLanguage();
  const [isLoading, setIsLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    xp: 0,
    type: "fill-blank" as QuestionType,
    difficulty: "beginner" as QuestionDifficulty,
  });

  function isQuestionChanged(question: Question, form: UpdateQuestionData) {
    return (
      question.title !== form.title ||
      question.description !== form.description ||
      question.xp !== form.xp ||
      (question.type ?? "fill-blank") !== form.type ||
      (question.difficulty ?? "beginner") !== form.difficulty
    );
  }

  useEffect(() => {
    if (!question) return;

    setForm({
      title: question.title,
      description: question.description,
      xp: question.xp,
      type: question.type ?? "fill-blank",
      difficulty: question.difficulty ?? "beginner",
    });
  }, [question]);

  const handleUpdate = async () => {
    if (!question) return;

    if (!isQuestionChanged(question, form)) {
      onOpenChange(false);
      return;
    }

    setIsLoading(true);
    try {
      await onUpdate(form);
      onOpenChange(false);
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 150);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("question.edit")}</DialogTitle>
          <DialogDescription className="hidden" />
        </DialogHeader>

        <div className="space-y-4">
          <div className="grid gap-2">
            <Label>{t("common.title")}</Label>
            <Input
              value={form.title}
              disabled={isLoading}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
          </div>

          <div className="grid gap-2">
            <Label>{t("common.description")}</Label>
            <Textarea
              value={form.description}
              disabled={isLoading}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
          </div>

          <div className="grid gap-2">
            <Label>XP</Label>
            <Input
              type="number"
              min={0}
              disabled={isLoading}
              value={form.xp}
              onChange={(e) =>
                setForm({
                  ...form,
                  xp: Number(e.target.value) || 0,
                })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>{t("common.type")}</Label>
              <Select
                value={form.type}
                disabled={isLoading}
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
              <Label>{t("common.difficulty")}</Label>
              <Select
                value={form.difficulty}
                disabled={isLoading}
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
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            disabled={isLoading}
            onClick={() => onOpenChange(false)}
          >
            {t("common.cancel")}
          </Button>

          <Button
            onClick={handleUpdate}
            disabled={
              isLoading || !form.title.trim() || !form.description.trim()
            }
          >
            {isLoading ? t("common.saving") : t("common.save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
