import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  FileText,
  Link as LinkIcon,
  Youtube,
  Mic,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Volume2,
  ExternalLink,
  Copy,
  Download,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";

interface Source {
  id: string;
  title: string;
  type: "pdf" | "link" | "youtube" | "audio" | "text";
  content?: string;
  addedAt: Date;
  // Additional fields for different source types
  pages?: PageContent[];
  sections?: SectionContent[];
  videoId?: string;
  transcript?: TranscriptItem[];
  audioUrl?: string;
}

interface PageContent {
  pageNumber: number;
  content: string;
  imageUrl?: string;
}

interface SectionContent {
  id: string;
  title: string;
  content: string;
  type: "heading" | "paragraph" | "list" | "quote" | "code";
}

interface TranscriptItem {
  timestamp: string;
  text: string;
  speaker?: string;
}

interface SourceDetailViewProps {
  source: Source;
  onBack: () => void;
  onTextClick?: (text: string) => void;
}

// Mock data for demonstration
const getMockPdfPages = (): PageContent[] => [
  { pageNumber: 1, content: "# Chapter 1: Introduction to English Grammar\n\nThis comprehensive guide covers the fundamental aspects of English grammar, including parts of speech, sentence structure, and common grammatical rules.\n\n## What is Grammar?\n\nGrammar is the system of rules that governs how words are combined to form sentences in a language." },
  { pageNumber: 2, content: "# Parts of Speech\n\n## Nouns\nNouns are words that represent people, places, things, or ideas.\n\n**Examples:**\n- Person: teacher, student\n- Place: school, city\n- Thing: book, computer\n- Idea: freedom, love\n\n## Verbs\nVerbs express actions or states of being." },
  { pageNumber: 3, content: "# Sentence Structure\n\n## Subject and Predicate\n\nEvery complete sentence contains a subject (who or what the sentence is about) and a predicate (what the subject does or is).\n\n**Example:**\n- The cat (subject) sleeps on the couch (predicate).\n\n## Types of Sentences\n1. Declarative\n2. Interrogative\n3. Imperative\n4. Exclamatory" },
  { pageNumber: 4, content: "# Tenses\n\n## Present Tense\nUsed for actions happening now or habitual actions.\n\n## Past Tense\nUsed for completed actions in the past.\n\n## Future Tense\nUsed for actions that will happen.\n\n### Examples:\n- I walk (present)\n- I walked (past)\n- I will walk (future)" },
];

const getMockLinkSections = (): SectionContent[] => [
  { id: "1", title: "Overview", content: "Oxford English Grammar is a comprehensive resource for learning English grammar at all levels. It provides clear explanations and practical examples.", type: "heading" },
  { id: "2", title: "Key Features", content: "• Comprehensive coverage of grammar rules\n• Clear and concise explanations\n• Practical examples for each concept\n• Exercises for practice\n• Progressive difficulty levels", type: "list" },
  { id: "3", title: "Grammar Basics", content: "Understanding the fundamentals of English grammar is essential for effective communication. This section covers the building blocks of language including nouns, verbs, adjectives, and adverbs.", type: "paragraph" },
  { id: "4", title: "Advanced Topics", content: "For advanced learners, the guide includes complex sentence structures, conditional forms, subjunctive mood, and nuanced usage of tenses.", type: "paragraph" },
  { id: "5", title: "Expert Quote", content: "Grammar is the logic of speech, even as logic is the grammar of reason. - Richard Chenevix Trench", type: "quote" },
];

const getMockTranscript = (): TranscriptItem[] => [
  { timestamp: "0:00", text: "Welcome to this comprehensive guide on English grammar.", speaker: "Instructor" },
  { timestamp: "0:15", text: "Today we'll be covering the fundamental concepts that every English learner should know.", speaker: "Instructor" },
  { timestamp: "0:32", text: "Let's start with the parts of speech. These are the building blocks of any sentence.", speaker: "Instructor" },
  { timestamp: "0:48", text: "First, we have nouns. Nouns are words that represent people, places, things, or ideas.", speaker: "Instructor" },
  { timestamp: "1:05", text: "For example, words like 'teacher', 'London', 'book', and 'happiness' are all nouns.", speaker: "Instructor" },
  { timestamp: "1:22", text: "Next, let's discuss verbs. Verbs express actions or states of being.", speaker: "Instructor" },
  { timestamp: "1:38", text: "Words like 'run', 'think', 'is', and 'become' are examples of verbs.", speaker: "Instructor" },
  { timestamp: "1:55", text: "Understanding these basic parts of speech will help you construct proper sentences.", speaker: "Instructor" },
  { timestamp: "2:12", text: "Now let's move on to sentence structure and how these parts work together.", speaker: "Instructor" },
];

