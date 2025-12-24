import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, BookOpen, FolderOpen } from "lucide-react";
import { MethodCard } from "@/components/lessons/MethodCard";
import { CreateMethodDialog } from "@/components/lessons/CreateMethodDialog";
import { MethodDetail } from "@/components/lessons/MethodDetail";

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
  passageText: string; // Rich text content
  questions: SectionQuestion[];
}

// Grammar Section - Title, description, and grammar questions
export interface GrammarSectionData {
  title: string;
  description: string; // Rich text content
  questions: SectionQuestion[];
}

export interface Section {
  id: string;
  type: "reading" | "listening" | "speaking" | "grammar" | "writing";
  title: string;
  content: string; // Rich text content
  resources: Resource[];
  // Type-specific data
  listeningData?: ListeningSectionData;
  speakingData?: SpeakingSectionData;
  writingData?: WritingSectionData;
  readingData?: ReadingSectionData;
  grammarData?: GrammarSectionData;
}

export interface Resource {
  id: string;
  type: "pdf" | "image" | "audio" | "video" | "url" | "document";
  name: string;
  url: string;
  size?: string;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  sections: Section[];
  order: number;
}

export interface Method {
  id: string;
  title: string;
  description: string;
  coverImage?: string;
  units: Unit[];
  createdAt: string;
  updatedAt: string;
  status: "draft" | "published";
}

// Mock data
const mockMethods: Method[] = [
  {
    id: "1",
    title: "Business English Fundamentals",
    description: "A comprehensive course covering essential business communication skills",
    units: [
      {
        id: "u1",
        title: "Introduction to Business Writing",
        description: "Learn the basics of professional email and report writing",
        order: 1,
        sections: [
          { 
            id: "s1", 
            type: "reading", 
            title: "Email Etiquette", 
            content: "", 
            resources: [],
            readingData: {
              passageTitle: "Professional Email Communication",
              passageText: "<p>Professional email writing is an essential skill in modern business. A well-crafted email can make a positive impression and convey your message clearly.</p><p><strong>Key elements include:</strong></p><ul><li>Clear subject lines</li><li>Professional greetings</li><li>Concise body text</li><li>Appropriate sign-offs</li></ul>",
              questions: [
                { id: "q1", question: "What is the main purpose of a clear subject line?", type: "multiple-choice", options: ["To look professional", "To help recipients prioritize emails", "To meet company policy", "To avoid spam filters"], correctAnswer: "To help recipients prioritize emails", points: 5 },
                { id: "q2", question: "Professional emails should be concise.", type: "true-false", correctAnswer: "true", points: 3 },
              ]
            }
          },
          { 
            id: "s2", 
            type: "writing", 
            title: "Business Writing Practice", 
            content: "", 
            resources: [],
            writingData: {
              topic: "Remote Work Policies",
              writingType: "agree-disagree",
              prompt: "Some companies believe that employees should work from the office full-time, while others support remote work arrangements. To what extent do you agree or disagree that remote work improves productivity?",
              wordLimit: { min: 250, max: 300 },
              allowImageUpload: true
            }
          },
          { 
            id: "s3", 
            type: "grammar", 
            title: "Formal Tenses in Business", 
            content: "", 
            resources: [],
            grammarData: {
              title: "Using Tenses in Business Communication",
              description: "<p>Understanding when to use different tenses is crucial for clear business communication.</p><p><strong>Present Simple:</strong> For facts and regular activities</p><p><strong>Present Perfect:</strong> For recent actions with current relevance</p><p><strong>Future forms:</strong> For plans and arrangements</p>",
              questions: [
                { id: "q1", question: "We _____ (schedule) a meeting for next Monday.", type: "fill-blank", correctAnswer: "have scheduled", points: 5 },
                { id: "q2", question: "Which tense is best for describing company policies?", type: "multiple-choice", options: ["Past Simple", "Present Simple", "Future Perfect", "Past Continuous"], correctAnswer: "Present Simple", points: 5 },
              ]
            }
          },
        ],
      },
      {
        id: "u2",
        title: "Presentations & Meetings",
        description: "Master the art of presenting and participating in meetings",
        order: 2,
        sections: [
          { 
            id: "s4", 
            type: "speaking", 
            title: "Presentation Skills", 
            content: "", 
            resources: [],
            speakingData: {
              topic: "Delivering a Business Presentation",
              description: "Practice presenting a brief overview of a new product or service to potential clients. Focus on clear articulation, confident tone, and engaging delivery.",
              questions: [
                { id: "q1", question: "Introduce yourself and your role in the company.", maxRecordingTime: 60 },
                { id: "q2", question: "Describe the main features of your product or service.", maxRecordingTime: 120 },
                { id: "q3", question: "Explain the benefits for potential customers.", maxRecordingTime: 90 },
              ]
            }
          },
          { 
            id: "s5", 
            type: "listening", 
            title: "Meeting Comprehension", 
            content: "", 
            resources: [],
            listeningData: {
              audioUrl: "",
              audioFileName: "business_meeting_sample.mp3",
              transcript: "Good morning everyone. Thank you for joining this quarterly review meeting. Today we'll discuss our Q3 performance and outline our goals for Q4. As you can see from the slides, our revenue increased by 15% compared to last quarter...",
              questions: [
                { id: "q1", question: "What type of meeting is being held?", type: "multiple-choice", options: ["Weekly standup", "Quarterly review", "Project kickoff", "Training session"], correctAnswer: "Quarterly review", points: 5 },
                { id: "q2", question: "Revenue increased by 15% compared to last quarter.", type: "true-false", correctAnswer: "true", points: 3 },
                { id: "q3", question: "What will be discussed according to the speaker?", type: "short-answer", points: 5 },
              ]
            }
          },
        ],
      },
    ],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
    status: "published",
  },
  {
    id: "2",
    title: "IELTS Preparation Course",
    description: "Complete preparation for IELTS Academic examination",
    units: [
      {
        id: "u3",
        title: "Reading Strategies",
        description: "Techniques for IELTS reading section",
        order: 1,
        sections: [
          { 
            id: "s6", 
            type: "reading", 
            title: "Skimming & Scanning", 
            content: "", 
            resources: [],
            readingData: {
              passageTitle: "Reading Techniques for Academic Texts",
              passageText: "<p><strong>Skimming</strong> is a reading technique used to get the main idea of a text quickly. It involves reading the title, headings, first and last sentences of paragraphs.</p><p><strong>Scanning</strong> is used to find specific information in a text. It involves moving your eyes quickly over the text to locate keywords or phrases.</p>",
              questions: [
                { id: "q1", question: "What is skimming primarily used for?", type: "multiple-choice", options: ["Finding specific dates", "Understanding the main idea", "Memorizing details", "Checking spelling"], correctAnswer: "Understanding the main idea", points: 5 },
              ]
            }
          },
        ],
      },
    ],
    createdAt: "2024-02-01",
    updatedAt: "2024-02-10",
    status: "draft",
  },
  {
    id: "3",
    title: "Conversational English",
    description: "Improve everyday speaking and listening skills",
    units: [],
    createdAt: "2024-02-15",
    updatedAt: "2024-02-15",
    status: "draft",
  },
];

