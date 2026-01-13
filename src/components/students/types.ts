import { StudentResponse } from "@/lib/api/types";

export interface Class {
  id: string;
  name: string;
  studentsCount: number;
  createdAt: string;
  color: string;
  description: string;
  students: StudentResponse[]
}