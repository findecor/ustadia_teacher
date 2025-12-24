import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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
import type { Assignment } from "@/pages/Assignments";

interface Method {
  id: string;
  title: string;
  units: { id: string; title: string }[];
}

interface CreateAssignmentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (assignment: Omit<Assignment, "id" | "sections" | "createdAt" | "completedStudents">) => void;
  methods: Method[];
}

export function CreateAssignmentDialog({
  open,
  onOpenChange,
  onCreate,
  methods,
}: CreateAssignmentDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedMethodId, setSelectedMethodId] = useState("");
  const [selectedUnitId, setSelectedUnitId] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [assignedStudents, setAssignedStudents] = useState("0");
  const [status, setStatus] = useState<"draft" | "active">("draft");

  const selectedMethod = methods.find((m) => m.id === selectedMethodId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !selectedMethodId) return;

    const method = methods.find((m) => m.id === selectedMethodId);
    const unit = method?.units.find((u) => u.id === selectedUnitId);

    onCreate({
      title: title.trim(),
      description: description.trim(),
      methodId: selectedMethodId,
      methodTitle: method?.title || "",
      unitId: selectedUnitId || undefined,
      unitTitle: unit?.title || undefined,
      dueDate,
      assignedStudents: parseInt(assignedStudents) || 0,
      status,
    });

    // Reset form
    setTitle("");
    setDescription("");
    setSelectedMethodId("");
    setSelectedUnitId("");
    setDueDate("");
    setAssignedStudents("0");
    setStatus("draft");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Assignment</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Assignment Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter assignment title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the assignment objectives..."
              rows={3}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Link to Method</Label>
              <Select value={selectedMethodId} onValueChange={(value) => {
                setSelectedMethodId(value);
                setSelectedUnitId("");
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a method" />
                </SelectTrigger>
                <SelectContent>
                  {methods.map((method) => (
                    <SelectItem key={method.id} value={method.id}>
                      {method.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Link to Unit (Optional)</Label>
              <Select
                value={selectedUnitId}
                onValueChange={setSelectedUnitId}
                disabled={!selectedMethod || selectedMethod.units.length === 0}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a unit" />
                </SelectTrigger>
                <SelectContent>
                  {selectedMethod?.units.map((unit) => (
                    <SelectItem key={unit.id} value={unit.id}>
                      {unit.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <Input
                id="dueDate"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="students">Assign to Students</Label>
              <Input
                id="students"
                type="number"
                min="0"
                value={assignedStudents}
                onChange={(e) => setAssignedStudents(e.target.value)}
                placeholder="Number of students"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Initial Status</Label>
            <Select value={status} onValueChange={(value: "draft" | "active") => setStatus(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="active">Active</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!title.trim() || !selectedMethodId}>
              Create Assignment
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
