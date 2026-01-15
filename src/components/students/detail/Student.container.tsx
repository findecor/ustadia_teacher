import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StudentProfile } from "../ui/StudentProfile";

export function StudentContainer() {
  return (
    <DashboardLayout>
      <div className="space-y-4 md:space-y-6">
        <StudentProfile />
      </div>
    </DashboardLayout>
  );
}
