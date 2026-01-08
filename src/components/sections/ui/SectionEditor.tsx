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
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  Headphones,
  MessageCircle,
  Languages,
  PenTool,
  Plus,
  Trash2,
  FileText,
  Image,
  Music,
  Video,
  Link,
  File,
  Upload,
} from "lucide-react";
import type { Section, Resource, SectionQuestion } from "@/pages/Lessons";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RichTextEditor } from "@/components/ui/rich-text-editor";

interface SectionEditorProps {
  section: Section;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (section: Section) => void;
}

const sectionTypeConfig: Record<
  Section["type"],
  { icon: React.ReactNode; label: string; color: string }
> = {
  reading: {
    icon: <BookOpen className="h-4 w-4" />,
    label: "Reading",
    color: "bg-blue-500/10 text-blue-600",
  },
  listening: {
    icon: <Headphones className="h-4 w-4" />,
    label: "Listening",
    color: "bg-purple-500/10 text-purple-600",
  },
  speaking: {
    icon: <MessageCircle className="h-4 w-4" />,
    label: "Speaking",
    color: "bg-green-500/10 text-green-600",
  },
  grammar: {
    icon: <Languages className="h-4 w-4" />,
    label: "Grammar",
    color: "bg-orange-500/10 text-orange-600",
  },
  writing: {
    icon: <PenTool className="h-4 w-4" />,
    label: "Writing",
    color: "bg-pink-500/10 text-pink-600",
  },
};

const resourceTypeIcons: Record<Resource["type"], React.ReactNode> = {
  pdf: <FileText className="h-4 w-4" />,
  image: <Image className="h-4 w-4" />,
  audio: <Music className="h-4 w-4" />,
  video: <Video className="h-4 w-4" />,
  url: <Link className="h-4 w-4" />,
  document: <File className="h-4 w-4" />,
};

const questionTypes = [
  { value: "multiple-choice", label: "Multiple Choice" },
  { value: "true-false", label: "True/False" },
  { value: "fill-blank", label: "Fill in the Blank" },
  { value: "short-answer", label: "Short Answer" },
  { value: "matching", label: "Matching" },
];

const writingTypes = [
  { value: "agree-disagree", label: "Agree/Disagree" },
  { value: "advantages-disadvantages", label: "Advantages/Disadvantages" },
  { value: "problem-solution", label: "Problem/Solution" },
  { value: "discussion", label: "Discussion" },
  { value: "two-part", label: "Two-Part Question" },
  { value: "free", label: "Free Writing" },
];

