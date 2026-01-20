import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Plus,
  Search,
  ClipboardList,
  FolderOpen,
  Calendar,
  Users,
  Clock,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  BookOpen,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CreateAssignmentDialog } from "@/components/assignments/ui/CreateAssignmentDialog";
import { AssignmentDetail } from "@/components/assignments/AssignmentDetail";

// Question types for sections
export interface SectionQuestion {
  id: string;
  question: string;
  type: "multiple-choice" | "true-false" | "fill-blank" | "short-answer" | "matching";
  options?: string[];
  correctAnswer?: string | string[];
  points: number;
}

// Listening Section - Audio with player, transcript, and questions
export interface ListeningSectionData {
  audioUrl?: string;
  audioFileName?: string;
  transcript?: string;
  questions: SectionQuestion[];
}

// Speaking Section - Topic, description, questions with audio recording
export interface SpeakingSectionData {
  topic: string;
  description: string;
  questions: {
    id: string;
    question: string;
    maxRecordingTime?: number; // seconds
    points: number;
  }[];
}

// Writing Section - IELTS format (agree/disagree, essay types)
export interface WritingSectionData {
  topic: string;
  writingType: "agree-disagree" | "advantages-disadvantages" | "problem-solution" | "discussion" | "two-part" | "free";
  prompt: string;
  wordLimit?: { min: number; max: number };
  allowImageUpload: boolean;
}

// Reading Section - Passage with related questions
export interface ReadingSectionData {
  passageTitle: string;
  passageText: string;
  questions: SectionQuestion[];
}

// Grammar Section - Title, description, and grammar questions
export interface GrammarSectionData {
  description: string;
  questions: SectionQuestion[];
}

export interface AssignmentSection {
  id: string;
  type: "reading" | "listening" | "speaking" | "grammar" | "writing";
  title: string;
  instructions: string;
  points: number;
  timeLimit?: number; // in minutes
  // Type-specific data
  listeningData?: ListeningSectionData;
  speakingData?: SpeakingSectionData;
  writingData?: WritingSectionData;
  readingData?: ReadingSectionData;
  grammarData?: GrammarSectionData;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  methodId: string;
  methodTitle: string;
  unitId?: string;
  unitTitle?: string;
  sections: AssignmentSection[];
  dueDate: string;
  assignedStudents: number;
  completedStudents: number;
  status: "draft" | "active" | "closed";
  createdAt: string;
}

