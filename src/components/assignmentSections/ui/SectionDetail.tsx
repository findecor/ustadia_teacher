import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useLanguage } from "@/lib/LanguageProvider";
import { useAssignmentSection } from "../hooks/useSection";
import {
  ArrowLeft,
  Upload,
  Trash2,
  BookOpen,
  Loader2,
  Image,
  Video,
  Headphones,
  FileText,
  File,
  Languages,
  MessageCircle,
  PenTool,
  ListChecks,
} from "lucide-react";

import { toast } from "@/components/ui/sonner";
import { UploadResourceDialog } from "./UploadResourceDialog";
import { DeleteSectionDialog } from "./DeleteSectionDialog";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { QuestionsBlock } from "./QuestionsBlock";
import { AssignmentSectionResponse, CreateSectionData, SectionType } from "@/lib/api/types";
import { Section } from "../types";
import { cn } from "@/lib/utils";
import { Assignment } from "@/pages/Assignments";

const sectionContentLabelMap: Record<SectionType, string> = {
  reading: "section.detail.passageText",
  listening: "section.detail.transcript",
  speaking: "section.detail.prompt",
  grammar: "section.detail.descriptionRules",
  writing: "section.detail.description",
  vocabulary: "vocabulary.detail.description",
};

const sectionTypeConfig: Record<
  SectionType,
  { icon: React.ReactNode; label: string; color: string }
> = {
  reading: {
    icon: <BookOpen className="h-4 w-4" />,
    label: "Reading",
    color: "bg-blue-500/10 text-blue-600 border-blue-500/30",
  },
  listening: {
    icon: <Headphones className="h-4 w-4" />,
    label: "Listening",
    color: "bg-purple-500/10 text-purple-600 border-purple-500/30",
  },
  speaking: {
    icon: <MessageCircle className="h-4 w-4" />,
    label: "Speaking",
    color: "bg-green-500/10 text-green-600 border-green-500/30",
  },
  grammar: {
    icon: <Languages className="h-4 w-4" />,
    label: "Grammar",
    color: "bg-orange-500/10 text-orange-600 border-orange-500/30",
  },
  writing: {
    icon: <PenTool className="h-4 w-4" />,
    label: "Writing",
    color: "bg-pink-500/10 text-pink-600 border-pink-500/30",
  },
  vocabulary: {
    icon: <ListChecks className="h-4 w-4" />,
    label: "Vocabulary",
    color: "bg-cyan-500/10 text-cyan-600 border-cyan-500/30",
  },
};

export function SectionDetail() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { sectionId, assignmentId } = useParams<{
    sectionId: string;
    assignmentId: string;
  }>();
  const { section, deleteSection, updateSection, isLoading } = useAssignmentSection(
    assignmentId,
    sectionId,
  );

  const [form, setForm] = useState<CreateSectionData>({
    title: "",
    type: "listening",
    order_index: 0,
  });
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  function isSectionChanged(section: AssignmentSectionResponse, form: CreateSectionData) {
    return (
      section.title.trim() !== form.title.trim() ||
      normalizeContent(section.content) !== normalizeContent(form.content)
    );
  }

  function normalizeContent(value?: string | null) {
    if (!value) return null;

    const trimmed = value.trim();

    return trimmed === "<p></p>" ? null : trimmed;
  }

  const handleUpdateSection = async () => {
    if (!section) return;

    if (!isSectionChanged(section, form)) {
      return;
    }

    setIsEditing(true);
    try {
      // let sectionData: CreateSectionData = {
      //   title: title.trim(),
      //   type: section.type,
      //   order_index: section.orderIndex,
      // };

      switch (section.type) {
        // case "listening": {
        //   if (!audioFile) return;

        //   const audioId = await handleUploadFile(audioFile);
        //   if (!audioId) return;

        //   sectionData = {
        //     ...sectionData,
        //     audio_file_id: audioId,
        //   };
        //   break;
        // }

        default: {
          // sectionData = {
          //   ...sectionData,
          //   content: content,
          // };
          break;
        }
      }

      await updateSection(form);
      toast.success(t("unit.updated"));
    } catch (error) {
      toast.success(t("unit.updateError"));
      console.log(error);
    } finally {
      setIsEditing(false);
    }
  };

  const handleDeleteSection = async () => {
    setIsDeleting(true);

    try {
      await deleteSection();

      toast.error(t("section.deleted"));

      navigate(`/assignments/${assignmentId}`); 
    } catch (error) {
      toast.error(t("section.deleteError"));
      console.log(error);
    }
  };

  useEffect(() => {
    if (!section) return;

    setForm({
      ...form,
      title: section.title ?? "",
      content: section.content ?? "",
      type: section.type,
      order_index: section.order_index,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section?.id, section?.content]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </Button>

          <div>
            <h1 className="text-xl font-semibold">{t("section.edit")}</h1>
            <p className="text-sm text-muted-foreground">
              {t("section.configureDescription")}
            </p>

            {section && (
              <div
                className={cn(
                  "flex w-min mt-2 items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border",
                  sectionTypeConfig[section?.type].color,
                )}
              >
                {sectionTypeConfig[section?.type].icon}
                <span>{sectionTypeConfig[section?.type].label}</span>
              </div>
            )}
          </div>
        </div>

        <Button
          variant="destructive"
          className="cursor-pointer"
          onClick={() => setDeleteDialogOpen(true)}
        >
          <Trash2 className="h-4 w-4" />
          {t("common.delete") || "Delete"}
        </Button>
      </div>

      {/* Content */}
      <div className="w-full space-y-4">
        <div className="grid gap-2">
          <Label htmlFor="title">{t("section.form.title")}</Label>
          <Input
            id="title"
            placeholder={t("section.enterSectionTitle")}
            value={form.title}
            disabled={isLoading}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="content">
            {t(sectionContentLabelMap[section?.type])}
          </Label>

          {form?.content !== undefined ? (
            <RichTextEditor
              placeholder={t("section.startTyping")}
              content={form.content}
              onChange={(e) => setForm({ ...form, content: e })}
              minHeight="120px"
              className="text-sm"
            />
          ) : (
            <div className="h-[120px] rounded-md border bg-muted animate-pulse" />
          )}
        </div>

        {/* Footer actions */}
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => navigate(-1)}>
            {t("common.back")}
          </Button>
          <Button
            disabled={
              !form.title.trim() ||
              isEditing ||
              !isSectionChanged(section, form)
            }
            onClick={handleUpdateSection}
          >
            {isEditing ? t("common.editing") : t("common.saveChanges")}
          </Button>
        </div>

        <QuestionsBlock sectionId={sectionId!} />
      </div>

      <DeleteSectionDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        isDeleting={isDeleting}
        onDelete={() => handleDeleteSection()}
      />
    </div>
  );
}
