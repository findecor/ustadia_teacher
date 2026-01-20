import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Edit,
  Trash2,
  Save,
  X,
  Calendar,
  Users,
  Clock,
  BookOpen,
  GripVertical,
  Star,
  Plus,
  Loader2,
} from "lucide-react";
import { formatDate } from "@/lib/utils";

import { useAssignment } from "../hooks/useAssignment";
import { useAssignmentSections } from "../hooks/useAssignmentSections";
import type {
  AssignmentResponse,
  UpdateAssignmentData,
  SectionType,
} from "@/lib/api/types";
import { useLanguage } from "@/lib/LanguageProvider";
import { CreateSectionDialog } from "../ui/CreateSectionDialog";

type AssignmentStatus = "draft" | "active" | "closed";

const normalizeStatus = (s?: string): AssignmentStatus =>
  s === "active" || s === "closed" ? s : "draft";

const getStatusColor = (status?: string) => {
  switch ((status ?? "").toLowerCase()) {
    case "active":
      return "bg-success/10 hover:bg-success/10 text-success border-success/20";
    case "draft":
      return "bg-warning/10 hover:bg-warning/10 text-warning border-warning/20";
    case "closed":
      return "bg-muted hover:bg-muted text-muted-foreground border-muted";
    default:
      return "bg-muted hover:bg-muted text-muted-foreground";
  }
};