export default function Lessons() {
  const [methods, setMethods] = useState<Method[]>(mockMethods);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<Method | null>(null);

  const filteredMethods = methods.filter(
    (method) =>
      method.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      method.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateMethod = (newMethod: Omit<Method, "id" | "units" | "createdAt" | "updatedAt">) => {
    const method: Method = {
      ...newMethod,
      id: Date.now().toString(),
      units: [],
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    };
    setMethods([method, ...methods]);
    setIsCreateOpen(false);
  };

  const handleUpdateMethod = (updatedMethod: Method) => {
    setMethods(methods.map((m) => (m.id === updatedMethod.id ? updatedMethod : m)));
    setSelectedMethod(updatedMethod);
  };

  const handleDeleteMethod = (id: string) => {
    setMethods(methods.filter((m) => m.id !== id));
    setSelectedMethod(null);
  };

  if (selectedMethod) {
    return (
      <DashboardLayout>
        <MethodDetail
          method={selectedMethod}
          onBack={() => setSelectedMethod(null)}
          onUpdate={handleUpdateMethod}
          onDelete={handleDeleteMethod}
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
            <h1 className="text-2xl font-bold text-foreground">Teaching Methods</h1>
            <p className="text-muted-foreground">Create and manage your teaching materials</p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            New Method
          </Button>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search methods..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Methods Grid */}
        {filteredMethods.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMethods.map((method, index) => (
              <MethodCard
                key={method.id}
                method={method}
                onClick={() => setSelectedMethod(method)}
                style={{ animationDelay: `${index * 50}ms` }}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
            <div className="rounded-full bg-muted p-4">
              <FolderOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-foreground">No methods found</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {searchQuery ? "Try a different search term" : "Create your first teaching method to get started"}
            </p>
            {!searchQuery && (
              <Button onClick={() => setIsCreateOpen(true)} className="mt-4 gap-2">
                <Plus className="h-4 w-4" />
                Create Method
              </Button>
            )}
          </div>
        )}
      </div>

      <CreateMethodDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onCreate={handleCreateMethod}
      />
    </DashboardLayout>
  );
}
