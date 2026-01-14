import { apiFetch } from "../api";
import {
  TeacherStudentsListResponse,
  TeacherStudentResponse,
  SentInvitationsListResponse,
  SendInvitationData,
  SendInvitationResponse,
} from "./types";

const BASE = "/teacher";

function qs(params?: Record<string, unknown>) {
  if (!params) return "";
  const entries = Object.entries(params).filter(
    ([, v]) => v !== undefined && v !== null && v !== ""
  );

  if (entries.length === 0) return "";

  return `?${new URLSearchParams(
    entries.map(([k, v]) => [k, String(v)]) as [string, string][]
  ).toString()}`;
}

export const teacherStudentsApi = {
  // Send invitation to student (email OR phone)
  sendInvitation: (
    data: SendInvitationData
  ): Promise<SendInvitationResponse> =>
    apiFetch<SendInvitationResponse>(
      `${BASE}/invitations/send`,
      {
        method: "POST",
        body: JSON.stringify(data),
      }
    ),

  // Remove student from the class
  deleteStudent: (
    studentId: string,
  ): Promise<void> =>
    apiFetch<void>(
      `${BASE}/students/${studentId}`,{
        method: "DELETE",
      }
    ),


  // Get my students (pagination, filtering, search)
  getStudents: (params?: {
    page?: number;
    limit?: number;
    search?: string;
    level?: string;
    classId?: string;
  }): Promise<TeacherStudentsListResponse> =>
    apiFetch<TeacherStudentsListResponse>(
      `${BASE}/students${qs(params)}`
    ),

  // Get one student by id (studentId OR teacherStudentId)
  getStudentById: (
    studentIdOrTeacherStudentId: string
  ): Promise<TeacherStudentResponse> =>
    apiFetch<TeacherStudentResponse>(
      `${BASE}/students/${studentIdOrTeacherStudentId}`
    ),

  // Get invitations I sent (pagination)
  getSentInvitations: (params?: {
    page?: number;
    limit?: number;
  }): Promise<SentInvitationsListResponse> =>
    apiFetch<SentInvitationsListResponse>(
      `${BASE}/invitations/sent${qs(params)}`
    ),
};
