import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Trash2,
  Copy,
  FolderPlus,
  FileText,
  BookOpen,
  Headphones,
  MessageSquare,
  PenTool,
  Languages,
  Tag,
  Clock,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Folder,
  ChevronRight,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type QuestionType = "multiple-choice" | "true-false" | "fill-blank" | "short-answer" | "matching" | "ordering";
type SkillType = "reading" | "listening" | "speaking" | "grammar" | "vocabulary";
type DifficultyLevel = "easy" | "medium" | "hard";

interface Option {
  id: string;
  text: string;
  isCorrect: boolean;
}

interface Question {
  id: string;
  text: string;
  type: QuestionType;
  skill: SkillType;
  difficulty: DifficultyLevel;
  options: Option[];
  correctAnswer?: string;
  points: number;
  tags: string[];
  category: string;
  createdAt: Date;
  usageCount: number;
}

interface Category {
  id: string;
  name: string;
  description: string;
  questionCount: number;
  color: string;
}

const mockCategories: Category[] = [
  { id: "1", name: "Grammar Basics", description: "Fundamental grammar rules", questionCount: 45, color: "bg-blue-500" },
  { id: "2", name: "Advanced Vocabulary", description: "Complex words and phrases", questionCount: 32, color: "bg-purple-500" },
  { id: "3", name: "Reading Comprehension", description: "Text analysis questions", questionCount: 28, color: "bg-green-500" },
  { id: "4", name: "Listening Practice", description: "Audio-based questions", questionCount: 15, color: "bg-orange-500" },
  { id: "5", name: "Conversation Skills", description: "Speaking and dialogue", questionCount: 22, color: "bg-pink-500" },
];

const mockQuestions: Question[] = [
  {
    id: "1",
    text: "Which sentence uses the present perfect tense correctly?",
    type: "multiple-choice",
    skill: "grammar",
    difficulty: "medium",
    options: [
      { id: "a", text: "I have went to the store.", isCorrect: false },
      { id: "b", text: "I have gone to the store.", isCorrect: true },
      { id: "c", text: "I has gone to the store.", isCorrect: false },
      { id: "d", text: "I had went to the store.", isCorrect: false },
    ],
    points: 2,
    tags: ["present perfect", "tenses"],
    category: "Grammar Basics",
    createdAt: new Date("2024-01-15"),
    usageCount: 12,
  },
  {
    id: "2",
    text: "The word 'ubiquitous' means something that is rare and hard to find.",
    type: "true-false",
    skill: "vocabulary",
    difficulty: "hard",
    options: [
      { id: "true", text: "True", isCorrect: false },
      { id: "false", text: "False", isCorrect: true },
    ],
    correctAnswer: "False - Ubiquitous means present everywhere",
    points: 1,
    tags: ["advanced words", "definitions"],
    category: "Advanced Vocabulary",
    createdAt: new Date("2024-01-18"),
    usageCount: 8,
  },
  {
    id: "3",
    text: "Complete the sentence: The teacher _____ (explain) the lesson when the bell rang.",
    type: "fill-blank",
    skill: "grammar",
    difficulty: "medium",
    options: [],
    correctAnswer: "was explaining",
    points: 2,
    tags: ["past continuous", "tenses"],
    category: "Grammar Basics",
    createdAt: new Date("2024-01-20"),
    usageCount: 15,
  },
  {
    id: "4",
    text: "Based on the audio passage, what is the main topic discussed by the speakers?",
    type: "short-answer",
    skill: "listening",
    difficulty: "medium",
    options: [],
    correctAnswer: "Environmental conservation and sustainable living practices",
    points: 3,
    tags: ["listening comprehension", "main idea"],
    category: "Listening Practice",
    createdAt: new Date("2024-01-22"),
    usageCount: 6,
  },
  {
    id: "5",
    text: "Match the vocabulary words with their correct definitions.",
    type: "matching",
    skill: "vocabulary",
    difficulty: "easy",
    options: [
      { id: "1", text: "Eloquent → Speaking fluently", isCorrect: true },
      { id: "2", text: "Meticulous → Very careful", isCorrect: true },
      { id: "3", text: "Pragmatic → Practical approach", isCorrect: true },
    ],
    points: 3,
    tags: ["matching", "definitions"],
    category: "Advanced Vocabulary",
    createdAt: new Date("2024-01-25"),
    usageCount: 10,
  },
];

