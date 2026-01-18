import { useMemo, useState } from "react";
import { useLanguage } from "@/lib/LanguageProvider";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

import {
  Plus,
  Trash2,
  Upload,
  Loader2,
  X,
  Image as ImageIcon,
  Headphones,
} from "lucide-react";
import type {
  QuestionBankCategoryResponse,
  QuestionBankQuestionResponse,
} from "@/lib/api/types";

type QuestionType =
  | "multiple-choice"
  | "true-false"
  | "fill-blank"
  | "short-answer"
  | "matching"
  | "ordering";

type SkillType =
  | "reading"
  | "listening"
  | "speaking"
  | "grammar"
  | "vocabulary";
type DifficultyLevel = "beginner" | "intermediate" | "advanced";

type OptionForm = {
  id: string;
  text: string;
  isCorrect: boolean;
  imageId?: string; // uploaded file id
};

export type CreateQuestionBankPayload = {
  text: string;
  type: QuestionType;
  skill: SkillType;
  difficulty: DifficultyLevel;
  options?: Array<{
    text: string;
    isCorrect: boolean;
    imageUrl?: string; // store uploaded file id here
  }>;
  xp: number;
  tags: string[];
  categoryId?: string;
  audioUrl?: string; // uploaded file id
  imageUrl?: string; // uploaded file id
  explanation?: string;
};

function uid() {
  return Math.random().toString(16).slice(2, 10);
}

interface CreateQuestionBankDialogContentProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (
    data: CreateQuestionBankPayload,
  ) => Promise<QuestionBankQuestionResponse>;

  // отдельный роут загрузки => возвращает id
  uploadFile: (file: File) => Promise<{ id: string }>;
  categories: QuestionBankCategoryResponse[];
}

