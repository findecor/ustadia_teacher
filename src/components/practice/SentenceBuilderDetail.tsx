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
  AlignJustify,
  Shuffle,
} from "lucide-react";
import type { SentenceBuilderSet, SentenceBuilderItem } from "@/pages/Practice";

interface SentenceBuilderDetailProps {
  set: SentenceBuilderSet;
  onBack: () => void;
  onUpdate: (set: SentenceBuilderSet) => void;
  onDelete: (id: string) => void;
}

export function SentenceBuilderDetail({
  set,
  onBack,
  onUpdate,
  onDelete,
}: SentenceBuilderDetailProps) {
  const [editedSet, setEditedSet] = useState<SentenceBuilderSet>(set);

  const handleSave = () => {
    onUpdate({
      ...editedSet,
      updatedAt: new Date().toISOString().split("T")[0],
    });
  };

  const addSentence = () => {
    const newSentence: SentenceBuilderItem = {
      id: Date.now().toString(),
      correctSentence: "",
      shuffledWords: [],
      hint: "",
      translation: "",
    };
    setEditedSet({
      ...editedSet,
      sentences: [...editedSet.sentences, newSentence],
    });
  };

  const updateSentence = (id: string, updates: Partial<SentenceBuilderItem>) => {
    setEditedSet({
      ...editedSet,
      sentences: editedSet.sentences.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    });
  };

  const removeSentence = (id: string) => {
    setEditedSet({
      ...editedSet,
      sentences: editedSet.sentences.filter((s) => s.id !== id),
    });
  };

  const shuffleWords = (sentence: SentenceBuilderItem) => {
    const words = sentence.correctSentence.split(/\s+/).filter(Boolean);
    const shuffled = [...words].sort(() => Math.random() - 0.5);
    updateSentence(sentence.id, { shuffledWords: shuffled });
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
                <AlignJustify className="h-5 w-5 text-primary" />
                <h1 className="text-2xl font-bold text-foreground">
                  {editedSet.title || "Untitled Set"}
                </h1>
                <Badge variant={editedSet.status === "published" ? "default" : "secondary"}>
                  {editedSet.status}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {editedSet.sentences.length} sentences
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

        {/* Sentences */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Sentences ({editedSet.sentences.length})</CardTitle>
            <Button size="sm" onClick={addSentence}>
              <Plus className="mr-2 h-4 w-4" />
              Add Sentence
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {editedSet.sentences.map((sentence, index) => (
              <Card key={sentence.id} className="bg-muted/30">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary shrink-0">
                      {index + 1}
                    </span>
                    <div className="flex-1 space-y-3">
                      <div className="space-y-2">
                        <Label className="text-xs">Correct Sentence</Label>
                        <div className="flex gap-2">
                          <Input
                            value={sentence.correctSentence}
                            onChange={(e) => updateSentence(sentence.id, { correctSentence: e.target.value })}
                            placeholder="Enter the correct sentence..."
                            className="flex-1"
                          />
                          <Button
                            variant="outline"
                            size="icon"
                            onClick={() => shuffleWords(sentence)}
                            title="Auto-shuffle words"
                          >
                            <Shuffle className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-xs">Shuffled Words (Preview)</Label>
                        <div className="flex flex-wrap gap-2 p-3 bg-background rounded-lg border min-h-[40px]">
                          {sentence.shuffledWords.length > 0 ? (
                            sentence.shuffledWords.map((word, idx) => (
                              <Badge key={idx} variant="secondary" className="text-sm">
                                {word}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-sm text-muted-foreground">
                              Click shuffle to generate words
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="space-y-2">
                          <Label className="text-xs">Hint (optional)</Label>
                          <Input
                            value={sentence.hint || ""}
                            onChange={(e) => updateSentence(sentence.id, { hint: e.target.value })}
                            placeholder="Enter hint..."
                          />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs">Translation (optional)</Label>
                          <Input
                            value={sentence.translation || ""}
                            onChange={(e) => updateSentence(sentence.id, { translation: e.target.value })}
                            placeholder="Enter translation..."
                          />
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeSentence(sentence.id)}
                      className="text-destructive shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            {editedSet.sentences.length === 0 && (
              <p className="text-center text-sm text-muted-foreground py-8">
                No sentences added yet. Click "Add Sentence" to start building your set.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
