import { RouteObject } from "react-router-dom";
import ProtectedRoute from "@/components/ProtectedRoute";

import Index from "./pages/Index";
import StudentsPage from "./pages/students/Students.page";
import StudentPage from "./pages/students/Student.page";
import InvitationsPage from "./pages/invitations/Invitations.page";
import LessonsPage from "./pages/lessons/Lessons.page";
import LessonPage from "./pages/lessons/Lesson.page";
import UnitPage from "./pages/lessons/units/Unit.page";
import SectionPage from "./pages/units/sections/Section.page";
import QuestionsBankPage from "./pages/questionsBank/QuestionsBank";
import AssignmentsPage from "./pages/assigments/Assignments.page";
import AssignmentPage from "./pages/assigments/Assignment.page";
import AssignmentSectionPage from "./pages/assigments/sections/Section.page";
import Reports from "./pages/Reports";
import AIResearch from "./pages/AIResearch";
import TeacherProfile from "./pages/TeacherProfile";
import Practice from "./pages/Practice";
import NotFound from "./pages/NotFound";

import Register from "./pages/Register";
import Verify from "./pages/Verify";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

import ClassDetailPage from "./pages/classes/ClassDetail.page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: (
      <ProtectedRoute>
        <Index />
      </ProtectedRoute>
    ),
  },
  {
    path: "/students",
    element: (
      <ProtectedRoute>
        <StudentsPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/students/:id",
    element: (
      <ProtectedRoute>
        <StudentPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/invitations",
    element: (
      <ProtectedRoute>
        <InvitationsPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/ai-research",
    element: (
      <ProtectedRoute>
        <AIResearch />
      </ProtectedRoute>
    ),
  },
  {
    path: "/lessons",
    element: (
      <ProtectedRoute>
        <LessonsPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/lessons/:id",
    element: (
      <ProtectedRoute>
        <LessonPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/lessons/:id/units/:unitId",
    element: (
      <ProtectedRoute>
        <UnitPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/units/:unitId/sections/:sectionId",
    element: (
      <ProtectedRoute>
        <SectionPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/assignments",
    element: (
      <ProtectedRoute>
        <AssignmentsPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/assignments/:id",
    element: (
      <ProtectedRoute>
        <AssignmentPage />
      </ProtectedRoute>
    ),
  },
    {
    path: "/assignments/:assignmentId/sections/:sectionId",
    element: (
      <ProtectedRoute>
        <AssignmentSectionPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/reports",
    element: (
      <ProtectedRoute>
        <Reports />
      </ProtectedRoute>
    ),
  },
  {
    path: "/profile",
    element: (
      <ProtectedRoute>
        <TeacherProfile />
      </ProtectedRoute>
    ),
  },
  {
    path: "/questions-bank",
    element: (
      <ProtectedRoute>
        <QuestionsBankPage />
      </ProtectedRoute>
    ),
  },
   {
     path: "/practice",
     element: (
       <ProtectedRoute>
         <Practice />
       </ProtectedRoute>
     ),
   },
   {
     path: "/classes/:classId",
     element: (
       <ProtectedRoute>
         <ClassDetailPage />
       </ProtectedRoute>
     ),
   },

  // Authentication routes
  { path: "/auth/register", element: <Register /> },
  { path: "/auth/verify", element: <Verify /> },
  { path: "/auth/login", element: <Login /> },
  { path: "/auth/forgot-password", element: <ForgotPassword /> },
  { path: "/auth/reset-password", element: <ResetPassword /> },

  // Catch-all
  { path: "*", element: <NotFound /> },
];

export default routes;
