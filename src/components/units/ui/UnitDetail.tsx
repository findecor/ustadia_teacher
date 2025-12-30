import { useState } from "react";
import { useLanguage } from "@/lib/LanguageProvider";
import { useParams, useNavigate } from "react-router-dom";
import { useUnit } from "../hooks/useUnit";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Plus,
  Trash2,
  BookOpen,
  Headphones,
  MessageCircle,
  Languages,
  PenTool,
  GripVertical,
  MoreHorizontal,
  Edit,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Unit, Section } from "@/pages/Lessons";
import { SectionEditor } from "./SectionEditor";
import { CreateSectionDialog } from "./CreateSectionDialog";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/sonner";
import { DeleteUnitDialog } from "./DeleteUnitDialog";
import { EditUnitDialog } from "./EditUnitDialog";

const sectionTypeConfig: Record<
  Section["type"],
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
};

export function UnitDetail() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { id: lessonId } = useParams<{ id: string }>();
  const { unitId } = useParams<{ unitId: string }>();
  const { unit, isLoading, updateUnit, deleteUnit } = useUnit(unitId);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<Section | null>(null);

  const handleCreateSection = async (
    sectionData: Omit<Section, "id" | "resources">
  ) => {
    // const newSection: Section = {
    //   ...sectionData,
    //   id: Date.now().toString(),
    //   resources: [],
    // };
    // try {
    //   await createSection(unit.id, {
    //     type: sectionData.type,
    //     title: sectionData.title,
    //     order_index: unit.sections.length + 1,
    //   });
    //   onUpdate({
    //     ...unit,
    //     sections: [...unit.sections, newSection],
    //   });
    //   setIsCreateOpen(false);
    // } catch (error) {
    //   console.error(error);
    // }
  };

  const handleUpdateSection = (updatedSection: Section) => {
    // onUpdate({
    //   ...unit,
    //   sections: unit.sections.map((s) =>
    //     s.id === updatedSection.id ? updatedSection : s
    //   ),
    // });
    // setEditingSection(null);
  };

  const handleDeleteSection = async (sectionId: string) => {
    // try {
    //   await deleteSection(sectionId);
    //   onDeleteSection(sectionId);
    // } catch (error) {
    //   console.error(error);
    // }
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
      toast.success(t("unit.updated") || "Unit updated");
    } catch (error) {
      toast.error(t("unit.updateError") || "Failed to update unit");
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

      navigate(`/lessons/${lessonId}`);

      toast.success(t("unit.deleted") || "Unit deleted");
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
                {t("common.edit") || "Edit"}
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
        {(Object.keys(sectionTypeConfig) as Section["type"][]).map((type) => {
          const config = sectionTypeConfig[type];
          const count = unit?.sections.filter((s) => s.type === type).length;
          return (
            <Card
              key={type}
              className={cn(
                "cursor-pointer transition-all hover:shadow-card-hover",
                count > 0 && "border-primary/20"
              )}
              onClick={() => setIsCreateOpen(true)}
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
          <h2 className="text-lg font-semibold text-foreground">Sections</h2>
          <Button
            onClick={() => setIsCreateOpen(true)}
            size="sm"
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Section
          </Button>
        </div>

        {unit?.sections.length > 0 ? (
          <div className="space-y-3">
            {unit.sections.map((section) => {
              const config = sectionTypeConfig[section.type];
              return (
                <Card
                  key={section.id}
                  className="cursor-pointer transition-all hover:shadow-card-hover"
                  onClick={() => setEditingSection(null)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <GripVertical className="h-5 w-5 text-muted-foreground/50 cursor-grab" />
                      <div
                        className={cn("p-2 rounded-lg shrink-0", config.color)}
                      >
                        {config.icon}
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
                        <p className="text-sm text-muted-foreground line-clamp-1 mt-0.5">
                          {section.content || "No content yet"}
                        </p>
                        {/* {section.resources.length > 0 && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {section.resources.length} resource(s) attached
                          </p>
                        )} */}
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="shrink-0 text-muted-foreground hover:text-destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteSection(section.id);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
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
              No sections yet
            </h3>
            <p className="mt-1 text-sm text-muted-foreground text-center max-w-xs">
              Add reading, listening, speaking, grammar, or writing sections
            </p>
            <Button
              onClick={() => setIsCreateOpen(true)}
              className="mt-4 gap-2"
              size="sm"
            >
              <Plus className="h-4 w-4" />
              Add First Section
            </Button>
          </div>
        )}
      </div>

      <CreateSectionDialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        onCreate={handleCreateSection}
      />

      {editingSection && (
        <SectionEditor
          section={editingSection}
          open={!!editingSection}
          onOpenChange={(open) => !open && setEditingSection(null)}
          onSave={handleUpdateSection}
        />
      )}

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
