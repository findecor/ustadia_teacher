import Cookies from "js-cookie";

const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:3000";

export async function apiFetch<T = any>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = Cookies.get("access_token");

  // Don't set Content-Type if body is FormData - browser will set it automatically with boundary
  const isFormData = opts.body instanceof FormData;
  
  const headers: Record<string, string> = isFormData 
    ? {} 
    : { "Content-Type": "application/json" };
  
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Merge with any provided headers
  const finalHeaders = {
    ...headers,
    ...(opts.headers as Record<string, string> | undefined),
  };

  const url = `${API_BASE}${path}`;
  const res = await fetch(url, { 
    ...opts, 
    headers: finalHeaders
  });
  const contentType = res.headers.get("content-type") ?? "";
  const data = contentType.includes("application/json") ? await res.json() : null;

  if (!res.ok) throw data || { status: res.status, message: res.statusText };
  return data as T;
}

// Class Management APIs
export interface CreateClassPayload {
  name: string;
  description: string;
  color?: string;
  level?: string;
}

export interface ClassResponse {
  id: string;
  name: string;
  description: string;
  teacher_id: string;
  level: string;
  color: string;
  created_at: string;
  studentCount?: number;
  students?: Array<{
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    level: string;
    isActive: boolean;
    profilePicture?: {
      id: string;
      url: string;
    } | null;
  }>;
  teacher: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    roles: string[];
    language: string;
    created_at: string;
    xp: string;
    profilePicture?: {
      id: string;
      filename: string;
      path: string;
      mimetype: string;
      url: string;
      created_at: string;
    };
  };
}

export interface ClassListResponse {
  data: ClassResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export async function createClass(payload: CreateClassPayload): Promise<ClassResponse> {
  return apiFetch<ClassResponse>("/classes", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getClasses(page: number = 1, limit: number = 10, level?: string, isActive?: boolean): Promise<ClassListResponse> {
  const params = new URLSearchParams({ page: String(page), limit: String(limit) });
  if (level && level !== "all") {
    params.append("level", level);
  }
  if (isActive !== undefined) {
    params.append("isActive", String(isActive));
  }
  return apiFetch<ClassListResponse>(`/classes?${params.toString()}`, {
    method: "GET",
  });
}

export async function getClassById(id: string): Promise<ClassResponse> {
  return apiFetch<ClassResponse>(`/classes/${id}`, {
    method: "GET",
  });
}

export async function deleteClass(id: string): Promise<void> {
  return apiFetch<void>(`/classes/${id}`, {
    method: "DELETE",
  });
}

export interface UpdateStudentPayload {
  class_id?: string;
  level?: string;
  isActive?: boolean;
}

export async function updateStudentInClass(
  classId: string,
  studentId: string,
  payload: UpdateStudentPayload
): Promise<void> {
  return apiFetch<void>(`/classes/${classId}/students/${studentId}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
}
