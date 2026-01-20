import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Trash2, Check } from "lucide-react";
import { Answer } from "../types";

interface AnswerItemProps {
  answer: Answer;
  index: number;
  isDeleting?: boolean;
  onDelete?: () => void;
}

export function AnswerItem({
  answer,
  index,
  isDeleting = false,
  onDelete,
}: AnswerItemProps) {
  return (
    <Card
      className={`${
        answer.isCorrect ? "border-green-500 bg-green-50/40" : "bg-muted/30"
      }`}
    >
      <CardContent className="p-3 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {answer.isCorrect && <Check className="h-4 w-4 text-green-600" />}
            <p className="text-sm font-medium">
              {index + 1}. {answer.answerText}
            </p>
          </div>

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
      </CardContent>
    </Card>
  );
}
