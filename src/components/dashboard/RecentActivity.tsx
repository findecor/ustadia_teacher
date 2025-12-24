import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

interface Activity {
  id: string;
  student: {
    name: string;
    avatar?: string;
    initials: string;
  };
  action: string;
  subject: string;
  time: string;
  type: "completed" | "started" | "submitted" | "improved";
}

const activities: Activity[] = [
  {
    id: "1",
    student: { name: "Sarah Johnson", initials: "SJ" },
    action: "completed",
    subject: "Grammar Quiz: Past Tense",
    time: "2 min ago",
    type: "completed",
  },
  {
    id: "2",
    student: { name: "Michael Chen", initials: "MC" },
    action: "started",
    subject: "Reading: The Great Gatsby",
    time: "15 min ago",
    type: "started",
  },
  {
    id: "3",
    student: { name: "Emma Wilson", initials: "EW" },
    action: "submitted",
    subject: "Essay: My Summer Vacation",
    time: "1 hour ago",
    type: "submitted",
  },
  {
    id: "4",
    student: { name: "David Kim", initials: "DK" },
    action: "improved",
    subject: "Vocabulary Score: +15 points",
    time: "2 hours ago",
    type: "improved",
  },
  {
    id: "5",
    student: { name: "Lisa Brown", initials: "LB" },
    action: "completed",
    subject: "Speaking Practice: Introductions",
    time: "3 hours ago",
    type: "completed",
  },
];

const badgeVariants = {
  completed: "bg-success/10 text-success hover:bg-success/20",
  started: "bg-info/10 text-info hover:bg-info/20",
  submitted: "bg-primary/10 text-primary hover:bg-primary/20",
  improved: "bg-warning/10 text-warning hover:bg-warning/20",
};

export function RecentActivity() {
  return (
    <div className="rounded-xl bg-card p-6 shadow-card animate-slide-up" style={{ animationDelay: "200ms" }}>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
        <button className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
          View all
        </button>
      </div>
      <div className="space-y-4">
        {activities.map((activity, index) => (
          <div
            key={activity.id}
            className="group flex items-center gap-4 rounded-lg p-3 transition-all duration-200 hover:bg-accent/50"
            style={{ animationDelay: `${(index + 1) * 100}ms` }}
          >
            <Avatar className="h-10 w-10 ring-2 ring-background shadow-sm">
              <AvatarImage src={activity.student.avatar} />
              <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                {activity.student.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {activity.student.name}
              </p>
              <p className="text-sm text-muted-foreground truncate">
                {activity.subject}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1">
              <Badge
                variant="secondary"
                className={badgeVariants[activity.type]}
              >
                {activity.action}
              </Badge>
              <span className="text-xs text-muted-foreground">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
