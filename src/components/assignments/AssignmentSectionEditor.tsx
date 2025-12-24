import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Save,
  Trash2,
  Clock,
  Star,
  Plus,
  X,
  Mic,
  Play,
  FileText,
  Image,
  HelpCircle,
} from "lucide-react";
import { AudioUploader } from "./AudioUploader";
import type { AssignmentSection, SectionQuestion, WritingSectionData } from "@/pages/Assignments";

interface AssignmentSectionEditorProps {
  section: AssignmentSection;
  onBack: () => void;
  onUpdate: (section: AssignmentSection) => void;
  onDelete: (sectionId: string) => void;
}

const writingTypes = [
  { value: "agree-disagree", label: "Agree/Disagree" },
  { value: "advantages-disadvantages", label: "Advantages & Disadvantages" },
  { value: "problem-solution", label: "Problem & Solution" },
  { value: "discussion", label: "Discussion (Both Views)" },
  { value: "two-part", label: "Two-Part Question" },
  { value: "free", label: "Free Writing" },
];

const questionTypes = [
  { value: "multiple-choice", label: "Multiple Choice" },
  { value: "true-false", label: "True/False" },
  { value: "fill-blank", label: "Fill in the Blank" },
  { value: "short-answer", label: "Short Answer" },
  { value: "matching", label: "Matching" },
];

