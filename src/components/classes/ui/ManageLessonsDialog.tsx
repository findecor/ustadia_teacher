import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Loader2 } from "lucide-react";
import { toast } from "@/components/ui/sonner";
import { useLanguage } from "@/lib/LanguageProvider";
import { LessonResponse, ClassLessonResponse } from "@/lib/api/types";
import { lessonsApi } from "@/lib/api/lessons";
import { classesApi } from "@/lib/api/classes";

import { TeacherResponse } from "@/lib/api/types";

interface ManageLessonsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  classId: string;
  currentLessons: ClassLessonResponse[];
  teacher: TeacherResponse;
  onUpdateLessons: (lessons: ClassLessonResponse[]) => void;
}

export function ManageLessonsDialog({
  open,
  onOpenChange,
  classId,
  currentLessons,
  teacher,
  onUpdateLessons,
}: ManageLessonsDialogProps) {
  const { t } = useLanguage();
  const [allLessons, setAllLessons] = useState<LessonResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [attaching, setAttaching] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");

  const attachedIds = new Set(currentLessons.map(l => l.id));

  useEffect(() => {
    if (open) {
      loadLessons();
    }
  }, [open]);

  const loadLessons = async () => {
    setLoading(true);
    try {
      const res = await lessonsApi.getAll({ limit: 1000 });
      setAllLessons(res.data);
    } catch (error) {
      toast.error("Failed to load lessons");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleLesson = async (lessonId: string, attach: boolean) => {
    setAttaching(prev => new Set([...prev, lessonId]));
    try {
      if (attach) {
        await classesApi.attachLesson(classId, lessonId);
        const lesson = allLessons.find(l => l.id === lessonId);
        if (lesson) {
          const newLesson: ClassLessonResponse = {
            id: lesson.id,
            teacher_id: lesson.teacher_id,
            name: lesson.name,
            description: lesson.description,
            order_index: currentLessons.length,
            isPublic: true,
            isPublished: lesson.isPublished,
            image_id: null,
            created_at: lesson.created_at,
            updated_at: lesson.updated_at,
            teacher,
          };
          onUpdateLessons([...currentLessons, newLesson]);
        }
        toast.success(t("classDetail.attached"));
      } else {
        await classesApi.detachLesson(classId, lessonId);
        onUpdateLessons(currentLessons.filter(l => l.id !== lessonId));
        toast.success(t("classDetail.detached"));
      }
    } catch (error) {
      toast.error(attach ? t("classDetail.attachError") : t("classDetail.detachError"));
    } finally {
      setAttaching(prev => {
        const next = new Set(prev);
        next.delete(lessonId);
        return next;
      });
    }
  };

  const filteredLessons = allLessons.filter(lesson =>
    lesson.name.toLowerCase().includes(search.toLowerCase()) ||
    lesson.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl min-h-[400px] max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>{t("classDetail.manageLessons")}</DialogTitle>
          <DialogDescription>
            {t("classDetail.manageLessonsDescription")}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={t("classDetail.searchLessons")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="min-h-[200px] max-h-96 overflow-y-auto space-y-2">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center space-x-3 p-3 rounded-lg border">
                  <Skeleton className="h-4 w-4" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-32 mb-1" />
                    <Skeleton className="h-3 w-48" />
                  </div>
                  <Skeleton className="h-6 w-16" />
                </div>
              ))
            ) : filteredLessons.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                {t("classDetail.noLessonsAvailable")}
              </div>
            ) : (
              filteredLessons.map((lesson) => {
                const isAttached = attachedIds.has(lesson.id);
                const isLoading = attaching.has(lesson.id);
                return (
                  <div
                    key={lesson.id}
                    className="flex items-start space-x-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                  >
                    <Checkbox
                      checked={isAttached}
                      disabled={isLoading}
                      onCheckedChange={(checked) => handleToggleLesson(lesson.id, checked as boolean)}
                      className="mt-1"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium truncate max-w-[200px]">{lesson.name}</p>
                        <div className="flex items-center gap-2 ml-2">
                          <Badge variant={lesson.isPublished ? "default" : "secondary"}>
                            {lesson.isPublished ? t("classDetail.published") : t("classDetail.draft")}
                          </Badge>
                          {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-1 max-w-[300px]">
                        {lesson.description}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}