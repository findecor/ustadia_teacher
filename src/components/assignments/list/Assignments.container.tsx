import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Plus,
  Search,
  ClipboardList,
  FolderOpen,
  Calendar,
  Users,
  Clock,
  MoreVertical,
  Edit,
  Trash2,
  BookOpen,
  Loader2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CreateAssignmentDialog } from "@/components/assignments/ui/CreateAssignmentDialog";
import { toast } from "@/components/ui/sonner";
import { cn, formatDate } from "@/lib/utils";
import { useLanguage } from "@/lib/LanguageProvider";
import { useAssignments } from "../hooks/useAssignments";
import type { AssignmentResponse, CreateAssignmentData } from "@/lib/api/types";
import { DeleteAssignmentDialog } from "../ui/DeleteAssignmentDialog";

export function AssignmentsContainer() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const {
    assignments,
    isLoading,
    setIsLoading,

    total,
    active,
    createAssignment,
    updateAssignment,
    removeAssignment,

    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
  } = useAssignments();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] =
    useState<AssignmentResponse | null>(null);

  const [deleteAssignmentOpen, setDeleteAssignmentOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletingAssignmentId, setDeletingAssignmentId] = useState<
    string | null
  >(null);

  const closeDeleteAssignment = () => {
    setDeleteAssignmentOpen(false);
    setDeletingAssignmentId(null);
  };

  const handleDeleteAssignment = async () => {
    if (!deletingAssignmentId) return;

    setIsDeleting(true);

    try {
      await removeAssignment(deletingAssignmentId);
      toast.success(t("assignment.deleted"));
    } catch (e) {
      console.log(e);
      toast.error(t("assignment.deleteError"));
    } finally {
      setDeletingAssignmentId(null);

      setTimeout(() => {
        setIsDeleting(false);
      }, 150);
    }
  };

  const handleCreateAssignment = async (data: CreateAssignmentData) => {
    try {
      await createAssignment(data);

      toast.success(t("assignment.created"));
    } catch (error) {
      console.log(error);
      toast.error(t("assignment.createError"));
    } finally {
      setIsCreateOpen(false);
    }
  };

  const getStatusColor = (status?: string) => {
    switch ((status ?? "").toLowerCase()) {
      case "active":
        return "bg-success/10 hover:bg-success/10 text-success border-success/20";
      case "draft":
        return "bg-warning/10 hover:bg-warning/10 text-warning border-warning/20";
      default:
        return "bg-muted hover:bg-muted text-muted-foreground";
    }
  };

  const totalSections = 0;

  return (
    <DashboardLayout>
      <div className="space-y-4 md:space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {t("assignments.title")}
            </h1>
            <p className="text-muted-foreground">{t("assignments.subtitle")}</p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            {t("assignments.new")}
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t("assignments.searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => {
                setIsLoading(true);
                setSearchQuery(e.target.value);
              }}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              key={"all"}
              variant={statusFilter === "" ? "default" : "outline"}
              size="sm"
              onClick={() => setStatusFilter("")}
              className="capitalize"
            >
              {t("common.all")}
            </Button>
            {(["active", "draft", "closed"] as const).map((status) => (
              <Button
                key={status}
                variant={statusFilter === status ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter(status)}
                className="capitalize"
              >
                {status}
              </Button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="bg-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <ClipboardList className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{total}</p>
                  <p className="text-sm text-muted-foreground">
                    {t("assignments.total")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-success/10 p-3">
                  <Users className="h-6 w-6 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{active}</p>
                  <p className="text-sm text-muted-foreground">
                    {t("assignments.active")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-info/10 p-3">
                  <BookOpen className="h-6 w-6 text-info" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {totalSections}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {t("assignments.totalSections")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Loading */}
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="bg-card">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <Skeleton className="h-5 w-[240px]" />
                      <Skeleton className="h-4 w-[420px]" />
                      <Skeleton className="h-4 w-[220px]" />
                    </div>
                    <Skeleton className="h-8 w-8 rounded-md" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : assignments.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
            <div className="rounded-full bg-muted p-4">
              <FolderOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-foreground">
              {t("assignments.notFound")}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {statusFilter
                ? null
                : searchQuery
                  ? t("assignments.tryDifferentSearch")
                  : t("assignments.emptyCta")}
            </p>
          </div>
        ) : (
          assignments.length > 0 && (
            <div className="grid gap-4">
              {assignments.map((assignment, index) => {
                return (
                  <Card
                    key={assignment.id}
                    className="cursor-pointer bg-card transition-all hover:shadow-card-hover animate-fadeIn"
                    style={{ animationDelay: `${index * 50}ms` }}
                    onClick={() => navigate(`/assignments/${assignment.id}`)}
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start gap-3">
                            <div className="rounded-lg bg-primary/10 p-2">
                              <ClipboardList className="h-5 w-5 text-primary" />
                            </div>

                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-foreground">
                                  {assignment.title}
                                </h3>
                                <Badge
                                  className={getStatusColor(assignment.status)}
                                >
                                  {assignment.status}
                                </Badge>
                              </div>

                              <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                                {assignment.description}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                          <div className="flex items-center gap-1" />

                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              <span>
                                {formatDate(assignment.deadline) ?? "-"}
                              </span>
                            </div>

                            <div className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              <span>
                                {assignment.completedStudents ?? 0}/
                                {assignment.totalStudents ?? 0}
                              </span>
                            </div>

                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              <span>{assignment.time_limit ?? 0} min</span>
                            </div>
                          </div>

                          <DropdownMenu>
                            <DropdownMenuTrigger
                              disabled={
                                assignment.id === deletingAssignmentId &&
                                isDeleting
                              }
                              asChild
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                              >
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent align="end">
                              <DropdownMenuItem
                                className="cursor-pointer"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate(`/assignments/${assignment.id}`);
                                }}
                              >
                                <Edit className="mr-2 h-4 w-4" />
                                {t("common.edit")}
                              </DropdownMenuItem>

                              <DropdownMenuItem
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDeleteAssignmentOpen(true);
                                  setDeletingAssignmentId(assignment.id);
                                }}
                                className={cn(
                                  "text-destructive cursor-pointer focus:text-destructive",
                                )}
                                disabled={
                                  assignment.id === deletingAssignmentId &&
                                  isDeleting
                                }
                              >
                                {isDeleting ? (
                                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                  <Trash2 className="mr-2 h-4 w-4" />
                                )}
                                {t("common.delete")}
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )
        )}
      </div>

      <CreateAssignmentDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onCreate={handleCreateAssignment}
      />

      <DeleteAssignmentDialog
        open={deleteAssignmentOpen}
        onOpenChange={(o) =>
          o ? setDeleteAssignmentOpen(true) : closeDeleteAssignment()
        }
        isDeleting={isDeleting}
        onDelete={handleDeleteAssignment}
      />
    </DashboardLayout>
  );
}
