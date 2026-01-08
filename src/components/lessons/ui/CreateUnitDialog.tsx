import { useState } from "react";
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
import { UnitResponse } from "@/lib/api/types";
import { useLanguage } from "@/lib/LanguageProvider";

interface CreateUnitDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (
    unit: Pick<UnitResponse, "title" | "description">
  ) => Promise<void>;
}

export function CreateUnitDialog({
  open,
  onOpenChange,
  onCreate,
}: CreateUnitDialogProps) {
  const { t } = useLanguage();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() && !description.trim()) return;

    setIsCreating(true);

    await onCreate({
      title: title.trim(),
      description: description.trim(),
    });

    setTitle("");
    setDescription("");

    setTimeout(() => {
      setIsCreating(false);
    }, 150);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{t("unit.dialog.title")}</DialogTitle>
            <DialogDescription>
              {t("unit.dialog.description")}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="unit-title">{t("unit.dialog.name.label")}</Label>
              <Input
                id="unit-title"
                placeholder="e.g., Introduction to Tenses"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="unit-description">
                {t("unit.dialog.description.label")}
              </Label>
              <Textarea
                id="unit-description"
                placeholder="What will students learn in this unit?"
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
            >
              {t("common.cancel")}
            </Button>
            <Button
              type="submit"
              disabled={!title.trim() || !description.trim() || isCreating}
            >
              {isCreating ? t("common.creating") : t("lessons.unit.add")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
