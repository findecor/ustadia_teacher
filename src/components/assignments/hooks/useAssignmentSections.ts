import { useEffect, useState, useCallback } from "react";
import { assignmentSectionsApi } from "@/lib/api/index"; 
import type {
  CreateAssignmentSectionData,
  AssignmentSectionResponse,
} from "@/lib/api/types";

export function useAssignmentSections(assignmentId: string) {
  const [sections, setSections] = useState<AssignmentSectionResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await assignmentSectionsApi.getAll(assignmentId);
      setSections(res.items);
    } finally {
      setIsLoading(false);
    }
  }, [assignmentId]);

  useEffect(() => {
    load();
  }, [load]);

  const createSection = async (
    data: CreateAssignmentSectionData,
  ): Promise<AssignmentSectionResponse> => {
    const created = await assignmentSectionsApi.create(assignmentId, data);
    setSections((prev) => [created, ...prev]);
    return created;
  };

  const deleteSection = async (sectionId: string) => {
    await assignmentSectionsApi.remove(assignmentId, sectionId);
    setSections((prev) => prev.filter((s) => s.id !== sectionId));
  };

  return {
    sections,
    isLoading,

    // actions
    createSection,
    deleteSection,
    reload: load,
    setSections,
  };
}
