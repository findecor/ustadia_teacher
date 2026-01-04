import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Plus,
  MoreHorizontal,
  Trash2,
  Edit,
  BookOpen,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UnitCard } from "./UnitCard";
import { CreateUnitDialog } from "../CreateUnitDialog";
import { useLanguage } from "@/lib/LanguageProvider";
import { toast } from "@/components/ui/sonner";
import { useNavigate, useParams } from "react-router-dom";
import { DeleteLessonDialog } from "./DeleteLessonDialog";
import { EditLessonDialog } from "@/components/lessons/ui/EditLessonDialog";
import { useLesson } from "@/components/lessons/hooks/useLesson";
import { useUnits } from "@/components/lessons/hooks/useUnits";

export function LessonDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const { lesson, isLoading, updateLesson, deleteLesson } = useLesson(id);
  const { units, isLoading: isUnitsLoading, createUnit } = useUnits(id);

  const [isCreateUnitOpen, setIsCreateUnitOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const maxOrderIndex = units.length
    ? Math.max(...units.map((u) => u.orderIndex))
    : 0;

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteLesson();
      navigate("/lessons");

      toast.success(t("lessons.lesson.deleted"));
    } catch (error) {
      console.error(error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleUpdateLesson = async (data: {
    id: string;
    title: string;
    description: string;
    isPublished: boolean;
  }) => {
    setIsEditing(true);
    try {
      await updateLesson({
        name: data.title,
        description: data.description,
        isPublished: data.isPublished,
      });
      setIsEditOpen(false);
      toast.success(t("lessons.lesson.updated"));
    } catch (error) {
      toast.error(t("lessons.lesson.updateError"));
      console.error(error);
    } finally {
      setTimeout(() => {
        setIsEditing(false);
      }, 150);
    }
  };

  const handleCreateUnit = async (unitData: {
    title: string;
    description: string;
  }) => {
    try {
      await createUnit({
        title: unitData.title,
        description: unitData.description,
        lesson_id: id,
        order_index: maxOrderIndex + 1,
      });

      toast.success(t("unit.created"));
      setIsCreateUnitOpen(false);
    } catch (error) {
      toast.error(t("unit.createError"));
      console.error(error);
    }
  };

  if (!lesson && !isLoading)
    return (
      <div className="flex flex-col space-y-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/lessons")}
          className="mt-1"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
          <div className="rounded-full bg-muted p-4">
            <BookOpen className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="mt-4 text-lg font-medium text-foreground">
            {t("common.empty")}
          </h3>
        </div>
      </div>
    );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:items-center gap-4 sm:flex-row sm:justify-between">
        <div className="flex items-start gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/lessons")}
            className="mt-1"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">
                {isLoading ? <Skeleton className="h-8 w-64" /> : lesson?.title}
              </h1>
              <Badge variant={lesson?.isPublished ? "default" : "secondary"}>
                {isLoading ? (
                  <Skeleton className="h-4 w-8" />
                ) : lesson?.isPublished ? (
                  t("common.public")
                ) : (
                  t("common.private")
                )}
              </Badge>
            </div>
            <div className="mt-1 text-muted-foreground">
              {isLoading ? (
                <Skeleton className="h-6 w-72" />
              ) : (
                lesson?.description
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 ml-12 sm:ml-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button disabled={isLoading} variant="ghost" size="icon">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => setIsEditOpen(true)}
              >
                <Edit className="mr-2 h-4 w-4" />
                {t("common.edit") || "Edit"}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive cursor-pointer"
                onClick={() => setIsDeleteOpen(true)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                {t("common.delete") || "Delete"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Units Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            {t("units")}
          </h2>
          <Button
            onClick={() => setIsCreateUnitOpen(true)}
            size="sm"
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            {t("lessons.unit.add")}
          </Button>
        </div>

        {isUnitsLoading ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
            <div className="rounded-full bg-muted p-4 animate-pulse">
              <BookOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-md font-medium text-foreground">
              {t("common.loading")}
            </h3>
          </div>
        ) : units.length > 0 ? (
          <div className="grid gap-4">
            {[...units]
              .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0))
              .map((unit, index) => (
                <UnitCard key={unit.id} unit={unit} index={index + 1} />
              ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-12">
            <div className="rounded-full bg-muted p-3">
              <BookOpen className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="mt-3 font-medium text-foreground">
              {t("lessons.unit.noUnits")}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {t("lessons.unit.description")}
            </p>
            <Button
              onClick={() => setIsCreateUnitOpen(true)}
              className="mt-4 gap-2"
              size="sm"
            >
              <Plus className="h-4 w-4" />
              {t("lessons.unit.addFirst")}
            </Button>
          </div>
        )}
      </div>

      <CreateUnitDialog
        open={isCreateUnitOpen}
        onOpenChange={setIsCreateUnitOpen}
        onCreate={handleCreateUnit}
      />

      <EditLessonDialog
        open={isEditOpen}
        onOpenChange={() => {
          setIsEditOpen(false);
        }}
        lesson={lesson}
        onUpdate={handleUpdateLesson}
        isLoading={isEditing}
      />

      <DeleteLessonDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        isDeleting={isDeleting}
        onDelete={handleDelete}
      />
    </div>
  );
}
