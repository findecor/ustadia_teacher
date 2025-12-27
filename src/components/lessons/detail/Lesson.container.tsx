import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useLesson } from "@/components/lessons/hooks/useLesson";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/LanguageProvider";
import { CreateLessonDialog } from "@/components/lessons/ui/CreateLessonDialog";
import { Lesson } from "../types";
import { useDebounce } from "@/hooks/use-debounce";
import { toast } from "@/components/ui/sonner";
import { LessonDetail } from "../ui/LessonDetail";

export function LessonContainer() {
  const { t } = useLanguage();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);



  return (
    <DashboardLayout>
      <LessonDetail
        method={null}
        onBack={() => {}}
        onUpdate={() => {}}
        onDelete={() => {}}
        onSetUnits={() => {}}
      />
    </DashboardLayout>
  );
}
