import { useLanguage } from "@/lib/LanguageProvider";
import { CreateLessonData } from "@/lib/api/types";
import { BookOpen } from "lucide-react";
import { Lesson } from "../types";
import { LessonCard } from "@/components/lessons/ui/LessonCard";

interface Props {
  lessons: Lesson[];
  onCreate: (data: CreateLessonData) => void;
  onDelete?: (id: string) => Promise<void>;
  onEdit?: (lesson: Lesson) => void;
}

export function LessonsList({ lessons, onDelete, onEdit }: Props) {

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
