import { useCallback, useEffect, useState, useRef } from "react";
import { assignmentsApi } from "@/lib/api/index";
import type { AssignmentResponse, CreateAssignmentData, UpdateAssignmentData, AssignmentStatus } from "@/lib/api/types";

export function useAssignments() {
  const [assignments, setAssignments] = useState<AssignmentResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const didInitStatsRef = useRef(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);

  const [statusFilter, setStatusFilter] = useState<"" | AssignmentStatus>("");

  const [total, setTotal] = useState(0);
  const [active, setActive] = useState(0);

  const [page, setPage] = useState(1);
  const [limit] = useState(50);
  const [totalPages, setTotalPages] = useState(1);

  const load = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await assignmentsApi.getAll({
        page,
        limit,
        search: debouncedSearch || undefined,
        status: statusFilter || undefined,
      });

      setAssignments(res.items);

      setTotalPages(res.totalPages);

      if (!didInitStatsRef.current) {
        setTotal(res.total);
        setActive(res.active);
        didInitStatsRef.current = true;
      }
    } finally {
      setTimeout(() => setIsLoading(false), 150);
    }
  }, [page, limit, debouncedSearch, statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchQuery), 350);
    return () => clearTimeout(t);
  }, [searchQuery, assignments]);

  const createAssignment = async (data: CreateAssignmentData) => {
    const created = await assignmentsApi.create(data);

    setAssignments((prev) => [created, ...prev]);
    setTotal((v) => v + 1);

    return created;
  };

  const updateAssignment = async (assignmentId: string, data: UpdateAssignmentData) => {
    const updated = await assignmentsApi.update(assignmentId, data);

    setAssignments((prev) =>
      prev.map((a) => (a.id === assignmentId ? { ...a, ...updated } : a)),
    );


    return updated;
  };

  const removeAssignment = async (assignmentId: string) => {
    if (!assignmentId) return;

    await assignmentsApi.remove(assignmentId);
    setAssignments((prev) => prev.filter((a) => a.id !== assignmentId));
    setTotal((v) => Math.max(0, v - 1));
  };

  return {
    assignments,
    isLoading,
    setIsLoading,

    // stats
    total,
    active,

    // pagination
    page,
    limit,
    totalPages,
    setPage,

    createAssignment,
    updateAssignment,
    removeAssignment,

    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,

    reload: load,
    setAssignments,
  };
}
