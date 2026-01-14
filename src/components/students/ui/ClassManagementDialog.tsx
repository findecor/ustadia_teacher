import { useEffect, useMemo, useState } from "react";
import { useLanguage } from "@/lib/LanguageProvider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { Class } from "../types";

type Mode = "create" | "edit";

type ClassFormValues = {
  name: string;
  description: string;
  color: string; // hex (#RRGGBB)
};

type SavePayload =
  | { mode: "create"; data: ClassFormValues }
  | { mode: "edit"; id: string; data: ClassFormValues };

interface ClassManagementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  classToEdit: Class | null;
  onSave: (payload: SavePayload) => Promise<void> | void;
}

const presetColors = [
  "#3b82f6", // blue
  "#22c55e", // green
  "#a855f7", // purple
  "#f97316", // orange
  "#ef4444", // red
  "#ec4899", // pink
  "#14b8a6", // teal
  "#eab308", // yellow
];

const DEFAULT_COLOR = "#3b82f6";

export function ClassManagementDialog({
  open,
  onOpenChange,
  classToEdit,
  onSave,
}: ClassManagementDialogProps) {
  const { t } = useLanguage();

  const mode: Mode = classToEdit ? "edit" : "create";

  const initialColor = useMemo(() => {
    const c = (classToEdit as Class)?.color;
    if (typeof c === "string" && c.startsWith("#")) return c;
    return "#3b82f6";
  }, [classToEdit]);

  const [form, setForm] = useState<ClassFormValues>({
    name: "",
    description: "",
    color: "#3b82f6",
  });

  const [isSaving, setIsSaving] = useState(false);
  const [colorText, setColorText] = useState(DEFAULT_COLOR);
  const isHexColor = (v: string) => /^#[0-9a-fA-F]{6}$/.test(v);

  const handleColorTextChange = (v: string) => {
    setColorText(v);

    if (isHexColor(v)) {
      setForm((prev) => ({ ...prev, color: v }));
    }
  };

  const handleColorBlur = () => {
    if (!isHexColor(colorText)) {
      setColorText(form.color || DEFAULT_COLOR);
    }
  };

  const normalize = (v: string) => v.trim();

  const isSameAsOriginal = () => {
    if (mode !== "edit" || !classToEdit) return false;

    const current: ClassFormValues = {
      name: normalize(form.name),
      description: normalize(form.description),
      color: form.color,
    };

    const original: ClassFormValues = {
      name: normalize(classToEdit.name ?? ""),
      description: normalize(classToEdit.description ?? ""),
      color: classToEdit.color ?? "#3b82f6",
    };

    return (
      current.name === original.name &&
      current.description === original.description &&
      current.color === original.color
    );
  };

  const close = () => onOpenChange(false);

  const handleSave = async () => {
    if (!form.name.trim() || !form.description.trim()) return;

    if (isSameAsOriginal()) {
      close();
      return;
    }

    setIsSaving(true);
    try {
      const data: ClassFormValues = {
        name: form.name.trim(),
        description: form.description.trim(),
        color: form.color,
      };

      if (mode === "edit" && classToEdit?.id) {
        await onSave({ mode: "edit", id: classToEdit.id, data });
      } else {
        await onSave({ mode: "create", data });
      }

      close();
    } finally {
      setTimeout(() => {
        setIsSaving(false);
      }, 150);
    }
  };

  const setField = <K extends keyof ClassFormValues>(
    key: K,
    value: ClassFormValues[K]
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  useEffect(() => {
    if (!open) return;

    if (classToEdit) {
      setForm({
        name: classToEdit.name ?? "",
        description: classToEdit.description ?? "",
        color: initialColor,
      });
    } else {
      setForm({
        name: "",
        description: "",
        color: "#3b82f6",
      });
    }
  }, [open, classToEdit, initialColor]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {mode === "edit" ? t("class.editTitle") : t("class.createTitle")}
          </DialogTitle>
          <DialogDescription className="hidden" />
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="class-name">{t("common.title")}</Label>
            <Input
              id="class-name"
              value={form.name}
              onChange={(e) => setField("name", e.target.value)}
              placeholder="e.g., English 101 - Morning"
              maxLength={100}
              disabled={isSaving}
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="class-description">{t("common.description")}</Label>
            <Textarea
              id="class-description"
              value={form.description}
              onChange={(e) => setField("description", e.target.value)}
              placeholder={t("class.descriptionPlaceholder")}
              maxLength={200}
              rows={3}
              disabled={isSaving}
            />
          </div>

          {/* Color picker */}
          <div className="space-y-2">
            <Label>{t("class.color")}</Label>

            <div className="flex items-center gap-3">
              <div
                className="h-9 w-9 rounded-md border"
                style={{ backgroundColor: form.color }}
              />

              <Input
                value={colorText}
                onChange={(e) => handleColorTextChange(e.target.value)}
                onBlur={handleColorBlur}
                placeholder={DEFAULT_COLOR}
                disabled={isSaving}
              />

              <input
                type="color"
                value={isHexColor(form.color) ? form.color : DEFAULT_COLOR}
                onChange={(e) => {
                  const v = e.target.value;
                  setForm((prev) => ({ ...prev, color: v }));
                  setColorText(v);
                }}
                disabled={isSaving}
                className="h-9 w-12 cursor-pointer invisible absolute rounded-md border bg-background p-0"
              />
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {presetColors.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, color: hex }));
                    setColorText(hex);
                  }}
                  disabled={isSaving}
                  className={cn(
                    "h-8 w-8 rounded-full border transition-all hover:scale-105",
                    form.color.toLowerCase() === hex.toLowerCase() &&
                      "ring-2 ring-offset-2 ring-primary"
                  )}
                  style={{ backgroundColor: hex }}
                  title={hex}
                />
              ))}
            </div>

            <p className="text-xs text-muted-foreground pt-1">
              {t("class.colorHint")}
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={close} disabled={isSaving}>
            {t("common.cancel")}
          </Button>
          <Button
            onClick={handleSave}
            disabled={!form.name.trim() || !form.description.trim() || isSaving}
          >
            {isSaving ? t("common.saving") : t("common.save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
