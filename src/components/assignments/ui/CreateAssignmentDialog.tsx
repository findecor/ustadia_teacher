import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/lib/LanguageProvider";
import { CreateAssignmentData } from "@/lib/api/types";
import { toast } from "@/components/ui/sonner";

type AssignmentStatus = "draft" | "active";

interface CreateAssignmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (data: CreateAssignmentData) => void | Promise<void>;
}

function toIsoUtcFromLocal(datetimeLocal: string) {
  return new Date(datetimeLocal).toISOString();
}

export function CreateAssignmentDialog({
  open,
  onOpenChange,
  onCreate,
}: CreateAssignmentDialogProps) {
  const { t } = useLanguage();

  const [isLoading, setIsLoading] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [deadlineLocal, setDeadlineLocal] = useState("");
  const [timeLimit, setTimeLimit] = useState("");
  const [status, setStatus] = useState<AssignmentStatus>("draft");

  const timeLimitNumber = Number(timeLimit);

  const disabled =
    isLoading ||
    !title.trim() ||
    !description.trim() ||
    !deadlineLocal ||
    !timeLimit ||
    Number.isNaN(timeLimitNumber) ||
    !status;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (disabled) return;

    setIsLoading(true);

    const data: CreateAssignmentData = {
      title: title.trim(),
      description: description.trim(),
      deadline: toIsoUtcFromLocal(deadlineLocal),
      time_limit: timeLimitNumber,
      status,
    };

    await onCreate(data);

    setTimeout(() => {
      setIsLoading(false);
    }, 150);
  };

  useEffect(() => {
    if (!open) return;
    setTitle("");
    setDescription("");
    setDeadlineLocal("");
    setTimeLimit("");
    setStatus("draft");
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{t("assignments.dialog.createTitle")}</DialogTitle>
            <DialogDescription>
              {t("assignments.dialog.createDescription")}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="title">{t("assignments.dialog.title")}</Label>
              <Input
                id="title"
                placeholder={t("assignments.dialog.titlePlaceholder")}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="description">
                {t("assignments.dialog.description")}
              </Label>
              <Textarea
                id="description"
                placeholder={t("assignments.dialog.descriptionPlaceholder")}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="deadline">
                {t("assignments.dialog.deadline")}
              </Label>
              <Input
                id="deadline"
                type="datetime-local"
                value={deadlineLocal}
                onChange={(e) => setDeadlineLocal(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="timeLimit">
                {t("assignments.dialog.timeLimit")}
              </Label>
              <Input
                id="timeLimit"
                type="number"
                min={1}
                step={1}
                placeholder={t("assignments.dialog.timeLimitPlaceholder")}
                value={timeLimit}
                onChange={(e) => setTimeLimit(e.target.value)}
                required
              />
            </div>

            <div className="grid gap-2">
              <Label>{t("assignments.dialog.status")}</Label>
              <Select
                value={status}
                onValueChange={(v) => setStatus(v as AssignmentStatus)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                </SelectContent>
              </Select>

              <input value={status} readOnly required className="hidden" />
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
            <Button type="submit" disabled={disabled}>
              {isLoading ? t("common.creating") : t("common.create")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
