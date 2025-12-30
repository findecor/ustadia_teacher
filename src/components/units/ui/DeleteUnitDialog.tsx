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

interface DeleteUnitDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isDeleting?: boolean;
  onDelete: () => Promise<void>;
}

export function DeleteUnitDialog({
  open,
  onOpenChange,
  isDeleting = false,
  onDelete,
}: DeleteUnitDialogProps) {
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
            {t("unit.delete") || "Delete Unit"}
          </AlertDialogTitle>

          <AlertDialogDescription>
            {t("unit.dialog.deleteDescription") ||
              "Are you sure you want to delete this unit? This will remove all sections in this unit. This action cannot be undone."}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>
            {t("common.cancel")}
          </AlertDialogCancel>

          <AlertDialogAction
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90 px-4 py-2"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting
              ? t("common.deleting") || "Deleting..."
              : t("common.delete") || "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
