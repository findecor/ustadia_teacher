import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  BookOpen,
  Layers,
  Calendar,
  MoreHorizontal,
  Edit,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useLanguage } from "@/lib/LanguageProvider";
import { cn, formatDate } from "@/lib/utils";
import { Lesson } from "@/pages/lessons/types";
import { toast } from "@/components/ui/sonner";

interface LessonCardProps {
  lesson: Lesson;
  onEdit?: () => void;
  onDelete?: (id: string) => Promise<void>;
  style?: React.CSSProperties;
}

export function LessonCard({
  lesson,
  onEdit,
  onDelete,
  style,
}: LessonCardProps) {
  const { t } = useLanguage();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      if (onDelete) {
        await onDelete(lesson.id);
      }

      toast.success(t("lessons.lesson.deleted"));
    } catch (error) {
      toast.error(t("lessons.lesson.updateError"));
      console.error(error);
    } finally {
      setIsDeleteOpen(false);

      setTimeout(() => {
        setIsDeleting(false);
      }, 150);
    }
  };

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-card-hover hover:-translate-y-1",
        "animate-fadeIn"
      )}
      style={style}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate">
              {lesson.title}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {lesson.description}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {(onEdit || onDelete) && (
              <DropdownMenu>
                <DropdownMenuTrigger
                  asChild
                  onClick={(e) => e.stopPropagation()}
                >
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {onEdit && (
                    <DropdownMenuItem
                      className="cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEdit();
                      }}
                    >
                      <Edit className="mr-2 h-4 w-4" />
                      {t("common.edit") || "Edit"}
                    </DropdownMenuItem>
                  )}
                  {onEdit && onDelete && <DropdownMenuSeparator />}
                  {onDelete && (
                    <DropdownMenuItem
                      className="cursor-pointer text-destructive focus:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsDeleteOpen(true);
                      }}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      {t("common.delete") || "Delete"}
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Layers className="h-4 w-4" />
            <span>
              {lesson.totalUnits}{" "}
              {lesson.totalUnits === 1
                ? t("units.title.one")
                : t("units.title.many")}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <BookOpen className="h-4 w-4" />
            <span>
              {lesson.totalSections}{" "}
              {lesson.totalSections === 1
                ? t("sections.title.one")
                : t("sections.title.many")}
            </span>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" />
          <span>
            {t("common.updatedAt")} {formatDate(lesson.updatedAt)}
          </span>
        </div>
      </CardContent>

      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent onClick={(e) => e.stopPropagation()}>
          <AlertDialogHeader>
            <AlertDialogTitle>
              {t("lessons.dialog.deleteTitle") || "Delete Method"}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {t("lessons.dialog.deleteDescription") ||
                `Are you sure you want to delete "${lesson.title}"? This will remove all units and sections. This action cannot be undone.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction disabled={isDeleting} asChild>
              <button
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90 px-4 py-2 rounded"
                onClick={async (e) => {
                  e.preventDefault();
                  handleDelete();
                }}
              >
                {isDeleting
                  ? t("common.deleting") || "Deleting..."
                  : t("common.delete") || "Delete"}
              </button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
