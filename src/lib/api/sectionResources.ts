import { apiFetch } from "../api";
import {
  CreateSectionResourceResponse,
  SectionResourceListResponse
} from "./types";

const BASE = "/teacher/units/sections";

export const sectionsResourcesApi = {
  getAll: (sectionId: string): Promise<SectionResourceListResponse> =>
    apiFetch<SectionResourceListResponse>(
      `${BASE}/${sectionId}/resources`
    ),

  create: (
    sectionId: string,
    uploadFileId: string
  ): Promise<CreateSectionResourceResponse> =>
    apiFetch<CreateSectionResourceResponse>(
      `${BASE}/${sectionId}/resources`,
      {
        method: "POST",
        body: JSON.stringify({
          uploadId: uploadFileId
        }),
      }
    ),

  remove: (
    sectionId: string,
    resourceId: string
  ): Promise<void> =>
    apiFetch<void>(
      `${BASE}/${sectionId}/resources`,
      {
        body: JSON.stringify({
          uploadId: resourceId
        }),
        method: "DELETE",
      }
    ),
};
