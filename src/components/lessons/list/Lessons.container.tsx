import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useLessons } from "@/components/lessons/hooks/useLessons";
import { LessonsList } from "../ui/LessonsList";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/LanguageProvider";
import { EditLessonDialog } from "@/components/lessons/ui/EditLessonDialog";
import { CreateLessonDialog } from "@/components/lessons/ui/CreateLessonDialog";
import { Lesson } from "../types";
import { useDebounce } from "@/hooks/use-debounce";
import { toast } from "@/components/ui/sonner";

export function LessonsContainer() {
  const { t } = useLanguage();

  const {
    lessons,
    isLoading,
    page,
    totalPages,
    setPage,
    setSearch,
    createLesson,
    deleteLesson,
    updateLesson,
  } = useLessons();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 400);

  const handleUpdateLesson = async (data: {
    id: string;
    title: string;
    description: string;
  }) => {
    setIsEditing(true);
    try {
      await updateLesson(data.id, {
        name: data.title,
        description: data.description,
      });
      setIsEditOpen(false);
      setSelectedLesson(null);

      toast.success(t("lessons.lesson.updated"));
    } catch (error) {
      toast.error(t("lessons.lesson.updateError"));
      console.error(error);
    } finally {
      setTimeout(() => {
        setIsEditing(false);
      }, 150);
    }
  };

  const handleCreateLesson = async (data: {
    title: string;
    description: string;
  }) => {
    setIsCreating(true);
    try {
      await createLesson({
        name: data.title,
        description: data.description,
      });
      setIsCreateOpen(false);

      toast.success(t("lessons.lesson.created"));
    } catch (error) {
      toast.error(t("lessons.lesson.createError"));
      console.error(error);
    } finally {
      setTimeout(() => {
        setIsCreating(false);
      }, 150);
    }
  };

  useEffect(() => {
    setPage(1);
    setSearch(debouncedSearch);
  }, [debouncedSearch, setPage, setSearch]);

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
            value={searchInput}
            onChange={(e) => {
              setPage(1);
              setSearchInput(e.target.value);
            }}
            className="pl-10"
          />
        </div>

        {/* Lessons List */}
        <LessonsList
          lessons={lessons}
          isLoading={isLoading}
          onCreate={createLesson}
          onDelete={deleteLesson}
          onEdit={(lesson) => {
            setSelectedLesson(lesson);
            setIsEditOpen(true);
          }}
        />
      </div>

      <EditLessonDialog
        open={isEditOpen}
        onOpenChange={() => {
          setIsEditOpen(false);
        }}
        lesson={selectedLesson}
        onUpdate={handleUpdateLesson}
        isLoading={isEditing}
      />

      <CreateLessonDialog
        open={isCreateOpen}
        onOpenChange={() => {
          setIsCreateOpen(false);
        }}
        onCreate={handleCreateLesson}
        isLoading={isCreating}
      ></CreateLessonDialog>
    </DashboardLayout>
  );
}
