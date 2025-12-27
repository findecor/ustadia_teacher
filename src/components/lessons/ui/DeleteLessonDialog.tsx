import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog";
import { useLanguage } from "@/lib/LanguageProvider";

interface DeleteLessonDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isDeleting?: boolean;
  onDelete: () => Promise<void>;
}

export function DeleteLessonDialog({
  open,
  onOpenChange,
  isDeleting = false,
  onDelete,
}: DeleteLessonDialogProps) {
  const { t } = useLanguage();

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    await onDelete();
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent onClick={(e) => e.stopPropagation()}>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t("lessons.dialog.deleteTitle") || "Delete Lesson"}
          </AlertDialogTitle>

          <AlertDialogDescription>
            {t("lessons.dialog.deleteDescription") ||
              `Are you sure you want to delete this lesson? This will remove all units and sections. This action cannot be undone.`}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>
            {t("common.cancel")}
          </AlertDialogCancel>

          <AlertDialogAction asChild disabled={isDeleting}>
            <button
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 px-4 py-2 rounded"
              onClick={handleDelete}
            >
              {isDeleting
                ? t("common.deleting") || "Deleting..."
                : t("common.delete") || "Delete"}
            </button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
