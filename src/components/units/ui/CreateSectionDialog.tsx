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
import {
  BookOpen,
  Headphones,
  MessageCircle,
  Languages,
  PenTool,
} from "lucide-react";
import type { Section } from "@/pages/Lessons";
import { cn } from "@/lib/utils";

interface CreateSectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (section: Omit<Section, "id" | "resources">) => void;
}

const sectionTypes: { type: Section["type"]; label: string; icon: React.ReactNode; description: string }[] = [
  { type: "reading", label: "Reading", icon: <BookOpen className="h-5 w-5" />, description: "Passage with comprehension questions" },
  { type: "listening", label: "Listening", icon: <Headphones className="h-5 w-5" />, description: "Audio with transcript & questions" },
  { type: "speaking", label: "Speaking", icon: <MessageCircle className="h-5 w-5" />, description: "Topic with recording questions" },
  { type: "grammar", label: "Grammar", icon: <Languages className="h-5 w-5" />, description: "Rules & grammar exercises" },
  { type: "writing", label: "Writing", icon: <PenTool className="h-5 w-5" />, description: "IELTS-style essay writing" },
];

export function CreateSectionDialog({ open, onOpenChange, onCreate }: CreateSectionDialogProps) {
  const [selectedType, setSelectedType] = useState<Section["type"] | null>(null);
  const [title, setTitle] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType || !title.trim()) return;

    const baseSection = {
      type: selectedType,
      title: title.trim(),
      content: "",
    };

    // Create type-specific default data
    let sectionData: Omit<Section, "id" | "resources" | "order"> = baseSection;

    switch (selectedType) {
      case "reading":
        sectionData = {
          ...baseSection,
          readingData: {
            passageTitle: "",
            passageText: "",
            questions: [],
          },
        };
        break;
      case "listening":
        sectionData = {
          ...baseSection,
          listeningData: {
            audioUrl: "",
            audioFileName: "",
            transcript: "",
            questions: [],
          },
        };
        break;
      case "speaking":
        sectionData = {
          ...baseSection,
          speakingData: {
            topic: "",
            description: "",
            questions: [],
          },
        };
        break;
      case "grammar":
        sectionData = {
          ...baseSection,
          grammarData: {
            title: "",
            description: "",
            questions: [],
          },
        };
        break;
      case "writing":
        sectionData = {
          ...baseSection,
          writingData: {
            topic: "",
            writingType: "agree-disagree",
            prompt: "",
            wordLimit: { min: 250, max: 300 },
            allowImageUpload: true,
          },
        };
        break;
    }

    onCreate(sectionData);

    setSelectedType(null);
    setTitle("");
  };

  const handleClose = () => {
    onOpenChange(false);
    setSelectedType(null);
    setTitle("");
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New Section</DialogTitle>
            <DialogDescription>
              Choose a section type and add content for your lesson.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {/* Section Type Selection */}
            <div className="grid gap-2">
              <Label>Section Type</Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {sectionTypes.map((st) => (
                  <button
                    key={st.type}
                    type="button"
                    onClick={() => setSelectedType(st.type)}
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
                  {sectionTypes.find((s) => s.type === selectedType)?.description}
                </p>
              )}
            </div>

            {selectedType && (
              <div className="grid gap-2">
                <Label htmlFor="section-title">Section Title</Label>
                <Input
                  id="section-title"
                  placeholder={`e.g., ${sectionTypes.find((s) => s.type === selectedType)?.label} Exercise 1`}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={!selectedType || !title.trim()}>
              Add Section
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
