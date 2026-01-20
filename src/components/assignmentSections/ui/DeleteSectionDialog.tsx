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

interface DeleteSectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isDeleting?: boolean;
  onDelete: () => Promise<void>;
}

export function DeleteSectionDialog({
  open,
  onOpenChange,
  isDeleting = false,
  onDelete,
}: DeleteSectionDialogProps) {
  const { t } = useLanguage();

  const handleDelete = async (
    e: React.MouseEvent
  ) => {
    e.preventDefault();
    await onDelete();
    onOpenChange(false);
  };

  return (
    <AlertDialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <AlertDialogContent
        onClick={(e) => e.stopPropagation()}
      >
        <AlertDialogHeader>
          <AlertDialogTitle>
            {t("section.delete") ||
              "Delete Section"}
          </AlertDialogTitle>

          <AlertDialogDescription>
            {t(
              "section.dialog.deleteDescription"
            ) ||
              "Are you sure you want to delete this section? All questions and answers inside this section will be removed. This action cannot be undone."}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isDeleting}
          >
            {t("common.cancel")}
          </AlertDialogCancel>

          <AlertDialogAction
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90 px-4 py-2"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting
              ? t("common.deleting") ||
                "Deleting..."
              : t("common.delete") ||
                "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