export function CreateQuestionBankDialog({
  open,
  onOpenChange,
  onCreate,
  uploadFile,
  categories,
}: CreateQuestionBankDialogContentProps) {
  const { t } = useLanguage();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [text, setText] = useState("");
  const [type, setType] = useState<QuestionType>("multiple-choice");
  const [skill, setSkill] = useState<SkillType>("reading");
  const [difficulty, setDifficulty] = useState<DifficultyLevel>("intermediate");
  const [xp, setXp] = useState<number>(1);

  const [categoryId, setCategoryId] = useState<string | undefined>(undefined);
  const [explanation, setExplanation] = useState("");

  // optional media ids
  const [imageId, setImageId] = useState<string>("");
  const [audioId, setAudioId] = useState<string>("");

  // tags
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  // options (min 1)
  const [options, setOptions] = useState<OptionForm[]>([
    { id: uid(), text: "", isCorrect: true },
  ]);

  // uploading flags
  const [uploading, setUploading] = useState<{
    image?: boolean;
    audio?: boolean;
    optionImage: Set<string>;
  }>({ optionImage: new Set() });

  const disabled =
    isSubmitting ||
    !text.trim() ||
    (type === "multiple-choice" &&
      (options.length === 0 ||
        options.some((o) => !o.text.trim()) ||
        !options.some((o) => o.isCorrect)));

  const reset = () => {
    setText("");
    setType("multiple-choice");
    setSkill("reading");
    setDifficulty("intermediate");
    setXp(1);
    setCategoryId(undefined);
    setExplanation("");
    setImageId("");
    setAudioId("");
    setTags([]);
    setTagInput("");
    setOptions([{ id: uid(), text: "", isCorrect: true }]);
    setUploading({ optionImage: new Set() });
  };

  const close = () => {
    onOpenChange(false);
    reset();
  };

  const addTag = () => {
    const raw = tagInput.trim();
    if (!raw) return;

    const parts = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (!parts.length) return;

    setTags((prev) => {
      const set = new Set(prev);
      parts.forEach((p) => set.add(p));
      return Array.from(set);
    });

    setTagInput("");
  };

  const removeTag = (tag: string) => {
    setTags((prev) => prev.filter((t) => t !== tag));
  };

  const handleAddOption = () => {
    setOptions((prev) => [...prev, { id: uid(), text: "", isCorrect: false }]);
  };

  const handleRemoveOption = (id: string) => {
    setOptions((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((o) => o.id !== id);
    });
  };

  const toggleCorrect = (id: string) => {
    setOptions((prev) =>
      prev.map((o) => (o.id === id ? { ...o, isCorrect: !o.isCorrect } : o)),
    );
  };

  const uploadAndSet = async (file: File, kind: "image" | "audio") => {
    setUploading((prev) => ({ ...prev, [kind]: true }));
    try {
      const res = await uploadFile(file);
      if (kind === "image") setImageId(res.id);
      if (kind === "audio") setAudioId(res.id);
    } catch (e) {
      console.log(e);
      toast.error(t("common.uploadFailed"));
    } finally {
      setUploading((prev) => ({ ...prev, [kind]: false }));
    }
  };

  const uploadOptionImage = async (optionId: string, file: File) => {
    setUploading((prev) => {
      const next = new Set(prev.optionImage);
      next.add(optionId);
      return { ...prev, optionImage: next };
    });

    try {
      const res = await uploadFile(file);
      setOptions((prev) =>
        prev.map((o) => (o.id === optionId ? { ...o, imageId: res.id } : o)),
      );
    } catch (e) {
      console.log(e);
      toast.error(t("common.uploadFailed"));
    } finally {
      setUploading((prev) => {
        const next = new Set(prev.optionImage);
        next.delete(optionId);
        return { ...prev, optionImage: next };
      });
    }
  };

  const payload: CreateQuestionBankPayload = useMemo(() => {
    const base: CreateQuestionBankPayload = {
      text: text.trim(),
      type,
      skill,
      difficulty,
      xp: Number.isFinite(xp) ? xp : 1,
      tags,
    };

    if (categoryId) base.categoryId = categoryId;
    if (explanation.trim()) base.explanation = explanation.trim();
    if (imageId) base.imageUrl = imageId;
    if (audioId) base.audioUrl = audioId;

    if (type === "multiple-choice") {
      base.options = options.map((o) => ({
        text: o.text.trim(),
        isCorrect: o.isCorrect,
        imageUrl: o.imageId || undefined,
      }));
    }

    return base;
  }, [
    audioId,
    categoryId,
    difficulty,
    explanation,
    imageId,
    options,
    skill,
    tags,
    text,
    type,
    xp,
  ]);

  const handleCreate = async () => {
    if (disabled) return;

    setIsSubmitting(true);
    try {
      await onCreate(payload);
      toast.success(t("question.created"));
      onOpenChange(false);
      reset();
    } catch (e) {
      console.log(e);
      toast.error(t("question.createError"));
    } finally {
      setTimeout(() => setIsSubmitting(false), 150);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl h-[90vh] flex flex-col p-0">
        {/* Header */}
        <div className="shrink-0 px-6 pt-6">
          <DialogHeader>
            <DialogTitle>{t("questionBank.createTitle")}</DialogTitle>
            <DialogDescription>
              {t("questionBank.createSubtitle")}
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 min-h-0 overflow-y-auto px-6 pb-4">
          <div className="space-y-4">
            {/* Question text */}
            <div className="space-y-2">
              <Label>{t("questionBank.questionText")}</Label>
              <Textarea
                placeholder={t("questionBank.questionTextPlaceholder")}
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="min-h-[90px]"
                disabled={isSubmitting}
              />
            </div>

            {/* Type / Skill */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{t("common.type")}</Label>
                <Select
                  value={type}
                  onValueChange={(v: QuestionType) => setType(v)}
                  disabled={isSubmitting}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fill-blank">Fill blank</SelectItem>
                    <SelectItem value="multiple-choice">
                      Multiple choice
                    </SelectItem>
                    <SelectItem value="true-false">True / False</SelectItem>
                    <SelectItem value="short-answer">Short answer</SelectItem>
                    <SelectItem value="matching">Matching</SelectItem>
                    <SelectItem value="ordering">Ordering</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>{t("questionBank.skill")}</Label>
                <Select
                  value={skill}
                  onValueChange={(v: SkillType) => setSkill(v)}
                  disabled={isSubmitting}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="reading">Reading</SelectItem>
                    <SelectItem value="listening">Listening</SelectItem>
                    <SelectItem value="speaking">Speaking</SelectItem>
                    <SelectItem value="grammar">Grammar</SelectItem>
                    <SelectItem value="vocabulary">Vocabulary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Difficulty / XP */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{t("common.difficulty")}</Label>
                <Select
                  value={difficulty}
                  onValueChange={(v: DifficultyLevel) => setDifficulty(v)}
                  disabled={isSubmitting}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">
                      {t("difficulty.beginner")}
                    </SelectItem>
                    <SelectItem value="intermediate">
                      {t("difficulty.intermediate")}
                    </SelectItem>
                    <SelectItem value="advanced">
                      {t("difficulty.advanced")}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>XP</Label>
                <Input
                  type="number"
                  min={0}
                  value={xp}
                  onChange={(e) => setXp(Number(e.target.value) || 0)}
                  disabled={isSubmitting}
                />
              </div>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label>{t("common.category")}</Label>
              <Select
                value={categoryId}
                onValueChange={setCategoryId}
                disabled={isSubmitting}
              >
                <SelectTrigger>
                  <SelectValue placeholder={t("common.selectCategory")} />
                </SelectTrigger>

                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Optional media */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Image */}
              <div className="space-y-2">
                <Label>{t("common.image")}</Label>
                <Card className="bg-muted/30">
                  <CardContent className="p-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="p-2 rounded-lg bg-muted">
                        <ImageIcon className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">
                          {imageId ? t("common.uploaded") : t("common.noFile")}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {imageId || t("common.optional")}
                        </p>
                      </div>
                    </div>

                    <label
                      className={cn(
                        "shrink-0",
                        (isSubmitting || uploading.image) &&
                          "opacity-60 pointer-events-none",
                      )}
                    >
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        asChild
                      >
                        <span>
                          {uploading.image ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Upload className="h-4 w-4" />
                          )}
                          {t("common.upload")}
                        </span>
                      </Button>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        disabled={isSubmitting || uploading.image}
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) uploadAndSet(f, "image");
                          e.currentTarget.value = "";
                        }}
                      />
                    </label>
                  </CardContent>
                </Card>
              </div>

              {/* Audio */}
              <div className="space-y-2">
                <Label>{t("common.audio")}</Label>
                <Card className="bg-muted/30">
                  <CardContent className="p-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <div className="p-2 rounded-lg bg-muted">
                        <Headphones className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">
                          {audioId ? t("common.uploaded") : t("common.noFile")}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {audioId || t("common.optional")}
                        </p>
                      </div>
                    </div>

                    <label
                      className={cn(
                        "shrink-0",
                        (isSubmitting || uploading.audio) &&
                          "opacity-60 pointer-events-none",
                      )}
                    >
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        asChild
                      >
                        <span>
                          {uploading.audio ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Upload className="h-4 w-4" />
                          )}
                          {t("common.upload")}
                        </span>
                      </Button>
                      <input
                        type="file"
                        accept="audio/*"
                        className="hidden"
                        disabled={isSubmitting || uploading.audio}
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) uploadAndSet(f, "audio");
                          e.currentTarget.value = "";
                        }}
                      />
                    </label>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Options */}
            {type === "multiple-choice" && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <Label>{t("common.options")}</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    onClick={handleAddOption}
                    disabled={isSubmitting}
                  >
                    <Plus className="h-4 w-4" />
                    {t("common.addOption")}
                  </Button>
                </div>

                <div className="space-y-2">
                  {options.map((opt, index) => {
                    const isOptUploading = uploading.optionImage.has(opt.id);

                    return (
                      <Card key={opt.id} className="bg-muted/30">
                        <CardContent className="p-3 space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div className="text-xs font-medium text-muted-foreground">
                              {t("common.option")} {index + 1}
                            </div>

                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7 text-muted-foreground hover:text-destructive"
                              onClick={() => handleRemoveOption(opt.id)}
                              disabled={isSubmitting || options.length <= 1}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-[1fr_140px] gap-3">
                            <div className="space-y-2">
                              <Label className="text-xs">
                                {t("common.optionText")}
                              </Label>
                              <Input
                                value={opt.text}
                                onChange={(e) =>
                                  setOptions((prev) =>
                                    prev.map((o) =>
                                      o.id === opt.id
                                        ? { ...o, text: e.target.value }
                                        : o,
                                    ),
                                  )
                                }
                                placeholder={t("common.optionPlaceholder")}
                                disabled={isSubmitting}
                              />
                            </div>

                            <div className="space-y-2">
                              <Label className="text-xs">
                                {t("questionBank.correct")}
                              </Label>
                              <Button
                                type="button"
                                variant={opt.isCorrect ? "default" : "outline"}
                                className="w-full"
                                onClick={() => toggleCorrect(opt.id)}
                                disabled={isSubmitting}
                              >
                                {opt.isCorrect
                                  ? t("questionBank.correctYes")
                                  : t("questionBank.correctNo")}
                              </Button>
                            </div>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2 min-w-0">
                              <div className="p-2 rounded-lg bg-muted">
                                <ImageIcon className="h-4 w-4 text-muted-foreground" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm font-medium truncate">
                                  {opt.imageId
                                    ? t("common.uploaded")
                                    : t("common.optional")}
                                </p>
                                <p className="text-xs text-muted-foreground truncate">
                                  {opt.imageId || t("common.optionImage")}
                                </p>
                              </div>
                            </div>

                            <label
                              className={cn(
                                "shrink-0",
                                (isSubmitting || isOptUploading) &&
                                  "opacity-60 pointer-events-none",
                              )}
                            >
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="gap-2"
                                asChild
                              >
                                <span>
                                  {isOptUploading ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                  ) : (
                                    <Upload className="h-4 w-4" />
                                  )}
                                  {t("common.upload")}
                                </span>
                              </Button>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                disabled={isSubmitting || isOptUploading}
                                onChange={(e) => {
                                  const f = e.target.files?.[0];
                                  if (f) uploadOptionImage(opt.id, f);
                                  e.currentTarget.value = "";
                                }}
                              />
                            </label>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}

                  <p className="text-xs text-muted-foreground">
                    {t("questionBank.correctHint")}
                  </p>
                </div>
              </div>
            )}

            {/* Explanation */}
            <div className="space-y-2">
              <Label>{t("common.explanation")}</Label>
              <Textarea
                placeholder={t("common.explanationPlaceholder")}
                value={explanation}
                onChange={(e) => setExplanation(e.target.value)}
                disabled={isSubmitting}
              />
            </div>

            {/* Tags */}
            <div className="space-y-2">
              <Label>{t("common.tags")}</Label>

              <div className="flex gap-2">
                <Input
                  placeholder={t("common.tagsPlaceholder")}
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                  disabled={isSubmitting}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={addTag}
                  disabled={isSubmitting}
                >
                  {t("common.add")}
                </Button>
              </div>

              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="gap-1">
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="ml-1 rounded-sm hover:text-foreground"
                        disabled={isSubmitting}
                        aria-label={t("common.remove")}
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="shrink-0 px-6 pb-6">
          <DialogFooter>
            <Button variant="outline" onClick={close} disabled={isSubmitting}>
              {t("common.cancel")}
            </Button>

            <Button
              onClick={handleCreate}
              disabled={disabled}
              className="gap-2"
            >
              {isSubmitting ? t("common.creating") : t("common.create")}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
