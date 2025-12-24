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
  Headphones,
} from "lucide-react";
import { AudioUploader } from "@/components/assignments/AudioUploader";
import type { ListenTapSet, ListenTapItem } from "@/pages/Practice";

interface ListenTapDetailProps {
  set: ListenTapSet;
  onBack: () => void;
  onUpdate: (set: ListenTapSet) => void;
  onDelete: (id: string) => void;
}

export function ListenTapDetail({
  set,
  onBack,
  onUpdate,
  onDelete,
}: ListenTapDetailProps) {
  const [editedSet, setEditedSet] = useState<ListenTapSet>(set);

  const handleSave = () => {
    onUpdate({
      ...editedSet,
      updatedAt: new Date().toISOString().split("T")[0],
    });
  };

  const addItem = () => {
    const newItem: ListenTapItem = {
      id: Date.now().toString(),
      audioUrl: "",
      correctAnswer: "",
      options: ["", "", "", ""],
      transcript: "",
    };
    setEditedSet({
      ...editedSet,
      items: [...editedSet.items, newItem],
    });
  };

  const updateItem = (id: string, updates: Partial<ListenTapItem>) => {
    setEditedSet({
      ...editedSet,
      items: editedSet.items.map((i) => (i.id === id ? { ...i, ...updates } : i)),
    });
  };

  const removeItem = (id: string) => {
    setEditedSet({
      ...editedSet,
      items: editedSet.items.filter((i) => i.id !== id),
    });
  };

  const updateOption = (itemId: string, optionIndex: number, value: string) => {
    const item = editedSet.items.find((i) => i.id === itemId);
    if (item) {
      const newOptions = [...item.options];
      newOptions[optionIndex] = value;
      updateItem(itemId, { options: newOptions });
    }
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
                <Headphones className="h-5 w-5 text-primary" />
                <h1 className="text-2xl font-bold text-foreground">
                  {editedSet.title || "Untitled Set"}
                </h1>
                <Badge variant={editedSet.status === "published" ? "default" : "secondary"}>
                  {editedSet.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {editedSet.items.length} items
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
            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                value={editedSet.title}
                onChange={(e) => setEditedSet({ ...editedSet, title: e.target.value })}
                placeholder="Enter set title..."
              />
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

        {/* Items */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Listen & Tap Items ({editedSet.items.length})</CardTitle>
            <Button size="sm" onClick={addItem}>
              <Plus className="mr-2 h-4 w-4" />
              Add Item
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {editedSet.items.map((item, index) => (
              <Card key={item.id} className="bg-muted/30">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary shrink-0">
                      {index + 1}
                    </span>
                    <div className="flex-1 space-y-4">
                      {/* Audio Upload */}
                      <div className="space-y-2">
                        <Label className="text-xs">Audio File</Label>
                        <AudioUploader
                          audioUrl={item.audioUrl}
                          audioFileName={item.audioFileName}
                          onAudioChange={(file, url, fileName) => {
                            updateItem(item.id, {
                              audioUrl: url || "",
                              audioFileName: fileName || undefined,
                            });
                          }}
                        />
                      </div>

                      {/* Transcript */}
                      <div className="space-y-2">
                        <Label className="text-xs">Transcript (optional)</Label>
                        <Textarea
                          value={item.transcript || ""}
                          onChange={(e) => updateItem(item.id, { transcript: e.target.value })}
                          placeholder="Enter audio transcript..."
                          rows={2}
                        />
                      </div>

                      {/* Correct Answer */}
                      <div className="space-y-2">
                        <Label className="text-xs">Correct Answer</Label>
                        <Input
                          value={item.correctAnswer}
                          onChange={(e) => updateItem(item.id, { correctAnswer: e.target.value })}
                          placeholder="Enter the correct answer..."
                        />
                      </div>

                      {/* Options */}
                      <div className="space-y-2">
                        <Label className="text-xs">Answer Options</Label>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {item.options.map((opt, optIdx) => (
                            <div key={optIdx} className="flex items-center gap-2">
                              <span className="flex h-7 w-7 items-center justify-center rounded bg-muted text-xs font-medium shrink-0">
                                {String.fromCharCode(65 + optIdx)}
                              </span>
                              <Input
                                value={opt}
                                onChange={(e) => updateOption(item.id, optIdx, e.target.value)}
                                placeholder={`Option ${String.fromCharCode(65 + optIdx)}`}
                                className={opt === item.correctAnswer ? "border-green-500" : ""}
                              />
                            </div>
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          The option matching the correct answer will be highlighted in green
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeItem(item.id)}
                      className="text-destructive shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {editedSet.items.length === 0 && (
              <p className="text-center text-sm text-muted-foreground py-8">
                No items added yet. Click "Add Item" to start building your listen & tap set.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
