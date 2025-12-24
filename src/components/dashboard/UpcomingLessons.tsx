import { Calendar, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Lesson {
  id: string;
  title: string;
  time: string;
  duration: string;
  students: number;
  type: "grammar" | "speaking" | "reading" | "writing";
}

const lessons: Lesson[] = [
  {
    id: "1",
    title: "Advanced Grammar: Conditionals",
    time: "10:00 AM",
    duration: "45 min",
    students: 12,
    type: "grammar",
  },
  {
    id: "2",
    title: "Conversation Practice: Travel",
    time: "11:30 AM",
    duration: "30 min",
    students: 8,
    type: "speaking",
  },
  {
    id: "3",
    title: "Reading Comprehension: News Articles",
    time: "2:00 PM",
    duration: "60 min",
    students: 15,
    type: "reading",
  },
  {
    id: "4",
    title: "Essay Writing Workshop",
    time: "4:00 PM",
    duration: "45 min",
    students: 10,
    type: "writing",
  },
];

const typeColors = {
  grammar: "bg-primary/10 text-primary border-primary/20",
  speaking: "bg-success/10 text-success border-success/20",
  reading: "bg-info/10 text-info border-info/20",
  writing: "bg-warning/10 text-warning border-warning/20",
};

export function UpcomingLessons() {
  return (
    <div className="rounded-xl bg-card p-6 shadow-card animate-slide-up" style={{ animationDelay: "300ms" }}>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Today's Schedule</h2>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>December 23, 2025</span>
        </div>
      </div>
      <div className="space-y-3">
        {lessons.map((lesson, index) => (
          <div
            key={lesson.id}
            className={`group flex items-center gap-4 rounded-xl border p-4 transition-all duration-200 hover:shadow-md hover:-translate-x-1 ${typeColors[lesson.type]}`}
            style={{ animationDelay: `${(index + 1) * 100}ms` }}
          >
            <div className="flex flex-col items-center justify-center rounded-lg bg-background/80 px-3 py-2 shadow-sm">
              <span className="text-sm font-bold text-foreground">{lesson.time}</span>
              <span className="text-xs text-muted-foreground">{lesson.duration}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">{lesson.title}</p>
              <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5" />
                  {lesson.students} students
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {lesson.duration}
                </span>
              </div>
            </div>
            <Button
              size="sm"
              variant="ghost"
              className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            >
              Start
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