// Mock data
const mockAssignments: Assignment[] = [
  {
    id: "1",
    title: "IELTS Listening Practice Test",
    description: "Complete listening comprehension exercises based on IELTS format",
    methodId: "2",
    methodTitle: "IELTS Preparation Course",
    unitId: "u3",
    unitTitle: "Listening Strategies",
    sections: [
      {
        id: "as1",
        type: "listening",
        title: "Conversation Analysis",
        instructions: "Listen to the audio and answer the questions below",
        points: 30,
        timeLimit: 15,
        listeningData: {
          audioUrl: "",
          transcript: "Sample conversation transcript...",
          questions: [
            { id: "q1", question: "What is the main topic?", type: "multiple-choice", options: ["Weather", "Business", "Travel", "Education"], correctAnswer: "Travel", points: 5 },
            { id: "q2", question: "The speaker mentions going to Paris.", type: "true-false", correctAnswer: "true", points: 5 },
          ],
        },
      },
    ],
    dueDate: "2024-02-28",
    assignedStudents: 24,
    completedStudents: 18,
    status: "active",
    createdAt: "2024-02-15",
  },
  {
    id: "2",
    title: "IELTS Reading Practice Test",
    description: "Complete reading comprehension exercises based on IELTS format",
    methodId: "2",
    methodTitle: "IELTS Preparation Course",
    unitId: "u3",
    unitTitle: "Reading Strategies",
    sections: [
      {
        id: "as4",
        type: "reading",
        title: "Passage 1: Academic Text",
        instructions: "Read the passage and answer the questions",
        points: 40,
        timeLimit: 20,
        readingData: {
          passageTitle: "Climate Change and Global Policy",
          passageText: "Academic passage about climate change...",
          questions: [
            { id: "q1", question: "What is the main argument?", type: "short-answer", points: 10 },
            { id: "q2", question: "Select all correct statements.", type: "multiple-choice", options: ["A", "B", "C", "D"], correctAnswer: ["A", "C"], points: 10 },
          ],
        },
      },
    ],
    dueDate: "2024-03-05",
    assignedStudents: 15,
    completedStudents: 5,
    status: "active",
    createdAt: "2024-02-20",
  },
  {
    id: "3",
    title: "Speaking Assessment",
    description: "Record responses to speaking prompts",
    methodId: "1",
    methodTitle: "Business English Fundamentals",
    unitId: "u2",
    unitTitle: "Presentations & Meetings",
    sections: [
      {
        id: "as6",
        type: "speaking",
        title: "Presentation Recording",
        instructions: "Record yourself answering each question clearly",
        points: 50,
        timeLimit: 10,
        speakingData: {
          topic: "Describe a challenging situation at work",
          description: "Speak about a time when you faced a challenge and how you overcame it.",
          questions: [
            { id: "q1", question: "What was the situation?", maxRecordingTime: 60, points: 15 },
            { id: "q2", question: "How did you handle it?", maxRecordingTime: 90, points: 20 },
            { id: "q3", question: "What did you learn?", maxRecordingTime: 60, points: 15 },
          ],
        },
      },
    ],
    dueDate: "2024-02-20",
    assignedStudents: 24,
    completedStudents: 24,
    status: "closed",
    createdAt: "2024-02-01",
  },
  {
    id: "4",
    title: "IELTS Writing Task 2",
    description: "Practice writing essays in IELTS format",
    methodId: "2",
    methodTitle: "IELTS Preparation Course",
    sections: [
      {
        id: "as7",
        type: "writing",
        title: "Agree/Disagree Essay",
        instructions: "Write an essay responding to the prompt below",
        points: 40,
        timeLimit: 40,
        writingData: {
          topic: "Technology and Education",
          writingType: "agree-disagree",
          prompt: "Some people believe that technology has made education less personal. To what extent do you agree or disagree?",
          wordLimit: { min: 250, max: 300 },
          allowImageUpload: true,
        },
      },
    ],
    dueDate: "2024-03-10",
    assignedStudents: 20,
    completedStudents: 8,
    status: "active",
    createdAt: "2024-02-25",
  },
  {
    id: "5",
    title: "Grammar Review",
    description: "Test your understanding of tenses and conditionals",
    methodId: "1",
    methodTitle: "Business English Fundamentals",
    sections: [
      {
        id: "as8",
        type: "grammar",
        title: "Conditional Sentences",
        instructions: "Complete the grammar exercises below",
        points: 30,
        grammarData: {
          description: "This section tests your knowledge of first, second, and third conditionals.",
          questions: [
            { id: "q1", question: "If I ___ (know) the answer, I would tell you.", type: "fill-blank", correctAnswer: "knew", points: 5 },
            { id: "q2", question: "Which sentence is correct?", type: "multiple-choice", options: ["If I will go...", "If I go...", "If I going..."], correctAnswer: "If I go...", points: 5 },
          ],
        },
      },
    ],
    dueDate: "2024-03-01",
    assignedStudents: 30,
    completedStudents: 25,
    status: "active",
    createdAt: "2024-02-18",
  },
];

// Mock methods for linking
export const mockMethods = [
  {
    id: "1",
    title: "Business English Fundamentals",
    units: [
      { id: "u1", title: "Introduction to Business Writing" },
      { id: "u2", title: "Presentations & Meetings" },
    ],
  },
  {
    id: "2",
    title: "IELTS Preparation Course",
    units: [{ id: "u3", title: "Reading Strategies" }],
  },
  {
    id: "3",
    title: "Conversational English",
    units: [],
  },
];

