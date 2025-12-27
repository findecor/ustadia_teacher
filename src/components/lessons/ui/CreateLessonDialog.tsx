import { useState, useEffect } from "react";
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/lib/LanguageProvider";
import { Lesson } from "@/components/lessons/types";

interface CreateLessonDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (lesson: Pick<Lesson, "title" | "description">) => void;
  isLoading: boolean;
}

export function CreateLessonDialog({
  open,
  onOpenChange,
  onCreate,
  isLoading = false,
}: CreateLessonDialogProps) {
  const { t } = useLanguage();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) return;

    onCreate({
      title: name.trim(),
      description: description.trim(),
    });
  };

  useEffect(() => {
    setName("");
    setDescription("");
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{t("lessons.dialog.title")}</DialogTitle>
            <DialogDescription>
              {t("lessons.dialog.description")}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">{t("lessons.dialog.name")}</Label>
              <Input
                id="name"
                placeholder={t("lessons.dialog.namePlaceholder")}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">
                {t("lessons.dialog.description.label")}
              </Label>
              <Textarea
                id="description"
                placeholder={t("lessons.dialog.description.placeholder")}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              {t("common.cancel")}
            </Button>
            <Button
              type="submit"
              disabled={!name.trim() || !description.trim() || isLoading}
            >
              {isLoading ? t("common.creating") : t("lessons.createLesson")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
