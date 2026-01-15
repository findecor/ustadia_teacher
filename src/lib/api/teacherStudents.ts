import { apiFetch } from "../api";
import { qs } from "./index"
import {
  TeacherStudentsListResponse,
  TeacherStudentResponse,
  SentInvitationsListResponse,
  SendInvitationData,
  SendInvitationResponse,
} from "./types";

const BASE = "/teacher";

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
      `${BASE}/students/${studentId}`, {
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
    studentId: string
  ): Promise<TeacherStudentResponse> =>
    apiFetch<TeacherStudentResponse>(
      `${BASE}/students/${studentId}`
    ),

  // Get invitations I sent (pagination)
  getSentInvitations: (params?: {
    page?: number;
    limit?: number;
  }): Promise<SentInvitationsListResponse> =>
    apiFetch<SentInvitationsListResponse>(
      `${BASE}/invitations/sent${qs(params)}`
    ),

  removeInvitation: (invitationId: string):
    Promise<void> => apiFetch<void>(
      `${BASE}/invitations/${invitationId}`, {
      method: "DELETE",
    }
    )
};
