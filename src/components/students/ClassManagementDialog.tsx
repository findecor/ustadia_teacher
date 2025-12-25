import { useState, useEffect } from "react";
import { useLanguage } from "@/lib/LanguageProvider";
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
import { Class } from "@/pages/Students";

const colorOptions = [
  { value: "bg-blue-500", label: "Blue" },
  { value: "bg-green-500", label: "Green" },
  { value: "bg-purple-500", label: "Purple" },
  { value: "bg-orange-500", label: "Orange" },
  { value: "bg-red-500", label: "Red" },
  { value: "bg-pink-500", label: "Pink" },
  { value: "bg-teal-500", label: "Teal" },
  { value: "bg-yellow-500", label: "Yellow" },
];

interface ClassManagementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  classToEdit: Class | null;
  onSave: (classData: Omit<Class, "id"> & { id?: string }) => void;
}

export function ClassManagementDialog({
  open,
  onOpenChange,
  classToEdit,
  onSave,
}: ClassManagementDialogProps) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("bg-blue-500");

  useEffect(() => {
    if (classToEdit) {
      setName(classToEdit.name);
      setDescription(classToEdit.description);
      setColor(classToEdit.color);
    } else {
      setName("");
      setDescription("");
      setColor("bg-blue-500");
    }
  }, [classToEdit, open]);

  const handleSave = () => {
    if (!name.trim()) return;

    onSave({
      id: classToEdit?.id,
      name: name.trim(),
      description: description.trim(),
      color,
      level: classToEdit?.level || "beginner",
    });

    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {classToEdit ? "Edit Class" : "Create New Class"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="class-name">Class Name</Label>
            <Input
              id="class-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., English 101 - Morning"
              maxLength={100}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="class-description">Description</Label>
            <Textarea
              id="class-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief description of the class..."
              maxLength={200}
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label>Class Color</Label>
            <div className="flex flex-wrap gap-2">
              {colorOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setColor(option.value)}
                  className={`w-8 h-8 rounded-full ${option.value} transition-all ${
                    color === option.value
                      ? "ring-2 ring-offset-2 ring-primary"
                      : "hover:scale-110"
                  }`}
                  title={option.label}
                />
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} disabled={!name.trim()}>
            {classToEdit ? "Save Changes" : "Create Class"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
