import { useState } from "react";
import { teacherStudentsApi } from "@/lib/api/index";
import type { SendInvitationData, SendInvitationResponse } from "@/lib/api/types";

export function useInviteStudent() {
  const [isLoading, setIsLoading] = useState(false);

  const invite = async (data: SendInvitationData): Promise<SendInvitationResponse> => {
    setIsLoading(true);
    try {
      return await teacherStudentsApi.sendInvitation(data);
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 150)
    }
  };

  const removeStudent = async (studentId: string): Promise<void> => {
    await teacherStudentsApi.deleteStudent(studentId)
  }

  return {
    invite,
    removeStudent,
    isLoading,
  };
}
