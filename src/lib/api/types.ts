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

export interface ClassLessonResponse {
  id: string;
  teacher_id: string;
  name: string;
  description: string;
  order_index: number;
  isPublic: boolean;
  isPublished: boolean;
  image_id: string | null;
  created_at: string;
  updated_at: string;
  teacher: TeacherResponse;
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
  | "writing"
  | "vocabulary";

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
  created_at: string;
  studentCount?: number;
  color: string;
  description: string;
  students?: StudentResponse[];
  lessons?: ClassLessonResponse[];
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

export type InvitationStatus =
  | "pending"
  | "accepted"
  | "rejected"
  | "expired"
  | string;

export interface SendInvitationResponse {
  id: string;
  status: InvitationStatus;

  teacher_id?: string;
  student_id?: string;

  message?: string;

  created_at?: string;
  updated_at?: string;

  isExpired?: boolean;

  student?: {
    id: string;
    firstName?: string;
    lastName?: string;
    phoneNumber?: string | null;
    email?: string;
    created_at?: string;
  };
}

export interface TeacherStudentResponse {
  id: string;
  student_id: string;
  teacher_id: string;
  level: StudentLevel;
  isActive: boolean;
  created_at: string;

  student: TeacherStudentUser;
  class: TeacherStudentClass;

  total_lessons: string;
  completed_lessons: string;
  lessons_percentage: string;
}

export interface TeacherStudentUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phoneNumber: string | null;
  created_at: string;
}

export interface TeacherStudentClass {
  id: string;
  name: string;
  description: string;
  created_at: string;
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
  totalPages: number;
}

// QUESTION BANK

// types.ts (Question Bank)

export type QuestionBankDifficulty = "beginner" | "intermediate" | "advanced";
export type QuestionBankStatsDifficulty = "easy" | "medium" | "hard";

export type QuestionBankType =
  | "fill-blank"
  | "multiple-choice"
  | "true-false"
  | "short-answer"
  | "matching"
  | "ordering";

export type QuestionBankSkill =
  | "reading"
  | "listening"
  | "speaking"
  | "grammar"
  | "vocabulary";

export type SkillType = "reading" | "listening" | "speaking" | "grammar" | "vocabulary";

// ===== Responses =====

export interface QuestionBankListResponse {
  questions: QuestionBankQuestionResponse[];
  page: number;
  total: number;
  totalPages: number;
}

export interface QuestionBankOptionResponse {
  id: string;
  text: string;
  isCorrect: boolean;
  imageUrl: string | null;
}

export interface QuestionBankCreatedByProvider {
  provider: string;
  identifier: string;
  verifiedAt: string | null;
}

export interface QuestionBankCreatedByUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;

  phoneNumber: string | null;

  providers?: QuestionBankCreatedByProvider[];
  roles?: string[];
  language?: string;

  created_at?: string;

  xp?: string | number;
  isDeleted?: boolean;

  profilePicture?: string | null;

  // встречается в ответе, но для UI не нужно
  reasoningSessions?: unknown[];
}

export interface QuestionBankQuestionResponse {
  id: string;

  text: string;
  type: QuestionBankType;
  skill: QuestionBankSkill;
  difficulty: QuestionBankDifficulty;

  xp: number;
  tags: string[];

  audioUrl: string | null;
  imageUrl: string | null;

  explanation: string | null;

  usageCount: number;

  createdAt: string;
  updatedAt: string;

  createdBy?: QuestionBankCreatedByUser | null;
  category?: QuestionBankCategoryResponse | null;

  options?: QuestionBankOptionResponse[];
}

export interface QuestionBankCreateResponse {
  question: QuestionBankQuestionResponse
  message: string;
  success: boolean;
}

export interface QuestionBankBulkDuplicateResponse {
  questions: QuestionBankQuestionResponse[];
  message: string;
  success: boolean;
}

export interface QuestionBankStatsResponse {
  total: number;

  bySkill: Record<QuestionBankSkill, number>;
  byDifficulty: Record<QuestionBankStatsDifficulty, number>;
  byType: Record<QuestionBankType, number>;

  recentlyCreated: number;

  mostUsed: unknown[];
}

export interface QuestionBankTagResponse {
  // TODO: align with backend response
  id?: string;
  name: string;
  count?: number;
}

