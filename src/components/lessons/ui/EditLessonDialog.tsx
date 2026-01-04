import { useEffect, useState } from "react";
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
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/lib/LanguageProvider";
import { Lesson } from "@/components/lessons/types";

interface EditLessonDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lesson: Lesson | null;
  onUpdate: (
    data: Pick<Lesson, "id" | "title" | "description" | "isPublished">
  ) => void;
  isLoading?: boolean;
}

export function EditLessonDialog({
  open,
  onOpenChange,
  lesson,
  onUpdate,
  isLoading = false,
}: EditLessonDialogProps) {
  const { t } = useLanguage();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isPublished, setIsPublished] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lesson || !name.trim()) return;

    if (
      name.trim() === lesson.title &&
      description.trim() === lesson.description
    ) {
      onOpenChange(false);

      return;
    }

    onUpdate({
      id: lesson.id,
      title: name.trim(),
      description: description.trim(),
      isPublished,
    });
  };

  useEffect(() => {
    if (!lesson) return;

    setName(lesson.title ?? "");
    setDescription(lesson.description ?? "");
    setIsPublished(lesson.isPublished ?? false);
  }, [lesson, open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{t("lessons.editDialog.title")}</DialogTitle>
            <DialogDescription>
              {t("lessons.editDialog.description")}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">{t("lessons.dialog.name")}</Label>
              <Input
                id="edit-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="edit-description">
                {t("lessons.dialog.description.label")}
              </Label>
              <Textarea
                id="edit-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
              />
            </div>

            <div className="flex items-center">
              <Label
                className="w-full flex items-center justify-between gap-4 py-2 cursor-pointer"
                htmlFor="edit-public"
              >
                {t("lessons.editDialog.public")}

                <Switch
                  id="edit-public"
                  checked={isPublished}
                  onCheckedChange={setIsPublished}
                  disabled={isLoading}
                />
              </Label>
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
              {isLoading ? t("common.editing") : t("common.save")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
