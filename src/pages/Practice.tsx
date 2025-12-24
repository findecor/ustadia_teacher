import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Plus,
  Search,
  Layers,
  Shuffle,
  AlignJustify,
  Headphones,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Copy,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CreateFlashcardSetDialog } from "@/components/practice/CreateFlashcardSetDialog";
import { CreateWordMatchDialog } from "@/components/practice/CreateWordMatchDialog";
import { CreateSentenceBuilderDialog } from "@/components/practice/CreateSentenceBuilderDialog";
import { CreateListenTapDialog } from "@/components/practice/CreateListenTapDialog";
import { FlashcardSetDetail } from "@/components/practice/FlashcardSetDetail";
import { WordMatchDetail } from "@/components/practice/WordMatchDetail";
import { SentenceBuilderDetail } from "@/components/practice/SentenceBuilderDetail";
import { ListenTapDetail } from "@/components/practice/ListenTapDetail";

// Types
export interface FlashcardWord {
  id: string;
  word: string;
  translation: string;
  example?: string;
  audioUrl?: string;
  imageUrl?: string;
}

export interface FlashcardSet {
  id: string;
  title: string;
  description: string;
  words: FlashcardWord[];
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
}

export interface WordMatchPair {
  id: string;
  word: string;
  match: string;
}

export interface WordMatchSet {
  id: string;
  title: string;
  description: string;
  pairs: WordMatchPair[];
  timeLimit?: number;
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
}

export interface SentenceBuilderItem {
  id: string;
  correctSentence: string;
  shuffledWords: string[];
  hint?: string;
  translation?: string;
}

export interface SentenceBuilderSet {
  id: string;
  title: string;
  description: string;
  sentences: SentenceBuilderItem[];
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
}

export interface ListenTapItem {
  id: string;
  audioUrl: string;
  audioFileName?: string;
  correctAnswer: string;
  options: string[];
  transcript?: string;
}

export interface ListenTapSet {
  id: string;
  title: string;
  description: string;
  items: ListenTapItem[];
  status: "draft" | "published";
  createdAt: string;
  updatedAt: string;
}

// Mock Data
const FLASHCARD_SETS: FlashcardSet[] = [
  {
    id: "1",
    title: "Essential Business Vocabulary",
    description: "Common words used in business contexts",
    words: [
      { id: "1", word: "negotiate", translation: "переговорить", example: "We need to negotiate the terms." },
      { id: "2", word: "deadline", translation: "крайний срок", example: "The deadline is tomorrow." },
      { id: "3", word: "revenue", translation: "доход", example: "Our revenue increased this quarter." },
    ],
    status: "published",
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
  },
  {
    id: "2",
    title: "Travel Phrases",
    description: "Useful phrases for traveling abroad",
    words: [
      { id: "1", word: "departure", translation: "отправление", example: "The departure is at 8 AM." },
      { id: "2", word: "boarding pass", translation: "посадочный талон", example: "Please show your boarding pass." },
    ],
    status: "draft",
    createdAt: "2024-01-18",
    updatedAt: "2024-01-18",
  },
];

const WORD_MATCH_SETS: WordMatchSet[] = [
  {
    id: "1",
    title: "Synonyms Practice",
    description: "Match words with their synonyms",
    pairs: [
      { id: "1", word: "happy", match: "joyful" },
      { id: "2", word: "sad", match: "unhappy" },
      { id: "3", word: "fast", match: "quick" },
    ],
    timeLimit: 60,
    status: "published",
    createdAt: "2024-01-10",
    updatedAt: "2024-01-12",
  },
];

const SENTENCE_BUILDER_SETS: SentenceBuilderSet[] = [
  {
    id: "1",
    title: "Present Perfect Practice",
    description: "Build sentences using present perfect tense",
    sentences: [
      {
        id: "1",
        correctSentence: "I have been to London",
        shuffledWords: ["been", "I", "London", "have", "to"],
        hint: "Use present perfect",
        translation: "Я был в Лондоне",
      },
      {
        id: "2",
        correctSentence: "She has never seen snow",
        shuffledWords: ["seen", "She", "never", "has", "snow"],
        translation: "Она никогда не видела снег",
      },
    ],
    status: "published",
    createdAt: "2024-01-08",
    updatedAt: "2024-01-10",
  },
];

