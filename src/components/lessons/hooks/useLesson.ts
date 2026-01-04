import { useCallback, useEffect, useState } from "react";
import { lessonsApi } from "@/lib/api/index";
import { LessonResponse, UpdateLessonData } from "@/lib/api/types";
import { Lesson } from "../types";

function mapLesson(lesson: LessonResponse): Lesson {
  return {
    id: lesson.id,
    title: lesson.name,
    description: lesson.description,
    createdAt: lesson.created_at,
    updatedAt: lesson.updated_at,
    teacherId: lesson.teacher_id,
    totalUnits: lesson.totalUnits,
    totalSections: lesson.totalSections,
    isPublished: lesson.isPublished,
  };
}

export function useLesson(lessonId?: string) {
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    if (!lessonId) return;

    setIsLoading(true);
    try {
      const res = await lessonsApi.getById(lessonId);
      setLesson(mapLesson(res));
    } finally {
      setIsLoading(false);
    }
  }, [lessonId]);

  useEffect(() => {
    load();
  }, [load]);

  const updateLesson = async (data: UpdateLessonData) => {
    if (!lessonId) return;

    const updated = await lessonsApi.update(lessonId, data);
    setLesson(mapLesson(updated));
  };

  const deleteLesson = async () => {
    if (!lessonId) return;

    await lessonsApi.remove(lessonId);
    setLesson(null);
  };

  return {
    lesson,
    isLoading,

    updateLesson,
    deleteLesson,
    reload: load,
  };
}
