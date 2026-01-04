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
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/lib/LanguageProvider";
import { Unit } from "@/components/units/types";

interface EditUnitDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  unit: Unit | null;
  onUpdate: (data: Pick<Unit, "id" | "title" | "description">) => void;
  isLoading?: boolean;
}

export function EditUnitDialog({
  open,
  onOpenChange,
  unit,
  onUpdate,
  isLoading = false,
}: EditUnitDialogProps) {
  const { t } = useLanguage();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!unit || !name.trim()) return;

    if (name.trim() === unit.title && description.trim() === unit.description) {
      onOpenChange(false);
    }

    onUpdate({
      id: unit.id,
      title: name.trim(),
      description: description.trim(),
    });
  };

  useEffect(() => {
    if (!unit) return;

    setName(unit.title ?? "");
    setDescription(unit.description ?? "");
  }, [unit, open]);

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
