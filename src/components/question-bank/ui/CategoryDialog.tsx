import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/lib/LanguageProvider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/sonner";
import type { CreateQuestionBankCategoryData } from "@/lib/api/types";

interface QuestionBankCategoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  initialData?: Partial<CreateQuestionBankCategoryData> | null;

  onSubmit: (data: CreateQuestionBankCategoryData) => Promise<void>;
}

export function QuestionBankCategoryDialog({
  open,
  onOpenChange,
  initialData = null,
  onSubmit,
}: QuestionBankCategoryDialogProps) {
  const { t } = useLanguage();

  const isEdit = !!initialData;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const disabled = isSubmitting || !name.trim() || !description.trim();

  const reset = () => {
    setName(initialData?.name ?? "");
    setDescription(initialData?.description ?? "");
  };

  const close = () => onOpenChange(false);

  const title = useMemo(
    () =>
      isEdit
        ? t("questionBank.category.dialog.editTitle")
        : t("questionBank.category.dialog.createTitle"),
    [isEdit, t],
  );

  const subtitle = useMemo(
    () =>
      isEdit
        ? t("questionBank.category.dialog.editDescription")
        : t("questionBank.category.dialog.createDescription"),
    [isEdit, t],
  );

  const successToast = useMemo(
    () =>
      isEdit
        ? t("questionBank.category.toast.updated")
        : t("questionBank.category.toast.created"),
    [isEdit, t],
  );

  const errorToast = useMemo(
    () =>
      isEdit
        ? t("questionBank.category.toast.updateError")
        : t("questionBank.category.toast.createError"),
    [isEdit, t],
  );

  const submitText = useMemo(() => {
    if (isSubmitting) return t("common.saving");
    return isEdit ? t("common.save") : t("common.create");
  }, [isEdit, isSubmitting, t]);

  const handleSubmit = async () => {
    if (disabled) return;

    setIsSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        description: description.trim(),
      });

      toast.success(successToast);
      close();
    } catch (e) {
      if (e?.statusCode === 409) {
        toast.error(errorToast, {
          description: t("questionBank.category.toast.nameExists"),
        });
      } else {
        toast.error(errorToast);
      }
    } finally {
      setTimeout(() => setIsSubmitting(false), 150);
    }
  };

  useEffect(() => {
    if (open) reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialData?.name, initialData?.description]);

  useEffect(() => {
    if (!open) setTimeout(() => setIsSubmitting(false), 150);
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{subtitle}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="grid gap-2">
            <Label>{t("questionBank.category.fields.name.label")}</Label>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("questionBank.category.fields.name.placeholder")}
              disabled={isSubmitting}
              autoFocus
            />
          </div>

          <div className="grid gap-2">
            <Label>{t("questionBank.category.fields.description.label")}</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t(
                "questionBank.category.fields.description.placeholder",
              )}
              disabled={isSubmitting}
              className="resize-none"
              rows={4}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={close} disabled={isSubmitting}>
            {t("common.cancel")}
          </Button>

          <Button onClick={handleSubmit} disabled={disabled}>
            {submitText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
