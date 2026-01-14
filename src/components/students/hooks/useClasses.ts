import { useEffect, useState, useCallback } from "react";
import { classesApi } from "@/lib/api/index";
import {
  CreateClassData,
  UpdateClassData,
  ClassResponse,
  UpdateStudentClassData,
  StudentResponse
} from "@/lib/api/types";
import { Class } from "../types";

function mapClass(c: ClassResponse): Class {
  return {
    id: c.id,
    name: c.name,
    studentsCount: c.studentCount,
    createdAt: c.createdAt,
    students: c.students,
    color: c.color,
    description: c.description,
  };
}

export function useClasses() {
  const [classes, setClasses] = useState<Class[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // pagination & filters
  const [page, setPage] = useState(1);
  const [limit] = useState(50);
  const [totalPages, setTotalPages] = useState(1);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await classesApi.getAll({
        page,
        limit,
      });

      setClasses(res.data.map(mapClass));
      setTotalPages(res.totalPages);
    } finally {
      setIsLoading(false);
    }
  }, [page, limit]);

  useEffect(() => {
    load();
  }, [load]);

  // CREATE
  const createClass = async (data: CreateClassData) => {
    const created = await classesApi.create(data);
    setClasses((prev) => [mapClass(created), ...prev]);
  };

  // UPDATE
  const updateClass = async (
    classId: string,
    data: UpdateClassData
  ) => {
    const updated = await classesApi.update(classId, data);
    setClasses((prev) =>
      prev.map((c) =>
        c.id === classId ? mapClass(updated) : c
      )
    );
  };

  // DELETE
  const deleteClass = async (classId: string) => {
    await classesApi.remove(classId);
    setClasses((prev) =>
      prev.filter((c) => c.id !== classId)
    );
  };

  // UPDATE STUDENT (level / move)
  const updateStudent = async (
    classId: string,
    studentId: string,
    data: UpdateStudentClassData
  ) => {
    await classesApi.updateStudent(
      classId,
      studentId,
      data
    );
  };

  const updateStudentClass = async (
    studentId: string,
    prevClassId: string,
    nextClassId: string
  ) => {
    if (!studentId || !prevClassId || !nextClassId) return;
    if (prevClassId === nextClassId) return;

    await classesApi.updateStudent(prevClassId, studentId, {
      class_id: nextClassId,
    });

    setClasses((prev) => {
      let moved: StudentResponse | null = null;

      const afterRemove = prev.map((cls) => {
        if (cls.id !== prevClassId) return cls;

        const idx = cls.students.findIndex((s) => s.id === studentId);
        if (idx === -1) return cls;

        const student = cls.students[idx];
        moved = { ...student };

        return {
          ...cls,
          students: cls.students.filter((s) => s.id !== studentId),
        };
      });

      if (!moved) return afterRemove;

      return afterRemove.map((cls) => {
        if (cls.id !== nextClassId) return cls;

        if (cls.students.some((s) => s.id === studentId)) return cls;

        return {
          ...cls,
          students: [moved!, ...cls.students],
        };
      });
    });
  };

  const removeStudentLocal = (classId: string, studentId: string) => {
    if (!classId || !studentId) return;

    setClasses((prev) =>
      prev.map((cls) => {
        if (cls.id !== classId) return cls;

        const before = cls.students.length;
        const students = cls.students.filter((s) => s.id !== studentId);

        if (students.length === before) return cls;

        return {
          ...cls,
          students,
          studentsCount: Math.max(0, (cls.studentsCount ?? before) - 1),
        };
      })
    );
  };

  return {
    classes,
    isLoading,

    // pagination & filters
    page,
    limit,
    totalPages,
    setPage,

    // actions
    createClass,
    updateClass,
    deleteClass,
    updateStudent,
    updateStudentClass,
    removeStudentLocal,
    reload: load,
  };
}
