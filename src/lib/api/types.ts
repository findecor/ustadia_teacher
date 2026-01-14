export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Lesson, Unit, and Section types for API responses and requests
export interface LessonResponse {
  id: string;
  teacher_id: string;
  name: string;
  description: string;
  totalUnits: number;
  totalSections: number;
  created_at: string;
  updated_at: string;
  isPublished: boolean;
}

export interface GetLessonsParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface UnitResponse {
  id: string;
  title: string;
  description: string;
  order_index: number | null;
  created_at: string;
  ispublic: boolean;
  teacher_id: string;
  sections: Section[];
  totalSections: number;
}

export type SectionType =
  | "reading"
  | "listening"
  | "speaking"
  | "grammar"
  | "writing";

export interface Section {
  id: string;
  title: string;
  type: SectionType;
  content: string;
  order_index: number | null;
}

export interface CreateLessonData {
  name: string;
  description: string;
}

export interface UpdateLessonData {
  name: string;
  description: string;
  isPublished: boolean;
}

export interface CreateUnitData {
  title: string;
  description: string;
  lesson_id: string;
  order_index: number;
}

export interface CreateSectionData {
  title: string;
  type: SectionType;
  content?: string
  audio_file_id?: string
  order_index: number;
}

export interface SectionResponse {
  id: string;
  unit_id: string;
  type: SectionType;
  title: string;
  content: string;
  audio_file_id?: string;
  order_index: number;
}

export interface UploadResponse {
  id: string;
  filename: string;
  path: string;
  mimetype: string;
  url: string;
}

export interface SectionResourceResponse {
  id: string;
  mimetype: string;
  filename: string;
  path: string;
  url: string;
  created_at: string;
}

export interface SectionResourceListResponse {
  resources: SectionResourceResponse[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CreateSectionResourceResponse {
  message: string;
  resource: SectionResourceResponse;
  success: string;
}

export interface QuestionResponse {
  id: string;
  title: string;
  description: string;
  xp: number;
  type: QuestionType;
  difficulty: QuestionDifficulty;
  order_index: number;
}

export interface CreateQuestionData {
  title: string;
  description: string;
  xp: number;
  type: QuestionType;
  difficulty: QuestionDifficulty;
}

export interface UpdateQuestionData {
  title: string;
  description: string;
  xp: number;
  type: QuestionType;
  difficulty: QuestionDifficulty;
}

export type QuestionType =
  "multiple-choice" |
  "true-false" |
  "fill-blank" |
  "short-answer" |
  "matching" |
  "ordering"

export type QuestionDifficulty = "beginner" | "intermediate" | "advanced";

export interface AnswerResponse {
  id: string;
  question_id: string;
  answer_text: string;
  is_correct: boolean;
  order_index: number;
}

export interface CreateAnswerData {
  answer_text: string;
  is_correct: boolean;
  order_index: number;
}

export interface UpdateAnswerData {
  answer_text: string;
  is_correct: boolean;
  order_index: number;
}

// CLASSES

export interface ClassResponse {
  id: string;
  name: string;
  level: string;
  createdAt: string;
  studentCount?: number;
  color: string;
  description: string;
  students?: StudentResponse[];
  teacher: TeacherResponse;
}

export interface StudentResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  level: StudentLevel;
  isActive: boolean;
  profilePicture: string | null;
}

export interface TeacherResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  roles: string[];
  language: string;
  created_at: string;
  xp: string;
  profilePicture?: ProfilePictureResponse;
}

export interface ProfilePictureResponse {
  id: string;
  filename: string;
  path: string;
  mimetype: string;
  url: string;
  created_at: string;
}

export interface ClassesListResponse {
  data: ClassResponse[];
  limit: number;
  page: number;
  total: number;
  totalPages: number;
}

export interface CreateClassData {
  name: string;
  description: string;
  color: string;
}

export interface CreateClassResponse {
  name: string;
  description: string;
  teacher_id: string;
  color: string;
  id: string;
  created_at: string;
}

export interface UpdateClassData {
  name: string;
  description: string;
  color: string;
}

export interface UpdateStudentClassData {
  level?: string;
  class_id?: string;
  isActive?: boolean;
}

export interface InviteStudentData {
  studentPhoneNumber?: string,
  studentEmail?: string;
  message: string;
  class_id: string;
  level: string;
}

export type StudentLevel = "beginner" | "intermediate" | "advanced";
export enum StudentLevelEnum {
  beginner = 'beginner',
  intermediate = 'intermediate',
  advanced = 'advanced',
}

// TEACHER STUDENTS

type InviteByEmail = {
  studentEmail: string;
  studentPhoneNumber?: never;
};

type InviteByPhone = {
  studentPhoneNumber: string;
  studentEmail?: never;
};

export type SendInvitationData = (InviteByEmail | InviteByPhone) & {
  message?: string;
  class_id: string;
  level: string;
};

export interface SendInvitationResponse {
  id: string;
  status: string;
}

export interface TeacherStudentResponse {
  id: string;
  // ...
}

export interface TeacherStudentsListResponse {
  items: TeacherStudentResponse[];
  page: number;
  limit: number;
  total: number;
}

export interface SentInvitationsListResponse {
  items: SendInvitationResponse[];
  page: number;
  limit: number;
  total: number;
}