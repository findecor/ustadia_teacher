import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface Student {
  id: string;
  name: string;
  initials: string;
  avatar?: string;
  progress: number;
  trend: "up" | "down" | "stable";
  lastActive: string;
}

const students: Student[] = [
  { id: "1", name: "Sarah Johnson", initials: "SJ", progress: 85, trend: "up", lastActive: "Active now" },
  { id: "2", name: "Michael Chen", initials: "MC", progress: 72, trend: "up", lastActive: "5 min ago" },
  { id: "3", name: "Emma Wilson", initials: "EW", progress: 91, trend: "stable", lastActive: "1 hour ago" },
  { id: "4", name: "David Kim", initials: "DK", progress: 68, trend: "down", lastActive: "2 hours ago" },
  { id: "5", name: "Lisa Brown", initials: "LB", progress: 78, trend: "up", lastActive: "3 hours ago" },
];

const trendIcons = {
  up: TrendingUp,
  down: TrendingDown,
  stable: Minus,
};

const trendColors = {
  up: "text-success",
  down: "text-destructive",
  stable: "text-muted-foreground",
};

export function StudentProgress() {
  return (
    <div className="rounded-xl bg-card p-6 shadow-card animate-slide-up" style={{ animationDelay: "500ms" }}>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Top Students</h2>
        <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
          View all
        </button>
      </div>
      <div className="space-y-4">
        {students.map((student, index) => {
          const TrendIcon = trendIcons[student.trend];
          return (
            <div
              key={student.id}
              className="group flex items-center gap-4 rounded-lg p-3 transition-all duration-200 hover:bg-accent/50"
            >
              <Avatar className="h-10 w-10 ring-2 ring-background shadow-sm">
                <AvatarImage src={student.avatar} />
                <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                  {student.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-foreground truncate">
                    {student.name}
                  </p>
                  <div className="flex items-center gap-1">
                    <TrendIcon className={`h-3.5 w-3.5 ${trendColors[student.trend]}`} />
                    <span className="text-sm font-semibold text-foreground">{student.progress}%</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Progress value={student.progress} className="h-2 flex-1" />
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{student.lastActive}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
