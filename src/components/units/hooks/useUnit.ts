import { useCallback, useEffect, useState } from "react";
import { unitsApi } from "@/lib/api/index";
import { CreateUnitData, UnitResponse } from "@/lib/api/types";
import { Unit } from "../types";

function mapUnit(unit: UnitResponse): Unit {
  return {
    id: unit.id,
    title: unit.title,
    description: unit.description,
    orderIndex: unit.order_index,
    isPublic: unit.ispublic,
    totalSections: Number(unit.totalSections),
    createdAt: unit.created_at,
    teacherId: unit.teacher_id,
    sections: [],
  };
}

export function useUnit(unitId?: string) {
  const [unit, setUnit] = useState<Unit | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    if (!unitId) return;

    setIsLoading(true);
    try {
      const res = await unitsApi.getById(unitId);
      setUnit(mapUnit(res));
    } catch (error) {
      console.error("failed to load unit:", error);
    }finally {
      setIsLoading(false);
    }
  }, [unitId]);

  useEffect(() => {
    load();
  }, [load]);

  const updateUnit = async (data: CreateUnitData) => {
    if (!unitId) return;

    const updated = await unitsApi.update(unitId, data);
    setUnit(mapUnit(updated));
  };

  const deleteUnit = async () => {
    if (!unitId) return;

    await unitsApi.remove(unitId);
    setUnit(null);
  };

  return {
    unit,
    isLoading,

    updateUnit,
    deleteUnit,
    reload: load,
  };
}
