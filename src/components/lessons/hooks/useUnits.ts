import { useEffect, useState, useCallback } from "react";
import { unitsApi } from "@/lib/api/units";
import { UnitResponse, CreateUnitData } from "@/lib/api/types";
import { Unit } from "../types";

function mapUnit(unit: UnitResponse): Unit {
  return {
    id: unit.id,
    title: unit.title,
    description: unit.description,
    orderIndex: unit.order_index ?? 0,
    isPublic: unit.ispublic,
    teacherId: unit.teacher_id,
    totalSections: unit.totalSections,
    createdAt: unit.created_at,
    sections: unit.sections.map((section) => ({
      id: section.id,
      type: section.type,
      title: section.title,
      content: section.content,
      orderIndex: section.order_index ?? 0,
    })),
  };
}

export function useUnits(lessonId: string) {
  const [units, setUnits] = useState<Unit[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    if (!lessonId) return;

    setIsLoading(true);
    try {
      const res = await unitsApi.getByLesson(lessonId);
      setUnits(res.data.map(mapUnit));
    } finally {
      setIsLoading(false);
    }
  }, [lessonId]);

  useEffect(() => {
    load();
  }, [load]);

  const createUnit = async (data: CreateUnitData) => {
    const unit = await unitsApi.create(data);

    setUnits((prev) => [mapUnit(unit), ...prev]);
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
