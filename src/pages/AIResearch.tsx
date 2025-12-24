import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { SourceDetailView } from "@/components/ai-research/SourceDetailView";
import { AddToUnitDialog } from "@/components/ai-research/AddToUnitDialog";
import { GeneratorPreview, GeneratedContent } from "@/components/ai-research/GeneratorPreviews";
import { toast } from "sonner";
import {
  Upload,
  Plus,
  FileText,
  Link as LinkIcon,
  Youtube,
  Mic,
  MessageSquare,
  Sparkles,
  BookOpen,
  ListChecks,
  Lightbulb,
  Clock,
  MoreVertical,
  Send,
  Bot,
  User,
  Trash2,
  X,
  PanelRight,
  FolderOpen,
  Headphones,
  MessageCircle,
  PenTool,
  BookOpenCheck,
  Languages,
  Layers,
  Puzzle,
  Type,
  Pencil,
  ChevronRight,
} from "lucide-react";

interface Source {
  id: string;
  title: string;
  type: "pdf" | "link" | "youtube" | "audio" | "text";
  content?: string;
  addedAt: Date;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface Notebook {
  id: string;
  title: string;
  description: string;
  sources: Source[];
  createdAt: Date;
  updatedAt: Date;
}

const suggestedActions = [
  { icon: BookOpen, label: "Summarize", description: "Get a summary of all sources" },
  { icon: ListChecks, label: "Study Guide", description: "Create a study guide" },
  { icon: Lightbulb, label: "Key Concepts", description: "Extract key concepts" },
  { icon: MessageSquare, label: "FAQ", description: "Generate FAQ from sources" },
];

interface GeneratorType {
  id: string;
  icon: React.ElementType;
  label: string;
  description: string;
  color: string;
}

const generatorTypes: GeneratorType[] = [
  { id: "listening", icon: Headphones, label: "Listening", description: "Audio-based exercises", color: "text-blue-500" },
  { id: "speaking", icon: MessageCircle, label: "Speaking", description: "Oral practice tasks", color: "text-green-500" },
  { id: "writing", icon: PenTool, label: "Writing", description: "Written responses", color: "text-purple-500" },
  { id: "reading", icon: BookOpenCheck, label: "Reading", description: "Comprehension texts", color: "text-orange-500" },
  { id: "grammar", icon: Languages, label: "Grammar", description: "Rule-based exercises", color: "text-red-500" },
  { id: "flashcard", icon: Layers, label: "Flashcards", description: "Vocabulary cards", color: "text-cyan-500" },
  { id: "wordmatch", icon: Puzzle, label: "Word Match", description: "Matching activities", color: "text-pink-500" },
  { id: "sentence", icon: Type, label: "Sentence Builder", description: "Build sentences", color: "text-amber-500" },
];

const AIResearch = () => {
  const [notebooks, setNotebooks] = useState<Notebook[]>([
    {
      id: "1",
      title: "English Grammar Fundamentals",
      description: "Research materials for grammar lessons",
      sources: [
        { id: "s1", title: "Advanced Grammar Guide.pdf", type: "pdf", addedAt: new Date() },
        { id: "s2", title: "Oxford English Grammar", type: "link", addedAt: new Date() },
        { id: "s3", title: "Grammar Explanation Video", type: "youtube", addedAt: new Date() },
      ],
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);
  
  const [selectedNotebook, setSelectedNotebook] = useState<Notebook | null>(notebooks[0]);
  const [selectedSource, setSelectedSource] = useState<Source | null>(null);
  const [chatMessages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [selectedGenerator, setSelectedGenerator] = useState<typeof generatorTypes[0] | null>(null);
  const [addToUnitDialogOpen, setAddToUnitDialogOpen] = useState(false);
  const [pendingContent, setPendingContent] = useState<GeneratedContent | null>(null);
  const [showGeneratorMenu, setShowGeneratorMenu] = useState(false);

  const handleAddSource = (type: Source["type"]) => {
    if (!selectedNotebook) return;
    
    const newSource: Source = {
      id: Date.now().toString(),
      title: `New ${type} source`,
      type,
      addedAt: new Date(),
    };
    
    const updated = {
      ...selectedNotebook,
      sources: [...selectedNotebook.sources, newSource],
      updatedAt: new Date(),
    };
    
    setSelectedNotebook(updated);
    setNotebooks(notebooks.map(n => n.id === updated.id ? updated : n));
  };

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: inputMessage,
      timestamp: new Date(),
    };
    
    setMessages([...chatMessages, userMessage]);
    setInputMessage("");
    setIsProcessing(true);
    
    // Simulate AI response
    setTimeout(() => {
      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Based on your sources, I can help you understand the key concepts. Would you like me to elaborate on any specific topic from your research materials?",
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsProcessing(false);
    }, 1500);
  };

  const handleSuggestedAction = (action: string) => {
    const message = `${action} based on the uploaded sources`;
    setInputMessage(message);
  };

  const handleSourceTextClick = (text: string) => {
    const botMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "assistant",
      content: text,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, botMessage]);
  };

