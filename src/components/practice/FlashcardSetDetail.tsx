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
  Layers,
  Volume2,
  Image,
} from "lucide-react";
import type { FlashcardSet, FlashcardWord } from "@/pages/Practice";

interface FlashcardSetDetailProps {
  set: FlashcardSet;
  onBack: () => void;
  onUpdate: (set: FlashcardSet) => void;
  onDelete: (id: string) => void;
}

export function FlashcardSetDetail({
  set,
  onBack,
  onUpdate,
  onDelete,
}: FlashcardSetDetailProps) {
  const [editedSet, setEditedSet] = useState<FlashcardSet>(set);

  const handleSave = () => {
    onUpdate({
      ...editedSet,
      updatedAt: new Date().toISOString().split("T")[0],
    });
  };

  const addWord = () => {
    const newWord: FlashcardWord = {
      id: Date.now().toString(),
      word: "",
      translation: "",
      example: "",
    };
    setEditedSet({
      ...editedSet,
      words: [...editedSet.words, newWord],
    });
  };

  const updateWord = (id: string, updates: Partial<FlashcardWord>) => {
    setEditedSet({
      ...editedSet,
      words: editedSet.words.map((w) => (w.id === id ? { ...w, ...updates } : w)),
    });
  };

  const removeWord = (id: string) => {
    setEditedSet({
      ...editedSet,
      words: editedSet.words.filter((w) => w.id !== id),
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
                <Layers className="h-5 w-5 text-primary" />
                <h1 className="text-2xl font-bold text-foreground">
                  {editedSet.title || "Untitled Set"}
                </h1>
                <Badge variant={editedSet.status === "published" ? "default" : "secondary"}>
                  {editedSet.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {editedSet.words.length} words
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

        {/* Words */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Words ({editedSet.words.length})</CardTitle>
            <Button size="sm" onClick={addWord}>
              <Plus className="mr-2 h-4 w-4" />
              Add Word
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {editedSet.words.map((word, index) => (
              <Card key={word.id} className="bg-muted/30">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary shrink-0">
                      {index + 1}
                    </span>
                    <div className="flex-1 space-y-3">
                      <div className="space-y-3">
                        <div className="space-y-2">
                          <Label className="text-xs">Word</Label>
                          <Input
                            value={word.word}
                            onChange={(e) => updateWord(word.id, { word: e.target.value })}
                            placeholder="Enter word..."
                            className="w-full"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Translation</Label>
                          <Input
                            value={word.translation}
                            onChange={(e) => updateWord(word.id, { translation: e.target.value })}
                            placeholder="Enter translation..."
                            className="w-full"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-xs">Example Sentence</Label>
                        <Textarea
                          value={word.example || ""}
                          onChange={(e) => updateWord(word.id, { example: e.target.value })}
                          placeholder="Enter example sentence..."
                          rows={2}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled>
                          <Volume2 className="mr-2 h-4 w-4" />
                          Add Audio
                        </Button>
                        <Button variant="outline" size="sm" disabled>
                          <Image className="mr-2 h-4 w-4" />
                          Add Image
                        </Button>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeWord(word.id)}
                      className="text-destructive shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {editedSet.words.length === 0 && (
              <p className="text-center text-sm text-muted-foreground py-8">
                No words added yet. Click "Add Word" to start building your flashcard set.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
