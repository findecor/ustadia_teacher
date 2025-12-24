import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { AssignmentSection, ListeningSectionData, SpeakingSectionData, WritingSectionData, ReadingSectionData, GrammarSectionData } from "@/pages/Assignments";

interface CreateSectionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (section: Omit<AssignmentSection, "id">) => void;
  isAssignment?: boolean;
}

const sectionTypes: { type: AssignmentSection["type"]; label: string; icon: string; description: string }[] = [
  { type: "listening", label: "Listening", icon: "🎧", description: "Audio with transcript and questions" },
  { type: "speaking", label: "Speaking", icon: "🎤", description: "Topic with audio recording answers" },
  { type: "writing", label: "Writing", icon: "✍️", description: "IELTS-style essay writing" },
  { type: "reading", label: "Reading", icon: "📖", description: "Passage with comprehension questions" },
  { type: "grammar", label: "Grammar", icon: "📝", description: "Grammar exercises and questions" },
];

const writingTypes = [
  { value: "agree-disagree", label: "Agree/Disagree" },
  { value: "advantages-disadvantages", label: "Advantages & Disadvantages" },
  { value: "problem-solution", label: "Problem & Solution" },
  { value: "discussion", label: "Discussion (Both Views)" },
  { value: "two-part", label: "Two-Part Question" },
  { value: "free", label: "Free Writing" },
];

