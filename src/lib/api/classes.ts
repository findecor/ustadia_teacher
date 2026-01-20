import { apiFetch } from "../api";
import {
  CreateClassData,
  UpdateClassData,
  ClassResponse,
  ClassesListResponse,
  UpdateStudentClassData,
} from "./types";

const BASE = "/classes";

export const classesApi = {
  // Get my classes (with pagination & optional filter)
  getAll: (
    params?: {
      page?: number;
      limit?: number;
      level?: string;
      isActive?: boolean;
    }
  ): Promise<ClassesListResponse> =>
    apiFetch<ClassesListResponse>(
      BASE +
      (params
        ? `?${new URLSearchParams(
          Object.entries(params).filter(
            ([, v]) => v !== undefined
          ) as [string, string][]
        ).toString()}`
        : "")
    ),

  // Create class
  create: (
    data: CreateClassData
  ): Promise<ClassResponse> =>
    apiFetch<ClassResponse>(BASE, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Get class by id
  getById: (
    classId: string
  ): Promise<ClassResponse> =>
    apiFetch<ClassResponse>(
      `${BASE}/${classId}`
    ),

  // Update class
  update: (
    classId: string,
    data: UpdateClassData
  ): Promise<ClassResponse> =>
    apiFetch<ClassResponse>(
      `${BASE}/${classId}`,
      {
        method: "PATCH",
        body: JSON.stringify(data),
      }
    ),

  // Delete class
  remove: (
    classId: string
  ): Promise<void> =>
    apiFetch<void>(`${BASE}/${classId}`, {
      method: "DELETE",
    }),

   // Update student level or move to another class
   updateStudent: (
     classId: string,
     studentId: string,
     data: UpdateStudentClassData
   ): Promise<void> =>
     apiFetch<void>(
       `${BASE}/${classId}/students/${studentId}`,
       {
         method: "PATCH",
         body: JSON.stringify(data),
       }
     ),

   // Attach lesson to class
   attachLesson: (
     classId: string,
     lessonId: string
   ): Promise<void> =>
     apiFetch<void>(
       `${BASE}/${classId}/lessons/${lessonId}`,
       {
         method: "PATCH",
       }
     ),

   // Detach lesson from class
   detachLesson: (
     classId: string,
     lessonId: string
   ): Promise<void> =>
     apiFetch<void>(
       `${BASE}/${classId}/lessons/${lessonId}`,
       {
         method: "DELETE",
       }
     ),
 };
