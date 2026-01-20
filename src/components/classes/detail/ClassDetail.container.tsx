import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useLanguage } from "@/lib/LanguageProvider";
import { formatDate } from "@/lib/utils";

import { ClassManagementDialog } from "../../students/ui/ClassManagementDialog";
import { ManageLessonsDialog } from "../ui/ManageLessonsDialog";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ArrowLeft,
  Loader2,
  Pencil,
  Users,
  Calendar,
  Palette,
  BookOpen,
} from "lucide-react";
import { toast } from "@/components/ui/sonner";

import {
  UpdateClassData,
  ClassLessonResponse,
} from "@/lib/api/types";
import { useClassDetail } from "../hooks/useClassDetail";

const FILE_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:3000";

export function ClassDetailContainer() {
  const { classId } = useParams<{ classId: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { classData, setClassData, isLoading, error, updateClass } =
    useClassDetail(classId!);

  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [manageLessonsOpen, setManageLessonsOpen] = useState(false);

  const getLevelBadge = (level: string) => {
    switch (level) {
      case "beginner":
        return (
          <Badge variant="outline" className="border-warning/50 text-warning">
            {t("level.beginner")}
          </Badge>
        );
      case "intermediate":
        return (
          <Badge variant="outline" className="border-primary/50 text-primary">
            {t("level.intermediate")}
          </Badge>
        );
      case "advanced":
        return (
          <Badge variant="outline" className="border-success/50 text-success">
            {t("level.advanced")}
          </Badge>
        );
      default:
        return <Badge variant="outline">{level}</Badge>;
    }
  };

  const handleSaveClass = async (payload: {
    mode: "edit";
    id: string;
    data: UpdateClassData;
  }) => {
    try {
      await updateClass(payload.data);
      toast.success(t("class.updated"));
    } catch (error) {
      toast.error(t("class.updateError"));
    }
  };

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header Skeleton */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Skeleton className="h-10 w-10 rounded-md" />
              <div>
                <Skeleton className="h-4 w-32 mb-2" />
                <Skeleton className="h-8 w-48" />
              </div>
            </div>
            <Skeleton className="h-10 w-32" />
          </div>

          {/* Class Info Skeleton */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <Card key={i}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-5 w-5" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-12" />
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Teacher Info Skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-24" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <Skeleton className="h-12 w-12 rounded-full" />
                <div>
                  <Skeleton className="h-5 w-40 mb-1" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Description Skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-3/4" />
            </CardContent>
          </Card>

          {/* Students Skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-24" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Skeleton className="h-8 w-8 rounded-full" />
                    <div className="flex-1">
                      <Skeleton className="h-4 w-32 mb-1" />
                      <Skeleton className="h-3 w-24" />
                    </div>
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-20" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Lessons Skeleton */}
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-20" />
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <Skeleton className="h-6 w-6 rounded" />
                    <div className="flex-1">
                      <Skeleton className="h-4 w-40 mb-1" />
                      <Skeleton className="h-3 w-48" />
                    </div>
                    <Skeleton className="h-4 w-20" />
                    <Skeleton className="h-6 w-20" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  if (!isLoading && (error || !classData)) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center gap-3 py-20">
          <p className="text-sm text-muted-foreground">
            {error || t("common.error")}
          </p>
          <Button variant="outline" onClick={() => navigate("/students")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t("classDetail.backToStudents")}
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/students")}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <p className="text-muted-foreground">{t("classDetail.title")}</p>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-foreground">
                  {classData.name}
                </h1>
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: classData.color }}
                />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() => setManageLessonsOpen(true)}
              className="gap-2"
            >
              <BookOpen className="h-4 w-4" />
              {t("classDetail.manageLessons")}
            </Button>
            <Button
              variant="outline"
              onClick={() => setEditDialogOpen(true)}
              className="gap-2"
            >
              <Pencil className="h-4 w-4" />
              {t("classDetail.editClass")}
            </Button>
          </div>
        </div>

        {/* Class Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {t("classDetail.students")}
              </CardTitle>
              <Users className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {classData.students?.length || 0}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {t("classDetail.lessons")}
              </CardTitle>
              <BookOpen className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {classData.lessons?.length || 0}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {t("classDetail.created")}
              </CardTitle>
              <Calendar className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-sm font-medium">
                {formatDate(classData.created_at)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Teacher Info */}
        <Card>
          <CardHeader>
            <CardTitle>{t("classDetail.teacher")}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage
                  src={
                    classData.teacher.profilePicture
                      ? FILE_BASE + classData.teacher.profilePicture
                      : undefined
                  }
                  alt={classData.teacher.firstName}
                />
                <AvatarFallback className="bg-primary/10 text-primary font-medium">
                  {(classData.teacher.firstName || "")
                    .trim()
                    .split(/\s+/)
                    .filter(Boolean)
                    .map((n) => n[0])
                    .join("")
                    .toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">
                  {classData.teacher.firstName} {classData.teacher.lastName}
                </p>
                <p className="text-sm text-muted-foreground">
                  {classData.teacher.email}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <Card>
          <CardHeader>
            <CardTitle>{t("classDetail.description")}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              {classData.description || "No description provided."}
            </p>
          </CardContent>
        </Card>

        {/* Students */}
        <Card>
          <CardHeader>
            <CardTitle>{t("classDetail.students")}</CardTitle>
          </CardHeader>
          <CardContent>
            {classData.students && classData.students.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("classDetail.student")}</TableHead>
                    <TableHead>{t("classDetail.level")}</TableHead>
                    <TableHead>{t("classDetail.status")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {classData.students.map((student) => (
                    <TableRow key={student.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage
                              src={
                                student.profilePicture
                                  ? FILE_BASE + student.profilePicture
                                  : undefined
                              }
                              alt={student.firstName}
                            />
                            <AvatarFallback className="bg-primary/10 text-primary font-medium text-sm">
                              {(student.firstName || "")
                                .trim()
                                .split(/\s+/)
                                .filter(Boolean)
                                .map((n) => n[0])
                                .join("")
                                .toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">
                              {student.firstName} {student.lastName}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {student.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{getLevelBadge(student.level)}</TableCell>
                      <TableCell>
                        {student.isActive ? (
                          <Badge className="bg-success/10 hover:bg-success/10 text-success border-success/20">
                            {t("students.statusActive")}
                          </Badge>
                        ) : (
                          <Badge
                            variant="secondary"
                            className="bg-muted text-muted-foreground"
                          >
                            {t("students.statusInactive")}
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                {t("classDetail.noStudents")}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Lessons */}
        <Card>
          <CardHeader>
            <CardTitle>{t("classDetail.lessons")}</CardTitle>
          </CardHeader>
          <CardContent>
            {classData.lessons && classData.lessons.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("classDetail.order")}</TableHead>
                    <TableHead>{t("classDetail.name")}</TableHead>
                    <TableHead>{t("classDetail.description")}</TableHead>
                    <TableHead>{t("classDetail.created")}</TableHead>
                    <TableHead>{t("classDetail.status")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {classData.lessons.map((lesson: ClassLessonResponse) => (
                    <TableRow
                      key={lesson.id}
                      className="cursor-pointer hover:bg-muted/50"
                      onClick={() => navigate(`/lessons/${lesson.id}`)}
                    >
                      <TableCell>
                        <Badge variant="outline">{lesson.order_index}</Badge>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{lesson.name}</p>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {lesson.description}
                        </p>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm">
                          {formatDate(lesson.created_at)}
                        </p>
                      </TableCell>
                      <TableCell>
                        {lesson.isPublished ? (
                          <Badge className="bg-success/10 hover:bg-success/10 text-success border-success/20">
                            {t("classDetail.published")}
                          </Badge>
                        ) : (
                          <Badge
                            variant="secondary"
                            className="bg-muted text-muted-foreground"
                          >
                            {t("classDetail.draft")}
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                {t("classDetail.noLessons")}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <ClassManagementDialog
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        classToEdit={{
          id: classData.id,
          name: classData.name,
          studentsCount:
            classData.studentCount || classData.students?.length || 0,
          createdAt: classData.created_at,
          students: classData.students || [],
          color: classData.color,
          description: classData.description,
        }}
        onSave={handleSaveClass}
      />

      <ManageLessonsDialog
        open={manageLessonsOpen}
        onOpenChange={setManageLessonsOpen}
        classId={classId!}
        currentLessons={classData.lessons || []}
        teacher={classData.teacher}
        onUpdateLessons={(lessons) =>
          setClassData((prev) => (prev ? { ...prev, lessons } : prev))
        }
      />
    </DashboardLayout>
  );
}
