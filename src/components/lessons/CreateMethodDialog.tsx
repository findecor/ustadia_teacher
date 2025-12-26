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
import { useLanguage } from "@/lib/LanguageProvider";
import type { Method } from "@/pages/Lessons";

interface CreateMethodDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (method: Omit<Method, "id" | "units" | "createdAt" | "updatedAt" | "totalUnits" | "totalSections">) => void;
  isLoading?: boolean;
}

export function CreateMethodDialog({ open, onOpenChange, onCreate, isLoading = false }: CreateMethodDialogProps) {
  const { t } = useLanguage();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onCreate({
      title: name.trim(),
      description: description.trim(),
      status: "draft",
    });

    setName("");
    setDescription("");
  };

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
              <Label htmlFor="description">{t("lessons.dialog.description.label")}</Label>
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
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={isLoading}>
              {t("common.cancel")}
            </Button>
            <Button type="submit" disabled={!name.trim() || isLoading}>
              {isLoading ? t("common.creating") : t("lessons.createMethod")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