export function CreateSectionDialog({
  open,
  onOpenChange,
  onCreate,
}: CreateSectionDialogProps) {
  const [selectedType, setSelectedType] = useState<AssignmentSection["type"] | null>(null);
  const [title, setTitle] = useState("");
  const [instructions, setInstructions] = useState("");
  const [points, setPoints] = useState("10");
  const [timeLimit, setTimeLimit] = useState("");

  // Listening specific
  const [transcript, setTranscript] = useState("");

  // Speaking specific
  const [speakingTopic, setSpeakingTopic] = useState("");
  const [speakingDescription, setSpeakingDescription] = useState("");

  // Writing specific
  const [writingTopic, setWritingTopic] = useState("");
  const [writingType, setWritingType] = useState<WritingSectionData["writingType"]>("agree-disagree");
  const [writingPrompt, setWritingPrompt] = useState("");
  const [wordLimitMin, setWordLimitMin] = useState("250");
  const [wordLimitMax, setWordLimitMax] = useState("300");
  const [allowImageUpload, setAllowImageUpload] = useState(true);

  // Reading specific
  const [passageTitle, setPassageTitle] = useState("");
  const [passageText, setPassageText] = useState("");

  // Grammar specific
  const [grammarDescription, setGrammarDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType || !title.trim()) return;

    let sectionData: Partial<AssignmentSection> = {
      type: selectedType,
      title: title.trim(),
      instructions: instructions.trim(),
      points: parseInt(points) || 10,
      timeLimit: timeLimit ? parseInt(timeLimit) : undefined,
    };

    switch (selectedType) {
      case "listening":
        sectionData.listeningData = {
          transcript: transcript.trim(),
          questions: [],
        };
        break;
      case "speaking":
        sectionData.speakingData = {
          topic: speakingTopic.trim(),
          description: speakingDescription.trim(),
          questions: [],
        };
        break;
      case "writing":
        sectionData.writingData = {
          topic: writingTopic.trim(),
          writingType,
          prompt: writingPrompt.trim(),
          wordLimit: { min: parseInt(wordLimitMin) || 250, max: parseInt(wordLimitMax) || 300 },
          allowImageUpload,
        };
        break;
      case "reading":
        sectionData.readingData = {
          passageTitle: passageTitle.trim(),
          passageText: passageText.trim(),
          questions: [],
        };
        break;
      case "grammar":
        sectionData.grammarData = {
          description: grammarDescription.trim(),
          questions: [],
        };
        break;
    }

    onCreate(sectionData as Omit<AssignmentSection, "id">);
    handleClose();
  };

  const handleClose = () => {
    setSelectedType(null);
    setTitle("");
    setInstructions("");
    setPoints("10");
    setTimeLimit("");
    setTranscript("");
    setSpeakingTopic("");
    setSpeakingDescription("");
    setWritingTopic("");
    setWritingType("agree-disagree");
    setWritingPrompt("");
    setWordLimitMin("250");
    setWordLimitMax("300");
    setAllowImageUpload(true);
    setPassageTitle("");
    setPassageText("");
    setGrammarDescription("");
    onOpenChange(false);
  };

  const renderTypeSpecificFields = () => {
    switch (selectedType) {
      case "listening":
        return (
          <div className="space-y-4 rounded-lg border border-border bg-muted/30 p-4">
            <h4 className="text-sm font-medium text-foreground">Listening Settings</h4>
            <div className="space-y-2">
              <Label htmlFor="transcript">Transcript (optional)</Label>
              <Textarea
                id="transcript"
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Enter the audio transcript..."
                rows={3}
              />
              <p className="text-xs text-muted-foreground">Audio file can be uploaded after creating the section</p>
            </div>
          </div>
        );

      case "speaking":
        return (
          <div className="space-y-4 rounded-lg border border-border bg-muted/30 p-4">
            <h4 className="text-sm font-medium text-foreground">Speaking Settings</h4>
            <div className="space-y-2">
              <Label htmlFor="speakingTopic">Topic</Label>
              <Input
                id="speakingTopic"
                value={speakingTopic}
                onChange={(e) => setSpeakingTopic(e.target.value)}
                placeholder="e.g., Describe a memorable journey"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="speakingDescription">Description</Label>
              <Textarea
                id="speakingDescription"
                value={speakingDescription}
                onChange={(e) => setSpeakingDescription(e.target.value)}
                placeholder="Provide context and guidance for the speaking task..."
                rows={2}
              />
            </div>
            <p className="text-xs text-muted-foreground">Questions can be added after creating the section</p>
          </div>
        );

      case "writing":
        return (
          <div className="space-y-4 rounded-lg border border-border bg-muted/30 p-4">
            <h4 className="text-sm font-medium text-foreground">Writing Settings</h4>
            <div className="space-y-2">
              <Label htmlFor="writingTopic">Topic</Label>
              <Input
                id="writingTopic"
                value={writingTopic}
                onChange={(e) => setWritingTopic(e.target.value)}
                placeholder="e.g., Technology and Education"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="writingType">Essay Type</Label>
              <Select value={writingType} onValueChange={(v) => setWritingType(v as WritingSectionData["writingType"])}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {writingTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="writingPrompt">Prompt</Label>
              <Textarea
                id="writingPrompt"
                value={writingPrompt}
                onChange={(e) => setWritingPrompt(e.target.value)}
                placeholder="Enter the essay prompt..."
                rows={3}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="wordLimitMin">Min Words</Label>
                <Input
                  id="wordLimitMin"
                  type="number"
                  value={wordLimitMin}
                  onChange={(e) => setWordLimitMin(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="wordLimitMax">Max Words</Label>
                <Input
                  id="wordLimitMax"
                  type="number"
                  value={wordLimitMax}
                  onChange={(e) => setWordLimitMax(e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="allowImageUpload">Allow handwritten photo upload</Label>
              <Switch
                id="allowImageUpload"
                checked={allowImageUpload}
                onCheckedChange={setAllowImageUpload}
              />
            </div>
          </div>
        );

      case "reading":
        return (
          <div className="space-y-4 rounded-lg border border-border bg-muted/30 p-4">
            <h4 className="text-sm font-medium text-foreground">Reading Settings</h4>
            <div className="space-y-2">
              <Label htmlFor="passageTitle">Passage Title</Label>
              <Input
                id="passageTitle"
                value={passageTitle}
                onChange={(e) => setPassageTitle(e.target.value)}
                placeholder="e.g., The Future of Renewable Energy"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="passageText">Passage Text</Label>
              <Textarea
                id="passageText"
                value={passageText}
                onChange={(e) => setPassageText(e.target.value)}
                placeholder="Enter the reading passage..."
                rows={5}
              />
            </div>
            <p className="text-xs text-muted-foreground">Questions can be added after creating the section</p>
          </div>
        );

      case "grammar":
        return (
          <div className="space-y-4 rounded-lg border border-border bg-muted/30 p-4">
            <h4 className="text-sm font-medium text-foreground">Grammar Settings</h4>
            <div className="space-y-2">
              <Label htmlFor="grammarDescription">Description</Label>
              <Textarea
                id="grammarDescription"
                value={grammarDescription}
                onChange={(e) => setGrammarDescription(e.target.value)}
                placeholder="Describe what grammar concepts this section covers..."
                rows={3}
              />
            </div>
            <p className="text-xs text-muted-foreground">Questions can be added after creating the section</p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[650px] max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Section</DialogTitle>
        </DialogHeader>

        {!selectedType ? (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Choose a section type for this assignment
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {sectionTypes.map((type) => (
                <button
                  key={type.type}
                  onClick={() => setSelectedType(type.type)}
                  className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-left transition-all hover:border-primary hover:shadow-card"
                >
                  <span className="text-2xl">{type.icon}</span>
                  <div>
                    <h3 className="font-medium text-foreground">{type.label}</h3>
                    <p className="text-sm text-muted-foreground">{type.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-3 rounded-lg bg-muted p-3">
              <span className="text-2xl">
                {sectionTypes.find((t) => t.type === selectedType)?.icon}
              </span>
              <div>
                <h3 className="font-medium text-foreground">
                  {sectionTypes.find((t) => t.type === selectedType)?.label} Section
                </h3>
                <button
                  type="button"
                  onClick={() => setSelectedType(null)}
                  className="text-sm text-primary hover:underline"
                >
                  Change type
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Section Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter section title"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="instructions">Instructions</Label>
              <Textarea
                id="instructions"
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Instructions for students..."
                rows={2}
              />
            </div>

            {renderTypeSpecificFields()}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="points">Points</Label>
                <Input
                  id="points"
                  type="number"
                  min="0"
                  value={points}
                  onChange={(e) => setPoints(e.target.value)}
                  placeholder="10"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="timeLimit">Time Limit (minutes, optional)</Label>
                <Input
                  id="timeLimit"
                  type="number"
                  min="0"
                  value={timeLimit}
                  onChange={(e) => setTimeLimit(e.target.value)}
                  placeholder="No limit"
                />
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button type="submit" disabled={!title.trim()}>
                Add Section
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}