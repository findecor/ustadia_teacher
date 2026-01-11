import { useLanguage } from "@/lib/LanguageProvider";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2, Edit3 } from "lucide-react";
import { Question } from "../types";
import { AnswersBlock } from "./AnswersBlock";

interface QuestionItemProps {
  question: Question;
  index: number;
  isDeleting?: boolean;
  onDelete?: () => void;
  onEdit?: () => void;
}

export function QuestionItem({
  question,
  index,
  isDeleting = false,
  onDelete,
  onEdit,
}: QuestionItemProps) {
  const { t } = useLanguage();

  return (
    <Card className="bg-muted/30">
      <CardContent className="p-4 space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs text-muted-foreground">
              {t("question")} {index + 1}
            </p>
            <h3 className="font-medium text-foreground">{question.title}</h3>
          </div>

          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={onEdit}
              disabled={isDeleting}
            >
              <Edit3 className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-destructive"
              onClick={onDelete}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Description */}
        {question.description && (
          <p className="text-sm text-muted-foreground">
            {question.description}
          </p>
        )}

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs px-2 py-0.5 rounded-full bg-muted">
            {question.difficulty}
          </span>
          {question.type?.length > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-muted">
              {question.type}
            </span>
          )}
          <span className="text-xs px-2 py-0.5 rounded-full bg-muted">
            {question.xp} XP
          </span>
        </div>

        <AnswersBlock questionId={question.id} />
      </CardContent>
    </Card>
  );
}