export function AssignmentSectionEditor({
  section,
  onBack,
  onUpdate,
  onDelete,
}: AssignmentSectionEditorProps) {
  const [editedSection, setEditedSection] = useState(section);

  const handleSave = () => {
    onUpdate(editedSection);
  };

  const getSectionTypeIcon = (type: AssignmentSection["type"]) => {
    switch (type) {
      case "reading":
        return "📖";
      case "listening":
        return "🎧";
      case "speaking":
        return "🎤";
      case "grammar":
        return "📝";
      case "writing":
        return "✍️";
      default:
        return "📄";
    }
  };

  const getSectionTypeColor = (type: AssignmentSection["type"]) => {
    switch (type) {
      case "reading":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20";
      case "listening":
        return "bg-purple-500/10 text-purple-600 border-purple-500/20";
      case "speaking":
        return "bg-orange-500/10 text-orange-600 border-orange-500/20";
      case "grammar":
        return "bg-green-500/10 text-green-600 border-green-500/20";
      case "writing":
        return "bg-teal-500/10 text-teal-600 border-teal-500/20";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const addQuestion = (questions: SectionQuestion[], setQuestions: (q: SectionQuestion[]) => void) => {
    const newQuestion: SectionQuestion = {
      id: Date.now().toString(),
      question: "",
      type: "multiple-choice",
      options: ["", "", "", ""],
      points: 5,
    };
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestion = (
    questions: SectionQuestion[],
    setQuestions: (q: SectionQuestion[]) => void,
    id: string,
    updates: Partial<SectionQuestion>
  ) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, ...updates } : q)));
  };

  const removeQuestion = (questions: SectionQuestion[], setQuestions: (q: SectionQuestion[]) => void, id: string) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  const renderQuestionEditor = (question: SectionQuestion, questions: SectionQuestion[], setQuestions: (q: SectionQuestion[]) => void) => (
    <Card key={question.id} className="bg-muted/30">
      <CardContent className="p-4 space-y-4">
        <div className="space-y-4">
          <div className="flex gap-2 items-center">
            <Select
              value={question.type}
              onValueChange={(v) => updateQuestion(questions, setQuestions, question.id, { type: v as SectionQuestion["type"] })}
            >
              <SelectTrigger className="w-40">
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
            <Input
              type="number"
              className="w-20"
              value={question.points}
              onChange={(e) => updateQuestion(questions, setQuestions, question.id, { points: parseInt(e.target.value) || 0 })}
              placeholder="Pts"
            />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeQuestion(questions, setQuestions, question.id)}
              className="text-destructive ml-auto"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <Input
            value={question.question}
            onChange={(e) => updateQuestion(questions, setQuestions, question.id, { question: e.target.value })}
            placeholder="Enter question..."
            className="w-full"
          />

          {question.type === "multiple-choice" && (
            <div className="grid gap-2 grid-cols-1">
              {(question.options || []).map((opt, idx) => (
                <div key={idx} className="flex gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-muted text-sm font-medium shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <Input
                    value={opt}
                    onChange={(e) => {
                      const newOptions = [...(question.options || [])];
                      newOptions[idx] = e.target.value;
                      updateQuestion(questions, setQuestions, question.id, { options: newOptions });
                    }}
                    placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                    className="w-full"
                  />
                </div>
              ))}
            </div>
          )}

          {question.type === "fill-blank" && (
            <p className="text-xs text-muted-foreground">
              Use ___ in the question to indicate where the blank should be
            </p>
          )}

          <div className="space-y-2">
            <Label className="text-xs">Correct Answer:</Label>
            <Input
              value={Array.isArray(question.correctAnswer) ? question.correctAnswer.join(", ") : question.correctAnswer || ""}
              onChange={(e) => updateQuestion(questions, setQuestions, question.id, { correctAnswer: e.target.value })}
              placeholder="Enter correct answer"
              className="w-full"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );

  const renderListeningEditor = () => {
    const data = editedSection.listeningData || { questions: [] };
    const setData = (updates: Partial<typeof data>) => {
      setEditedSection({
        ...editedSection,
        listeningData: { ...data, ...updates },
      });
    };

    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="h-5 w-5" />
              Audio Content
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <AudioUploader
              audioUrl={data.audioUrl}
              audioFileName={data.audioFileName}
              onAudioChange={(file, url, fileName) => {
                setData({
                  audioUrl: url || undefined,
                  audioFileName: fileName || undefined,
                });
              }}
            />

            <div className="space-y-2">
              <Label>Transcript</Label>
              <Textarea
                value={data.transcript || ""}
                onChange={(e) => setData({ transcript: e.target.value })}
                placeholder="Enter the audio transcript..."
                rows={6}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Questions ({data.questions?.length || 0})
            </CardTitle>
            <Button
              size="sm"
              onClick={() => addQuestion(data.questions || [], (q) => setData({ questions: q }))}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Question
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {(data.questions || []).map((q) =>
              renderQuestionEditor(q, data.questions || [], (questions) => setData({ questions }))
            )}
            {(!data.questions || data.questions.length === 0) && (
              <p className="text-center text-sm text-muted-foreground py-6">
                No questions added yet. Click "Add Question" to start.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderSpeakingEditor = () => {
    const data = editedSection.speakingData || { topic: "", description: "", questions: [] };
    const setData = (updates: Partial<typeof data>) => {
      setEditedSection({
        ...editedSection,
        speakingData: { ...data, ...updates },
      });
    };

    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mic className="h-5 w-5" />
              Speaking Topic
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Topic</Label>
              <Input
                value={data.topic}
                onChange={(e) => setData({ topic: e.target.value })}
                placeholder="e.g., Describe a memorable experience"
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={data.description}
                onChange={(e) => setData({ description: e.target.value })}
                placeholder="Provide context and guidance for the speaking task..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Speaking Questions ({data.questions?.length || 0})
            </CardTitle>
            <Button
              size="sm"
              onClick={() => {
                const newQ = {
                  id: Date.now().toString(),
                  question: "",
                  maxRecordingTime: 60,
                  points: 10,
                };
                setData({ questions: [...(data.questions || []), newQ] });
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Question
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {(data.questions || []).map((q, idx) => (
              <Card key={q.id} className="bg-muted/30">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                      {idx + 1}
                    </span>
                    <div className="flex-1 space-y-3">
                      <Input
                        value={q.question}
                        onChange={(e) => {
                          const updated = data.questions.map((item) =>
                            item.id === q.id ? { ...item, question: e.target.value } : item
                          );
                          setData({ questions: updated });
                        }}
                        placeholder="Enter speaking prompt..."
                      />
                      <div className="flex gap-4">
                        <div className="flex items-center gap-2">
                          <Label className="text-xs">Max Recording Time (sec):</Label>
                          <Input
                            type="number"
                            className="w-20"
                            value={q.maxRecordingTime || 60}
                            onChange={(e) => {
                              const updated = data.questions.map((item) =>
                                item.id === q.id ? { ...item, maxRecordingTime: parseInt(e.target.value) || 60 } : item
                              );
                              setData({ questions: updated });
                            }}
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <Label className="text-xs">Points:</Label>
                          <Input
                            type="number"
                            className="w-20"
                            value={q.points}
                            onChange={(e) => {
                              const updated = data.questions.map((item) =>
                                item.id === q.id ? { ...item, points: parseInt(e.target.value) || 0 } : item
                              );
                              setData({ questions: updated });
                            }}
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setData({ questions: data.questions.filter((item) => item.id !== q.id) });
                          }}
                          className="text-destructive ml-auto"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            {(!data.questions || data.questions.length === 0) && (
              <p className="text-center text-sm text-muted-foreground py-6">
                No speaking questions added yet. Students will record audio responses.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderWritingEditor = () => {
    const data = editedSection.writingData || {
      topic: "",
      writingType: "agree-disagree" as WritingSectionData["writingType"],
      prompt: "",
      wordLimit: { min: 250, max: 300 },
      allowImageUpload: true,
    };
    const setData = (updates: Partial<typeof data>) => {
      setEditedSection({
        ...editedSection,
        writingData: { ...data, ...updates },
      });
    };

    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Writing Task (IELTS Format)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Topic</Label>
            <Input
              value={data.topic}
              onChange={(e) => setData({ topic: e.target.value })}
              placeholder="e.g., Technology and Society"
            />
          </div>

          <div className="space-y-2">
            <Label>Essay Type</Label>
            <Select
              value={data.writingType}
              onValueChange={(v) => setData({ writingType: v as WritingSectionData["writingType"] })}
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

          <div className="space-y-2">
            <Label>Prompt</Label>
            <Textarea
              value={data.prompt}
              onChange={(e) => setData({ prompt: e.target.value })}
              placeholder="Enter the essay prompt that students will respond to..."
              rows={4}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Minimum Words</Label>
              <Input
                type="number"
                value={data.wordLimit?.min || 250}
                onChange={(e) =>
                  setData({ wordLimit: { ...data.wordLimit!, min: parseInt(e.target.value) || 250 } })
                }
              />
            </div>
            <div className="space-y-2">
              <Label>Maximum Words</Label>
              <Input
                type="number"
                value={data.wordLimit?.max || 300}
                onChange={(e) =>
                  setData({ wordLimit: { ...data.wordLimit!, max: parseInt(e.target.value) || 300 } })
                }
              />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <Image className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="font-medium text-foreground">Allow Handwritten Photo Upload</p>
                <p className="text-sm text-muted-foreground">Students can upload photos of handwritten essays</p>
              </div>
            </div>
            <Switch
              checked={data.allowImageUpload}
              onCheckedChange={(checked) => setData({ allowImageUpload: checked })}
            />
          </div>
        </CardContent>
      </Card>
    );
  };

  const renderReadingEditor = () => {
    const data = editedSection.readingData || { passageTitle: "", passageText: "", questions: [] };
    const setData = (updates: Partial<typeof data>) => {
      setEditedSection({
        ...editedSection,
        readingData: { ...data, ...updates },
      });
    };

    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Reading Passage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Passage Title</Label>
              <Input
                value={data.passageTitle}
                onChange={(e) => setData({ passageTitle: e.target.value })}
                placeholder="e.g., The Future of Renewable Energy"
              />
            </div>
            <div className="space-y-2">
              <Label>Passage Text</Label>
              <Textarea
                value={data.passageText}
                onChange={(e) => setData({ passageText: e.target.value })}
                placeholder="Enter the reading passage..."
                rows={10}
                className="font-serif"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Comprehension Questions ({data.questions?.length || 0})
            </CardTitle>
            <Button
              size="sm"
              onClick={() => addQuestion(data.questions || [], (q) => setData({ questions: q }))}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Question
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {(data.questions || []).map((q) =>
              renderQuestionEditor(q, data.questions || [], (questions) => setData({ questions }))
            )}
            {(!data.questions || data.questions.length === 0) && (
              <p className="text-center text-sm text-muted-foreground py-6">
                No questions added yet. Click "Add Question" to start.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderGrammarEditor = () => {
    const data = editedSection.grammarData || { description: "", questions: [] };
    const setData = (updates: Partial<typeof data>) => {
      setEditedSection({
        ...editedSection,
        grammarData: { ...data, ...updates },
      });
    };

    return (
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Grammar Section
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={data.description}
                onChange={(e) => setData({ description: e.target.value })}
                placeholder="Describe what grammar concepts this section covers..."
                rows={3}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5" />
              Grammar Questions ({data.questions?.length || 0})
            </CardTitle>
            <Button
              size="sm"
              onClick={() => addQuestion(data.questions || [], (q) => setData({ questions: q }))}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Question
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {(data.questions || []).map((q) =>
              renderQuestionEditor(q, data.questions || [], (questions) => setData({ questions }))
            )}
            {(!data.questions || data.questions.length === 0) && (
              <p className="text-center text-sm text-muted-foreground py-6">
                No questions added yet. Click "Add Question" to start.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderTypeSpecificEditor = () => {
    switch (section.type) {
      case "listening":
        return renderListeningEditor();
      case "speaking":
        return renderSpeakingEditor();
      case "writing":
        return renderWritingEditor();
      case "reading":
        return renderReadingEditor();
      case "grammar":
        return renderGrammarEditor();
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div className="flex items-center gap-3">
            <span className="text-2xl">{getSectionTypeIcon(section.type)}</span>
            <div>
              <h1 className="text-xl font-bold text-foreground">{section.title}</h1>
              <Badge variant="outline" className={getSectionTypeColor(section.type)}>
                {section.type}
              </Badge>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="destructive" onClick={() => onDelete(section.id)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={editedSection.title}
                  onChange={(e) =>
                    setEditedSection({ ...editedSection, title: e.target.value })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="instructions">Instructions</Label>
                <Textarea
                  id="instructions"
                  value={editedSection.instructions}
                  onChange={(e) =>
                    setEditedSection({ ...editedSection, instructions: e.target.value })
                  }
                  placeholder="Instructions for students..."
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {renderTypeSpecificEditor()}
        </div>

        {/* Settings */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="points" className="flex items-center gap-2">
                  <Star className="h-4 w-4" />
                  Points
                </Label>
                <Input
                  id="points"
                  type="number"
                  min="0"
                  value={editedSection.points}
                  onChange={(e) =>
                    setEditedSection({
                      ...editedSection,
                      points: parseInt(e.target.value) || 0,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="timeLimit" className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Time Limit (minutes)
                </Label>
                <Input
                  id="timeLimit"
                  type="number"
                  min="0"
                  value={editedSection.timeLimit || ""}
                  onChange={(e) =>
                    setEditedSection({
                      ...editedSection,
                      timeLimit: e.target.value ? parseInt(e.target.value) : undefined,
                    })
                  }
                  placeholder="No limit"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}