const LISTEN_TAP_SETS: ListenTapSet[] = [
  {
    id: "1",
    title: "Listening Comprehension - Beginner",
    description: "Listen and select the correct word",
    items: [
      {
        id: "1",
        audioUrl: "",
        correctAnswer: "apple",
        options: ["apple", "banana", "orange", "grape"],
        transcript: "Please give me an apple.",
      },
      {
        id: "2",
        audioUrl: "",
        correctAnswer: "morning",
        options: ["morning", "evening", "afternoon", "night"],
        transcript: "Good morning!",
      },
    ],
    status: "published",
    createdAt: "2024-01-05",
    updatedAt: "2024-01-07",
  },
];

type PracticeType = "flashcard" | "word-match" | "sentence-builder" | "listen-tap";

export default function Practice() {
  const [activeTab, setActiveTab] = useState<PracticeType>("flashcard");
  const [searchQuery, setSearchQuery] = useState("");
  
  // Flashcard state
  const [flashcardSets, setFlashcardSets] = useState<FlashcardSet[]>(FLASHCARD_SETS);
  const [selectedFlashcardSet, setSelectedFlashcardSet] = useState<FlashcardSet | null>(null);
  const [showCreateFlashcard, setShowCreateFlashcard] = useState(false);
  
  // Word Match state
  const [wordMatchSets, setWordMatchSets] = useState<WordMatchSet[]>(WORD_MATCH_SETS);
  const [selectedWordMatchSet, setSelectedWordMatchSet] = useState<WordMatchSet | null>(null);
  const [showCreateWordMatch, setShowCreateWordMatch] = useState(false);
  
  // Sentence Builder state
  const [sentenceBuilderSets, setSentenceBuilderSets] = useState<SentenceBuilderSet[]>(SENTENCE_BUILDER_SETS);
  const [selectedSentenceBuilderSet, setSelectedSentenceBuilderSet] = useState<SentenceBuilderSet | null>(null);
  const [showCreateSentenceBuilder, setShowCreateSentenceBuilder] = useState(false);
  
  // Listen & Tap state
  const [listenTapSets, setListenTapSets] = useState<ListenTapSet[]>(LISTEN_TAP_SETS);
  const [selectedListenTapSet, setSelectedListenTapSet] = useState<ListenTapSet | null>(null);
  const [showCreateListenTap, setShowCreateListenTap] = useState(false);

  const getPracticeIcon = (type: PracticeType) => {
    switch (type) {
      case "flashcard": return Layers;
      case "word-match": return Shuffle;
      case "sentence-builder": return AlignJustify;
      case "listen-tap": return Headphones;
    }
  };

  const renderSetCard = (
    set: { id: string; title: string; description: string; status: string; createdAt: string },
    itemCount: number,
    itemLabel: string,
    onView: () => void,
    onDelete: () => void,
    onDuplicate: () => void
  ) => (
    <Card 
      key={set.id} 
      className="group hover:shadow-md transition-all cursor-pointer"
      onClick={onView}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-foreground truncate">{set.title}</h3>
              <Badge variant={set.status === "published" ? "default" : "secondary"}>
                {set.status}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
              {set.description}
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span>{itemCount} {itemLabel}</span>
              <span>Created {set.createdAt}</span>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onView(); }}>
                <Eye className="mr-2 h-4 w-4" />
                View & Edit
              </DropdownMenuItem>
              <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDuplicate(); }}>
                <Copy className="mr-2 h-4 w-4" />
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={(e) => { e.stopPropagation(); onDelete(); }}
                className="text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );

  // If viewing a specific set detail
  if (selectedFlashcardSet) {
    return (
      <FlashcardSetDetail
        set={selectedFlashcardSet}
        onBack={() => setSelectedFlashcardSet(null)}
        onUpdate={(updated) => {
          setFlashcardSets(flashcardSets.map(s => s.id === updated.id ? updated : s));
          setSelectedFlashcardSet(updated);
        }}
        onDelete={(id) => {
          setFlashcardSets(flashcardSets.filter(s => s.id !== id));
          setSelectedFlashcardSet(null);
        }}
      />
    );
  }

  if (selectedWordMatchSet) {
    return (
      <WordMatchDetail
        set={selectedWordMatchSet}
        onBack={() => setSelectedWordMatchSet(null)}
        onUpdate={(updated) => {
          setWordMatchSets(wordMatchSets.map(s => s.id === updated.id ? updated : s));
          setSelectedWordMatchSet(updated);
        }}
        onDelete={(id) => {
          setWordMatchSets(wordMatchSets.filter(s => s.id !== id));
          setSelectedWordMatchSet(null);
        }}
      />
    );
  }

  if (selectedSentenceBuilderSet) {
    return (
      <SentenceBuilderDetail
        set={selectedSentenceBuilderSet}
        onBack={() => setSelectedSentenceBuilderSet(null)}
        onUpdate={(updated) => {
          setSentenceBuilderSets(sentenceBuilderSets.map(s => s.id === updated.id ? updated : s));
          setSelectedSentenceBuilderSet(updated);
        }}
        onDelete={(id) => {
          setSentenceBuilderSets(sentenceBuilderSets.filter(s => s.id !== id));
          setSelectedSentenceBuilderSet(null);
        }}
      />
    );
  }

  if (selectedListenTapSet) {
    return (
      <ListenTapDetail
        set={selectedListenTapSet}
        onBack={() => setSelectedListenTapSet(null)}
        onUpdate={(updated) => {
          setListenTapSets(listenTapSets.map(s => s.id === updated.id ? updated : s));
          setSelectedListenTapSet(updated);
        }}
        onDelete={(id) => {
          setListenTapSets(listenTapSets.filter(s => s.id !== id));
          setSelectedListenTapSet(null);
        }}
      />
    );
  }

  const filteredFlashcards = flashcardSets.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredWordMatch = wordMatchSets.filter(s =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSentenceBuilder = sentenceBuilderSets.filter(s =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredListenTap = listenTapSets.filter(s =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Practice</h1>
            <p className="text-muted-foreground mt-1">
              Create and manage interactive practice activities
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as PracticeType)}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <TabsList className="grid w-full sm:w-auto grid-cols-4">
              <TabsTrigger value="flashcard" className="flex items-center gap-2">
                <Layers className="h-4 w-4" />
                <span className="hidden sm:inline">Flashcards</span>
              </TabsTrigger>
              <TabsTrigger value="word-match" className="flex items-center gap-2">
                <Shuffle className="h-4 w-4" />
                <span className="hidden sm:inline">Word Match</span>
              </TabsTrigger>
              <TabsTrigger value="sentence-builder" className="flex items-center gap-2">
                <AlignJustify className="h-4 w-4" />
                <span className="hidden sm:inline">Sentence</span>
              </TabsTrigger>
              <TabsTrigger value="listen-tap" className="flex items-center gap-2">
                <Headphones className="h-4 w-4" />
                <span className="hidden sm:inline">Listen & Tap</span>
              </TabsTrigger>
            </TabsList>

            <div className="flex items-center gap-2">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              {activeTab === "flashcard" && (
                <Button onClick={() => setShowCreateFlashcard(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  New Set
                </Button>
              )}
              {activeTab === "word-match" && (
                <Button onClick={() => setShowCreateWordMatch(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  New Set
                </Button>
              )}
              {activeTab === "sentence-builder" && (
                <Button onClick={() => setShowCreateSentenceBuilder(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  New Set
                </Button>
              )}
              {activeTab === "listen-tap" && (
                <Button onClick={() => setShowCreateListenTap(true)}>
                  <Plus className="mr-2 h-4 w-4" />
                  New Set
                </Button>
              )}
            </div>
          </div>

          {/* Flashcard Tab */}
          <TabsContent value="flashcard" className="mt-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredFlashcards.map((set) =>
                renderSetCard(
                  set,
                  set.words.length,
                  "words",
                  () => setSelectedFlashcardSet(set),
                  () => setFlashcardSets(flashcardSets.filter(s => s.id !== set.id)),
                  () => {
                    const duplicate: FlashcardSet = {
                      ...set,
                      id: Date.now().toString(),
                      title: `${set.title} (Copy)`,
                      status: "draft",
                      createdAt: new Date().toISOString().split("T")[0],
                      updatedAt: new Date().toISOString().split("T")[0],
                    };
                    setFlashcardSets([...flashcardSets, duplicate]);
                  }
                )
              )}
              {filteredFlashcards.length === 0 && (
                <Card className="col-span-full">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Layers className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No flashcard sets found</p>
                    <Button 
                      variant="outline" 
                      className="mt-4"
                      onClick={() => setShowCreateFlashcard(true)}
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      Create First Set
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Word Match Tab */}
          <TabsContent value="word-match" className="mt-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredWordMatch.map((set) =>
                renderSetCard(
                  set,
                  set.pairs.length,
                  "pairs",
                  () => setSelectedWordMatchSet(set),
                  () => setWordMatchSets(wordMatchSets.filter(s => s.id !== set.id)),
                  () => {
                    const duplicate: WordMatchSet = {
                      ...set,
                      id: Date.now().toString(),
                      title: `${set.title} (Copy)`,
                      status: "draft",
                      createdAt: new Date().toISOString().split("T")[0],
                      updatedAt: new Date().toISOString().split("T")[0],
                    };
                    setWordMatchSets([...wordMatchSets, duplicate]);
                  }
                )
              )}
              {filteredWordMatch.length === 0 && (
                <Card className="col-span-full">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Shuffle className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No word match sets found</p>
                    <Button 
                      variant="outline" 
                      className="mt-4"
                      onClick={() => setShowCreateWordMatch(true)}
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      Create First Set
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Sentence Builder Tab */}
          <TabsContent value="sentence-builder" className="mt-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredSentenceBuilder.map((set) =>
                renderSetCard(
                  set,
                  set.sentences.length,
                  "sentences",
                  () => setSelectedSentenceBuilderSet(set),
                  () => setSentenceBuilderSets(sentenceBuilderSets.filter(s => s.id !== set.id)),
                  () => {
                    const duplicate: SentenceBuilderSet = {
                      ...set,
                      id: Date.now().toString(),
                      title: `${set.title} (Copy)`,
                      status: "draft",
                      createdAt: new Date().toISOString().split("T")[0],
                      updatedAt: new Date().toISOString().split("T")[0],
                    };
                    setSentenceBuilderSets([...sentenceBuilderSets, duplicate]);
                  }
                )
              )}
              {filteredSentenceBuilder.length === 0 && (
                <Card className="col-span-full">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <AlignJustify className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No sentence builder sets found</p>
                    <Button 
                      variant="outline" 
                      className="mt-4"
                      onClick={() => setShowCreateSentenceBuilder(true)}
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      Create First Set
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>

          {/* Listen & Tap Tab */}
          <TabsContent value="listen-tap" className="mt-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredListenTap.map((set) =>
                renderSetCard(
                  set,
                  set.items.length,
                  "items",
                  () => setSelectedListenTapSet(set),
                  () => setListenTapSets(listenTapSets.filter(s => s.id !== set.id)),
                  () => {
                    const duplicate: ListenTapSet = {
                      ...set,
                      id: Date.now().toString(),
                      title: `${set.title} (Copy)`,
                      status: "draft",
                      createdAt: new Date().toISOString().split("T")[0],
                      updatedAt: new Date().toISOString().split("T")[0],
                    };
                    setListenTapSets([...listenTapSets, duplicate]);
                  }
                )
              )}
              {filteredListenTap.length === 0 && (
                <Card className="col-span-full">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <Headphones className="h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No listen & tap sets found</p>
                    <Button 
                      variant="outline" 
                      className="mt-4"
                      onClick={() => setShowCreateListenTap(true)}
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      Create First Set
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialogs */}
      <CreateFlashcardSetDialog
        open={showCreateFlashcard}
        onOpenChange={setShowCreateFlashcard}
        onCreate={(newSet) => {
          setFlashcardSets([...flashcardSets, newSet]);
          setShowCreateFlashcard(false);
        }}
      />

      <CreateWordMatchDialog
        open={showCreateWordMatch}
        onOpenChange={setShowCreateWordMatch}
        onCreate={(newSet) => {
          setWordMatchSets([...wordMatchSets, newSet]);
          setShowCreateWordMatch(false);
        }}
      />

      <CreateSentenceBuilderDialog
        open={showCreateSentenceBuilder}
        onOpenChange={setShowCreateSentenceBuilder}
        onCreate={(newSet) => {
          setSentenceBuilderSets([...sentenceBuilderSets, newSet]);
          setShowCreateSentenceBuilder(false);
        }}
      />

      <CreateListenTapDialog
        open={showCreateListenTap}
        onOpenChange={setShowCreateListenTap}
        onCreate={(newSet) => {
          setListenTapSets([...listenTapSets, newSet]);
          setShowCreateListenTap(false);
        }}
      />
    </DashboardLayout>
  );
}
