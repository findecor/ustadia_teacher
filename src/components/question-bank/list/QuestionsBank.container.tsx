import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useLanguage } from "@/lib/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";
import { QuestionBankCategoryDialog } from "../ui/CategoryDialog";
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
import { cn } from "@/lib/utils";
import { useState, useEffect, useCallback } from "react";
import { CreateQuestionBankDialog } from "../ui/CreateQuestionBankDialog";
import { useQuestionBankCategories } from "../hooks/useQuestionBankCategories";
import { useQuestionBank, QuestionBankFilters } from "../hooks/useQuestionBank";
import {
  SkillType,
  QuestionBankCategoryResponse,
  CreateQuestionBankCategoryData,
  QuestionType,
  QuestionBankDifficulty,
  QuestionBankQuestionResponse,
} from "@/lib/api/types";
import { DeleteQuestionBankCategoryDialog } from "../ui/DeleteCategoryDialog";
import { DeleteQuestionBankQuestionDialog } from "../ui/DeleteQuestionDialog";

const DOT_COLORS = [
  "bg-blue-500",
  "bg-purple-500",
  "bg-green-500",
  "bg-orange-500",
  "bg-pink-500",
  "bg-yellow-500",
  "bg-cyan-500",
  "bg-red-500",
] as const;

const questionTypeIcons: Record<QuestionType, React.ReactNode> = {
  "multiple-choice": <CheckCircle2 className="h-4 w-4" />,
  "true-false": <XCircle className="h-4 w-4" />,
  "fill-blank": <PenTool className="h-4 w-4" />,
  "short-answer": <FileText className="h-4 w-4" />,
  matching: <Languages className="h-4 w-4" />,
  ordering: <Tag className="h-4 w-4" />,
};

const difficultyColors: Record<QuestionBankDifficulty, string> = {
  beginner:
    "bg-green-100 hover:!bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  intermediate:
    "bg-yellow-100 hover:!bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  advanced:
    "bg-red-100 hover:!bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};

function hashStringToIndex(str: string, mod: number) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h % mod;
}

function categoryColorClass(categoryId: string) {
  return DOT_COLORS[hashStringToIndex(categoryId, DOT_COLORS.length)];
}

const skillIcons: Record<SkillType, React.ReactNode> = {
  reading: <BookOpen className="h-4 w-4 shrink-0" />,
  listening: <Headphones className="h-4 w-4 shrink-0" />,
  speaking: <MessageSquare className="h-4 w-4 shrink-0" />,
  grammar: <PenTool className="h-4 w-4 shrink-0" />,
  vocabulary: <Languages className="h-4 w-4 shrink-0" />,
};

const skillColors: Record<SkillType, string> = {
  reading:
    "bg-blue-100 hover:bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  listening:
    "bg-purple-100 hover:bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  speaking:
    "bg-pink-100 hover:bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  grammar:
    "bg-orange-100 hover:bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  vocabulary:
    "bg-teal-100 hover:bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400",
};