const getSectionTypeIcon = (type: SectionType) => {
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

const getSectionTypeColor = (type: SectionType) => {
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

export function AssignmentContainer() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const { assignment, isLoading, updateAssignment, deleteAssignment } =
    useAssignment(id);
  const { sections, isLoading: isSectionsLoading } = useAssignmentSections(
    id || "",
  );

  const [isDeleting, setIsDeleting] = useState(false);
  const [isCreateSectionOpen, setIsCreateSectionOpen] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [edited, setEdited] = useState<AssignmentResponse | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const disabled = isDeleting || isLoading || isSaving;

  useEffect(() => {
    if (assignment && !isEditing) setEdited(assignment);
  }, [assignment, isEditing]);

  const handleCancel = () => {
    setEdited(assignment ?? null);
    setIsEditing(false);
  };

  const handleSave = async () => {
    if (!edited) return;

    const payload: UpdateAssignmentData = {
      title: edited.title,
      description: edited.description ?? null,
      status: normalizeStatus(edited.status),
      deadline: edited.deadline ?? null,
      time_limit: edited.time_limit ?? 0,
    };

    setIsSaving(true);

    try {
      await updateAssignment(payload);
      toast.success(t("assignment.updated"));
      setIsEditing(false);
    } catch (e) {
      console.log(e);
      toast.error(t("assignment.updateError"));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (isDeleting) return;

    setIsDeleting(true);

    try {
      await deleteAssignment();
      toast.success(t("assignment.deleted"));
      navigate("/assignments");
    } catch (e) {
      console.log(e);
      toast.error(t("assignment.deleteError"));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <DashboardLayout>
      {isLoading || !edited ? (
        <div className="space-y-4 md:space-y-6">
          <Skeleton className="h-8 w-[320px]" />
          <Skeleton className="h-4 w-[520px]" />
          <div className="grid gap-4 lg:grid-cols-3">
            <Skeleton className="h-[260px] lg:col-span-2" />
            <Skeleton className="h-[260px]" />
          </div>
          <Skeleton className="h-[180px]" />
        </div>
      ) : (
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/assignments")}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>

            <div className="flex-1">
              {isEditing ? (
                <Input
                  value={edited.title}
                  onChange={(e) =>
                    setEdited({ ...edited, title: e.target.value })
                  }
                  className="text-xl font-bold"
                />
              ) : (
                <div className="flex items-center gap-3 h-10">
                  <h1 className="text-2xl font-bold text-foreground">
                    {edited.title}
                  </h1>
                  <Badge className={getStatusColor(edited.status)}>
                    {normalizeStatus(edited.status)}
                  </Badge>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <Button
                    disabled={disabled}
                    variant="ghost"
                    onClick={handleCancel}
                  >
                    <X className="h-4 w-4" />
                    {t("common.cancel")}
                  </Button>
                  <Button disabled={disabled} onClick={handleSave}>
                    <Save className="h-4 w-4" />
                    {isSaving ? t("common.saving") : t("common.save")}
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    disabled={disabled}
                    variant="outline"
                    onClick={() => setIsEditing(true)}
                  >
                    <Edit className="h-4 w-4" />
                    {t("common.edit")}
                  </Button>
                  <Button
                    disabled={disabled}
                    variant="destructive"
                    onClick={handleDelete}
                  >
                    <Trash2 className="h-4 w-4" />
                    {isDeleting ? t("common.deleting") : t("common.delete")}
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Assignment Info */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>{t("assignments.details")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <>
                    <div className="space-y-2">
                      <Label>{t("common.description")}</Label>
                      <Textarea
                        value={edited.description ?? ""}
                        onChange={(e) =>
                          setEdited({ ...edited, description: e.target.value })
                        }
                        rows={3}
                      />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label>{t("assignments.deadline")}</Label>
                        <Input
                          type="date"
                          value={(edited.deadline ?? "").slice(0, 10)}
                          onChange={(e) =>
                            setEdited({ ...edited, deadline: e.target.value })
                          }
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>{t("common.status")}</Label>
                        <Select
                          value={normalizeStatus(edited.status)}
                          onValueChange={(v: AssignmentStatus) =>
                            setEdited({ ...edited, status: v })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="draft">Draft</SelectItem>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="closed">Closed</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2 sm:col-span-2">
                        <Label>{t("assignments.timeLimit")}</Label>
                        <Input
                          type="number"
                          min={0}
                          value={edited.time_limit ?? 0}
                          onChange={(e) =>
                            setEdited({
                              ...edited,
                              time_limit: Number(e.target.value || 0),
                            })
                          }
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-muted-foreground">
                    {edited.description || "—"}
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("common.statistics")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{t("assignments.deadline")}</span>
                  </div>
                  <span className="font-medium text-foreground">
                    {formatDate(edited.deadline)}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{t("assignments.completion")}</span>
                  </div>
                  <span className="font-medium text-foreground">
                    {edited.completedStudents ?? 0}/{edited.totalStudents ?? 0}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{t("assignments.timeLimit")}</span>
                  </div>
                  <span className="font-medium text-foreground">
                    {edited.time_limit ?? 0} min
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sections placeholder */}
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              {t("sections")} ({sections.length})
            </h2>
            <Button
              onClick={() => setIsCreateSectionOpen(true)}
              className="gap-2"
              disabled={!id}
            >
              <Plus className="h-4 w-4" />
              {t("section.add")}
            </Button>
          </div>

          {isSectionsLoading ? (
            <Card className="bg-card">
              <CardContent className="p-6 text-sm text-muted-foreground flex items-center justify-center">
                <Loader2 className="mr-2 inline-block h-4 w-4 animate-spin" />
              </CardContent>
            </Card>
          ) : sections.length > 0 ? (
            <div className="space-y-3">
              {sections.map((section, index) => (
                <Card
                  onClick={() => navigate(`/assignments/${id}/sections/${section.id}`)}
                  key={section.id}
                  className="cursor-pointer transition-all hover:shadow-card-hover"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="cursor-grab text-muted-foreground">
                        <GripVertical className="h-5 w-5" />
                      </div>

                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-xl">
                        {getSectionTypeIcon(section.type)}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">
                            #{index + 1}
                          </span>
                          <h3 className="font-medium text-foreground">
                            {section.title}
                          </h3>
                          <Badge
                            variant="outline"
                            className={getSectionTypeColor(section.type)}
                          >
                            {section.type}
                          </Badge>
                        </div>

                        {section.topic && (
                          <p className="text-sm text-muted-foreground">
                            {section.topic}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        {!!section.time_limit && (
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            <span>{section.time_limit} min</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <div className="rounded-full bg-muted p-4">
                  <BookOpen className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-foreground">
                  {t("section.noSections")}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t("assignments.addSectionsHint")}
                </p>
                <Button
                  onClick={() => setIsCreateSectionOpen(true)}
                  className="mt-4 gap-2"
                  disabled={!id}
                >
                  <Plus className="h-4 w-4" />
                  {t("section.add")}
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <CreateSectionDialog
        assignmentId={id || ""}
        open={isCreateSectionOpen}
        onOpenChange={setIsCreateSectionOpen}
      />
    </DashboardLayout>
  );
}