export const SourceDetailView = ({ source, onBack, onTextClick }: SourceDetailViewProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(80);
  const [zoom, setZoom] = useState(100);

  // Get mock data based on source type
  const pages = source.pages || getMockPdfPages();
  const sections = source.sections || getMockLinkSections();
  const transcript = source.transcript || getMockTranscript();
  const videoId = source.videoId || "dQw4w9WgXcQ"; // Default video ID for demo

  const totalPages = pages.length;
  const duration = 180; // 3 minutes in seconds

  const getSourceIcon = (type: Source["type"]) => {
    switch (type) {
      case "pdf": return FileText;
      case "link": return LinkIcon;
      case "youtube": return Youtube;
      case "audio": return Mic;
      default: return FileText;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const Icon = getSourceIcon(source.type);

  const renderPdfView = () => (
    <div className="flex flex-col h-full">
      {/* PDF Toolbar */}
      <div className="flex items-center justify-between p-3 border-b border-border bg-muted/50">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} disabled={currentPage === 1}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium px-2">
            Page {currentPage} of {totalPages}
          </span>
          <Button variant="outline" size="sm" onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))} disabled={currentPage === totalPages}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setZoom(Math.max(50, zoom - 10))}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <span className="text-sm w-12 text-center">{zoom}%</span>
          <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setZoom(Math.min(200, zoom + 10))}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Page Navigator */}
      <div className="flex flex-1 overflow-hidden">
        <ScrollArea className="w-24 border-r border-border bg-muted/30">
          <div className="p-2 space-y-2">
            {pages.map((page) => (
              <div
                key={page.pageNumber}
                onClick={() => setCurrentPage(page.pageNumber)}
                className={`p-2 rounded cursor-pointer text-center text-xs transition-colors ${
                  currentPage === page.pageNumber
                    ? "bg-primary text-primary-foreground"
                    : "bg-background hover:bg-muted border border-border"
                }`}
              >
                <div className="aspect-[3/4] bg-background rounded mb-1 flex items-center justify-center text-muted-foreground border">
                  {page.pageNumber}
                </div>
                <span>Page {page.pageNumber}</span>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Page Content */}
        <ScrollArea className="flex-1">
          <div className="p-6" style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top left' }}>
            <div 
              className="bg-background rounded-lg border border-border p-8 shadow-sm min-h-[500px] cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => onTextClick?.(pages[currentPage - 1]?.content || "")}
            >
              <div className="prose prose-sm max-w-none dark:prose-invert whitespace-pre-wrap">
                {pages[currentPage - 1]?.content || "No content available"}
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );

  const renderLinkView = () => (
    <div className="flex flex-col h-full">
      {/* Link Header */}
      <div className="flex items-center justify-between p-3 border-b border-border bg-muted/50">
        <div className="flex items-center gap-2">
          <Badge variant="secondary">Analyzed</Badge>
          <span className="text-sm text-muted-foreground">{sections.length} sections found</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ExternalLink className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <Copy className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Sections */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4">
          {sections.map((section, index) => (
            <div 
              key={section.id} 
              className="bg-background rounded-lg border border-border p-4 hover:border-primary/50 transition-colors cursor-pointer"
              onClick={() => onTextClick?.(section.content)}
            >
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-xs capitalize">{section.type}</Badge>
                <span className="text-xs text-muted-foreground">Section {index + 1}</span>
              </div>
              <h3 className="font-semibold text-foreground mb-2">{section.title}</h3>
              <div className={`text-sm text-muted-foreground whitespace-pre-wrap ${
                section.type === "quote" ? "italic border-l-2 border-primary pl-4" : ""
              } ${section.type === "code" ? "font-mono bg-muted p-2 rounded" : ""}`}>
                {section.content}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );

  const renderYoutubeView = () => (
    <div className="flex flex-col h-full">
      {/* Video Embed */}
      <div className="relative aspect-video bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          className="absolute inset-0 w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      {/* Transcript Tabs */}
      <Tabs defaultValue="transcript" className="flex-1 flex flex-col">
        <div className="border-b border-border">
          <TabsList className="w-full justify-start rounded-none bg-transparent p-0">
            <TabsTrigger value="transcript" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
              Transcript
            </TabsTrigger>
            <TabsTrigger value="summary" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
              Summary
            </TabsTrigger>
            <TabsTrigger value="notes" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary">
              Notes
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="transcript" className="flex-1 m-0">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-3">
              {transcript.map((item, index) => (
                <div 
                  key={index} 
                  className="flex gap-3 hover:bg-muted/50 p-2 rounded-lg cursor-pointer transition-colors"
                  onClick={() => onTextClick?.(item.text)}
                >
                  <Badge variant="outline" className="text-xs font-mono shrink-0">
                    {item.timestamp}
                  </Badge>
                  <div className="flex-1">
                    {item.speaker && (
                      <span className="text-xs font-medium text-primary mr-2">{item.speaker}:</span>
                    )}
                    <span className="text-sm text-foreground">{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="summary" className="flex-1 m-0">
          <ScrollArea className="h-full">
            <div className="p-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <h3 className="font-semibold mb-2">Video Summary</h3>
                <p className="text-sm text-muted-foreground">
                  This video provides a comprehensive introduction to English grammar fundamentals. 
                  Key topics covered include parts of speech (nouns, verbs, adjectives, adverbs), 
                  sentence structure, and basic grammatical rules. The instructor uses clear examples 
                  to illustrate each concept, making it suitable for beginners and intermediate learners.
                </p>
              </div>
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="notes" className="flex-1 m-0">
          <div className="p-4 text-center text-muted-foreground">
            <p className="text-sm">No notes yet. Add notes while watching the video.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );

  const renderAudioView = () => (
    <div className="flex flex-col h-full">
      {/* Audio Player */}
      <div className="p-6 bg-gradient-to-b from-primary/10 to-transparent border-b border-border">
        <div className="flex flex-col items-center">
          <div className="w-32 h-32 rounded-2xl bg-primary/20 flex items-center justify-center mb-4">
            <Mic className="h-16 w-16 text-primary" />
          </div>
          <h3 className="font-semibold text-lg mb-1">{source.title}</h3>
          <p className="text-sm text-muted-foreground mb-4">Audio Recording</p>

          {/* Progress Bar */}
          <div className="w-full max-w-md space-y-2">
            <Slider
              value={[currentTime]}
              max={duration}
              step={1}
              onValueChange={(value) => setCurrentTime(value[0])}
              className="cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4 mt-4">
            <Button variant="ghost" size="icon" onClick={() => setCurrentTime(Math.max(0, currentTime - 10))}>
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              size="lg"
              className="rounded-full h-14 w-14"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-1" />}
            </Button>
            <Button variant="ghost" size="icon" onClick={() => setCurrentTime(Math.min(duration, currentTime + 10))}>
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>

          {/* Volume */}
          <div className="flex items-center gap-2 mt-4 w-32">
            <Volume2 className="h-4 w-4 text-muted-foreground" />
            <Slider
              value={[volume]}
              max={100}
              step={1}
              onValueChange={(value) => setVolume(value[0])}
              className="cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Transcript */}
      <div className="flex-1 flex flex-col">
        <div className="p-3 border-b border-border">
          <h4 className="font-medium text-sm">Transcript</h4>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-4 space-y-3">
            {transcript.map((item, index) => (
              <div
                key={index}
                className={`flex gap-3 p-2 rounded-lg cursor-pointer transition-colors ${
                  currentTime >= parseInt(item.timestamp.split(':')[0]) * 60 + parseInt(item.timestamp.split(':')[1])
                    ? "bg-primary/10"
                    : "hover:bg-muted/50"
                }`}
                onClick={() => onTextClick?.(item.text)}
              >
                <Badge variant="outline" className="text-xs font-mono shrink-0">
                  {item.timestamp}
                </Badge>
                <div className="flex-1">
                  {item.speaker && (
                    <span className="text-xs font-medium text-primary mr-2">{item.speaker}:</span>
                  )}
                  <span className="text-sm text-foreground">{item.text}</span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (source.type) {
      case "pdf":
        return renderPdfView();
      case "link":
        return renderLinkView();
      case "youtube":
        return renderYoutubeView();
      case "audio":
        return renderAudioView();
      default:
        return (
          <div className="p-8 text-center text-muted-foreground">
            <p>Content preview not available for this source type.</p>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-border bg-background">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-semibold text-foreground truncate">{source.title}</h2>
          <p className="text-xs text-muted-foreground capitalize">{source.type} source</p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>
    </div>
  );
};
