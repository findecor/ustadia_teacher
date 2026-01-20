import { useState } from "react";
import { useLanguage } from "@/lib/LanguageProvider";
import { useAssignmentSections } from "../hooks/useAssignmentSections";
import { useUploadFile } from "../hooks/useFile";
import { useNavigate } from "react-router-dom";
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
import {
  BookOpen,
  Headphones,
  MessageCircle,
  Languages,
  PenTool,
  Upload,
} from "lucide-react";
import { CreateSectionData, SectionType } from "@/lib/api/types";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/sonner";

interface CreateSectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  assignmentId: string;
}

const sectionTypes = [
  {
    type: "reading",
    label: "Reading",
    icon: <BookOpen className="h-5 w-5" />,
    description: "Passage with comprehension questions",
  },
  {
    type: "listening",
    label: "Listening",
    icon: <Headphones className="h-5 w-5" />,
    description: "Audio with transcript & questions",
  },
  {
    type: "speaking",
    label: "Speaking",
    icon: <MessageCircle className="h-5 w-5" />,
    description: "Topic with recording questions",
  },
  {
    type: "grammar",
    label: "Grammar",
    icon: <Languages className="h-5 w-5" />,
    description: "Rules & grammar exercises",
  },
  {
    type: "writing",
    label: "Writing",
    icon: <PenTool className="h-5 w-5" />,
    description: "IELTS-style essay writing",
  },
] as const;

export function CreateSectionDialog({
  open,
  onOpenChange,
  assignmentId,
}: CreateSectionDialogProps) {
  const { t } = useLanguage();
  const { sections, createSection } = useAssignmentSections(assignmentId);
  const { uploadFile } = useUploadFile();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [selectedType, setSelectedType] = useState<SectionType | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const maxOrderIndex = sections.length
    ? Math.max(...sections.map((u) => u.order_index))
    : 0;
  const disabled = isLoading || !selectedType || !title.trim();

  // ||
  // (selectedType === "listening" ? !audioFile : !content.trim());

  const resetState = () => {
    setSelectedType(null);
    setTitle("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedType || !title.trim()) return;

    // if (selectedType == "listening" && !audioFile) {
    //   return;
    // }

    // if (selectedType != "listening" && !content.trim()) {
    //   return;
    // }

    setIsLoading(true);

    const sectionData: CreateSectionData = {
      type: selectedType,
      title: title.trim(),
      order_index: maxOrderIndex + 1,
    };

    // switch (selectedType) {
    //   case "listening": {
    //     const audioId = await handleUploadFile(audioFile);
    //     if (!audioId) return;

    //     sectionData = {
    //       ...baseSection,
    //       audio_file_id: audioId,
    //     };
    //     break;
    //   }

    //   default:
    //     sectionData = {
    //       ...baseSection,
    //       content: content,
    //     };
    //     break;
    // }

    try {
      const res = await createSection(sectionData);

      // navigate(`/units/${unitId}/sections/${res.id}`);
    } catch (error) {
      toast.success(t("section.createError"));
      console.log(error);
    }

    resetState();
    onOpenChange(false);

    setTimeout(() => {
      setIsLoading(false);
    }, 150);
  };

  const handleClose = () => {
    resetState();
    onOpenChange(false);
  };

  const handleSelectType = (type: SectionType) => {
    resetState();
    setSelectedType(type);
  };

  const handleUploadFile = async (file: File): Promise<string | null> => {
    try {
      const res = await uploadFile(file);

      return res.id;
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{t("section.addNew")}</DialogTitle>
            <DialogDescription>
              {t("section.dialog.subtitle")}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {/* Section Type Selection */}
            <div className="grid gap-2">
              <Label>{t("section.type")}</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {sectionTypes.map((st) => (
                  <button
                    key={st.type}
                    type="button"
                    onClick={() => handleSelectType(st.type)}
                    className={cn(
                      "flex flex-col items-center gap-2 p-3 rounded-lg border transition-all text-center",
                      selectedType === st.type
                        ? "border-primary bg-primary/5 text-primary"
                        : "border-border hover:border-primary/50 text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {st.icon}
                    <span className="text-sm font-medium">{st.label}</span>
                  </button>
                ))}
              </div>
              {selectedType && (
                <p className="text-xs text-muted-foreground mt-1">
                  {
                    sectionTypes.find((s) => s.type === selectedType)
                      ?.description
                  }
                </p>
              )}
            </div>

            {selectedType && (
              <>
                {/* Title */}
                <div className="grid gap-2">
                  <Label htmlFor="title">{t("section.title")}</Label>
                  <Input
                    id="title"
                    value={title}
                    placeholder={`e.g., ${
                      sectionTypes.find((s) => s.type === selectedType)?.label
                    } Exercise 1`}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                {/* Content */}
                {/* {selectedType != "listening" && (
                  <div className="grid gap-2">
                    <Label htmlFor="content">{t("section.content")}</Label>
                    <Textarea
                      id="content"
                      placeholder="Short description or instructions"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                    />
                  </div>
                )} */}

                {/* Listening audio upload */}
                {/* {selectedType === "listening" && (
                  <div className="grid gap-2">
                    <Label>{t("section.audioFile")}</Label>
                    <label className="flex items-center gap-2 px-3 py-2 border rounded-md cursor-pointer hover:bg-muted">
                      <Upload className="h-4 w-4" />
                      <span className="text-sm">
                        {audioFile ? audioFile.name : "Upload audio"}
                      </span>
                      <input
                        type="file"
                        accept="audio/*"
                        hidden
                        onChange={(e) =>
                          setAudioFile(e.target.files?.[0] || null)
                        }
                      />
                    </label>
                  </div>
                )} */}
              </>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              {t("common.cancel")}
            </Button>
            <Button type="submit" disabled={disabled}>
              {isLoading ? t("common.creating") : t("section.add")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