export function QuestionsBankContainer() {
  const { t } = useLanguage();
  const [createQuestionOpen, setCreateQuestioOpen] = useState(false);
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [isDeletingSelected, setIsDeletingSelected] = useState(false);

  const {
    categories,
    isLoading: isCategoryLoading,
    deleteCategory,
    createCategory,
    updateCategory,
  } = useQuestionBankCategories();
  const {
    createQuestion,
    isLoading,
    questions,
    duplicate,
    bulkDuplicate,
    deleteQuestion,
    bulkDelete,
    stats,
    filters,
    setFilters,
    setPage,
  } = useQuestionBank();

  const [deleteCategoryOpen, setDeleteCategoryOpen] = useState(false);
  const [deleteQuestionOpen, setDeleteQuestionOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<QuestionBankCategoryResponse | null>(null);
  const [selectedQuestion, setSelectedQuestion] =
    useState<QuestionBankQuestionResponse | null>(null);

  const [searchValue, setSearchValue] = useState(filters.search ?? "");

  const [isQuestionDeleting, setIsQuestionDeleting] = useState(false);
  const [isMultipleQuestionDeleting, setIsMultipleQuestionDeleting] =
    useState(false);
  const [isMultipleQuestionDuplicating, setIsMultipleQuestionDuplicating] =
    useState(false);
  const [deletingIds, setDeletingIds] = useState<Set<string>>(new Set());
  const [selectedQuestions, setSelectedQuestions] = useState<Set<string>>(
    () => new Set(),
  );

  const isSelected = (id: string) => selectedQuestions.has(id);

  const ids = questions.map((q) => q.id);

  const allSelected =
    ids.length > 0 && ids.every((id) => selectedQuestions.has(id));

  const someSelected =
    ids.some((id) => selectedQuestions.has(id)) && !allSelected;

  const toggleQuestionSelection = (id: string, checked?: boolean) => {
    setSelectedQuestions((prev) => {
      const next = new Set(prev);
      const nextChecked =
        typeof checked === "boolean" ? checked : !next.has(id);

      if (nextChecked) next.add(id);
      else next.delete(id);

      return next;
    });
  };

  const selectAllQuestions = (checked?: boolean) => {
    setSelectedQuestions((prev) => {
      const ids = questions.map((q) => q.id);

      const shouldSelect =
        typeof checked === "boolean"
          ? checked
          : ids.some((id) => !prev.has(id));

      if (!shouldSelect) return new Set();

      return new Set(ids);
    });
  };

  const openDeleteCategory = (cat: QuestionBankCategoryResponse) => {
    setSelectedCategory(cat);
    setDeleteCategoryOpen(true);
  };

  const openDeleteQuestion = (question: QuestionBankQuestionResponse) => {
    setSelectedQuestion(question);
    setDeleteQuestionOpen(true);
  };

  const closeDeleteCategory = () => {
    setDeleteCategoryOpen(false);
    setTimeout(() => setSelectedCategory(null), 150);
  };

  const closeDeleteQuestion = () => {
    setDeleteQuestionOpen(false);
    setTimeout(() => setSelectedQuestion(null), 150);
  };

  const handleDeleteCategory = async () => {
    if (!selectedCategory) return;

    const id = selectedCategory.id;
    if (deletingIds.has(id)) return;

    setDeletingIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });

    try {
      await deleteCategory(id);
      toast.success(t("questionBank.categories.deleted"));
      closeDeleteCategory();
    } catch (e) {
      console.log(e);
      toast.error(t("questionBank.categories.deleteError"));
    } finally {
      setDeletingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  const handleDeleteQuestion = async () => {
    if (!selectedQuestion) return;

    setIsQuestionDeleting(true);
    try {
      await deleteQuestion(selectedQuestion.id);

      setSelectedQuestions((prev) => {
        if (!prev.has(selectedQuestion.id)) return prev;
        const next = new Set(prev);
        next.delete(selectedQuestion.id);
        return next;
      });
      toast.success(t("questionBank.question.deleted"));
    } catch (e) {
      console.log(e);
      toast.error(t("questionBank.question.deleteError"));
    } finally {
      setTimeout(() => {
        setIsQuestionDeleting(false);
      }, 150);
    }
  };

  const handleDeleteSelectedQuestions = async () => {
    if (selectedQuestions.size === 0) return;

    const ids = Array.from(selectedQuestions);

    setIsMultipleQuestionDeleting(true);

    const toastId = toast.loading(t("questionBank.question.deletingMany"));

    try {
      await bulkDelete(ids);

      setSelectedQuestions(new Set());
      toast.success(t("questionBank.question.deletedMany"), { id: toastId });
    } catch (e) {
      console.log(e);
      toast.error(t("questionBank.question.deleteManyError"), { id: toastId });
    } finally {
      setTimeout(() => setIsMultipleQuestionDeleting(false), 150);
    }
  };

  const handleDuplicateQuestion = async (id: string) => {
    const toastId = toast.loading(t("questionBank.toast.duplicating"));

    try {
      await duplicate(id);

      toast.success(t("questionBank.toast.duplicated"), {
        id: toastId,
      });
    } catch (error) {
      console.log(error);

      toast.error(t("questionBank.toast.duplicateError"), {
        id: toastId,
      });
    }
  };

  const handleDuplicateSelectedQuestions = async () => {
    if (selectedQuestions.size === 0) return;

    const ids = Array.from(selectedQuestions);

    setIsMultipleQuestionDuplicating(true);

    const toastId = toast.loading(t("questionBank.question.duplicatingMany"));

    try {
      await bulkDuplicate(ids);

      setSelectedQuestions(new Set());

      toast.success(t("questionBank.question.duplicatedMany"), { id: toastId });
    } catch (e) {
      console.log(e);
      toast.error(t("questionBank.question.duplicateManyError"), {
        id: toastId,
      });
    } finally {
      setTimeout(() => setIsMultipleQuestionDuplicating(false), 150);
    }
  };

  const openCreateCategory = () => {
    setSelectedCategory(null);
    setCategoryDialogOpen(true);
  };

  const openEditCategory = (cat: QuestionBankCategoryResponse) => {
    setSelectedCategory(cat);
    setCategoryDialogOpen(true);
  };

  const handleSubmitCategory = async (data: CreateQuestionBankCategoryData) => {
    const payload = {
      name: data.name.trim(),
      description: data.description.trim(),
    };

    if (selectedCategory?.id) {
      await updateCategory(selectedCategory.id, payload);
    } else {
      await createCategory(payload);
    }
  };

  const ALL = "__all__" as const;

  const setFilter = useCallback(
    <K extends keyof QuestionBankFilters>(
      key: K,
      value: QuestionBankFilters[K] | typeof ALL | undefined | null,
    ) => {
      setFilters((prev) => {
        const shouldDelete =
          value === ALL ||
          value === "" ||
          value === undefined ||
          value === null;

        const prevHasKey = Object.prototype.hasOwnProperty.call(prev, key);

        const nextValue = shouldDelete
          ? undefined
          : (value as QuestionBankFilters[K]);

        if (shouldDelete) {
          if (!prevHasKey) return prev;
          const next = { ...prev };
          delete next[key];
          return next;
        } else {
          if (prevHasKey && prev[key] === nextValue) return prev;
          return { ...prev, [key]: nextValue };
        }
      });

      setPage?.(1);
    },
    [setPage, setFilters],
  );

  const resetFilters = () => {
    setFilters({});
    setPage?.(1);
  };

  const hasAnyFilter =
    !!filters.search?.trim() ||
    !!filters.skill ||
    !!filters.difficulty ||
    !!filters.type ||
    !!filters.categoryId ||
    !!filters.tags?.trim();

  useEffect(() => {
    setSearchValue(filters.search ?? "");
  }, [filters.search]);

  useEffect(() => {
    const q = searchValue.trim();

    const timer = setTimeout(() => {
      setFilter("search", q || undefined);
    }, 350);

    return () => clearTimeout(timer);
  }, [searchValue, setFilter]);

  useEffect(() => {
    const next = !!selectedCategory && deletingIds.has(selectedCategory.id);

    if (next) {
      setIsDeletingSelected(true);
      return;
    }

    if (!isDeletingSelected) return;

    const t = setTimeout(() => setIsDeletingSelected(false), 150);
    return () => clearTimeout(t);
  }, [selectedCategory, deletingIds, isDeletingSelected]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              {t("questionBank.title")}
            </h1>
            <p className="text-muted-foreground">
              {t("questionBank.subtitle")}
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={openCreateCategory}
              variant="outline"
              className="gap-2"
            >
              <FolderPlus className="h-4 w-4" />
              {t("questionBank.newCategory")}
            </Button>

            <Button
              onClick={() => setCreateQuestioOpen(true)}
              className="gap-2"
            >
              <Plus className="h-4 w-4" />
              {t("questionBank.newQuestion")}
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {t("questionBank.totalQuestions")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">
                {stats.total}
              </div>
            </CardContent>
          </Card>
          {(Object.keys(stats.bySkill) as SkillType[]).map((skill) => (
            <Card key={skill} className="border-border/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <span className="shrink-0">{skillIcons[skill]}</span>
                  <span className="truncate">
                    {skill.charAt(0).toUpperCase() + skill.slice(1)}
                  </span>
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
              {t("questionBank.questions")}
            </TabsTrigger>
            <TabsTrigger value="categories" className="gap-2">
              <Folder className="h-4 w-4" />
              {t("questionBank.categories")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="questions" className="space-y-4">
            {/* Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center">
                  {/* Search */}
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder={t("questionBank.filters.searchPlaceholder")}
                      className="pl-10"
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                    />

                    {!!filters.search?.trim() && (
                      <button
                        type="button"
                        onClick={() => setFilter("search", "")}
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground"
                      >
                        <XCircle className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Filters */}
                  <div className="flex flex-wrap gap-2">
                    {/* Skill */}
                    <Select
                      value={filters.skill ?? ALL}
                      onValueChange={(v) => setFilter("skill", v)}
                    >
                      <SelectTrigger className="w-[140px]">
                        <SelectValue
                          placeholder={t("questionBank.filters.skill")}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ALL}>
                          {t("questionBank.filters.allSkills")}
                        </SelectItem>
                        <SelectItem value="reading">Reading</SelectItem>
                        <SelectItem value="listening">Listening</SelectItem>
                        <SelectItem value="speaking">Speaking</SelectItem>
                        <SelectItem value="grammar">Grammar</SelectItem>
                        <SelectItem value="vocabulary">Vocabulary</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Difficulty (beginner/intermediate/advanced) */}
                    <Select
                      value={filters.difficulty ?? ALL}
                      onValueChange={(v) => setFilter("difficulty", v)}
                    >
                      <SelectTrigger className="w-[160px]">
                        <SelectValue
                          placeholder={t("questionBank.filters.difficulty")}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ALL}>
                          {t("questionBank.filters.allLevels")}
                        </SelectItem>
                        <SelectItem value="beginner">
                          {t("difficulty.beginner")}
                        </SelectItem>
                        <SelectItem value="intermediate">
                          {t("difficulty.intermediate")}
                        </SelectItem>
                        <SelectItem value="advanced">
                          {t("difficulty.advanced")}
                        </SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Type */}
                    <Select
                      value={filters.type ?? ALL}
                      onValueChange={(v) => setFilter("type", v)}
                    >
                      <SelectTrigger className="w-[170px]">
                        <SelectValue
                          placeholder={t("questionBank.filters.type")}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ALL}>
                          {t("questionBank.filters.allTypes")}
                        </SelectItem>
                        <SelectItem value="fill-blank">Fill blank</SelectItem>
                        <SelectItem value="multiple-choice">
                          Multiple choice
                        </SelectItem>
                        <SelectItem value="true-false">True / False</SelectItem>
                        <SelectItem value="short-answer">
                          Short answer
                        </SelectItem>
                        <SelectItem value="matching">Matching</SelectItem>
                        <SelectItem value="ordering">Ordering</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* Category (ВАЖНО: value = cat.id) */}
                    <Select
                      value={filters.categoryId ?? ALL}
                      onValueChange={(v) => setFilter("categoryId", v)}
                    >
                      <SelectTrigger className="w-[180px]">
                        <SelectValue
                          placeholder={t("questionBank.filters.category")}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value={ALL}>
                          {t("questionBank.filters.allCategories")}
                        </SelectItem>
                        {categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {/* Reset */}
                    <Button
                      variant="outline"
                      onClick={resetFilters}
                      disabled={!hasAnyFilter}
                      className="gap-2"
                    >
                      <XCircle className="h-4 w-4" />
                      {t("common.reset")}
                    </Button>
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
                          checked={
                            allSelected
                              ? true
                              : someSelected
                                ? "indeterminate"
                                : false
                          }
                          onCheckedChange={(v) =>
                            selectAllQuestions(v === true)
                          }
                        />
                      </TableHead>
                      <TableHead>{t("questionBank.table.question")}</TableHead>
                      <TableHead className="w-[150px]">
                        {t("questionBank.table.type")}
                      </TableHead>
                      <TableHead className="w-[120px]">
                        {t("questionBank.table.skill")}
                      </TableHead>
                      <TableHead className="w-[100px]">
                        {t("questionBank.table.difficulty")}
                      </TableHead>
                      <TableHead className="w-[80px]">
                        {t("questionBank.table.points")}
                      </TableHead>
                      <TableHead className="w-[80px]">
                        {t("questionBank.table.used")}
                      </TableHead>
                      <TableHead className="w-[60px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {isLoading ? (
                      Array.from({ length: 8 }).map((_, i) => (
                        <TableRow key={`skeleton-${i}`}>
                          <TableCell className="py-4">
                            <div className="h-4 w-4 rounded bg-muted animate-pulse" />
                          </TableCell>

                          {/* text */}
                          <TableCell className="py-4">
                            <div className="space-y-2">
                              <div className="h-4 w-72 bg-muted rounded animate-pulse" />
                              <div className="h-3 w-52 bg-muted rounded animate-pulse" />
                            </div>
                          </TableCell>

                          {/* type */}
                          <TableCell className="py-4">
                            <div className="h-5 w-28 bg-muted rounded-full animate-pulse" />
                          </TableCell>

                          {/* skill */}
                          <TableCell className="py-4">
                            <div className="h-5 w-28 bg-muted rounded-full animate-pulse" />
                          </TableCell>

                          {/* difficulty */}
                          <TableCell className="py-4">
                            <div className="h-5 w-24 bg-muted rounded-full animate-pulse" />
                          </TableCell>

                          {/* xp */}
                          <TableCell className="py-4">
                            <div className="h-4 w-10 bg-muted rounded animate-pulse" />
                          </TableCell>

                          {/* createdAt */}
                          <TableCell className="py-4">
                            <div className="h-4 w-28 bg-muted rounded animate-pulse" />
                          </TableCell>

                          {/* actions */}
                          <TableCell className="py-4 text-right">
                            <div className="ml-auto h-8 w-8 bg-muted rounded-md animate-pulse" />
                          </TableCell>
                        </TableRow>
                      ))
                    ) : questions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="py-10">
                          <div className="flex flex-col items-center text-center gap-1">
                            <p className="text-sm font-medium text-foreground">
                              {t("questionBank.empty.title")}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {t("questionBank.empty.subtitle")}
                            </p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      questions.map((question) => (
                        <TableRow key={question.id}>
                          <TableCell>
                            <Checkbox
                              checked={isSelected(question.id)}
                              onCheckedChange={(checked) =>
                                toggleQuestionSelection(
                                  question.id,
                                  checked === true,
                                )
                              }
                            />
                          </TableCell>
                          <TableCell>
                            <div className="space-y-1">
                              <p className="font-medium line-clamp-2">
                                {question.text}
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {question.tags.slice(0, 3).map((tag) => (
                                  <Badge
                                    key={tag}
                                    variant="outline"
                                    className="text-xs"
                                  >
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
                            <Badge
                              className={difficultyColors[question.difficulty]}
                            >
                              {question.difficulty}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-center font-medium">
                            {question.xp}
                          </TableCell>
                          <TableCell className="text-center text-muted-foreground">
                            {question.usageCount}×
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger
                                disabled={
                                  (selectedQuestions.has(question.id) &&
                                    isMultipleQuestionDeleting) ||
                                  (selectedQuestions.has(question.id) &&
                                    isMultipleQuestionDuplicating)
                                }
                                asChild
                              >
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8"
                                >
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem className="gap-2">
                                  <Edit className="h-4 w-4" />
                                  {t("common.edit")}
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="gap-2 cursor-pointer"
                                  onClick={() =>
                                    handleDuplicateQuestion(question.id)
                                  }
                                >
                                  <Copy className="h-4 w-4" />
                                  {t("common.duplicate")}
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  className="gap-2 text-destructive cursor-pointer"
                                  onClick={() => openDeleteQuestion(question)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                  {t("common.delete")}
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

            {selectedQuestions.size > 0 && (
              <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-3 rounded-full shadow-lg flex items-center gap-4">
                <span className="font-medium">
                  {t("questionBank.selectedCount").replace(
                    "{count}",
                    selectedQuestions.size.toString(),
                  )}
                </span>

                <Button
                  disabled={isMultipleQuestionDuplicating}
                  onClick={() => handleDuplicateSelectedQuestions()}
                  size="sm"
                  variant="secondary"
                  className="gap-2"
                >
                  <Copy className="h-4 w-4" />
                  {t("common.duplicate")}
                </Button>

                <Button
                  size="sm"
                  variant="destructive"
                  className="gap-2"
                  disabled={isMultipleQuestionDeleting}
                  onClick={() => handleDeleteSelectedQuestions()}
                >
                  <Trash2 className="h-4 w-4" />
                  {isMultipleQuestionDeleting
                    ? t("common.deleting")
                    : t("common.delete")}
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="categories" className="space-y-4">
            {/* Loading */}
            {isCategoryLoading && (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="bg-card">
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <div className="h-3 w-3 rounded-full bg-muted animate-pulse" />
                        <div className="h-8 w-8 rounded-md bg-muted animate-pulse" />
                      </div>
                      <div className="mt-3 h-7 w-40 bg-muted rounded-md animate-pulse" />
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="h-4 w-full bg-muted rounded-md animate-pulse" />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Empty */}
            {!isCategoryLoading && categories.length === 0 && (
              <Card className="bg-card">
                <CardContent className="p-10">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="h-12 w-12 rounded-2xl bg-muted flex items-center justify-center">
                      <FolderPlus className="h-6 w-6 text-muted-foreground" />
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-foreground">
                        {t("questionBank.category.emptyTitle")}
                      </h3>
                      <p className="text-sm text-muted-foreground max-w-md">
                        {t("questionBank.category.emptySubtitle")}
                      </p>
                    </div>

                    <Button
                      variant="outline"
                      className="gap-2 mt-2"
                      onClick={openCreateCategory}
                    >
                      <FolderPlus className="h-4 w-4" />
                      {t("questionBank.newCategory")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* List */}
            {!isCategoryLoading && categories.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {categories.map((category) => (
                  <Card
                    key={category.id}
                    className="group hover:shadow-md transition-all"
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-start justify-between">
                        <div
                          className={cn(
                            "h-3 w-3 rounded-full",
                            categoryColorClass(category.id),
                          )}
                        />

                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>

                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => openEditCategory(category)}
                              className="gap-2 cursor-pointer"
                            >
                              <Edit className="h-4 w-4" />
                              {t("common.edit")}
                            </DropdownMenuItem>

                            <DropdownMenuSeparator />

                            <DropdownMenuItem
                              className="gap-2 text-destructive cursor-pointer"
                              onClick={() => openDeleteCategory(category)}
                              disabled={isDeletingSelected}
                            >
                              <Trash2 className="h-4 w-4" />
                              {t("common.delete")}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      <CardTitle className="text-lg">{category.name}</CardTitle>
                    </CardHeader>

                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {category.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      <QuestionBankCategoryDialog
        open={categoryDialogOpen}
        onOpenChange={(o) => {
          setCategoryDialogOpen(o);
          if (!o) setSelectedCategory(null);
        }}
        initialData={
          selectedCategory
            ? {
                name: selectedCategory.name,
                description: selectedCategory.description,
              }
            : null
        }
        onSubmit={handleSubmitCategory}
      />

      <CreateQuestionBankDialog
        open={createQuestionOpen}
        onCreate={createQuestion}
        uploadFile={null}
        categories={categories}
        onOpenChange={setCreateQuestioOpen}
      />

      <DeleteQuestionBankCategoryDialog
        open={deleteCategoryOpen}
        onOpenChange={(o) =>
          o ? setDeleteCategoryOpen(true) : closeDeleteCategory()
        }
        isDeleting={isDeletingSelected}
        onDelete={handleDeleteCategory}
      />

      <DeleteQuestionBankQuestionDialog
        open={deleteQuestionOpen}
        onOpenChange={(o) =>
          o ? setDeleteQuestionOpen(true) : closeDeleteQuestion()
        }
        isDeleting={isQuestionDeleting}
        onDelete={handleDeleteQuestion}
      />
    </DashboardLayout>
  );
}
