import { useCallback, useEffect, useState } from "react";
import { teacherStudentsApi } from "@/lib/api/index";
import type { TeacherStudentResponse } from "@/lib/api/types";

export function useStudent(studentId?: string) {
  const [student, setStudent] = useState<TeacherStudentResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    if (!studentId) return;

    setIsLoading(true);
    try {
      const res = await teacherStudentsApi.getStudentById(studentId);
      setStudent(res);
    } finally {
      setTimeout(() => setIsLoading(false), 150);
    }
  }, [studentId]);

  useEffect(() => {
    load();
  }, [load]);

  const remove = useCallback(async () => {
    if (!studentId) return;

    setIsLoading(true);
    try {
      await teacherStudentsApi.deleteStudent(studentId);
      setStudent(null);
    } finally {
      setTimeout(() => setIsLoading(false), 150);
    }
  }, [studentId]);

  return {
    student,
    isLoading,
    reload: load,
    remove,
    setStudent,
  };
}
