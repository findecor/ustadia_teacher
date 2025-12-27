import { useEffect, useState, useCallback } from "react";
import { unitsApi } from "@/lib/api/units";
import { Unit, CreateUnitData } from "@/lib/api/types";

export function useUnits(lessonId: string) {
  const [units, setUnits] = useState<Unit[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    if (!lessonId) return;

    setIsLoading(true);
    try {
      const res = await unitsApi.getByLesson(lessonId);
      setUnits(res.data);
    } finally {
      setIsLoading(false);
    }
  }, [lessonId]);

  useEffect(() => {
    load();
  }, [load]);

  const createUnit = async (data: CreateUnitData) => {
    await unitsApi.create(data);
    load();
  };

  const deleteUnit = async (id: string) => {
    await unitsApi.remove(id);
    setUnits((prev) => prev.filter((u) => u.id !== id));
  };

  return {
    units,
    isLoading,

    // actions
    createUnit,
    deleteUnit,
    reload: load,
  };
}
