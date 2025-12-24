import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import {
  Sparkles,
  Loader2,
  CheckCircle2,
} from "lucide-react";

export interface GeneratedSection {
  id: string;
  type: "reading" | "listening" | "speaking" | "grammar" | "writing";
  title: string;
  content: string;
  selected: boolean;
}

interface StudioGeneratorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  generatorType: {
    id: string;
    label: string;
    description: string;
    color: string;
    icon: React.ElementType;
  } | null;
  activeText: string;
  onGenerate: (sections: GeneratedSection[]) => void;
}

const getSectionTypeForGenerator = (generatorId: string): GeneratedSection["type"] => {
  switch (generatorId) {
    case "listening": return "listening";
    case "speaking": return "speaking";
    case "writing": return "writing";
    case "reading": return "reading";
    case "grammar": return "grammar";
    default: return "reading";
  }
};

export function StudioGeneratorDialog({
  open,
  onOpenChange,
  generatorType,
  activeText,
  onGenerate,
}: StudioGeneratorDialogProps) {
  const [sourceText, setSourceText] = useState(activeText);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSections, setGeneratedSections] = useState<GeneratedSection[]>([]);
  const [step, setStep] = useState<"input" | "generated">("input");

  // Update source text when activeText changes
  useEffect(() => {
    if (open) {
      setSourceText(activeText);
    }
  }, [activeText, open]);

  const handleGenerate = async () => {
    if (!sourceText.trim() || !generatorType) return;

    setIsGenerating(true);

    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const sectionType = getSectionTypeForGenerator(generatorType.id);
    const mockSections: GeneratedSection[] = [
      {
        id: Date.now().toString() + "-1",
        type: sectionType,
        title: `${generatorType.label} Exercise: Key Concepts`,
        content: `Generated ${generatorType.label.toLowerCase()} content based on: "${sourceText.slice(0, 50)}...". This section covers the main topics extracted from your text.`,
        selected: true,
      },
      {
        id: Date.now().toString() + "-2",
        type: sectionType,
        title: `${generatorType.label} Practice: Application`,
        content: `Practice exercises for ${generatorType.label.toLowerCase()} skills. Students will apply concepts from the provided text.`,
        selected: true,
      },
      {
        id: Date.now().toString() + "-3",
        type: sectionType,
        title: `${generatorType.label} Assessment: Comprehension Check`,
        content: `Assessment section to evaluate student understanding of ${generatorType.label.toLowerCase()} concepts.`,
        selected: false,
      },
    ];

    setGeneratedSections(mockSections);
    setIsGenerating(false);
    setStep("generated");
  };

  const handleSectionToggle = (sectionId: string) => {
    setGeneratedSections((prev) =>
      prev.map((s) =>
        s.id === sectionId ? { ...s, selected: !s.selected } : s
      )
    );
  };

  const handleConfirm = () => {
    const selectedSections = generatedSections.filter((s) => s.selected);
    if (selectedSections.length > 0) {
      onGenerate(selectedSections);
    }
    handleClose();
  };

  const handleClose = () => {
    onOpenChange(false);
    setSourceText("");
    setGeneratedSections([]);
    setStep("input");
    setIsGenerating(false);
  };

  if (!generatorType) return null;

  const Icon = generatorType.icon;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg max-h-[85vh] flex flex-col">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-muted ${generatorType.color}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <DialogTitle>Generate {generatorType.label}</DialogTitle>
              <DialogDescription>{generatorType.description}</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {step === "input" ? (
          <>
            <div className="flex-1 min-h-0 py-4">
              <Label className="mb-3 block">Source text to generate from</Label>
              <Textarea
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                placeholder="Enter or paste text to generate content from..."
                className="min-h-[200px] resize-none"
              />
              {sourceText.trim() && (
                <p className="text-sm text-muted-foreground mt-2">
                  {sourceText.trim().split(/\s+/).length} words
                </p>
              )}
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button
                onClick={handleGenerate}
                disabled={!sourceText.trim() || isGenerating}
                className="gap-2"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate Sections
                  </>
                )}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <div className="flex-1 min-h-0 py-4">
              <div className="flex items-center justify-between mb-3">
                <Label>Generated sections</Label>
                <Badge variant="secondary">
                  {generatedSections.filter((s) => s.selected).length} selected
                </Badge>
              </div>
              <ScrollArea className="h-[250px] border rounded-lg">
                <div className="p-3 space-y-3">
                  {generatedSections.map((section) => (
                    <div
                      key={section.id}
                      onClick={() => handleSectionToggle(section.id)}
                      className={`p-4 rounded-lg border cursor-pointer transition-all ${
                        section.selected
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Checkbox checked={section.selected} className="mt-1" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs capitalize">
                              {section.type}
                            </Badge>
                            {section.selected && (
                              <CheckCircle2 className="h-4 w-4 text-primary" />
                            )}
                          </div>
                          <p className="font-medium text-sm">{section.title}</p>
                          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                            {section.content}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>

            <DialogFooter className="gap-2">
              <Button type="button" variant="outline" onClick={() => setStep("input")}>
                Back
              </Button>
              <Button
                onClick={handleConfirm}
                disabled={generatedSections.filter((s) => s.selected).length === 0}
                className="gap-2"
              >
                <CheckCircle2 className="h-4 w-4" />
                Add to Unit
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
