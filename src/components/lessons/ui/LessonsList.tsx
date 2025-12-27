import { useLanguage } from "@/lib/LanguageProvider";
import { CreateLessonData } from "@/lib/api/types";
import { BookOpen } from "lucide-react";
import { Lesson } from "../types";
import { LessonCard } from "@/components/lessons/ui/LessonCard";

interface Props {
  lessons: Lesson[];
  isLoading: boolean;
  onCreate: (data: CreateLessonData) => void;
  onDelete?: (id: string) => Promise<void>;
  onEdit?: (lesson: Lesson) => void;
}

export function LessonsList({ lessons, isLoading, onDelete, onEdit }: Props) {
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
        <div className="rounded-full bg-muted p-4 animate-pulse">
          <BookOpen className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="mt-4 text-lg font-medium text-foreground">
          {t("common.loading")}
        </h3>
      </div>
    );
  }

  if (lessons.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
        <div className="rounded-full bg-muted p-4">
          <BookOpen className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="mt-4 text-lg font-medium text-foreground">
          {t("common.empty")}
        </h3>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {lessons.map((lesson) => (
        <LessonCard
          key={lesson.id}
          lesson={lesson}
          onDelete={async () => await onDelete(lesson.id)}
          onEdit={() => onEdit && onEdit(lesson)}
        />
      ))}
    </div>
  );
}
