import { useState, useMemo } from "react";
import { useLanguage } from "@/lib/LanguageProvider";
import { useParams, useNavigate } from "react-router-dom";
import { useUnit } from "../hooks/useUnit";
import { useSections } from "../hooks/useSections";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Plus,
  Trash2,
  Loader2,
  BookOpen,
  Headphones,
  MessageCircle,
  Languages,
  PenTool,
  GripVertical,
  MoreHorizontal,
  Edit,
  ListChecks,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CreateSectionDialog } from "./CreateSectionDialog";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/sonner";
import { DeleteUnitDialog } from "./DeleteUnitDialog";
import { EditUnitDialog } from "./EditUnitDialog";
import { SectionType } from "@/lib/api/types";

const sectionTypeConfig: Record<
  SectionType,
  { icon: React.ReactNode; label: string; color: string }
> = {
  reading: {
    icon: <BookOpen className="h-4 w-4" />,
    label: "Reading",
    color: "bg-blue-500/10 text-blue-600 border-blue-500/30",
  },
  listening: {
    icon: <Headphones className="h-4 w-4" />,
    label: "Listening",
    color: "bg-purple-500/10 text-purple-600 border-purple-500/30",
  },
  speaking: {
    icon: <MessageCircle className="h-4 w-4" />,
    label: "Speaking",
    color: "bg-green-500/10 text-green-600 border-green-500/30",
  },
  grammar: {
    icon: <Languages className="h-4 w-4" />,
    label: "Grammar",
    color: "bg-orange-500/10 text-orange-600 border-orange-500/30",
  },
  writing: {
    icon: <PenTool className="h-4 w-4" />,
    label: "Writing",
    color: "bg-pink-500/10 text-pink-600 border-pink-500/30",
  },
  vocabulary: {
    icon: <ListChecks className="h-4 w-4" />,
    label: "Vocabulary",
    color: "bg-cyan-500/10 text-cyan-600 border-cyan-500/30",
  },
};

