import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { WordMatchSet } from "@/pages/Practice";

interface CreateWordMatchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreate: (set: WordMatchSet) => void;
}

export function CreateWordMatchDialog({
  open,
  onOpenChange,
  onCreate,
}: CreateWordMatchDialogProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [timeLimit, setTimeLimit] = useState(60);

  const handleCreate = () => {
    if (!title.trim()) return;

    const newSet: WordMatchSet = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      pairs: [],
      timeLimit,
      status: "draft",
      createdAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0],
    };

    onCreate(newSet);
    setTitle("");
    setDescription("");
    setTimeLimit(60);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create Word Match Set</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Synonyms Practice"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe this word match set..."
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="timeLimit">Time Limit (seconds)</Label>
            <Input
              id="timeLimit"
              type="number"
              value={timeLimit}
              onChange={(e) => setTimeLimit(parseInt(e.target.value) || 60)}
              min={0}
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={!title.trim()}>
              Create Set
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
