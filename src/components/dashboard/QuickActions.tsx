import { Plus, FileText, Users, BookOpen, MessageSquare, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";

const actions = [
  { label: "New Lesson", icon: Plus, variant: "default" as const },
  { label: "Create Quiz", icon: FileText, variant: "secondary" as const },
  { label: "Add Student", icon: Users, variant: "secondary" as const },
  { label: "Resources", icon: BookOpen, variant: "secondary" as const },
  { label: "Messages", icon: MessageSquare, variant: "secondary" as const },
  { label: "Reports", icon: BarChart3, variant: "secondary" as const },
];

export function QuickActions() {
  return (
    <div className="rounded-xl bg-card p-6 shadow-card animate-slide-up" style={{ animationDelay: "400ms" }}>
      <h2 className="mb-4 text-lg font-semibold text-foreground">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {actions.map((action, index) => (
          <Button
            key={action.label}
            variant={action.variant}
            className="h-auto flex-col gap-2 py-4 transition-all duration-200 hover:-translate-y-1"
            style={{ animationDelay: `${(index + 1) * 50}ms` }}
          >
            <action.icon className="h-5 w-5" />
            <span className="text-xs font-medium">{action.label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