  const handleGeneratorClick = (generator: typeof generatorTypes[0]) => {
    setSelectedGenerator(generator);
  };

  const handleCloseGenerator = () => {
    setSelectedGenerator(null);
  };

  const handleAddGeneratedContent = (content: GeneratedContent) => {
    setPendingContent(content);
    setAddToUnitDialogOpen(true);
  };

  const handleAddToUnit = (methodId: string, unitId: string) => {
    // In a real app, this would update the method/unit in the database
    toast.success("Added content to unit", {
      description: "Go to Teaching Methods to view and edit the content.",
    });
    setPendingContent(null);
    setSelectedGenerator(null);
  };

  const handleCreateNotebook = () => {
    const newNotebook: Notebook = {
      id: Date.now().toString(),
      title: "Untitled Notebook",
      description: "New research notebook",
      sources: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setNotebooks([newNotebook, ...notebooks]);
    setSelectedNotebook(newNotebook);
  };

  const handleDeleteSource = (sourceId: string) => {
    if (!selectedNotebook) return;
    
    const updated = {
      ...selectedNotebook,
      sources: selectedNotebook.sources.filter(s => s.id !== sourceId),
      updatedAt: new Date(),
    };
    
    setSelectedNotebook(updated);
    setNotebooks(notebooks.map(n => n.id === updated.id ? updated : n));
  };

  const getSourceIcon = (type: Source["type"]) => {
    switch (type) {
      case "pdf": return FileText;
      case "link": return LinkIcon;
      case "youtube": return Youtube;
      case "audio": return Mic;
      default: return FileText;
    }
  };

  // Reusable Sources Panel Content
  const SourcesPanelContent = () => (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="p-3 md:p-4 border-b border-border flex-shrink-0">
        <div className="flex items-center justify-between mb-3 gap-2">
          <h2 className="font-semibold text-foreground flex items-center gap-2 min-w-0">
            <Sparkles className="h-4 w-4 text-primary animate-pulse flex-shrink-0" />
            <span className="truncate">Sources</span>
          </h2>
          <Badge variant="secondary" className="text-xs flex-shrink-0 whitespace-nowrap">
            {selectedNotebook?.sources.length || 0}
          </Badge>
        </div>
        
        {/* Add Source Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-auto py-2 flex-col gap-1 hover:border-primary hover:bg-primary/5"
            onClick={() => handleAddSource("pdf")}
          >
            <Upload className="h-4 w-4 flex-shrink-0" />
            <span className="text-xs">Upload</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-auto py-2 flex-col gap-1 hover:border-primary hover:bg-primary/5"
            onClick={() => handleAddSource("link")}
          >
            <LinkIcon className="h-4 w-4 flex-shrink-0" />
            <span className="text-xs">Link</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-auto py-2 flex-col gap-1 hover:border-primary hover:bg-primary/5"
            onClick={() => handleAddSource("youtube")}
          >
            <Youtube className="h-4 w-4 flex-shrink-0" />
            <span className="text-xs">YouTube</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="h-auto py-2 flex-col gap-1 hover:border-primary hover:bg-primary/5"
            onClick={() => handleAddSource("audio")}
          >
            <Mic className="h-4 w-4 flex-shrink-0" />
            <span className="text-xs">Audio</span>
          </Button>
        </div>
      </div>
      
      {/* Sources List */}
      <ScrollArea className="flex-1 min-h-0">
        <div className="p-3 space-y-2">
          {selectedNotebook?.sources.map((source) => {
            const Icon = getSourceIcon(source.type);
            return (
              <div
                key={source.id}
                onClick={() => setSelectedSource(source)}
                className={`group flex items-center gap-3 p-3 rounded-lg bg-background border transition-all cursor-pointer ${
                  selectedSource?.id === source.id 
                    ? "border-primary bg-primary/5" 
                    : "border-border hover:border-primary/50 hover:shadow-sm"
                }`}
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary flex-shrink-0">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {source.title}
                  </p>
                  <p className="text-xs text-muted-foreground capitalize truncate">
                    {source.type}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteSource(source.id);
                  }}
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            );
          })}
          
