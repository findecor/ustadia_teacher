import { useState, useEffect } from "react";
import { useLesson } from "@/components/lessons/hooks/useLesson";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Plus,
  MoreHorizontal,
  Trash2,
  Edit,
  Upload,
  BookOpen,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { Method, Unit } from "@/pages/Lessons";
import { UnitCard } from "../UnitCard";
import { CreateUnitDialog } from "../CreateUnitDialog";
import { UnitDetail } from "../UnitDetail";
import { ResourceUploadDialog } from "../ResourceUploadDialog";
import { createUnit, getUnits, deleteUnit, Section } from "@/lib/methods";
import { useLanguage } from "@/lib/LanguageProvider";
import { toast } from "@/components/ui/sonner";
import { useNavigate, useParams } from "react-router-dom";
import { DeleteLessonDialog } from "./DeleteLessonDialog";
import { EditLessonDialog } from "@/components/lessons/ui/EditLessonDialog";

interface LessonDetailProps {
  method: Method;
  onBack: () => void;
  onUpdate: (method: Method) => void;
  onDelete: (id: string) => void;
  onSetUnits: (methodId: string, units: Unit[]) => void;
}

export function LessonDetail({
  method,
  onBack,
  onUpdate,
  onDelete,
  onSetUnits,
}: LessonDetailProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const { lesson, isLoading, updateLesson, deleteLesson } = useLesson(id);

  const [isCreateUnitOpen, setIsCreateUnitOpen] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await deleteLesson();
      navigate("/lessons");

      toast.success(t("lessons.lesson.deleted"));
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateLesson = async (data: {
    id: string;
    title: string;
    description: string;
  }) => {
    setIsEditing(true);
    try {
      await updateLesson({
        name: data.title,
        description: data.description,
      });
      setIsEditOpen(false);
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

  // const handleCreateUnit = async (
  //   unitData: Omit<Unit, "id" | "sections" | "order">
  // ) => {
  //   const newUnit: Unit = {
  //     ...unitData,
  //     id: Date.now().toString(),
  //     sections: [],
  //     order: method.units.length + 1,
  //   };

  //   try {
  //     await createUnit({
  //       title: unitData.title,
  //       description: unitData.description,
  //       lesson_id: method.id,
  //       order_index: method.totalUnits + 1,
  //     });

  //     onUpdate({
  //       ...method,
  //       units: [...method.units, newUnit],
  //       updatedAt: new Date().toISOString().split("T")[0],
  //     });

  //     setIsCreateUnitOpen(false);
  //   } catch (error) {
  //     console.error(error);
  //   }
  // };

  // const handleUpdateUnit = (updatedUnit: Unit) => {
  //   onUpdate({
  //     ...method,
  //     units: method.units.map((u) =>
  //       u.id === updatedUnit.id ? updatedUnit : u
  //     ),
  //     updatedAt: new Date().toISOString().split("T")[0],
  //   });
  //   setSelectedUnit(updatedUnit);
  // };

  // const handleDeleteUnit = async (unitId: string) => {
  //   try {
  //     const response = await deleteUnit(unitId);

  //     onUpdate({
  //       ...method,
  //       units: method.units.filter((u) => u.id !== unitId),
  //       updatedAt: new Date().toISOString().split("T")[0],
  //     });
  //   } catch (error) {
  //     console.error(error);
  //   }

  //   setSelectedUnit(null);
  // };

  // const handleDeleteSection = (sectionId: string) => {
  //   if (!selectedUnit) return;

  //   handleUpdateUnit({
  //     ...selectedUnit,
  //     sections: selectedUnit.sections.filter((s) => s.id !== sectionId),
  //   });
  // };

  // useEffect(() => {
  //   const loadUnits = async () => {
  //     setIsLoading(true);
  //     try {
  //       const response = await getUnits(method.id);
  //       // Transform API response to Unit type
  //       const transformedUnits: Unit[] = response.data.map((item) => ({
  //         id: item.id,
  //         title: item.title,
  //         description: item.description,
  //         sections: [],
  //         order: item.order_index,
  //       }));

  //       response.data.map((item, index) => {
  //         transformedUnits[index].sections = item.sections.map(
  //           (section: Section) => ({
  //             id: section.id,
  //             title: section.title,
  //             type: section.type,
  //             content: section.content,
  //             order: section.order_index,
  //             resources: [],
  //           })
  //         );
  //       });

  //       onSetUnits(method.id, transformedUnits);
  //     } catch (error) {
  //       toast.error(t("lessons.unit.loadError"));
  //       console.error(error);
  //     } finally {
  //       setIsLoading(false);
  //     }
  //   };

  //   loadUnits();
  // }, [method.id, onSetUnits, t]);

  // if (selectedUnit) {
  //   return (
  //     <UnitDetail
  //       unit={selectedUnit}
  //       onBack={() => setSelectedUnit(null)}
  //       onUpdate={handleUpdateUnit}
  //       onDelete={() => handleDeleteUnit(selectedUnit.id)}
  //       onDeleteSection={handleDeleteSection}
  //     />
  //   );
  // }

  // if (isLoading) return <div>Loading...</div>;

  if (!lesson && !isLoading) return <div>Lesson not found</div>;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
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
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">
                {isLoading ? <Skeleton className="h-8 w-64" /> : lesson?.title}
              </h1>
              {/* <Badge
              variant={
                method.status === "published" ? "default" : "secondary"
              }
              >
                {method?.status}
              </Badge> */}
            </div>
            <div className="mt-1 text-muted-foreground">
              {isLoading ? (
                <Skeleton className="h-6 w-72" />
              ) : (
                lesson?.description
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 ml-12 sm:ml-0">
          <Button
            variant="outline"
            onClick={() => setIsUploadOpen(true)}
            className="gap-2"
          >
            <Upload className="h-4 w-4" />
            Upload Resource
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreHorizontal className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => setIsEditOpen(true)}
              >
                <Edit className="mr-2 h-4 w-4" />
                Edit Details
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive focus:text-destructive cursor-pointer"
                onClick={() => setIsDeleteOpen(true)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Method
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Units Section */}
      {/* <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Units</h2>
          <Button
            onClick={() => setIsCreateUnitOpen(true)}
            size="sm"
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Unit
          </Button>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
            <div className="rounded-full bg-muted p-4 animate-pulse">
              <BookOpen className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-foreground">
              {t("common.loading")}
            </h3>
          </div>
        ) : method.units.length > 0 ? (
          <div className="grid gap-4">
            {method.units
              .sort((a, b) => a.order - b.order)
              .map((unit, index) => (
                <UnitCard
                  key={unit.id}
                  unit={unit}
                  index={index + 1}
                  onClick={() => setSelectedUnit(unit)}
                />
              ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-12">
            <div className="rounded-full bg-muted p-3">
              <BookOpen className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="mt-3 font-medium text-foreground">No units yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Add units to organize your lessons
            </p>
            <Button
              onClick={() => setIsCreateUnitOpen(true)}
              className="mt-4 gap-2"
              size="sm"
            >
              <Plus className="h-4 w-4" />
              Add First Unit
            </Button>
          </div>
        )}
      </div>

      <CreateUnitDialog
        open={isCreateUnitOpen}
        onOpenChange={setIsCreateUnitOpen}
        onCreate={handleCreateUnit}
      />

      <ResourceUploadDialog
        open={isUploadOpen}
        onOpenChange={setIsUploadOpen}
        onUpload={(resources) => {
          // Handle resource upload - could auto-create units from PDF
          console.log("Uploaded resources:", resources);
          setIsUploadOpen(false);
        }}
      />
*/}

      <EditLessonDialog
        open={isEditOpen}
        onOpenChange={() => {
          setIsEditOpen(false);
        }}
        lesson={lesson}
        onUpdate={handleUpdateLesson}
        isLoading={isEditing}
      />

      <DeleteLessonDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        isDeleting={isDeleting}
        onDelete={handleDelete}
      />
    </div>
  );
}