export default function Assignments() {
  const [assignments, setAssignments] = useState<Assignment[]>(mockAssignments);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "draft" | "active" | "closed">("all");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);

  const filteredAssignments = assignments.filter((assignment) => {
    const matchesSearch =
      assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assignment.methodTitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || assignment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateAssignment = (newAssignment: Omit<Assignment, "id" | "sections" | "createdAt" | "completedStudents">) => {
    const assignment: Assignment = {
      ...newAssignment,
      id: Date.now().toString(),
      sections: [],
      completedStudents: 0,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setAssignments([assignment, ...assignments]);
    setIsCreateOpen(false);
  };

  const handleUpdateAssignment = (updatedAssignment: Assignment) => {
    setAssignments(assignments.map((a) => (a.id === updatedAssignment.id ? updatedAssignment : a)));
    setSelectedAssignment(updatedAssignment);
  };

  const handleDeleteAssignment = (id: string) => {
    setAssignments(assignments.filter((a) => a.id !== id));
    setSelectedAssignment(null);
  };

  const getStatusColor = (status: Assignment["status"]) => {
    switch (status) {
      case "active":
        return "bg-success/10 text-success border-success/20";
      case "draft":
        return "bg-warning/10 text-warning border-warning/20";
      case "closed":
        return "bg-muted text-muted-foreground border-muted";
      default:
        return "bg-muted text-muted-foreground";
    }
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

  if (selectedAssignment) {
    return (
      <DashboardLayout>
        <AssignmentDetail
          assignment={selectedAssignment}
          onBack={() => setSelectedAssignment(null)}
          onUpdate={handleUpdateAssignment}
          onDelete={handleDeleteAssignment}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-4 md:space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Assignments</h1>
            <p className="text-muted-foreground">Create and manage student assignments linked to lessons</p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            New Assignment
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search assignments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            {(["all", "active", "draft", "closed"] as const).map((status) => (
              <Button
                key={status}
                variant={statusFilter === status ? "default" : "outline"}
                size="sm"
                onClick={() => setStatusFilter(status)}
                className="capitalize"
              >
                {status}
              </Button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card className="bg-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-primary/10 p-3">
                  <ClipboardList className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{assignments.length}</p>
                  <p className="text-sm text-muted-foreground">Total Assignments</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-success/10 p-3">
                  <Users className="h-6 w-6 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {assignments.filter((a) => a.status === "active").length}
                  </p>
                  <p className="text-sm text-muted-foreground">Active Assignments</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="rounded-lg bg-info/10 p-3">
                  <BookOpen className="h-6 w-6 text-info" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {assignments.reduce((acc, a) => acc + a.sections.length, 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Sections</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Assignments List */}
        {filteredAssignments.length > 0 ? (
          <div className="grid gap-4">
            {filteredAssignments.map((assignment, index) => (
              <Card
                key={assignment.id}
                className="cursor-pointer bg-card transition-all hover:shadow-card-hover animate-fadeIn"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedAssignment(assignment)}
              >
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-primary/10 p-2">
                          <ClipboardList className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold text-foreground">{assignment.title}</h3>
                            <Badge className={getStatusColor(assignment.status)}>
                              {assignment.status}
                            </Badge>
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                            {assignment.description}
                          </p>
                          <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                            <BookOpen className="h-3 w-3" />
                            <span>{assignment.methodTitle}</span>
                            {assignment.unitTitle && (
                              <>
                                <span>•</span>
                                <span>{assignment.unitTitle}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                      {/* Sections Preview */}
                      <div className="flex items-center gap-1">
                        {assignment.sections.slice(0, 4).map((section) => (
                          <span key={section.id} className="text-lg" title={section.type}>
                            {getSectionTypeIcon(section.type)}
                          </span>
                        ))}
                        {assignment.sections.length > 4 && (
                          <span className="text-xs text-muted-foreground">
                            +{assignment.sections.length - 4}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{assignment.dueDate}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          <span>
                            {assignment.completedStudents}/{assignment.assignedStudents}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>
                            {assignment.sections.reduce((acc, s) => acc + (s.timeLimit || 0), 0)} min
                          </span>
                        </div>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setSelectedAssignment(assignment); }}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setSelectedAssignment(assignment); }}>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={(e) => { e.stopPropagation(); handleDeleteAssignment(assignment.id); }}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
            <div className="rounded-full bg-muted p-4">
              <FolderOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-foreground">No assignments found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {searchQuery ? "Try a different search term" : "Create your first assignment to get started"}
            </p>
            {!searchQuery && (
              <Button onClick={() => setIsCreateOpen(true)} className="mt-4 gap-2">
                <Plus className="h-4 w-4" />
                Create Assignment
              </Button>
            )}
          </div>
        )}
      </div>

      <CreateAssignmentDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onCreate={handleCreateAssignment}
        methods={mockMethods}
      />
    </DashboardLayout>
  );
}
