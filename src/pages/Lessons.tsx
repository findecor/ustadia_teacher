import { useState, useEffect, useCallback } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, BookOpen, FolderOpen } from "lucide-react";
import { MethodCard } from "@/components/lessons/MethodCard";
import { CreateMethodDialog } from "@/components/lessons/CreateMethodDialog";
import { EditMethodDialog } from "@/components/lessons/EditMethodDialog";
import { MethodDetail } from "@/components/lessons/MethodDetail";
import { toast } from "@/components/ui/sonner";
import {
  getLessons,
  createLesson,
  updateLesson,
  deleteLesson,
} from "@/lib/methods";
import type {
  CreateLessonData,
  UpdateLessonData,
  Lesson as LessonResponse,
} from "@/lib/methods";
import { useLanguage } from "@/lib/LanguageProvider";
import { set } from "react-hook-form";
import { log } from "node:console";

// Question types for sections
export interface SectionQuestion {
  id: string;
  question: string;
  type:
    | "multiple-choice"
    | "true-false"
    | "fill-blank"
    | "short-answer"
    | "matching";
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
  writingType:
    | "agree-disagree"
    | "advantages-disadvantages"
    | "problem-solution"
    | "discussion"
    | "two-part"
    | "free";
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

export interface Unit {
  id: string;
  title: string;
  description: string;
  sections: Section[];
  order: number;
}

export interface Section {
  id: string;
  type: "reading" | "listening" | "speaking" | "grammar" | "writing";
  title: string;
  content: string; // Rich text content
  resources: Resource[];
  order: number;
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

export interface Method {
  id: string;
  title: string;
  description: string;
  coverImage?: string;
  units: Unit[];
  totalUnits: number;
  totalSections: number;
  createdAt: string;
  updatedAt: string;
  status: "draft" | "published";
}

export default function Lessons() {
  const { t } = useLanguage();

  const [methods, setMethods] = useState<Method[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedMethodId, setSelectedMethodId] = useState<string | null>(null);

  const selectedMethod = methods.find((m) => m.id === selectedMethodId) ?? null;

  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Load methods on component mount and when page changes
  useEffect(() => {
    const loadMethods = async () => {
      setIsLoading(true);
      try {
        const response = await getLessons(currentPage, 10);
        // Transform API response to Method type
        const transformedMethods: Method[] = response.data.map((item) => ({
          id: item.id,
          title: item.name,
          description: item.description,
          units: [],
          totalUnits: item.totalUnits,
          totalSections: item.totalSections,
          createdAt: item.created_at,
          updatedAt: item.updated_at,
          status: "draft",
        }));
        setMethods(transformedMethods);
        setTotalPages(response.totalPages);
      } catch (error) {
        toast.error(t("lessons.lesson.loadError"));
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    loadMethods();
  }, [currentPage, t]);

  const filteredMethods = methods.filter(
    (method) =>
      method.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      method.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateMethod = async (
    newMethod: Omit<Method, "id" | "units" | "createdAt" | "updatedAt">
  ) => {
    setIsCreating(true);
    try {
      const response = await createLesson({
        name: newMethod.title,
        description: newMethod.description,
      });

      const createdMethod: Method = {
        id: response.id,
        title: response.name,
        description: response.description,
        units: [],
        totalUnits: 0,
        totalSections: 0,
        createdAt: response.created_at,
        updatedAt: response.updated_at,
        status: "draft",
      };

      setMethods([createdMethod, ...methods]);
      setIsCreateOpen(false);
      toast.success(t("lessons.lesson.created"));
    } catch (error) {
      toast.error(t("lessons.lesson.createError"));
      console.error(error);
    } finally {
      setIsCreating(false);
    }
  };

  const handleUpdateMethod = async (
    input: Pick<Method, "id" | "title" | "description">
  ) => {
    setIsCreating(true);

    try {
      const response = await updateLesson(input.id, {
        name: input.title,
        description: input.description,
      });

      setMethods((prev) =>
        prev.map((m) =>
          m.id === input.id
            ? {
                ...m,
                title: input.title,
                description: input.description,
                updatedAt: response.updated_at,
              }
            : m
        )
      );
      toast.success(t("lessons.lesson.updated"));

      setIsEditOpen(false);
      setSelectedMethodId(null);
    } catch (error) {
      toast.error(t("lessons.lesson.updateError"));
      console.error(error);
    } finally {
      setTimeout(() => {
        setIsCreating(false);
      }, 200);
    }
  };

  const handleDeleteMethod = async (id: string) => {
    try {
      await deleteLesson(id);
      setMethods(methods.filter((m) => m.id !== id));
      setSelectedMethodId(null);
      toast.success(t("lessons.lesson.deleted"));
    } catch (error) {
      toast.error(t("lessons.lesson.deleteError"));
      console.error(error);
    }
  };

  const handleSetUnits = useCallback((methodId: string, units: Unit[]) => {
    setMethods((prev) =>
      prev.map((m) =>
        m.id === methodId ? { ...m, units, totalUnits: units.length } : m
      )
    );
  }, []);

  if (selectedMethod && !isEditOpen) {
    return (
      <DashboardLayout>
        <MethodDetail
          method={selectedMethod}
          onBack={() => setSelectedMethodId(null)}
          onUpdate={handleUpdateMethod}
          onDelete={handleDeleteMethod}
          onSetUnits={handleSetUnits}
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
            <h1 className="text-2xl font-bold text-foreground">
              {t("lessons.title")}
            </h1>
            <p className="text-muted-foreground">{t("lessons.description")}</p>
          </div>
          <Button onClick={() => setIsCreateOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            {t("lessons.newLesson")}
          </Button>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={t("lessons.search")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Methods Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
            <div className="rounded-full bg-muted p-4 animate-pulse">
              <BookOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-foreground">
              {t("common.loading")}
            </h3>
          </div>
        ) : filteredMethods.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMethods.map((method, index) => (
              <MethodCard
                key={method.id}
                method={method}
                onClick={() => setSelectedMethodId(method.id)}
                onEdit={() => {
                  setSelectedMethodId(method.id);
                  setIsEditOpen(true);
                }}
                onDelete={handleDeleteMethod}
                style={{ animationDelay: `${index * 50}ms` }}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
            <div className="rounded-full bg-muted p-4">
              <FolderOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-foreground">
              {t("lessons.noLessons")}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {searchQuery
                ? t("lessons.noLessons")
                : t("lessons.noLessons.empty")}
            </p>
            {!searchQuery && (
              <Button
                onClick={() => setIsCreateOpen(true)}
                className="mt-4 gap-2"
              >
                <Plus className="h-4 w-4" />
                {t("lessons.createLesson")}
              </Button>
            )}
          </div>
        )}
      </div>

      <CreateMethodDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onCreate={handleCreateMethod}
        isLoading={isCreating}
      />

      <EditMethodDialog
        open={isEditOpen}
        onOpenChange={() => {
          setIsEditOpen(false);
          setSelectedMethodId(null);
        }}
        method={selectedMethod}
        onUpdate={handleUpdateMethod}
        isLoading={isCreating}
      />
    </DashboardLayout>
  );
}