export function SectionEditor() {
  const [title, setTitle] = useState("");
  const [resources, setResources] = useState<Resource[]>([]);
  const [showResourceInput, setShowResourceInput] = useState(false);
  const [newResourceUrl, setNewResourceUrl] = useState("");
  const [newResourceName, setNewResourceName] = useState("");
  const [newResourceType, setNewResourceType] =
    useState<Resource["type"]>("url");

  // Type-specific state
  const [readingData, setReadingData] = useState(
    section.readingData || { passageTitle: "", passageText: "", questions: [] }
  );
  const [listeningData, setListeningData] = useState(
    section.listeningData || {
      audioUrl: "",
      audioFileName: "",
      transcript: "",
      questions: [],
    }
  );
  const [speakingData, setSpeakingData] = useState(
    section.speakingData || { topic: "", description: "", questions: [] }
  );
  const [grammarData, setGrammarData] = useState(
    section.grammarData || { title: "", description: "", questions: [] }
  );
  const [writingData, setWritingData] = useState(
    section.writingData || {
      topic: "",
      writingType: "agree-disagree" as const,
      prompt: "",
      wordLimit: { min: 250, max: 300 },
      allowImageUpload: true,
    }
  );

  const config = sectionTypeConfig[section.type];

  const handleSave = () => {
    const updatedSection: Section = {
      ...section,
      title,
      resources,
    };

    // Add type-specific data
    switch (section.type) {
      case "reading":
        updatedSection.readingData = readingData;
        break;
      case "listening":
        updatedSection.listeningData = listeningData;
        break;
      case "speaking":
        updatedSection.speakingData = speakingData;
        break;
      case "grammar":
        updatedSection.grammarData = grammarData;
        break;
      case "writing":
        updatedSection.writingData = writingData;
        break;
    }

    onSave(updatedSection);
  };

  const handleAddResource = () => {
    if (!newResourceUrl.trim() || !newResourceName.trim()) return;

    const newResource: Resource = {
      id: Date.now().toString(),
      type: newResourceType,
      name: newResourceName.trim(),
      url: newResourceUrl.trim(),
    };

    setResources([...resources, newResource]);
    setNewResourceUrl("");
    setNewResourceName("");
    setShowResourceInput(false);
  };

  const handleRemoveResource = (resourceId: string) => {
    setResources(resources.filter((r) => r.id !== resourceId));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    let type: Resource["type"] = "document";
    if (file.type.startsWith("image/")) type = "image";
    else if (file.type.startsWith("audio/")) type = "audio";
    else if (file.type.startsWith("video/")) type = "video";
    else if (file.type === "application/pdf") type = "pdf";

    const fakeUrl = URL.createObjectURL(file);

    const newResource: Resource = {
      id: Date.now().toString(),
      type,
      name: file.name,
      url: fakeUrl,
      size: `${(file.size / 1024).toFixed(1)} KB`,
    };

    setResources([...resources, newResource]);
    e.target.value = "";
  };

  const addQuestion = (type: "reading" | "listening" | "grammar") => {
    const newQuestion: SectionQuestion = {
      id: Date.now().toString(),
      question: "",
      type: "multiple-choice",
      options: ["", "", "", ""],
      correctAnswer: "",
      points: 5,
    };

    if (type === "reading") {
      setReadingData({
        ...readingData,
        questions: [...readingData.questions, newQuestion],
      });
    } else if (type === "listening") {
      setListeningData({
        ...listeningData,
        questions: [...listeningData.questions, newQuestion],
      });
    } else if (type === "grammar") {
      setGrammarData({
        ...grammarData,
        questions: [...grammarData.questions, newQuestion],
      });
    }
  };

  const addSpeakingQuestion = () => {
    const newQuestion = {
      id: Date.now().toString(),
      question: "",
      maxRecordingTime: 60,
    };
    setSpeakingData({
      ...speakingData,
      questions: [...speakingData.questions, newQuestion],
    });
  };

  const renderReadingEditor = () => (
    <div className="space-y-4">
      <div className="grid gap-2">
        <Label>Passage Title</Label>
        <Input
          value={readingData.passageTitle}
          onChange={(e) =>
            setReadingData({ ...readingData, passageTitle: e.target.value })
          }
          placeholder="Enter the title of the reading passage"
        />
      </div>
      <div className="grid gap-2">
        <Label>Passage Text</Label>
        <RichTextEditor
          content={readingData.passageText}
          onChange={(content) =>
            setReadingData({ ...readingData, passageText: content })
          }
          placeholder="Enter the reading passage content..."
          minHeight="200px"
        />
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Questions ({readingData.questions.length})</Label>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => addQuestion("reading")}
          >
            <Plus className="h-4 w-4 mr-1" /> Add Question
          </Button>
        </div>
        {readingData.questions.map((q, idx) => (
          <QuestionEditor
            key={q.id}
            question={q}
            index={idx}
            onChange={(updated) => {
              const newQuestions = [...readingData.questions];
              newQuestions[idx] = updated;
              setReadingData({ ...readingData, questions: newQuestions });
            }}
            onDelete={() => {
              setReadingData({
                ...readingData,
                questions: readingData.questions.filter((_, i) => i !== idx),
              });
            }}
          />
        ))}
      </div>
    </div>
  );

  const renderListeningEditor = () => (
    <div className="space-y-4">
      <div className="grid gap-2">
        <Label>Audio File</Label>
        <div className="flex gap-2">
          <Input
            value={listeningData.audioFileName || ""}
            onChange={(e) =>
              setListeningData({
                ...listeningData,
                audioFileName: e.target.value,
              })
            }
            placeholder="Audio file name"
            className="flex-1"
          />
          <label>
            <Button type="button" variant="outline" asChild>
              <span>
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </span>
            </Button>
            <input
              type="file"
              className="hidden"
              accept="audio/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setListeningData({
                    ...listeningData,
                    audioFileName: file.name,
                    audioUrl: URL.createObjectURL(file),
                  });
                }
              }}
            />
          </label>
        </div>
      </div>
      <div className="grid gap-2">
        <Label>Transcript</Label>
        <RichTextEditor
          content={listeningData.transcript || ""}
          onChange={(content) =>
            setListeningData({ ...listeningData, transcript: content })
          }
          placeholder="Enter the audio transcript..."
          minHeight="150px"
        />
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Questions ({listeningData.questions.length})</Label>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => addQuestion("listening")}
          >
            <Plus className="h-4 w-4 mr-1" /> Add Question
          </Button>
        </div>
        {listeningData.questions.map((q, idx) => (
          <QuestionEditor
            key={q.id}
            question={q}
            index={idx}
            onChange={(updated) => {
              const newQuestions = [...listeningData.questions];
              newQuestions[idx] = updated;
              setListeningData({ ...listeningData, questions: newQuestions });
            }}
            onDelete={() => {
              setListeningData({
                ...listeningData,
                questions: listeningData.questions.filter((_, i) => i !== idx),
              });
            }}
          />
        ))}
      </div>
    </div>
  );

  const renderSpeakingEditor = () => (
    <div className="space-y-4">
      <div className="grid gap-2">
        <Label>Topic</Label>
        <Input
          value={speakingData.topic}
          onChange={(e) =>
            setSpeakingData({ ...speakingData, topic: e.target.value })
          }
          placeholder="Enter the speaking topic"
        />
      </div>
      <div className="grid gap-2">
        <Label>Description</Label>
        <RichTextEditor
          content={speakingData.description}
          onChange={(content) =>
            setSpeakingData({ ...speakingData, description: content })
          }
          placeholder="Enter detailed instructions for the speaking exercise..."
          minHeight="120px"
        />
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Recording Questions ({speakingData.questions.length})</Label>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={addSpeakingQuestion}
          >
            <Plus className="h-4 w-4 mr-1" /> Add Question
          </Button>
        </div>
        {speakingData.questions.map((q, idx) => (
          <Card key={q.id} className="bg-muted/30">
            <CardContent className="p-3 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">
                  Q{idx + 1}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-destructive"
                  onClick={() =>
                    setSpeakingData({
                      ...speakingData,
                      questions: speakingData.questions.filter(
                        (_, i) => i !== idx
                      ),
                    })
                  }
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
              <Input
                value={q.question}
                onChange={(e) => {
                  const newQuestions = [...speakingData.questions];
                  newQuestions[idx] = { ...q, question: e.target.value };
                  setSpeakingData({ ...speakingData, questions: newQuestions });
                }}
                placeholder="Enter the question for student to answer"
              />
              <div className="flex items-center gap-2">
                <Label className="text-xs">Max Recording Time (seconds)</Label>
                <Input
                  type="number"
                  value={q.maxRecordingTime || 60}
                  onChange={(e) => {
                    const newQuestions = [...speakingData.questions];
                    newQuestions[idx] = {
                      ...q,
                      maxRecordingTime: parseInt(e.target.value) || 60,
                    };
                    setSpeakingData({
                      ...speakingData,
                      questions: newQuestions,
                    });
                  }}
                  className="w-24 h-8"
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderWritingEditor = () => (
    <div className="space-y-4">
      <div className="grid gap-2">
        <Label>Topic</Label>
        <Input
          value={writingData.topic}
          onChange={(e) =>
            setWritingData({ ...writingData, topic: e.target.value })
          }
          placeholder="Enter the writing topic"
        />
      </div>
      <div className="grid gap-2">
        <Label>Writing Type (IELTS Format)</Label>
        <Select
          value={writingData.writingType}
          onValueChange={(value: any) =>
            setWritingData({ ...writingData, writingType: value })
          }
        >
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
      <div className="grid gap-2">
        <Label>Prompt</Label>
        <RichTextEditor
          content={writingData.prompt}
          onChange={(content) =>
            setWritingData({ ...writingData, prompt: content })
          }
          placeholder="Enter the writing prompt or question..."
          minHeight="120px"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Min Word Count</Label>
          <Input
            type="number"
            value={writingData.wordLimit?.min || 250}
            onChange={(e) =>
              setWritingData({
                ...writingData,
                wordLimit: {
                  ...writingData.wordLimit!,
                  min: parseInt(e.target.value) || 250,
                },
              })
            }
          />
        </div>
        <div className="grid gap-2">
          <Label>Max Word Count</Label>
          <Input
            type="number"
            value={writingData.wordLimit?.max || 300}
            onChange={(e) =>
              setWritingData({
                ...writingData,
                wordLimit: {
                  ...writingData.wordLimit!,
                  max: parseInt(e.target.value) || 300,
                },
              })
            }
          />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Switch
          checked={writingData.allowImageUpload}
          onCheckedChange={(checked) =>
            setWritingData({ ...writingData, allowImageUpload: checked })
          }
        />
        <Label>Allow image upload (for handwritten answers)</Label>
      </div>
    </div>
  );

  const renderGrammarEditor = () => (
    <div className="space-y-4">
      <div className="grid gap-2">
        <Label>Grammar Topic Title</Label>
        <Input
          value={grammarData.title}
          onChange={(e) =>
            setGrammarData({ ...grammarData, title: e.target.value })
          }
          placeholder="e.g., Present Perfect Tense"
        />
      </div>
      <div className="grid gap-2">
        <Label>Description & Rules</Label>
        <RichTextEditor
          content={grammarData.description}
          onChange={(content) =>
            setGrammarData({ ...grammarData, description: content })
          }
          placeholder="Enter grammar rules, explanations, and examples..."
          minHeight="180px"
        />
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Questions ({grammarData.questions.length})</Label>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => addQuestion("grammar")}
          >
            <Plus className="h-4 w-4 mr-1" /> Add Question
          </Button>
        </div>
        {grammarData.questions.map((q, idx) => (
          <QuestionEditor
            key={q.id}
            question={q}
            index={idx}
            onChange={(updated) => {
              const newQuestions = [...grammarData.questions];
              newQuestions[idx] = updated;
              setGrammarData({ ...grammarData, questions: newQuestions });
            }}
            onDelete={() => {
              setGrammarData({
                ...grammarData,
                questions: grammarData.questions.filter((_, i) => i !== idx),
              });
            }}
          />
        ))}
      </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className={cn("p-2 rounded-lg", config.color)}>
              {config.icon}
            </div>
            <div>
              <DialogTitle>Edit {config.label} Section</DialogTitle>
              <DialogDescription>
                Configure content and questions for this section.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <Tabs defaultValue="content" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="resources">
              Resources ({resources.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="content" className="space-y-4 mt-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-title">Section Title</Label>
              <Input
                id="edit-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div>section</div>
          </TabsContent>

          <TabsContent value="resources" className="space-y-4 mt-4">
            <div className="flex items-center justify-between">
              <Label>Attached Resources</Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setShowResourceInput(!showResourceInput)}
                  className="gap-1"
                >
                  <Link className="h-3.5 w-3.5" />
                  Add URL
                </Button>
                <label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="gap-1"
                    asChild
                  >
                    <span>
                      <Upload className="h-3.5 w-3.5" />
                      Upload
                    </span>
                  </Button>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*,audio/*,video/*,.pdf,.doc,.docx"
                    onChange={handleFileUpload}
                  />
                </label>
              </div>
            </div>

            {showResourceInput && (
              <Card className="bg-muted/50">
                <CardContent className="p-3 space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label htmlFor="resource-name" className="text-xs">
                        Name
                      </Label>
                      <Input
                        id="resource-name"
                        placeholder="Resource name"
                        value={newResourceName}
                        onChange={(e) => setNewResourceName(e.target.value)}
                        className="h-8 text-sm"
                      />
                    </div>
                    <div>
                      <Label htmlFor="resource-type" className="text-xs">
                        Type
                      </Label>
                      <select
                        id="resource-type"
                        value={newResourceType}
                        onChange={(e) =>
                          setNewResourceType(e.target.value as Resource["type"])
                        }
                        className="flex h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm ring-offset-background"
                      >
                        <option value="url">URL</option>
                        <option value="image">Image</option>
                        <option value="audio">Audio</option>
                        <option value="video">Video</option>
                        <option value="pdf">PDF</option>
                        <option value="document">Document</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="resource-url" className="text-xs">
                      URL
                    </Label>
                    <Input
                      id="resource-url"
                      placeholder="https://..."
                      value={newResourceUrl}
                      onChange={(e) => setNewResourceUrl(e.target.value)}
                      className="h-8 text-sm"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowResourceInput(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleAddResource}
                      disabled={
                        !newResourceUrl.trim() || !newResourceName.trim()
                      }
                    >
                      Add
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {resources.length > 0 ? (
              <div className="space-y-2">
                {resources.map((resource) => (
                  <div
                    key={resource.id}
                    className="flex items-center gap-3 p-2 rounded-lg border bg-card"
                  >
                    <div className="p-1.5 rounded bg-muted">
                      {resourceTypeIcons[resource.type]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {resource.name}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {resource.size || resource.url}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-destructive"
                      onClick={() => handleRemoveResource(resource.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4 border border-dashed rounded-lg">
                No resources attached. Add URLs or upload files.
              </p>
            )}
          </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Question Editor Component
interface QuestionEditorProps {
  question: SectionQuestion;
  index: number;
  onChange: (question: SectionQuestion) => void;
  onDelete: () => void;
}

function QuestionEditor({
  question,
  index,
  onChange,
  onDelete,
}: QuestionEditorProps) {
  return (
    <Card className="bg-muted/30">
      <CardContent className="p-3 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Question {index + 1}
          </span>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-6 w-6 text-destructive"
            onClick={onDelete}
          >
            <Trash2 className="h-3 w-3" />
          </Button>
        </div>

        <div className="grid gap-2">
          <Input
            value={question.question}
            onChange={(e) =>
              onChange({ ...question, question: e.target.value })
            }
            placeholder="Enter the question"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label className="text-xs">Question Type</Label>
            <Select
              value={question.type}
              onValueChange={(value: SectionQuestion["type"]) =>
                onChange({ ...question, type: value })
              }
            >
              <SelectTrigger className="h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {questionTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label className="text-xs">Points</Label>
            <Input
              type="number"
              value={question.points}
              onChange={(e) =>
                onChange({ ...question, points: parseInt(e.target.value) || 0 })
              }
              className="h-8"
            />
          </div>
        </div>

        {question.type === "multiple-choice" && (
          <div className="space-y-2">
            <Label className="text-xs">Options</Label>
            {(question.options || ["", "", "", ""]).map((opt, optIdx) => (
              <div key={optIdx} className="flex gap-2 items-center">
                <Input
                  value={opt}
                  onChange={(e) => {
                    const newOptions = [
                      ...(question.options || ["", "", "", ""]),
                    ];
                    newOptions[optIdx] = e.target.value;
                    onChange({ ...question, options: newOptions });
                  }}
                  placeholder={`Option ${optIdx + 1}`}
                  className="h-8 text-sm"
                />
                <input
                  type="radio"
                  name={`correct-${question.id}`}
                  checked={question.correctAnswer === opt && opt !== ""}
                  onChange={() => onChange({ ...question, correctAnswer: opt })}
                  className="h-4 w-4"
                />
              </div>
            ))}
            <p className="text-xs text-muted-foreground">
              Select the correct answer
            </p>
          </div>
        )}

        {question.type === "true-false" && (
          <div>
            <Label className="text-xs">Correct Answer</Label>
            <Select
              value={question.correctAnswer as string}
              onValueChange={(value) =>
                onChange({ ...question, correctAnswer: value })
              }
            >
              <SelectTrigger className="h-8">
                <SelectValue placeholder="Select answer" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="true">True</SelectItem>
                <SelectItem value="false">False</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {question.type === "fill-blank" && (
          <div>
            <Label className="text-xs">Correct Answer</Label>
            <Input
              value={question.correctAnswer as string}
              onChange={(e) =>
                onChange({ ...question, correctAnswer: e.target.value })
              }
              placeholder="Enter the correct answer"
              className="h-8"
            />
          </div>
        )}

        {question.type === "short-answer" && (
          <p className="text-xs text-muted-foreground">
            Short answer questions are graded manually
          </p>
        )}
      </CardContent>
    </Card>
  );
}
