import { apiFetch } from "../api";
import { UploadResponse } from "./types";

const BASE = "/uploads";

export const uploadsApi = {
  upload: (file: File): Promise<UploadResponse> => {
    const formData = new FormData();
    formData.append("file", file);

    return apiFetch<UploadResponse>(BASE, {
      method: "POST",
      body: formData,
    });
  },
};