export function UnitDetail() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { id: lessonId, unitId } = useParams<{ id: string; unitId: string }>();
  const { unit, isLoading, updateUnit, deleteUnit } = useUnit(unitId);
  const {
    isLoading: issectionsLoading,
    sections,
    deleteSection,
  } = useSections(unitId);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingSection, setDeletingSection] = useState<string>("");

  const sectionCounts = useMemo(() => {
    const counts: Record<SectionType, number> = {
      listening: 0,
      reading: 0,
      writing: 0,
      speaking: 0,
      grammar: 0,
      vocabulary: 0
    };

    if (!sections?.length) {
      return counts;
    }

    for (const s of sections) {
      counts[s.type] = (counts[s.type] ?? 0) + 1;
    }

    return counts;
  }, [sections]);

  const handleDeleteSection = async (sectionId: string) => {
    setDeletingSection(sectionId);

    try {
      await deleteSection(sectionId);
      toast.success(t("section.deleted"));
    } catch (error) {
      toast.error(t("section.deleteError"));
      console.error(error);
    } finally {
      setDeletingSection("");
    }
  };

  const handleUpdateUnit = async (data: {
    id: string;
    title: string;
    description: string;
  }) => {
    setIsEditing(true);
    try {
      await updateUnit({
        title: data.title,
        description: data.description,
        order_index: unit.orderIndex,
        lesson_id: lessonId,
      });
      setIsEditOpen(false);
      toast.success(t("unit.updated"));
    } catch (error) {
      toast.error(t("unit.updateError"));
      console.error(error);
    } finally {
      setTimeout(() => {
        setIsEditing(false);
      }, 150);
    }
  };

  const handleDeleteUnit = async () => {
    setIsDeleting(true);
    try {
      await deleteUnit();

      toast.success(t("unit.deleted") || "Unit deleted");

      navigate(`/lessons/${lessonId}`);
    } catch (error) {
      toast.error(t("unit.deleteError") || "Failed to delete unit");
      console.error(error);
    } finally {
      setIsDeleting(false);
    }
  };

  if (!unit && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-12">
        <div className="rounded-full bg-muted p-3">
          <BookOpen className="h-6 w-6 text-muted-foreground" />
        </div>
        <div className="mt-3 text-center text-foreground">
          {t("unit.notFound")}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="mt-1"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              {isLoading ? <Skeleton className="h-8 w-64" /> : unit?.title}
            </h1>
            <div className="mt-1 text-muted-foreground">
              {isLoading ? (
                <Skeleton className="h-6 w-72" />
              ) : (
                unit?.description
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 ml-12 sm:ml-0">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button disabled={isLoading} variant="ghost" size="icon">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => setIsEditOpen(true)}
              >
                <Edit className="mr-2 h-4 w-4" />
                {t("common.edit")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive cursor-pointer"
                onClick={() => setIsDeleteOpen(true)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                {t("common.delete") || "Delete"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Section Types Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {(Object.keys(sectionTypeConfig) as SectionType[]).map((type) => {
          const config = sectionTypeConfig[type];
          const count = sectionCounts[type];

          return (
            <Card
              key={type}
              className={cn(
                "cursor-pointer transition-all hover:shadow-card-hover",
                count > 0 && "border-primary/20",
              )}
            >
              <CardContent className="p-3 flex items-center gap-3">
                <div className={cn("p-2 rounded-lg", config.color)}>
                  {config.icon}
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
                    {config.label}
                  </p>
                  <p className="font-semibold text-foreground">{count}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Sections List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            {t("sections")}
          </h2>
          <Button
            onClick={() => setIsCreateOpen(true)}
            size="sm"
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            {t("section.add")}
          </Button>
        </div>

        {issectionsLoading ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
            <div className="rounded-full bg-muted p-4 animate-pulse">
              <BookOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-md font-medium text-foreground">
              {t("common.loading")}
            </h3>
          </div>
        ) : sections.length > 0 ? (
          <div className="space-y-3">
            {sections.map((section) => {
              const config = sectionTypeConfig[section.type];
              return (
                <Card
                  key={section.id}
                  className={cn(
                    "transition-all hover:shadow-card-hover cursor-default",
                    !(section.id === deletingSection) && "cursor-pointer",
                    section.id === deletingSection && "opacity-70",
                  )}
                  onClick={() => {
                    navigate(`/units/${unitId}/sections/${section.id}`);
                  }}
                >
                  <CardContent className="px-4 py-3.5">
                    <div className="flex items-center gap-4">
                      <GripVertical className="h-5 w-5 text-muted-foreground/50 cursor-grab" />
                      <div
                        className={cn("p-2 rounded-lg shrink-0", config?.color)}
                      >
                        {config?.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-foreground">
                            {section.title}
                          </h3>
                          <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-muted">
                            {config.label}
                          </span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="shrink-0 text-muted-foreground hover:text-destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteSection(section.id);
                        }}
                        disabled={section.id === deletingSection}
                      >
                        {section.id === deletingSection ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-12">
            <div className="rounded-full bg-muted p-3">
              <BookOpen className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="mt-3 font-medium text-foreground">
              {t("section.noSections")}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground text-center max-w-xs">
              {t("section.description")}
            </p>
            <Button
              onClick={() => setIsCreateOpen(true)}
              className="mt-4 gap-2"
              size="sm"
            >
              <Plus className="h-4 w-4" />
              {t("section.addFirst")}
            </Button>
          </div>
        )}
      </div>

      <CreateSectionDialog
        unitId={unitId}
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
      />

      <EditUnitDialog
        open={isEditOpen}
        onOpenChange={() => {
          setIsEditOpen(false);
        }}
        unit={unit}
        onUpdate={handleUpdateUnit}
        isLoading={isEditing}
      />

      <DeleteUnitDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        isDeleting={isDeleting}
        onDelete={handleDeleteUnit}
      />
    </div>
  );
}
