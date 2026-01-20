import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useLanguage } from "@/lib/LanguageProvider";

import { DeleteClassDialog } from "../ui/DeleteClassDialog";
import { DeleteStudentDialog } from "../ui/DeleteStudentDialog";
import { ClassManagementDialog } from "../ui/ClassManagementDialog";
import { InviteStudentDialog } from "../ui/InviteStudentDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  Loader2,
  MoreHorizontal,
  Users,
  ChevronDown,
  ChevronRight,
  Plus,
  Pencil,
  Trash2,
  Send,
  Eye,
} from "lucide-react";
import { toast } from "@/components/ui/sonner";

import { Class } from "../types";
import {
  StudentLevel,
  CreateClassData,
  UpdateClassData,
  StudentResponse,
} from "@/lib/api/types";

import { useClasses } from "../hooks/useClasses";
import { useDebounce } from "@/hooks/use-debounce";

type StudentsFilters = {
  search: string;
  classId: string;
  level: StudentLevel | "all";
  status: "active" | "inactive" | "all";
};

const FILE_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:3000";

export function StudentsContainer() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const {
    classes,
    isLoading,
    deleteClass,
    updateClass,
    createClass,
    updateStudentClass,
    removeStudentLocal,
  } = useClasses();

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteStudentDialogOpen, setDeleteStudentDialogOpen] = useState(false);
  const [classManagementOpen, setClassManagementOpen] = useState(false);
  const [inviteDialogOpen, setInviteDialogOpen] = useState(false);
  const [classToDelete, setClassToDelete] = useState<Class | null>(null);
  const [classToEdit, setClassToEdit] = useState<Class | null>(null);
  const [studentToDelete, setStudentToDelete] =
    useState<StudentResponse | null>(null);
  const [studentToDeleteClass, setStudentToDeleteClass] = useState<
    string | null
  >("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [changingStudents, setChangingStudents] = useState<Set<string>>(
    () => new Set(),
  );
  const isChangingClass = (studentId: string) =>
    changingStudents.has(studentId);

  const [expandedClasses, setExpandedClasses] = useState<Set<string>>(
    new Set(),
  );

  const [filters, setFilters] = useState<StudentsFilters>({
    search: "",
    classId: "all",
    level: "all",
    status: "all",
  });
  const debouncedSearch = useDebounce(filters.search, 400);

  const hasActiveFilters =
    !!debouncedSearch.trim() ||
    filters.classId !== "all" ||
    filters.level !== "all" ||
    filters.status !== "all";

  const updateFilter = <K extends keyof StudentsFilters>(
    key: K,
    value: StudentsFilters[K],
  ) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const filteredClasses = useMemo(() => {
    return classes
      .map((cls) => {
        const filteredStudents = cls.students?.filter((student) => {
          if (debouncedSearch) {
            const fullName =
              `${student.firstName} ${student.lastName}`.toLowerCase();

            if (!fullName.includes(debouncedSearch.toLowerCase())) {
              return false;
            }
          }

          // level
          if (filters.level !== "all" && student.level !== filters.level) {
            return false;
          }

          // status
          if (filters.status !== "all") {
            const isActive = filters.status === "active";
            if (student.isActive !== isActive) return false;
          }

          return true;
        });

        return {
          ...cls,
          students: filteredStudents,
          studentsCount: filteredStudents?.length,
        };
      })
      .filter((cls) => {
        if (filters.classId !== "all" && cls.id !== filters.classId) {
          return false;
        }

        return true;
      });
  }, [
    classes,
    filters.level,
    filters.status,
    filters.classId,
    debouncedSearch,
  ]);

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

  const toggleClass = (classId: string) => {
    setExpandedClasses((prev) => {
      const next = new Set(prev);
      if (next.has(classId)) {
        next.delete(classId);
      } else {
        next.add(classId);
      }
      return next;
    });
  };

  const handleDeleteClass = async () => {
    setIsDeleting(true);
    try {
      await deleteClass(classToDelete.id);
      toast.success(t("class.deleted"), {
        description: t("class.deleted.desc").replace(
          "{name}",
          classToDelete.name,
        ),
      });
      setClassToDelete(null);
    } catch (error) {
      console.log(error);
      toast.error(t("class.deleteError"));
    } finally {
      setDeleteDialogOpen(false);
      setTimeout(() => {
        setIsDeleting(false);
      }, 150);
    }
  };

  const handleSaveClass = async (
    payload:
      | {
          mode: "create";
          data: CreateClassData;
        }
      | {
          mode: "edit";
          id: string;
          data: UpdateClassData;
        },
  ) => {
    if (payload.mode === "create") {
      await createClass(payload.data);
      toast.success(t("class.created"));
      return;
    }

    await updateClass(payload.id, payload.data);
    toast.success(t("class.updated"));
  };

  const handleChangeStudentClass = async (
    student: StudentResponse,
    nextClassId: string,
    prevClassId: string,
  ) => {
    if (!nextClassId || prevClassId === nextClassId) return;

    if (changingStudents.has(student.id)) return;

    setChangingStudents((prev) => {
      const next = new Set(prev);
      next.add(student.id);
      return next;
    });

    try {
      await updateStudentClass(student.id, prevClassId, nextClassId);
      toast.success(t("class.updated"));
    } catch (error) {
      console.log(error);
      toast.success(t("class.updateError"));
    } finally {
      setChangingStudents((prev) => {
        const next = new Set(prev);
        next.delete(student.id);
        return next;
      });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-4 md:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {t("students.title")}
            </h1>
            <p className="text-muted-foreground">{t("students.description")}</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setClassManagementOpen(true);
              }}
            >
              <Plus className="h-4 w-4" />
              {t("students.addClass")}
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/invitations")}
              className="gap-2"
            >
              <Send className="h-4 w-4" />
              {t("invitations.title")}
            </Button>
            <Button onClick={() => setInviteDialogOpen(true)}>
              <Plus className="h-4 w-4" />
              {t("students.addStudent")}
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t("students.search")}
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <Select
              value={filters.classId}
              onValueChange={(v) => updateFilter("classId", v)}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={t("students.filterClass")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("students.allClasses")}</SelectItem>

                {isLoading ? (
                  <div className="flex items-center justify-center py-2.5">
                    <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />
                  </div>
                ) : classes.length === 0 ? (
                  <div className="px-3 py-2 text-sm text-muted-foreground">
                    {t("common.empty")}
                  </div>
                ) : (
                  classes.map((cls) => (
                    <SelectItem key={cls.id} value={cls.id}>
                      {cls.name}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>

            <Select
              value={filters.level}
              onValueChange={(v) =>
                updateFilter("level", v as StudentsFilters["level"])
              }
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder={t("students.filterLevel")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("students.allLevels")}</SelectItem>
                <SelectItem value="beginner">{t("level.beginner")}</SelectItem>
                <SelectItem value="intermediate">
                  {t("level.intermediate")}
                </SelectItem>
                <SelectItem value="advanced">{t("level.advanced")}</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={filters.status}
              onValueChange={(v) =>
                updateFilter("status", v as StudentsFilters["status"])
              }
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder={t("students.filterStatus")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("students.allStatus")}</SelectItem>
                <SelectItem value="active">
                  {t("students.statusActive")}
                </SelectItem>
                <SelectItem value="inactive">
                  {t("students.statusInactive")}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Grouped by Class */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-20">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                {t("common.loading")}
              </p>
            </div>
          ) : classes.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-20 rounded-lg border border-dashed bg-muted/30">
              <div className="text-sm font-medium text-muted-foreground">
                {t("class.noClassesYet")}
              </div>
            </div>
          ) : filteredClasses.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-20 rounded-lg border border-dashed bg-muted/30">
              <div className="text-sm font-medium text-muted-foreground">
                {t("class.noClasses")}
              </div>
            </div>
          ) : (
            filteredClasses.map((cls) => {
              const isExpanded = expandedClasses.has(cls.id);

              return (
                <Collapsible
                  key={cls.id}
                  open={isExpanded}
                  onOpenChange={() => toggleClass(cls.id)}
                >
                  <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
                    <CollapsibleTrigger asChild>
                      <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-muted/30 transition-colors">
                        <div className="flex items-center gap-3">
                          <div
                            style={{ backgroundColor: cls.color }}
                            className={`w-3 h-3 rounded-full`}
                          />
                          <div>
                            <h3 className="font-semibold text-foreground">
                              {cls.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {cls.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Users className="h-4 w-4" />
                            <span className="text-sm font-medium">
                              {t("students.studentCount").replace(
                                "{count}",
                                String(cls.studentsCount || 0),
                              )}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();

                                navigate(`/classes/${cls.id}`);
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();

                                setClassToEdit(cls);
                                setClassManagementOpen(true);
                              }}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive hover:text-destructive"
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();

                                setDeleteDialogOpen(true);
                                setClassToDelete(cls);
                              }}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          {isExpanded ? (
                            <ChevronDown className="h-5 w-5 text-muted-foreground" />
                          ) : (
                            <ChevronRight className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      {cls.students?.length > 0 ? (
                        <Table>
                          <TableHeader>
                            <TableRow className="bg-muted/50">
                              <TableHead className="font-semibold">
                                {t("student")}
                              </TableHead>
                              <TableHead className="font-semibold">
                                {t("students.filterLevel")}
                              </TableHead>
                              <TableHead className="font-semibold">
                                {t("students.filterClass")}
                              </TableHead>
                              <TableHead className="font-semibold">
                                {t("students.progress")}
                              </TableHead>
                              <TableHead className="font-semibold">
                                {t("students.lessonCount")}
                              </TableHead>
                              <TableHead className="font-semibold">
                                {t("students.filterStatus")}
                              </TableHead>
                              <TableHead className="w-[50px]"></TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {cls.students.map((student, index) => (
                              <TableRow
                                key={student.id}
                                className="hover:bg-muted/30 transition-colors"
                                style={{ animationDelay: `${index * 50}ms` }}
                              >
                                <TableCell>
                                  <div className="flex items-center gap-3">
                                    <Avatar className="h-10 w-10">
                                      <AvatarImage
                                        src={
                                          student.profilePicture
                                            ? FILE_BASE + student.profilePicture
                                            : undefined
                                        }
                                        alt={student.firstName}
                                      />
                                      <AvatarFallback className="bg-primary/10 text-primary font-medium">
                                        {(student.firstName || "")
                                          .trim()
                                          .split(/\s+/)
                                          .filter(Boolean)
                                          .map((n) => n[0])
                                          .join("")
                                          .toUpperCase()}
                                      </AvatarFallback>
                                    </Avatar>
                                    <div className="min-w-0">
                                      <p className="font-medium text-foreground truncate">
                                        {student.firstName}
                                      </p>
                                      <p className="text-sm text-muted-foreground truncate">
                                        {student.email}
                                      </p>
                                    </div>
                                  </div>
                                </TableCell>
                                <TableCell>
                                  {getLevelBadge(student.level)}
                                </TableCell>
                                <TableCell onClick={(e) => e.stopPropagation()}>
                                  <Select
                                    disabled={isChangingClass(student.id)}
                                    value={cls.id}
                                    onValueChange={(value) =>
                                      handleChangeStudentClass(
                                        student,
                                        value,
                                        cls.id,
                                      )
                                    }
                                  >
                                    <SelectTrigger className="w-[160px] relative h-8 text-sm">
                                      <SelectValue />

                                      {isChangingClass(student.id) && (
                                        <>
                                          <span className="pointer-events-none z-[2] absolute right-0 top-0 h-full w-10 rounded-r-md bg-background" />
                                          <span className="pointer-events-none z-[3] absolute right-3 top-1/2 -translate-y-1/2">
                                            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                                          </span>
                                        </>
                                      )}
                                    </SelectTrigger>
                                    <SelectContent>
                                      {classes.map((c) => (
                                        <SelectItem key={c.id} value={c.id}>
                                          <div className="flex items-center gap-2">
                                            <div
                                              style={{
                                                backgroundColor: c.color,
                                              }}
                                              className={`w-2 h-2 rounded-full`}
                                            />
                                            {c.name}
                                          </div>
                                        </SelectItem>
                                      ))}
                                    </SelectContent>
                                  </Select>
                                </TableCell>
                                <TableCell>
                                  <div className="flex items-center gap-3 min-w-[120px]">
                                    {/* <Progress
                                      value={student.progress}
                                      className="h-2 flex-1"
                                    />
                                    <div className="flex items-center gap-1">
                                      <span className="text-sm font-medium w-8">
                                        {student.progress}%
                                      </span>
                                      {getTrendIcon(student.trend)}
                                    </div> */}
                                  </div>
                                </TableCell>
                                <TableCell>
                                  {/* <span className="font-medium">
                                    {student.lessonsCompleted}
                                  </span> */}
                                </TableCell>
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
                                <TableCell>
                                  <DropdownMenu>
                                    <DropdownMenuTrigger
                                      asChild
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8"
                                      >
                                        <MoreHorizontal className="h-4 w-4" />
                                      </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                      <DropdownMenuItem
                                        className="cursor-pointer"
                                        onClick={(e) => {
                                          e.stopPropagation();

                                          navigate(`/students/${student.id}`);
                                        }}
                                      >
                                        {t("students.viewProfile")}
                                      </DropdownMenuItem>
                                      <DropdownMenuItem
                                        className="cursor-pointer text-destructive"
                                        onClick={(e) => {
                                          e.stopPropagation();

                                          setStudentToDelete(student);
                                          setStudentToDeleteClass(cls.id);
                                          setDeleteStudentDialogOpen(true);
                                        }}
                                      >
                                        {t("students.remove")}
                                      </DropdownMenuItem>
                                    </DropdownMenuContent>
                                  </DropdownMenu>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      ) : hasActiveFilters ? (
                        <div className="p-6 text-center text-muted-foreground">
                          {t("students.noStudents")}
                        </div>
                      ) : (
                        <div className="p-6 text-center text-muted-foreground">
                          {t("common.empty")}
                        </div>
                      )}
                    </CollapsibleContent>
                  </div>
                </Collapsible>
              );
            })
          )}
        </div>
      </div>

      <ClassManagementDialog
        open={classManagementOpen}
        onOpenChange={(e) => {
          if (!e) setClassToEdit(null);
          setClassManagementOpen(e);
        }}
        classToEdit={classToEdit}
        onSave={handleSaveClass}
      />

      <DeleteClassDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        studentCount={classToDelete?.studentsCount}
        onConfirm={handleDeleteClass}
        isDeleting={isDeleting}
      />

      <InviteStudentDialog
        open={inviteDialogOpen}
        onOpenChange={setInviteDialogOpen}
        classes={classes}
      />

      <DeleteStudentDialog
        open={deleteStudentDialogOpen}
        onOpenChange={(e) => {
          if (!e) {
            setStudentToDelete(null);
            setStudentToDeleteClass(null);
          }
          setDeleteStudentDialogOpen(e);
        }}
        student={studentToDelete}
        onConfirm={() => {
          removeStudentLocal(studentToDeleteClass, studentToDelete.id);
          setStudentToDelete(null);
          setStudentToDeleteClass(null);
        }}
      />
    </DashboardLayout>
  );
}