export interface QuestionBankUsageResponse {
  // TODO: align with backend response
  data: Array<{
    id: string;
    used_at: string;
    // e.g. section_id/unit_id/lesson_id
    section_id?: string;
    unit_id?: string;
    lesson_id?: string;
  }>;
}

// ===== Requests =====

export interface CreateQuestionBankData {
  text: string;
  explanation?: string;
  type: QuestionBankType;
  difficulty: QuestionBankDifficulty;
  xp: number;
  tags?: string[];
}

export interface UpdateQuestionBankData {
  title?: string;
  description?: string;
  type?: QuestionBankType;
  difficulty?: QuestionBankDifficulty;
  xp?: number;
  tags?: string[];
}

export interface BulkDeleteQuestionBankData {
  questionIds: string[];
}

export interface BulkDuplicateQuestionBankData {
  questionIds: string[];
}


// QUESTION BANK CATEGORIES
export interface CreateQuestionBankCategoryData {
  name: string;
  description: string;
}

export interface UpdateQuestionBankCategoryData {
  name?: string;
  description?: string;
}

export interface QuestionBankCategoryResponse {
  id: string;
  name: string;
  description: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface QuestionBankCategoryListResponse {
  categories: QuestionBankCategoryResponse[];
  page: number;
  total: number;
  totalPages: number;
}

export interface QuestionBankCategoryCreateResponse {
  message: string;
  success: boolean;
  category: QuestionBankCategoryResponse;
}

export interface QuestionBankCategoryStatsResponse {
  categoryId: string;
  questionsCount: number;
}

// ASSIGNMENTS

export type AssignmentStatus = "draft" | "active" | "closed";

export interface GetAssignmentsParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: AssignmentStatus;
}

export interface CreateAssignmentData {
  title: string;
  description?: string;

  deadline?: string;
  time_limit?: number;
  status?: AssignmentStatus;
}

export interface UpdateAssignmentData {
  title: string;
  description?: string;

  deadline?: string;
  time_limit?: number;
  status?: AssignmentStatus;
}

export interface AssignmentResponse {
  id: string;

  title: string;
  description?: string | null;

  status?: string;
  time_limit?: number;
  deadline?: string;

  teacher_id?: string;

  created_at?: string;
  updated_at?: string;

  completedStudents?: number;
  totalStudents?: number;
  totalSections?: number;
}

export interface AssignmentsWithStatsResponse {
  items: AssignmentResponse[];
  total: number;
  active: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ASSIGNMENT SECTIONS

export interface CreateAssignmentSectionData {
  title: string;
  type: SectionType;
  content?: string;
  audio_file_id?: string;
  order_index: number;
}

export interface AssignmentSectionResponse {
  id: string;

  assignment_id: string;
  unit_id?: string; 
  teacher_id?: string | null;

  // content
  type: SectionType;
  title: string;
  topic?: string | null;
  content: string;

  // media
  audio_file_id?: string | null;

  // writing-specific
  writing_type?: string | null; 
  min_word_count?: number | null;
  max_word_count?: number | null;

  // settings
  time_limit?: number | null;

  // ordering
  order_index: number;

  // meta
  created_at?: string;
  updated_at?: string;
}

export interface AssignmentSectionListResponse {
  items: AssignmentSectionResponse[];
  total: number;
  limit: number;
  page: number;
  totalPages: number;
}

// ASSIGNMENT QUESTIONS

export interface AssignmentQuestionListResponse {
  items: AssignmentQuestionResponse[];
  total: number;
  limit: number;
  page: number;
  totalPages: number;
}

export interface AssignmentQuestionResponse {
  id: string;
  title: string;
  description: string;
  xp: number;
  type: QuestionType;
  difficulty: QuestionDifficulty;
  order_index: number;
}

export interface CreateAssignmentQuestionData {
  title: string;
  description: string;
  xp: number;
  type: QuestionType;
  difficulty: QuestionDifficulty;
}

export interface UpdateAssignmentQuestionData {
  title: string;
  description: string;
  xp: number;
  type: QuestionType;
  difficulty: QuestionDifficulty;
}

// ASSIGNMENT ANSWERS

export interface AssignmentAnswerResponse {
  id: string;
  question_id: string;
  answer_text: string;
  is_correct: boolean;
  order_index: number;
}

export interface CreateAssignmentAnswerData {
  answer_text: string;
  is_correct: boolean;
  order_index: number;
}

export interface UpdateAssignmentAnswerData {
  answer_text: string;
  is_correct: boolean;
  order_index: number;
}