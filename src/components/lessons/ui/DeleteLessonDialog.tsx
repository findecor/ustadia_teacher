import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClick={(e) => e.stopPropagation()}>
        <DialogHeader>
          <DialogTitle>
            {t("lessons.dialog.deleteTitle") || "Delete Lesson"}
          </DialogTitle>

          <DialogDescription>
            {t("lessons.dialog.deleteDescription") ||
              "Are you sure you want to delete this lesson? This will remove all units and sections. This action cannot be undone."}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isDeleting}
          >
            {t("common.cancel") || "Cancel"}
          </Button>

          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting
              ? t("common.deleting") || "Deleting..."
              : t("common.delete") || "Delete"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
