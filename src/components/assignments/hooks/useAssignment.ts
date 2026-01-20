import { useCallback, useEffect, useState } from "react";
import { assignmentsApi } from "@/lib/api/index";
import type {
  AssignmentResponse,
  UpdateAssignmentData,
} from "@/lib/api/types";

export function useAssignment(assignmentId?: string) {
  const [assignment, setAssignment] = useState<AssignmentResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    if (!assignmentId) return;

    setIsLoading(true);
    try {
      const res = await assignmentsApi.getById(assignmentId);
      setAssignment(res);
    } finally {
      setIsLoading(false);
    }
  }, [assignmentId]);

  useEffect(() => {
    load();
  }, [load]);

  const updateAssignment = async (data: UpdateAssignmentData) => {
    if (!assignmentId) return;

    const updated = await assignmentsApi.update(assignmentId, data);

    setAssignment((prev) => (prev ? { ...prev, ...updated } : updated));

    return updated;
  };

  const deleteAssignment = async () => {
    if (!assignmentId) return;

    await assignmentsApi.remove(assignmentId);
    setAssignment(null);
  };

  return {
    assignment,
    isLoading,

    updateAssignment,
    deleteAssignment,
    reload: load,
    setAssignment,
  };
}
