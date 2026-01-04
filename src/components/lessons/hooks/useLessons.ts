import { useEffect, useState, useCallback } from "react";
import { lessonsApi } from "@/lib/api/index";
import {
  CreateLessonData,
  LessonResponse,
  UpdateLessonData,
} from "@/lib/api/types";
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

export function useLessons() {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [search, setSearch] = useState("");
  const [totalPages, setTotalPages] = useState(1);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await lessonsApi.getAll({
        page,
        limit,
        search: search || undefined,
      });

      setLessons(res.data.map(mapLesson));
      setTotalPages(res.totalPages);
    } finally {
      setIsLoading(false);
    }
  }, [page, limit, search]);

  useEffect(() => {
    load();
  }, [load]);

  const createLesson = async (data: CreateLessonData) => {
    const lesson = await lessonsApi.create(data);
    setLessons((prev) => [mapLesson(lesson), ...prev]);
  };

  const updateLesson = async (id: string, data: UpdateLessonData) => {
    const lesson = await lessonsApi.update(id, data);
    setLessons((prev) =>
      prev.map((m) => (m.id === id ? mapLesson(lesson) : m))
    );
  };

  const deleteLesson = async (id: string) => {
    await lessonsApi.remove(id);
    setLessons((prev) => prev.filter((m) => m.id !== id));
  };

  return {
    lessons,
    isLoading,

    // pagination & search
    page,
    limit,
    totalPages,
    setPage,
    setSearch,

    // actions
    createLesson,
    updateLesson,
    deleteLesson,
    reload: load,
  };
}
