import { useState } from "react";
import { uploadsApi } from "@/lib/api/index";
import { UploadResponse } from "@/lib/api/types";

export function useUploadFile() {
  const [isLoading, setIsLoading] = useState(false);

  const uploadFile = async (file: File): Promise<UploadResponse> => {
    setIsLoading(true);
    try {
      return await uploadsApi.upload(file);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    uploadFile,
    isLoading,
  };
}
