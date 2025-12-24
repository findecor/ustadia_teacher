import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Clock,
  Star,
  BookOpen,
  Calendar,
  Users,
  GripVertical,
} from "lucide-react";
import type { Assignment, AssignmentSection } from "@/pages/Assignments";
import { CreateSectionDialog } from "@/components/assignments/CreateSectionDialog";
import { AssignmentSectionEditor } from "@/components/assignments/AssignmentSectionEditor";

interface AssignmentDetailProps {
  assignment: Assignment;
  onBack: () => void;
  onUpdate: (assignment: Assignment) => void;
  onDelete: (id: string) => void;
}

export function AssignmentDetail({
  assignment,
  onBack,
  onUpdate,
  onDelete,
}: AssignmentDetailProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedAssignment, setEditedAssignment] = useState(assignment);
  const [isCreateSectionOpen, setIsCreateSectionOpen] = useState(false);
  const [selectedSection, setSelectedSection] = useState<AssignmentSection | null>(null);

  const handleSave = () => {
    onUpdate({
      ...editedAssignment,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedAssignment(assignment);
    setIsEditing(false);
  };

  const handleCreateSection = (newSection: Omit<AssignmentSection, "id">) => {
    const section: AssignmentSection = {
      ...newSection,
      id: Date.now().toString(),
    };
    const updatedAssignment = {
      ...assignment,
      sections: [...assignment.sections, section],
    };
    onUpdate(updatedAssignment);
    setIsCreateSectionOpen(false);
  };

  const handleUpdateSection = (updatedSection: AssignmentSection) => {
    const updatedAssignment = {
      ...assignment,
      sections: assignment.sections.map((s) =>
        s.id === updatedSection.id ? updatedSection : s
      ),
    };
    onUpdate(updatedAssignment);
    setSelectedSection(null);
  };

  const handleDeleteSection = (sectionId: string) => {
    const updatedAssignment = {
      ...assignment,
      sections: assignment.sections.filter((s) => s.id !== sectionId),
    };
    onUpdate(updatedAssignment);
    setSelectedSection(null);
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

  const totalPoints = assignment.sections.reduce((acc, s) => acc + s.points, 0);
  const totalTime = assignment.sections.reduce((acc, s) => acc + (s.timeLimit || 0), 0);

  if (selectedSection) {
    return (
      <AssignmentSectionEditor
        section={selectedSection}
        onBack={() => setSelectedSection(null)}
        onUpdate={handleUpdateSection}
        onDelete={handleDeleteSection}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          {isEditing ? (
            <Input
              value={editedAssignment.title}
              onChange={(e) =>
                setEditedAssignment({ ...editedAssignment, title: e.target.value })
              }
              className="text-xl font-bold"
            />
          ) : (
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-foreground">{assignment.title}</h1>
              <Badge className={getStatusColor(assignment.status)}>
                {assignment.status}
              </Badge>
            </div>
          )}
          <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <BookOpen className="h-4 w-4" />
            <span>{assignment.methodTitle}</span>
            {assignment.unitTitle && (
              <>
                <span>•</span>
                <span>{assignment.unitTitle}</span>
              </>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button variant="ghost" onClick={handleCancel}>
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Save
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
              <Button
                variant="destructive"
                onClick={() => onDelete(assignment.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Assignment Info */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Assignment Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {isEditing ? (
              <>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    value={editedAssignment.description}
                    onChange={(e) =>
                      setEditedAssignment({ ...editedAssignment, description: e.target.value })
                    }
                    rows={3}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Due Date</Label>
                    <Input
                      type="date"
                      value={editedAssignment.dueDate}
                      onChange={(e) =>
                        setEditedAssignment({ ...editedAssignment, dueDate: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Status</Label>
                    <Select
                      value={editedAssignment.status}
                      onValueChange={(value: Assignment["status"]) =>
                        setEditedAssignment({ ...editedAssignment, status: value })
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
                </div>
              </>
            ) : (
              <p className="text-muted-foreground">{assignment.description}</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>Due Date</span>
              </div>
              <span className="font-medium text-foreground">{assignment.dueDate}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>Completion</span>
              </div>
              <span className="font-medium text-foreground">
                {assignment.completedStudents}/{assignment.assignedStudents}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Star className="h-4 w-4" />
                <span>Total Points</span>
              </div>
              <span className="font-medium text-foreground">{totalPoints} pts</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Est. Time</span>
              </div>
              <span className="font-medium text-foreground">{totalTime} min</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sections */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            Sections ({assignment.sections.length})
          </h2>
          <Button onClick={() => setIsCreateSectionOpen(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Section
          </Button>
        </div>

        {assignment.sections.length > 0 ? (
          <div className="space-y-3">
            {assignment.sections.map((section, index) => (
              <Card
                key={section.id}
                className="cursor-pointer transition-all hover:shadow-card-hover"
                onClick={() => setSelectedSection(section)}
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
                        <span className="text-sm text-muted-foreground">#{index + 1}</span>
                        <h3 className="font-medium text-foreground">{section.title}</h3>
                        <Badge variant="outline" className={getSectionTypeColor(section.type)}>
                          {section.type}
                        </Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground line-clamp-1">
                        {section.instructions}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4" />
                        <span>{section.points} pts</span>
                      </div>
                      {section.timeLimit && (
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{section.timeLimit} min</span>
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
              <h3 className="mt-4 text-lg font-medium text-foreground">No sections yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Add sections to build your assignment
              </p>
              <Button onClick={() => setIsCreateSectionOpen(true)} className="mt-4 gap-2">
                <Plus className="h-4 w-4" />
                Add First Section
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      <CreateSectionDialog
        open={isCreateSectionOpen}
        onOpenChange={setIsCreateSectionOpen}
        onCreate={handleCreateSection}
        isAssignment
      />
    </div>
  );
}
