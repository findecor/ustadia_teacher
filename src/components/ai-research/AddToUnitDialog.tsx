import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  FolderOpen,
  Layers,
  CheckCircle2,
  Plus,
} from "lucide-react";
import type { GeneratedSection } from "./StudioGeneratorDialog";

interface Method {
  id: string;
  title: string;
  units: Unit[];
}

interface Unit {
  id: string;
  title: string;
}

interface AddToUnitDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sections: GeneratedSection[];
  onConfirm: (methodId: string, unitId: string, sections: GeneratedSection[]) => void;
}

// Mock methods data - in real app this would come from context/props
const mockMethods: Method[] = [
  {
    id: "1",
    title: "Business English Fundamentals",
    units: [
      { id: "u1", title: "Introduction to Business Writing" },
      { id: "u2", title: "Presentations & Meetings" },
    ],
  },
  {
    id: "2",
    title: "IELTS Preparation Course",
    units: [
      { id: "u3", title: "Reading Strategies" },
    ],
  },
  {
    id: "3",
    title: "Conversational English",
    units: [],
  },
];

export function AddToUnitDialog({
  open,
  onOpenChange,
  sections,
  onConfirm,
}: AddToUnitDialogProps) {
  const [selectedMethod, setSelectedMethod] = useState<string>("");
  const [selectedUnit, setSelectedUnit] = useState<string>("");

  const currentMethod = mockMethods.find((m) => m.id === selectedMethod);
  const availableUnits = currentMethod?.units || [];

  const handleConfirm = () => {
    if (selectedMethod && selectedUnit) {
      onConfirm(selectedMethod, selectedUnit, sections);
      handleClose();
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    setSelectedMethod("");
    setSelectedUnit("");
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-primary" />
            Add to Unit
          </DialogTitle>
          <DialogDescription>
            Choose a Teaching Method and Unit to add {sections.length} generated section(s).
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Sections Preview */}
          <div className="space-y-2">
            <Label>Sections to add</Label>
            <ScrollArea className="h-[100px] border rounded-lg">
              <div className="p-2 space-y-1">
                {sections.map((section) => (
                  <div
                    key={section.id}
                    className="flex items-center gap-2 p-2 rounded-md bg-muted/50"
                  >
                    <Badge variant="outline" className="text-xs capitalize shrink-0">
                      {section.type}
                    </Badge>
                    <span className="text-sm truncate">{section.title}</span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Method Selection */}
          <div className="space-y-2">
            <Label>Teaching Method</Label>
            <Select value={selectedMethod} onValueChange={(v) => {
              setSelectedMethod(v);
              setSelectedUnit("");
            }}>
              <SelectTrigger>
                <SelectValue placeholder="Select a method..." />
              </SelectTrigger>
              <SelectContent>
                {mockMethods.map((method) => (
                  <SelectItem key={method.id} value={method.id}>
                    <div className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                      <span>{method.title}</span>
                      <Badge variant="secondary" className="ml-auto text-xs">
                        {method.units.length} units
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Unit Selection */}
          <div className="space-y-2">
            <Label>Unit</Label>
            <Select
              value={selectedUnit}
              onValueChange={setSelectedUnit}
              disabled={!selectedMethod || availableUnits.length === 0}
            >
              <SelectTrigger>
                <SelectValue
                  placeholder={
                    !selectedMethod
                      ? "Select a method first..."
                      : availableUnits.length === 0
                      ? "No units available"
                      : "Select a unit..."
                  }
                />
              </SelectTrigger>
              <SelectContent>
                {availableUnits.map((unit) => (
                  <SelectItem key={unit.id} value={unit.id}>
                    <div className="flex items-center gap-2">
                      <FolderOpen className="h-4 w-4 text-muted-foreground" />
                      <span>{unit.title}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedMethod && availableUnits.length === 0 && (
              <p className="text-xs text-muted-foreground">
                This method has no units. Create a unit first in the Lessons page.
              </p>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!selectedMethod || !selectedUnit}
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Sections
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
