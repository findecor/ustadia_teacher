import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  Save,
  Trash2,
  Plus,
  X,
  Shuffle,
  ArrowRight,
} from "lucide-react";
import type { WordMatchSet, WordMatchPair } from "@/pages/Practice";

interface WordMatchDetailProps {
  set: WordMatchSet;
  onBack: () => void;
  onUpdate: (set: WordMatchSet) => void;
  onDelete: (id: string) => void;
}

export function WordMatchDetail({
  set,
  onBack,
  onUpdate,
  onDelete,
}: WordMatchDetailProps) {
  const [editedSet, setEditedSet] = useState<WordMatchSet>(set);

  const handleSave = () => {
    onUpdate({
      ...editedSet,
      updatedAt: new Date().toISOString().split("T")[0],
    });
  };

  const addPair = () => {
    const newPair: WordMatchPair = {
      id: Date.now().toString(),
      word: "",
      match: "",
    };
    setEditedSet({
      ...editedSet,
      pairs: [...editedSet.pairs, newPair],
    });
  };

  const updatePair = (id: string, updates: Partial<WordMatchPair>) => {
    setEditedSet({
      ...editedSet,
      pairs: editedSet.pairs.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    });
  };

  const removePair = (id: string) => {
    setEditedSet({
      ...editedSet,
      pairs: editedSet.pairs.filter((p) => p.id !== id),
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <div className="flex items-center gap-2">
                <Shuffle className="h-5 w-5 text-primary" />
                <h1 className="text-2xl font-bold text-foreground">
                  {editedSet.title || "Untitled Set"}
                </h1>
                <Badge variant={editedSet.status === "published" ? "default" : "secondary"}>
                  {editedSet.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {editedSet.pairs.length} pairs
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setEditedSet({
                  ...editedSet,
                  status: editedSet.status === "published" ? "draft" : "published",
                });
              }}
            >
              {editedSet.status === "published" ? "Unpublish" : "Publish"}
            </Button>
            <Button variant="destructive" size="icon" onClick={() => onDelete(set.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" />
              Save
            </Button>
          </div>
        </div>

        {/* Set Details */}
        <Card>
          <CardHeader>
            <CardTitle>Set Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input
                  value={editedSet.title}
                  onChange={(e) => setEditedSet({ ...editedSet, title: e.target.value })}
                  placeholder="Enter set title..."
                />
              </div>
              <div className="space-y-2">
                <Label>Time Limit (seconds)</Label>
                <Input
                  type="number"
                  value={editedSet.timeLimit || 60}
                  onChange={(e) => setEditedSet({ ...editedSet, timeLimit: parseInt(e.target.value) || 60 })}
                  min={0}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={editedSet.description}
                onChange={(e) => setEditedSet({ ...editedSet, description: e.target.value })}
                placeholder="Enter description..."
                rows={2}
              />
            </div>
          </CardContent>
        </Card>

        {/* Pairs */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Word Pairs ({editedSet.pairs.length})</CardTitle>
            <Button size="sm" onClick={addPair}>
              <Plus className="mr-2 h-4 w-4" />
              Add Pair
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {editedSet.pairs.map((pair, index) => (
              <Card key={pair.id} className="bg-muted/30">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary shrink-0">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <Input
                          value={pair.word}
                          onChange={(e) => updatePair(pair.id, { word: e.target.value })}
                          placeholder="Word..."
                          className="flex-1"
                        />
                        <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                        <Input
                          value={pair.match}
                          onChange={(e) => updatePair(pair.id, { match: e.target.value })}
                          placeholder="Match..."
                          className="flex-1"
                        />
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removePair(pair.id)}
                      className="text-destructive shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {editedSet.pairs.length === 0 && (
              <p className="text-center text-sm text-muted-foreground py-8">
                No pairs added yet. Click "Add Pair" to start building your word match set.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