          {(!selectedNotebook || selectedNotebook.sources.length === 0) && (
            <div className="text-center py-8 text-muted-foreground">
              <Upload className="h-10 w-10 mx-auto mb-3 opacity-50" />
              <p className="text-sm">Add sources to get started</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );

  return (
    <DashboardLayout>
      <div className="flex flex-col lg:flex-row h-[calc(100vh-8rem)] md:h-[calc(100vh-10rem)] gap-0 overflow-hidden rounded-xl border border-border bg-card">
        {/* Left Panel - Sources (Desktop Only) */}
        <div className="hidden lg:flex lg:flex-col w-80 flex-shrink-0 border-r border-border bg-muted/30 overflow-hidden">
          {selectedSource ? (
            <SourceDetailView 
              source={selectedSource} 
              onBack={() => setSelectedSource(null)}
              onTextClick={handleSourceTextClick}
            />
          ) : (
            <SourcesPanelContent />
          )}
        </div>
        
        {/* Center Panel - Chat */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {/* Header */}
          <div className="p-4 border-b border-border flex-shrink-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex-1 w-0">
                <h1 className="text-lg md:text-xl font-bold text-foreground truncate">
                  {selectedNotebook?.title || "AI Research"}
                </h1>
                <p className="text-sm text-muted-foreground truncate">
                  {selectedNotebook?.description}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                {/* Mobile Panel Toggle */}
                <Sheet open={mobileSheetOpen} onOpenChange={setMobileSheetOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="lg:hidden">
                      <PanelRight className="h-4 w-4" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 p-0 flex flex-col">
                    {selectedSource ? (
                      <SourceDetailView 
                        source={selectedSource} 
                        onBack={() => setSelectedSource(null)}
                        onTextClick={handleSourceTextClick}
                      />
                    ) : (
                      <SourcesPanelContent />
                    )}
                  </SheetContent>
                </Sheet>
                
                <Button variant="outline" size="sm" className="hidden sm:flex">
                  <Clock className="h-4 w-4 mr-2" />
                  History
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Chat Area */}
          <ScrollArea className="flex-1 p-4">
            {chatMessages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-4 animate-pulse">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Start Your Research
                </h2>
                <p className="text-muted-foreground max-w-md mb-8">
                  Add sources and ask questions to gain insights from your research materials.
                </p>
                
                {/* Suggested Actions */}
                <div className="grid grid-cols-2 gap-3 max-w-lg">
                  {suggestedActions.map((action) => (
                    <Button
                      key={action.label}
                      variant="outline"
                      className="h-auto py-4 flex-col items-start text-left hover:border-primary hover:bg-primary/5 transition-all"
                      onClick={() => handleSuggestedAction(action.label)}
                    >
                      <action.icon className="h-5 w-5 text-primary mb-2" />
                      <span className="font-medium">{action.label}</span>
                      <span className="text-xs text-muted-foreground">
                        {action.description}
                      </span>
                    </Button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4 max-w-3xl mx-auto">
                {chatMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${
                      message.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground flex-shrink-0">
                        <Bot className="h-4 w-4" />
                      </div>
                    )}
                    <div
                      className={`rounded-2xl px-4 py-3 max-w-[80%] overflow-hidden ${
                        message.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted"
                      }`}
                    >
                      <p className="text-sm break-words whitespace-pre-wrap">{message.content}</p>
                    </div>
                    {message.role === "user" && (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted flex-shrink-0">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                ))}
                
                {isProcessing && (
                  <div className="flex gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground flex-shrink-0">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="rounded-2xl px-4 py-3 bg-muted">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </ScrollArea>
          
          {/* Input Area with Generator Menu */}
          <div className="p-4 border-t border-border">
            <div className="flex flex-col gap-2 max-w-3xl mx-auto">
              {/* Generator Menu */}
              {showGeneratorMenu && (
                <div className="grid grid-cols-4 md:grid-cols-8 gap-1 p-2 bg-muted rounded-lg animate-in fade-in slide-in-from-bottom-2 duration-200">
                  <TooltipProvider delayDuration={200}>
                    {generatorTypes.map((generator) => (
                      <Tooltip key={generator.id}>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-auto py-2 flex-col gap-1 hover:bg-background"
                            onClick={() => {
                              handleGeneratorClick(generator);
                              setShowGeneratorMenu(false);
                            }}
                          >
                            <div className={`flex h-6 w-6 items-center justify-center rounded-md bg-background ${generator.color}`}>
                              <generator.icon className="h-3.5 w-3.5" />
                            </div>
                            <span className="text-[10px] text-muted-foreground truncate w-full text-center">{generator.label}</span>
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="top" className="text-xs">
                          {generator.description}
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </TooltipProvider>
                </div>
              )}
              
              {/* Input Row */}
              <div className="flex items-center gap-2">
                <Button
                  variant={showGeneratorMenu ? "secondary" : "outline"}
                  size="icon"
                  onClick={() => setShowGeneratorMenu(!showGeneratorMenu)}
                  className="flex-shrink-0"
                >
                  <Sparkles className="h-4 w-4" />
                </Button>
                <Textarea
                  placeholder="Ask about your sources..."
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                  className="flex-1 min-h-[7.5rem] max-h-[12rem] resize-none overflow-y-auto"
                  rows={5}
                />
                <Button onClick={handleSendMessage} disabled={!inputMessage.trim() || isProcessing}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Generator Preview (Desktop Only) */}
        <div className={`hidden lg:flex lg:flex-col w-96 flex-shrink-0 border-l border-border bg-muted/30 overflow-hidden transition-all ${selectedGenerator ? '' : 'lg:hidden'}`}>
          {selectedGenerator && (
            <GeneratorPreview
              generatorType={selectedGenerator}
              activeText={chatMessages.filter(m => m.role === 'assistant').slice(-1)[0]?.content || ''}
              onClose={handleCloseGenerator}
              onAddToUnit={handleAddGeneratedContent}
            />
          )}
        </div>

        {/* Mobile Generator Sheet */}
        <Sheet open={!!selectedGenerator && window.innerWidth < 1024} onOpenChange={(open) => !open && setSelectedGenerator(null)}>
          <SheetContent side="right" className="w-full sm:w-96 p-0">
            {selectedGenerator && (
              <GeneratorPreview
                generatorType={selectedGenerator}
                activeText={chatMessages.filter(m => m.role === 'assistant').slice(-1)[0]?.content || ''}
                onClose={handleCloseGenerator}
                onAddToUnit={handleAddGeneratedContent}
              />
            )}
          </SheetContent>
        </Sheet>
      </div>

      {/* Add to Unit Dialog */}
      <AddToUnitDialog
        open={addToUnitDialogOpen}
        onOpenChange={setAddToUnitDialogOpen}
        sections={pendingContent ? [{ id: '1', type: pendingContent.type as "grammar" | "listening" | "reading" | "speaking" | "writing", title: pendingContent.type, content: JSON.stringify(pendingContent.data), selected: true }] : []}
        onConfirm={handleAddToUnit}
      />
    </DashboardLayout>
  );
};

export default AIResearch;
