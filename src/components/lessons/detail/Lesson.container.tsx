import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { LessonDetail } from "@/components/lessons/ui/LessonDetail";

export function LessonContainer() {
  return (
    <DashboardLayout>
      <LessonDetail />
    </DashboardLayout>
  );
}
