import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { 
  Play, 
  Pause, 
  Volume2, 
  Plus, 
  X, 
  Sparkles,
  Headphones,
  MessageCircle,
  PenTool,
  BookOpenCheck,
  Languages,
  Layers,
  Puzzle,
  Type,
  Loader2,
  RotateCcw,
  ChevronRight,
} from "lucide-react";

export interface GeneratedContent {
  type: string;
  data: any;
}

interface GeneratorPreviewProps {
  generatorType: {
    id: string;
    icon: React.ElementType;
    label: string;
    description: string;
    color: string;
  } | null;
  activeText: string;
  onClose: () => void;
  onAddToUnit: (content: GeneratedContent) => void;
}

// Listening Preview - Audio file, player, and questions
const ListeningPreview = ({ data, onAddToUnit }: { data: any; onAddToUnit: (content: GeneratedContent) => void }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  return (
    <div className="space-y-4">
      {/* Audio Player */}
      <div className="p-4 rounded-lg bg-muted/50 border border-border">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
            <Headphones className="h-5 w-5 text-blue-500" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">{data.audioTitle}</p>
            <p className="text-xs text-muted-foreground">{data.duration}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </Button>
          <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-blue-500 rounded-full" />
          </div>
          <Volume2 className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>
      
      {/* Questions */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium flex items-center gap-2">
          <Badge variant="secondary" className="text-xs">Questions</Badge>
        </h4>
        {data.questions.map((q: any, i: number) => (
          <div key={i} className="p-3 rounded-lg border border-border bg-background text-sm">
            <p className="font-medium mb-2">{i + 1}. {q.question}</p>
            <div className="space-y-1 pl-4">
              {q.options.map((opt: string, j: number) => (
                <p key={j} className="text-muted-foreground text-xs">
                  {String.fromCharCode(65 + j)}. {opt}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
      
      <Button className="w-full gap-2" onClick={() => onAddToUnit({ type: 'listening', data })}>
        <Plus className="h-4 w-4" />
        Add to Unit
      </Button>
    </div>
  );
};

// Speaking Preview - Speaking topic
const SpeakingPreview = ({ data, onAddToUnit }: { data: any; onAddToUnit: (content: GeneratedContent) => void }) => (
  <div className="space-y-4">
    <div className="p-4 rounded-lg bg-green-500/5 border border-green-500/20">
      <div className="flex items-center gap-2 mb-3">
        <MessageCircle className="h-5 w-5 text-green-500" />
        <h4 className="font-medium text-sm">Speaking Topic</h4>
      </div>
      <p className="text-sm text-foreground leading-relaxed">{data.topic}</p>
    </div>
    
    <div className="space-y-2">
      <h4 className="text-sm font-medium">Discussion Points</h4>
      {data.points.map((point: string, i: number) => (
        <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-muted/50">
          <ChevronRight className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-muted-foreground">{point}</p>
        </div>
      ))}
    </div>
    
    <div className="p-3 rounded-lg bg-muted/50 border border-border">
      <p className="text-xs text-muted-foreground">
        <span className="font-medium">Time:</span> {data.duration}
      </p>
    </div>
    
    <Button className="w-full gap-2" onClick={() => onAddToUnit({ type: 'speaking', data })}>
      <Plus className="h-4 w-4" />
      Add to Unit
    </Button>
  </div>
);

// Reading Preview - Passage and questions
const ReadingPreview = ({ data, onAddToUnit }: { data: any; onAddToUnit: (content: GeneratedContent) => void }) => (
  <div className="space-y-4">
    <div className="p-4 rounded-lg bg-orange-500/5 border border-orange-500/20">
      <div className="flex items-center gap-2 mb-3">
        <BookOpenCheck className="h-5 w-5 text-orange-500" />
        <h4 className="font-medium text-sm">{data.title}</h4>
      </div>
      <p className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">{data.passage}</p>
    </div>
    
    <div className="space-y-2">
      <h4 className="text-sm font-medium flex items-center gap-2">
        <Badge variant="secondary" className="text-xs">Comprehension Questions</Badge>
      </h4>
      {data.questions.map((q: any, i: number) => (
        <div key={i} className="p-3 rounded-lg border border-border bg-background text-sm">
          <p className="font-medium mb-2">{i + 1}. {q.question}</p>
          {q.options && (
            <div className="space-y-1 pl-4">
              {q.options.map((opt: string, j: number) => (
                <p key={j} className="text-muted-foreground text-xs">
                  {String.fromCharCode(65 + j)}. {opt}
                </p>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
    
    <Button className="w-full gap-2" onClick={() => onAddToUnit({ type: 'reading', data })}>
      <Plus className="h-4 w-4" />
      Add to Unit
    </Button>
  </div>
);

// Writing Preview - Text about topic
const WritingPreview = ({ data, onAddToUnit }: { data: any; onAddToUnit: (content: GeneratedContent) => void }) => (
  <div className="space-y-4">
    <div className="p-4 rounded-lg bg-purple-500/5 border border-purple-500/20">
      <div className="flex items-center gap-2 mb-3">
        <PenTool className="h-5 w-5 text-purple-500" />
        <h4 className="font-medium text-sm">Writing Task</h4>
      </div>
      <p className="text-sm text-foreground leading-relaxed">{data.prompt}</p>
    </div>
    
    <div className="grid grid-cols-2 gap-2">
      <div className="p-3 rounded-lg bg-muted/50 border border-border text-center">
        <p className="text-xs text-muted-foreground">Word Limit</p>
        <p className="text-sm font-medium">{data.wordLimit}</p>
      </div>
      <div className="p-3 rounded-lg bg-muted/50 border border-border text-center">
        <p className="text-xs text-muted-foreground">Time</p>
        <p className="text-sm font-medium">{data.time}</p>
      </div>
    </div>
    
    <div className="space-y-2">
      <h4 className="text-sm font-medium">Key Points to Cover</h4>
      {data.keyPoints.map((point: string, i: number) => (
        <div key={i} className="flex items-start gap-2 p-2 rounded-lg bg-muted/50">
          <span className="text-xs text-purple-500 font-medium">{i + 1}.</span>
          <p className="text-sm text-muted-foreground">{point}</p>
        </div>
      ))}
    </div>
    
    <Button className="w-full gap-2" onClick={() => onAddToUnit({ type: 'writing', data })}>
      <Plus className="h-4 w-4" />
      Add to Unit
    </Button>
  </div>
);

// Grammar Preview - Description, text, and question
const GrammarPreview = ({ data, onAddToUnit }: { data: any; onAddToUnit: (content: GeneratedContent) => void }) => (
  <div className="space-y-4">
    <div className="p-4 rounded-lg bg-red-500/5 border border-red-500/20">
      <div className="flex items-center gap-2 mb-3">
        <Languages className="h-5 w-5 text-red-500" />
        <h4 className="font-medium text-sm">{data.rule}</h4>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{data.description}</p>
    </div>
    
    <div className="p-3 rounded-lg bg-muted/50 border border-border">
      <p className="text-xs text-muted-foreground mb-1">Example</p>
      <p className="text-sm font-medium">{data.example}</p>
    </div>
    
    <div className="space-y-2">
      <h4 className="text-sm font-medium flex items-center gap-2">
        <Badge variant="secondary" className="text-xs">Practice Questions</Badge>
      </h4>
      {data.questions.map((q: any, i: number) => (
        <div key={i} className="p-3 rounded-lg border border-border bg-background text-sm">
          <p className="mb-2">{q.sentence}</p>
          <div className="flex flex-wrap gap-1">
            {q.options.map((opt: string, j: number) => (
              <Badge key={j} variant="outline" className="text-xs">
                {opt}
              </Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
    
    <Button className="w-full gap-2" onClick={() => onAddToUnit({ type: 'grammar', data })}>
      <Plus className="h-4 w-4" />
      Add to Unit
    </Button>
  </div>
);

// Flashcard Preview - Words, translations, and examples
const FlashcardPreview = ({ data, onAddToUnit }: { data: any; onAddToUnit: (content: GeneratedContent) => void }) => (
  <div className="space-y-3">
    {data.cards.map((card: any, i: number) => (
      <div key={i} className="p-4 rounded-lg bg-cyan-500/5 border border-cyan-500/20">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-cyan-500" />
            <span className="font-medium text-sm">{card.word}</span>
          </div>
          <Badge variant="secondary" className="text-xs">{card.partOfSpeech}</Badge>
        </div>
        <p className="text-sm text-muted-foreground mb-2">{card.translation}</p>
        <div className="p-2 rounded bg-muted/50 text-xs">
          <span className="text-muted-foreground">Example: </span>
          <span className="italic">{card.example}</span>
        </div>
      </div>
    ))}
    
    <Button className="w-full gap-2" onClick={() => onAddToUnit({ type: 'flashcard', data })}>
      <Plus className="h-4 w-4" />
      Add to Unit
    </Button>
  </div>
);

// Word Match Preview - Synonyms
const WordMatchPreview = ({ data, onAddToUnit }: { data: any; onAddToUnit: (content: GeneratedContent) => void }) => (
  <div className="space-y-4">
    <div className="flex items-center gap-2 mb-2">
      <Puzzle className="h-5 w-5 text-pink-500" />
      <h4 className="font-medium text-sm">Match the Synonyms</h4>
    </div>
    
    <div className="grid grid-cols-2 gap-3">
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground font-medium">Words</p>
        {data.pairs.map((pair: any, i: number) => (
          <div key={i} className="p-2 rounded-lg bg-pink-500/5 border border-pink-500/20 text-sm text-center">
            {pair.word}
          </div>
        ))}
      </div>
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground font-medium">Synonyms</p>
        {data.shuffledSynonyms.map((syn: string, i: number) => (
          <div key={i} className="p-2 rounded-lg bg-muted border border-border text-sm text-center">
            {syn}
          </div>
        ))}
      </div>
    </div>
    
    <Button className="w-full gap-2" onClick={() => onAddToUnit({ type: 'wordmatch', data })}>
      <Plus className="h-4 w-4" />
      Add to Unit
    </Button>
  </div>
);

// Sentence Builder Preview - Sentences to build
const SentenceBuilderPreview = ({ data, onAddToUnit }: { data: any; onAddToUnit: (content: GeneratedContent) => void }) => (
  <div className="space-y-4">
    <div className="flex items-center gap-2 mb-2">
      <Type className="h-5 w-5 text-amber-500" />
      <h4 className="font-medium text-sm">Build the Sentences</h4>
    </div>
    
    {data.sentences.map((item: any, i: number) => (
      <div key={i} className="p-3 rounded-lg border border-border bg-background">
        <p className="text-xs text-muted-foreground mb-2">Sentence {i + 1}</p>
        <div className="flex flex-wrap gap-1.5 mb-2">
          {item.shuffledWords.map((word: string, j: number) => (
            <Badge key={j} variant="outline" className="bg-amber-500/5 border-amber-500/20">
              {word}
            </Badge>
          ))}
        </div>
        <div className="p-2 rounded bg-muted/50 text-xs text-muted-foreground">
          <span className="font-medium">Answer: </span>
          <span className="blur-sm hover:blur-none transition-all cursor-pointer">{item.correctSentence}</span>
        </div>
      </div>
    ))}
    
    <Button className="w-full gap-2" onClick={() => onAddToUnit({ type: 'sentence', data })}>
      <Plus className="h-4 w-4" />
      Add to Unit
    </Button>
  </div>
);

// Main Generator Preview Component
export const GeneratorPreview = ({ generatorType, activeText, onClose, onAddToUnit }: GeneratorPreviewProps) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedData, setGeneratedData] = useState<any>(null);

  const generateContent = () => {
    if (!activeText.trim() || !generatorType) return;
    
    setIsGenerating(true);
    
    // Simulate generation with mock data based on type
    setTimeout(() => {
      const mockData = getMockData(generatorType.id, activeText);
      setGeneratedData(mockData);
      setIsGenerating(false);
    }, 1500);
  };

  const getMockData = (type: string, topic: string) => {
    switch (type) {
      case 'listening':
        return {
          audioTitle: `${topic} - Audio Lesson`,
          duration: "3:45",
          questions: [
            { question: `What is the main topic discussed about ${topic}?`, options: ["Option A", "Option B", "Option C", "Option D"] },
            { question: `According to the audio, what is important about ${topic}?`, options: ["Detail 1", "Detail 2", "Detail 3", "Detail 4"] },
          ]
        };
      case 'speaking':
        return {
          topic: `Discuss your thoughts on ${topic}. Share your experiences and opinions.`,
          points: [
            `What do you know about ${topic}?`,
            "Share a personal experience related to this topic.",
            "What are the advantages and disadvantages?",
            "How does this affect daily life?"
          ],
          duration: "2-3 minutes"
        };
      case 'reading':
        return {
          title: topic,
          passage: `${topic} is an important subject that affects many aspects of our lives. Understanding ${topic} helps us make better decisions and improve our knowledge. Many experts have studied ${topic} extensively, and their findings provide valuable insights into this fascinating area.\n\nThe history of ${topic} dates back many years, and it has evolved significantly over time. Today, ${topic} continues to be a subject of great interest and ongoing research.`,
          questions: [
            { question: `What is the main idea of the passage about ${topic}?`, options: ["Main idea A", "Main idea B", "Main idea C", "Main idea D"] },
            { question: "According to the passage, what have experts done?", options: ["Studied extensively", "Ignored it", "Forgotten about it", "None of the above"] },
          ]
        };
      case 'writing':
        return {
          prompt: `Write an essay about ${topic}. Discuss its importance, share your opinions, and provide examples from your own experience or knowledge.`,
          wordLimit: "250-300 words",
          time: "30 minutes",
          keyPoints: [
            "Introduction with thesis statement",
            `Main arguments about ${topic}`,
            "Supporting examples and evidence",
            "Conclusion summarizing key points"
          ]
        };
      case 'grammar':
        return {
          rule: `Grammar Focus: ${topic}`,
          description: `Understanding ${topic} is essential for proper sentence construction. This grammar point helps you express ideas more clearly and accurately.`,
          example: `Example sentence demonstrating ${topic} usage.`,
          questions: [
            { sentence: `Choose the correct form for ${topic}:`, options: ["Option 1", "Option 2", "Option 3"] },
            { sentence: "Fill in the blank with the correct answer:", options: ["is", "are", "was"] },
          ]
        };
      case 'flashcard':
        return {
          cards: [
            { word: topic.split(' ')[0] || "Word", translation: "Translation", partOfSpeech: "noun", example: `This is an example using ${topic}.` },
            { word: "Example", translation: "Example translation", partOfSpeech: "noun", example: "Here is an example sentence." },
            { word: "Practice", translation: "Practice translation", partOfSpeech: "verb", example: "Practice makes perfect." },
          ]
        };
      case 'wordmatch':
        return {
          pairs: [
            { word: "Happy", synonym: "Joyful" },
            { word: "Big", synonym: "Large" },
            { word: "Fast", synonym: "Quick" },
            { word: "Smart", synonym: "Intelligent" },
          ],
          shuffledSynonyms: ["Quick", "Intelligent", "Large", "Joyful"]
        };
      case 'sentence':
        return {
          sentences: [
            { correctSentence: `Learning about ${topic} is important.`, shuffledWords: ["important", "Learning", "is", topic, "about"] },
            { correctSentence: "Practice makes perfect.", shuffledWords: ["perfect", "makes", "Practice"] },
            { correctSentence: "Knowledge is power.", shuffledWords: ["power", "Knowledge", "is"] },
          ]
        };
      default:
        return null;
    }
  };

  const renderPreview = () => {
    if (!generatedData || !generatorType) return null;

    switch (generatorType.id) {
      case 'listening':
        return <ListeningPreview data={generatedData} onAddToUnit={onAddToUnit} />;
      case 'speaking':
        return <SpeakingPreview data={generatedData} onAddToUnit={onAddToUnit} />;
      case 'reading':
        return <ReadingPreview data={generatedData} onAddToUnit={onAddToUnit} />;
      case 'writing':
        return <WritingPreview data={generatedData} onAddToUnit={onAddToUnit} />;
      case 'grammar':
        return <GrammarPreview data={generatedData} onAddToUnit={onAddToUnit} />;
      case 'flashcard':
        return <FlashcardPreview data={generatedData} onAddToUnit={onAddToUnit} />;
      case 'wordmatch':
        return <WordMatchPreview data={generatedData} onAddToUnit={onAddToUnit} />;
      case 'sentence':
        return <SentenceBuilderPreview data={generatedData} onAddToUnit={onAddToUnit} />;
      default:
        return null;
    }
  };

  if (!generatorType) return null;

  const Icon = generatorType.icon;

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border flex-shrink-0">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${generatorType.color} bg-current/10`}>
              <Icon className={`h-4 w-4 ${generatorType.color}`} />
            </div>
            <div>
              <h2 className="font-semibold text-foreground text-sm">{generatorType.label}</h2>
              <p className="text-xs text-muted-foreground">{generatorType.description}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1 min-h-0">
        <div className="p-4 space-y-4">
          {/* Input Area */}
          {!generatedData && (
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-muted/50 border border-border">
                <p className="text-xs text-muted-foreground mb-1">Source text from chat</p>
                <p className="text-sm max-h-[12rem] overflow-y-auto leading-6">{activeText || "No text selected"}</p>
              </div>
              <Button 
                className="w-full gap-2" 
                onClick={generateContent}
                disabled={!activeText.trim() || isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate {generatorType.label}
                  </>
                )}
              </Button>
            </div>
          )}

          {/* Loading State */}
          {isGenerating && (
            <div className="flex flex-col items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary mb-3" />
              <p className="text-sm text-muted-foreground">Generating {generatorType.label}...</p>
            </div>
          )}

          {/* Generated Preview */}
          {generatedData && !isGenerating && (
            <>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-xs">
                  Generated from: {activeText.slice(0, 30)}...
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 gap-1 text-xs"
                  onClick={() => setGeneratedData(null)}
                >
                  <RotateCcw className="h-3 w-3" />
                  Regenerate
                </Button>
              </div>
              <Separator />
              {renderPreview()}
            </>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};