const questionTypeIcons: Record<QuestionType, React.ReactNode> = {
  "multiple-choice": <CheckCircle2 className="h-4 w-4" />,
  "true-false": <XCircle className="h-4 w-4" />,
  "fill-blank": <PenTool className="h-4 w-4" />,
  "short-answer": <FileText className="h-4 w-4" />,
  "matching": <Languages className="h-4 w-4" />,
  "ordering": <Tag className="h-4 w-4" />,
};

const skillIcons: Record<SkillType, React.ReactNode> = {
  reading: <BookOpen className="h-4 w-4" />,
  listening: <Headphones className="h-4 w-4" />,
  speaking: <MessageSquare className="h-4 w-4" />,
  grammar: <PenTool className="h-4 w-4" />,
  vocabulary: <Languages className="h-4 w-4" />,
};

const difficultyColors: Record<DifficultyLevel, string> = {
  easy: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  hard: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

const skillColors: Record<SkillType, string> = {
  reading: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  listening: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  speaking: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  grammar: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  vocabulary: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
};

export default function QuestionsBank() {
  const { toast } = useToast();
  const [questions, setQuestions] = useState<Question[]>(mockQuestions);
  const [categories] = useState<Category[]>(mockCategories);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState<string>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [selectedQuestions, setSelectedQuestions] = useState<string[]>([]);

  // New question form state
  const [newQuestion, setNewQuestion] = useState({
    text: "",
    type: "multiple-choice" as QuestionType,
    skill: "grammar" as SkillType,
    difficulty: "medium" as DifficultyLevel,
    category: "",
    points: 1,
    tags: "",
    options: [
      { id: "a", text: "", isCorrect: false },
      { id: "b", text: "", isCorrect: false },
      { id: "c", text: "", isCorrect: false },
      { id: "d", text: "", isCorrect: false },
    ],
    correctAnswer: "",
  });

  const filteredQuestions = questions.filter((q) => {
    const matchesSearch = q.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSkill = selectedSkill === "all" || q.skill === selectedSkill;
    const matchesDifficulty = selectedDifficulty === "all" || q.difficulty === selectedDifficulty;
    const matchesType = selectedType === "all" || q.type === selectedType;
    const matchesCategory = selectedCategory === "all" || q.category === selectedCategory;
    return matchesSearch && matchesSkill && matchesDifficulty && matchesType && matchesCategory;
  });

  const handleCreateQuestion = () => {
    if (!newQuestion.text.trim()) {
      toast({
        title: "Error",
        description: "Please enter a question text.",
        variant: "destructive",
      });
      return;
    }

    const question: Question = {
      id: Date.now().toString(),
      text: newQuestion.text,
      type: newQuestion.type,
      skill: newQuestion.skill,
      difficulty: newQuestion.difficulty,
      options: newQuestion.type === "multiple-choice" ? newQuestion.options : [],
      correctAnswer: newQuestion.correctAnswer,
      points: newQuestion.points,
      tags: newQuestion.tags.split(",").map(t => t.trim()).filter(Boolean),
      category: newQuestion.category || "Uncategorized",
      createdAt: new Date(),
      usageCount: 0,
    };

    setQuestions([question, ...questions]);
    setIsCreateDialogOpen(false);
    setNewQuestion({
      text: "",
      type: "multiple-choice",
      skill: "grammar",
      difficulty: "medium",
      category: "",
      points: 1,
      tags: "",
      options: [
        { id: "a", text: "", isCorrect: false },
        { id: "b", text: "", isCorrect: false },
        { id: "c", text: "", isCorrect: false },
        { id: "d", text: "", isCorrect: false },
      ],
      correctAnswer: "",
    });

    toast({
      title: "Question Created",
      description: "Your question has been added to the bank.",
    });
  };

  const handleDeleteQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id));
    toast({
      title: "Question Deleted",
      description: "The question has been removed from the bank.",
    });
  };

  const handleDuplicateQuestion = (question: Question) => {
    const duplicate: Question = {
      ...question,
      id: Date.now().toString(),
      text: `${question.text} (Copy)`,
      createdAt: new Date(),
      usageCount: 0,
    };
    setQuestions([duplicate, ...questions]);
    toast({
      title: "Question Duplicated",
      description: "A copy of the question has been created.",
    });
  };

  const toggleQuestionSelection = (id: string) => {
    setSelectedQuestions(prev =>
      prev.includes(id) ? prev.filter(qId => qId !== id) : [...prev, id]
    );
  };

  const selectAllQuestions = () => {
    if (selectedQuestions.length === filteredQuestions.length) {
      setSelectedQuestions([]);
    } else {
      setSelectedQuestions(filteredQuestions.map(q => q.id));
    }
  };

  const stats = {
    total: questions.length,
    bySkill: {
      reading: questions.filter(q => q.skill === "reading").length,
      listening: questions.filter(q => q.skill === "listening").length,
      speaking: questions.filter(q => q.skill === "speaking").length,
      grammar: questions.filter(q => q.skill === "grammar").length,
      vocabulary: questions.filter(q => q.skill === "vocabulary").length,
    },
    byDifficulty: {
      easy: questions.filter(q => q.difficulty === "easy").length,
      medium: questions.filter(q => q.difficulty === "medium").length,
      hard: questions.filter(q => q.difficulty === "hard").length,
    },
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Questions Bank</h1>
            <p className="text-muted-foreground">
              Create, organize, and manage your question pools for assignments and quizzes.
            </p>
          </div>
          <div className="flex gap-2">
            <Dialog open={isCategoryDialogOpen} onOpenChange={setIsCategoryDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <FolderPlus className="h-4 w-4" />
                  New Category
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Category</DialogTitle>
                  <DialogDescription>
                    Add a new category to organize your questions.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Category Name</Label>
                    <Input placeholder="e.g., Grammar Basics" />
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea placeholder="Brief description of this category" />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsCategoryDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => {
                    setIsCategoryDialogOpen(false);
                    toast({ title: "Category Created", description: "New category has been added." });
                  }}>
                    Create Category
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  New Question
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh]">
                <DialogHeader>
                  <DialogTitle>Create New Question</DialogTitle>
                  <DialogDescription>
                    Add a new question to your question bank.
                  </DialogDescription>
                </DialogHeader>
                <ScrollArea className="max-h-[60vh] pr-4">
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label>Question Text *</Label>
                      <Textarea
                        placeholder="Enter your question here..."
                        value={newQuestion.text}
                        onChange={(e) => setNewQuestion({ ...newQuestion, text: e.target.value })}
                        className="min-h-[80px]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Question Type</Label>
                        <Select
                          value={newQuestion.type}
                          onValueChange={(value: QuestionType) =>
                            setNewQuestion({ ...newQuestion, type: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="multiple-choice">Multiple Choice</SelectItem>
                            <SelectItem value="true-false">True/False</SelectItem>
                            <SelectItem value="fill-blank">Fill in the Blank</SelectItem>
                            <SelectItem value="short-answer">Short Answer</SelectItem>
                            <SelectItem value="matching">Matching</SelectItem>
                            <SelectItem value="ordering">Ordering</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Skill Area</Label>
                        <Select
                          value={newQuestion.skill}
                          onValueChange={(value: SkillType) =>
                            setNewQuestion({ ...newQuestion, skill: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="reading">Reading</SelectItem>
                            <SelectItem value="listening">Listening</SelectItem>
                            <SelectItem value="speaking">Speaking</SelectItem>
                            <SelectItem value="grammar">Grammar</SelectItem>
                            <SelectItem value="vocabulary">Vocabulary</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Difficulty</Label>
                        <Select
                          value={newQuestion.difficulty}
                          onValueChange={(value: DifficultyLevel) =>
                            setNewQuestion({ ...newQuestion, difficulty: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="easy">Easy</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="hard">Hard</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Points</Label>
                        <Input
                          type="number"
                          min={1}
                          max={10}
                          value={newQuestion.points}
                          onChange={(e) =>
                            setNewQuestion({ ...newQuestion, points: parseInt(e.target.value) || 1 })
                          }
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Category</Label>
                      <Select
                        value={newQuestion.category}
                        onValueChange={(value) => setNewQuestion({ ...newQuestion, category: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat.id} value={cat.name}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    {newQuestion.type === "multiple-choice" && (
                      <div className="space-y-3">
                        <Label>Answer Options</Label>
                        {newQuestion.options.map((option, index) => (
                          <div key={option.id} className="flex items-center gap-2">
                            <Checkbox
                              checked={option.isCorrect}
                              onCheckedChange={(checked) => {
                                const newOptions = [...newQuestion.options];
                                newOptions[index].isCorrect = checked as boolean;
                                setNewQuestion({ ...newQuestion, options: newOptions });
                              }}
                            />
                            <Input
                              placeholder={`Option ${option.id.toUpperCase()}`}
                              value={option.text}
                              onChange={(e) => {
                                const newOptions = [...newQuestion.options];
                                newOptions[index].text = e.target.value;
                                setNewQuestion({ ...newQuestion, options: newOptions });
                              }}
                            />
                          </div>
                        ))}
                        <p className="text-xs text-muted-foreground">
                          Check the box next to the correct answer(s)
                        </p>
                      </div>
                    )}

                    {(newQuestion.type === "fill-blank" || newQuestion.type === "short-answer") && (
                      <div className="space-y-2">
                        <Label>Correct Answer</Label>
                        <Textarea
                          placeholder="Enter the correct answer..."
                          value={newQuestion.correctAnswer}
                          onChange={(e) =>
                            setNewQuestion({ ...newQuestion, correctAnswer: e.target.value })
                          }
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label>Tags</Label>
                      <Input
                        placeholder="Enter tags separated by commas (e.g., grammar, tenses, beginner)"
                        value={newQuestion.tags}
                        onChange={(e) => setNewQuestion({ ...newQuestion, tags: e.target.value })}
                      />
                    </div>
                  </div>
                </ScrollArea>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateQuestion}>Create Question</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Questions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{stats.total}</div>
            </CardContent>
          </Card>
          {(Object.keys(stats.bySkill) as SkillType[]).map((skill) => (
            <Card key={skill} className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  {skillIcons[skill]}
                  {skill.charAt(0).toUpperCase() + skill.slice(1)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.bySkill[skill]}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="questions" className="space-y-4">
          <TabsList>
            <TabsTrigger value="questions" className="gap-2">
              <HelpCircle className="h-4 w-4" />
              Questions
            </TabsTrigger>
            <TabsTrigger value="categories" className="gap-2">
              <Folder className="h-4 w-4" />
              Categories
            </TabsTrigger>
          </TabsList>

          <TabsContent value="questions" className="space-y-4">
            {/* Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search questions or tags..."
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Select value={selectedSkill} onValueChange={setSelectedSkill}>
                      <SelectTrigger className="w-[130px]">
                        <SelectValue placeholder="Skill" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Skills</SelectItem>
                        <SelectItem value="reading">Reading</SelectItem>
                        <SelectItem value="listening">Listening</SelectItem>
                        <SelectItem value="speaking">Speaking</SelectItem>
                        <SelectItem value="grammar">Grammar</SelectItem>
                        <SelectItem value="vocabulary">Vocabulary</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                      <SelectTrigger className="w-[130px]">
                        <SelectValue placeholder="Difficulty" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Levels</SelectItem>
                        <SelectItem value="easy">Easy</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="hard">Hard</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={selectedType} onValueChange={setSelectedType}>
                      <SelectTrigger className="w-[150px]">
                        <SelectValue placeholder="Type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        <SelectItem value="multiple-choice">Multiple Choice</SelectItem>
                        <SelectItem value="true-false">True/False</SelectItem>
                        <SelectItem value="fill-blank">Fill in Blank</SelectItem>
                        <SelectItem value="short-answer">Short Answer</SelectItem>
                        <SelectItem value="matching">Matching</SelectItem>
                        <SelectItem value="ordering">Ordering</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-[160px]">
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        {categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.name}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Questions Table */}
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">
                        <Checkbox
                          checked={selectedQuestions.length === filteredQuestions.length && filteredQuestions.length > 0}
                          onCheckedChange={selectAllQuestions}
                        />
                      </TableHead>
                      <TableHead>Question</TableHead>
                      <TableHead className="w-[120px]">Type</TableHead>
                      <TableHead className="w-[120px]">Skill</TableHead>
                      <TableHead className="w-[100px]">Difficulty</TableHead>
                      <TableHead className="w-[80px]">Points</TableHead>
                      <TableHead className="w-[80px]">Used</TableHead>
                      <TableHead className="w-[60px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredQuestions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                          No questions found. Create your first question to get started.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredQuestions.map((question) => (
                        <TableRow key={question.id}>
                          <TableCell>
                            <Checkbox
                              checked={selectedQuestions.includes(question.id)}
                              onCheckedChange={() => toggleQuestionSelection(question.id)}
                            />
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <p className="font-medium line-clamp-2">{question.text}</p>
                              <div className="flex flex-wrap gap-1">
                                {question.tags.slice(0, 3).map((tag) => (
                                  <Badge key={tag} variant="outline" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                                {question.tags.length > 3 && (
                                  <Badge variant="outline" className="text-xs">
                                    +{question.tags.length - 3}
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1.5">
                              {questionTypeIcons[question.type]}
                              <span className="text-sm capitalize">
                                {question.type.replace("-", " ")}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={skillColors[question.skill]}>
                              <span className="flex items-center gap-1">
                                {skillIcons[question.skill]}
                                {question.skill}
                              </span>
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge className={difficultyColors[question.difficulty]}>
                              {question.difficulty}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center font-medium">
                            {question.points}
                          </TableCell>
                          <TableCell className="text-center text-muted-foreground">
                            {question.usageCount}×
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem className="gap-2">
                                  <Edit className="h-4 w-4" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="gap-2"
                                  onClick={() => handleDuplicateQuestion(question)}
                                >
                                  <Copy className="h-4 w-4" />
                                  Duplicate
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  className="gap-2 text-destructive"
                                  onClick={() => handleDeleteQuestion(question.id)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {selectedQuestions.length > 0 && (
              <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-3 rounded-full shadow-lg flex items-center gap-4">
                <span className="font-medium">{selectedQuestions.length} selected</span>
                <Button size="sm" variant="secondary" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add to Assignment
                </Button>
                <Button size="sm" variant="secondary" className="gap-2">
                  <Copy className="h-4 w-4" />
                  Duplicate
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  className="gap-2"
                  onClick={() => {
                    setQuestions(questions.filter(q => !selectedQuestions.includes(q.id)));
                    setSelectedQuestions([]);
                    toast({ title: "Questions Deleted", description: `${selectedQuestions.length} questions removed.` });
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="categories" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <Card key={category.id} className="group hover:shadow-md transition-all cursor-pointer">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <div className={`h-3 w-3 rounded-full ${category.color}`} />
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem className="gap-2">
                            <Edit className="h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="gap-2 text-destructive">
                            <Trash2 className="h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <CardTitle className="text-lg">{category.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">{category.description}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="gap-1">
                        <FileText className="h-3 w-3" />
                        {category.questionCount} questions
                      </Badge>
                      <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
