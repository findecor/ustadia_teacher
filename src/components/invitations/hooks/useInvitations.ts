import { useEffect, useState, useCallback } from "react";
import { teacherStudentsApi } from "@/lib/api/index";
import type { SentInvitationsListResponse, SendInvitationResponse } from "@/lib/api/types";

export function useSentInvitations() {
  const [invitations, setInvitations] = useState<SendInvitationResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // pagination
  const [page, setPage] = useState(1);
  const [limit] = useState(50);
  const [totalPages, setTotalPages] = useState(1);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const res: SentInvitationsListResponse =
        await teacherStudentsApi.getSentInvitations({
          page,
          limit,
        });

      // ожидаем { data, totalPages }
      setInvitations(res.items);
      setTotalPages(res.totalPages);
    } finally {
      setTimeout(() => setIsLoading(false), 150);
    }
  }, [page, limit]);

  useEffect(() => {
    load();
  }, [load]);

  // DELETE (server + local)
  const removeInvitation = async (invitationId: string) => {
    if (!invitationId) return;

    await teacherStudentsApi.removeInvitation(invitationId);

    setInvitations((prev) => prev.filter((i) => i.id !== invitationId));
  };

  const removeInvitationLocal = (invitationId: string) => {
    if (!invitationId) return;
    setInvitations((prev) => prev.filter((i) => i.id !== invitationId));
  };

  return {
    invitations,
    isLoading,

    page,
    limit,
    totalPages,
    setPage,

    removeInvitation,
    removeInvitationLocal,
    reload: load,
  };
}
