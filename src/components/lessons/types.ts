import { SectionType } from "@/lib/api/types";

export interface Lesson {
  id: string;
  title: string;
  description: string;
  teacherId: string;
  totalUnits: number;
  totalSections: number;
  createdAt: string;
  updatedAt: string;
  isPublished: boolean;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  orderIndex: number;
  isPublic: boolean;

  teacherId: string;
  createdAt: string;

  totalSections: number;
  sections: Section[];
}

export interface Section {
  id: string;
  type: SectionType;
  title: string;
  content: string;
  orderIndex: number;
}
