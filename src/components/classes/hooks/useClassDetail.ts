import { useState, useEffect, useCallback } from "react";
import { classesApi } from "@/lib/api/index";
import { ClassResponse, UpdateClassData } from "@/lib/api/types";

export function useClassDetail(classId: string) {
  const [classData, setClassData] = useState<ClassResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!classId) return;

    setIsLoading(true);
    setError(null);
    try {
      const data = await classesApi.getById(classId);
      setClassData(data);
    } catch (err) {
      setError("Failed to load class details");
    } finally {
      setIsLoading(false);
    }
  }, [classId]);

  useEffect(() => {
    load();
  }, [load]);

  const updateClass = async (data: UpdateClassData) => {
    if (!classData) return;

    const updated = await classesApi.update(classId, data);
    setClassData(updated);
  };

  return {
    classData,
    setClassData,
    isLoading,
    error,
    updateClass,
    reload: load,
  };
}