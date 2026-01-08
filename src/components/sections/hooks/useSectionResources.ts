import { useCallback, useEffect, useState } from "react";
import { sectionsResourcesApi } from "@/lib/api/index";
import {
  SectionResourceResponse
} from "@/lib/api/types";
import { SectionResource } from "../types";

function mapSectionResource(
  resource: SectionResourceResponse
): SectionResource {
  return {
    id: resource.id,
    mimetype: resource.mimetype,
    filename: resource.filename,
    path: resource.path,
    url: resource.url,
    created_at: resource.created_at,
  };
}

export function useSectionResources(sectionId?: string) {
  const [resources, setResources] = useState<SectionResource[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    if (!sectionId) return;

    setIsLoading(true);
    try {
      const res = await sectionsResourcesApi.getAll(sectionId);
      setResources(res.resources.map(mapSectionResource));
    } finally {
      setIsLoading(false);
    }
  }, [sectionId]);

  useEffect(() => {
    load();
  }, [load]);

  const addResource = async (
    uploadFileId: string
  ) => {
    if (!sectionId) return;

    const created = await sectionsResourcesApi.create(
      sectionId,
      uploadFileId
    );

    setResources((prev) => [
      ...prev,
      mapSectionResource(created.resource),
    ]);
  };

  const removeResource = async (resourceId: string) => {
    if (!sectionId) return;

    await sectionsResourcesApi.remove(sectionId, resourceId);

    setResources((prev) =>
      prev.filter((r) => r.id !== resourceId)
    );
  };

  return {
    resources,
    isLoading,

    // actions
    addResource,
    removeResource,
    reload: load,
  };
}
