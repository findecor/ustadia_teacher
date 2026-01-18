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

interface DeleteQuestionBankCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isDeleting?: boolean;
  onDelete: () => Promise<void>;
}

export function DeleteQuestionBankCategoryDialog({
  open,
  onOpenChange,
  isDeleting = false,
  onDelete,
}: DeleteQuestionBankCategoryDialogProps) {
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
          <DialogTitle>{t("questionBank.categories.deleteTitle")}</DialogTitle>

          <DialogDescription>
            {t("questionBank.categories.deleteDescription")}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isDeleting}
          >
            {t("common.cancel")}
          </Button>

          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? t("common.deleting") : t("common.delete")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
