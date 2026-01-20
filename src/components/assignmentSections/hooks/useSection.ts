import { useEffect, useMemo, useState, useCallback } from "react";
import { assignmentSectionsApi } from "@/lib/api/index";
import type {
  AssignmentSectionResponse,
  CreateAssignmentSectionData,
} from "@/lib/api/types";

export function useAssignmentSection(
  assignmentId: string,
  sectionId?: string,
) {
  const [sections, setSections] = useState<AssignmentSectionResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    if (!assignmentId) return;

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

  const section = useMemo(() => {
    if (!sectionId) return null;
    return sections.find((s) => s.id === sectionId) ?? null;
  }, [sections, sectionId]);

  const createSection = useCallback(
    async (data: CreateAssignmentSectionData) => {
      const created = await assignmentSectionsApi.create(assignmentId, data);
      setSections((prev) => [created, ...prev]);
      return created;
    },
    [assignmentId],
  );

  const updateSection = useCallback(
    async (data: CreateAssignmentSectionData) => {
      if (!sectionId) return;

      const updated = await assignmentSectionsApi.update(sectionId, data);
      setSections((prev) => prev.map((s) => (s.id === sectionId ? updated : s)));

      return updated;
    },
    [sectionId],
  );

  const deleteSection = useCallback(async () => {
    if (!sectionId) return;

    await assignmentSectionsApi.remove(assignmentId, sectionId);
    setSections((prev) => prev.filter((s) => s.id !== sectionId));
  }, [sectionId, assignmentId]);

  return {
    // list
    sections,
    setSections,

    // current
    section,

    isLoading,

    // actions
    reload: load,
    createSection,
    updateSection,
    deleteSection,
  };
}
