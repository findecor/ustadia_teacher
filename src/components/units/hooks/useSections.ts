import { useEffect, useState, useCallback } from "react";
import { sectionsApi } from "@/lib/api/sections";
import { CreateSectionData, SectionResponse } from "@/lib/api/types";
import { Section } from "../types";

function mapSection(section: SectionResponse): Section {
  return {
    id: section.id,
    unitId: section.unit_id,
    type: section.type,
    title: section.title,
    content: section.content,
    audioFileId: section.audio_file_id,
    orderIndex: section.order_index,
  };
}

export function useSections(unitId: string) {
  const [sections, setSections] = useState<Section[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await sectionsApi.getAll(unitId);
      setSections(res.map((s) => mapSection(s)));
    } finally {
      setIsLoading(false);
    }
  }, [unitId]);

  useEffect(() => {
    load();
  }, [load]);

  const createSection = async (data: CreateSectionData): Promise<Section> => {
    const section = await sectionsApi.create(unitId, data);
    setSections((prev) => [mapSection(section), ...prev]);

    return mapSection(section)
  };

  const deleteSection = async (sectionId: string) => {
    await sectionsApi.remove(sectionId);
    setSections((prev) => prev.filter((s) => s.id !== sectionId));
  };


  return {
    sections,
    isLoading,

    // actions
    createSection,
    deleteSection,
    reload: load,
  };
}
