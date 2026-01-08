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

export function useSection(sectionId: string) {
  const [section, setSection] = useState<Section | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await sectionsApi.getById(sectionId);
      setSection(mapSection(res))
    } finally {
      setIsLoading(false);
    }
  }, [sectionId]);

  useEffect(() => {
    load();
  }, [load]);

  const deleteSection = async (sectionId: string) => {
    if (!sectionId) return;

    await sectionsApi.remove(sectionId);
    setSection(null);
  };

  const updateSection = async (data: CreateSectionData) => {
    if (!sectionId) return;

    const updated = await sectionsApi.update(sectionId, data);
    setSection(mapSection(updated))
  }

  return {
    section,
    isLoading,

    // actions
    deleteSection,
    updateSection,
    reload: load,
  };
}
