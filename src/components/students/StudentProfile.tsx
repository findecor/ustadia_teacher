import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Mail,
  Phone,
  Calendar,
  BookOpen,
  ClipboardList,
  TrendingUp,
  TrendingDown,
  Minus,
  Clock,
  Target,
  Award,
  CheckCircle2,
  XCircle,
  Timer,
  BarChart3,
  ChevronRight,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { AssignmentHistoryDetail } from "./AssignmentHistoryDetail";

interface Student {
  id: string;
  name: string;
  email: string;
  avatar: string;
  level: string;
  progress: number;
  trend: "up" | "down" | "stable";
  lastActive: string;
  lessonsCompleted: number;
  status: "active" | "inactive" | "new";
}

interface StudentProfileProps {
  student: Student;
  onBack: () => void;
}

// Mock data for progress history
const progressHistory = [
  { week: "Week 1", score: 65, time: 2.5 },
  { week: "Week 2", score: 70, time: 3.0 },
  { week: "Week 3", score: 68, time: 2.8 },
  { week: "Week 4", score: 75, time: 3.5 },
  { week: "Week 5", score: 80, time: 4.0 },
  { week: "Week 6", score: 78, time: 3.2 },
  { week: "Week 7", score: 85, time: 4.5 },
  { week: "Week 8", score: 88, time: 5.0 },
];

// Mock data for skill breakdown
const skillBreakdown = [
  { skill: "Reading", score: 85 },
  { skill: "Listening", score: 72 },
  { skill: "Speaking", score: 68 },
  { skill: "Grammar", score: 90 },
  { skill: "Vocabulary", score: 82 },
  { skill: "Writing", score: 75 },
];

// Mock assignment history
const assignmentHistory = [
  {
    id: "1",
    title: "Business Email Writing Practice",
    method: "Business English Fundamentals",
    dueDate: "2024-02-28",
    submittedDate: "2024-02-27",
    score: 92,
    status: "completed",
    timeSpent: 45,
  },
  {
    id: "2",
    title: "IELTS Reading Practice Test",
    method: "IELTS Preparation Course",
    dueDate: "2024-03-05",
    submittedDate: "2024-03-04",
    score: 78,
    status: "completed",
    timeSpent: 60,
  },
  {
    id: "3",
    title: "Presentation Skills Assessment",
    method: "Business English Fundamentals",
    dueDate: "2024-03-10",
    submittedDate: null,
    score: null,
    status: "pending",
    timeSpent: null,
  },
  {
    id: "4",
    title: "Grammar Review Quiz",
    method: "IELTS Preparation Course",
    dueDate: "2024-02-20",
    submittedDate: "2024-02-22",
    score: 65,
    status: "late",
    timeSpent: 30,
  },
  {
    id: "5",
    title: "Vocabulary Building Exercise",
    method: "Conversational English",
    dueDate: "2024-02-15",
    submittedDate: null,
    score: null,
    status: "missed",
    timeSpent: null,
  },
];

export function StudentProfile({ student, onBack }: StudentProfileProps) {
  const [selectedAssignment, setSelectedAssignment] = useState<typeof assignmentHistory[0] | null>(null);

  // If an assignment is selected, show its detail view
  if (selectedAssignment) {
    return (
      <AssignmentHistoryDetail
        assignment={selectedAssignment}
        onBack={() => setSelectedAssignment(null)}
      />
    );
  }

  const getTrendIcon = (trend: Student["trend"]) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-4 w-4 text-success" />;
      case "down":
        return <TrendingDown className="h-4 w-4 text-destructive" />;
      default:
        return <Minus className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: Student["status"]) => {
    switch (status) {
      case "active":
        return <Badge className="bg-success/10 text-success border-success/20">Active</Badge>;
      case "inactive":
        return <Badge variant="secondary" className="bg-muted text-muted-foreground">Inactive</Badge>;
      case "new":
        return <Badge className="bg-info/10 text-info border-info/20">New</Badge>;
    }
  };

  const getLevelBadge = (level: string) => {
    switch (level) {
      case "Beginner":
        return <Badge variant="outline" className="border-warning/50 text-warning">Beginner</Badge>;
      case "Intermediate":
        return <Badge variant="outline" className="border-primary/50 text-primary">Intermediate</Badge>;
      case "Advanced":
        return <Badge variant="outline" className="border-success/50 text-success">Advanced</Badge>;
      default:
        return <Badge variant="outline">{level}</Badge>;
    }
  };

  const getAssignmentStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-success/10 text-success border-success/20">Completed</Badge>;
      case "pending":
        return <Badge className="bg-warning/10 text-warning border-warning/20">Pending</Badge>;
      case "late":
        return <Badge className="bg-info/10 text-info border-info/20">Late</Badge>;
      case "missed":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">Missed</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getScoreColor = (score: number | null) => {
    if (score === null) return "text-muted-foreground";
    if (score >= 80) return "text-success";
    if (score >= 60) return "text-warning";
    return "text-destructive";
  };

  const completedAssignments = assignmentHistory.filter(a => a.status === "completed" || a.status === "late").length;
  const averageScore = assignmentHistory
    .filter(a => a.score !== null)
    .reduce((acc, a) => acc + (a.score || 0), 0) / assignmentHistory.filter(a => a.score !== null).length || 0;

  return (
    <div className="space-y-4 md:space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-foreground">Student Profile</h1>
          <p className="text-muted-foreground">View detailed progress and assignment history</p>
        </div>
      </div>

      {/* Profile Header Card */}
      <Card className="bg-card">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar & Basic Info */}
            <div className="flex items-start gap-4">
              <Avatar className="h-20 w-20 ring-4 ring-background shadow-lg">
                <AvatarImage src={student.avatar} />
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                  {student.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <div>
                  <h2 className="text-xl font-bold text-foreground">{student.name}</h2>
                  <div className="flex items-center gap-2 mt-1">
                    {getLevelBadge(student.level)}
                    {getStatusBadge(student.status)}
                  </div>
                </div>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span className="truncate">{student.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>Last active: {student.lastActive}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4 md:ml-auto">
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <div className="flex items-center justify-center gap-1 text-2xl font-bold text-foreground">
                  {student.progress}%
                  {getTrendIcon(student.trend)}
                </div>
                <p className="text-xs text-muted-foreground mt-1">Overall Progress</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <div className="text-2xl font-bold text-foreground">{student.lessonsCompleted}</div>
                <p className="text-xs text-muted-foreground mt-1">Lessons Done</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <div className="text-2xl font-bold text-foreground">{completedAssignments}</div>
                <p className="text-xs text-muted-foreground mt-1">Assignments</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-muted/50">
                <div className={`text-2xl font-bold ${getScoreColor(Math.round(averageScore))}`}>
                  {Math.round(averageScore)}%
                </div>
                <p className="text-xs text-muted-foreground mt-1">Avg. Score</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for Progress & Assignments */}
      <Tabs defaultValue="progress" className="w-full">
        <TabsList className="w-full md:w-auto">
          <TabsTrigger value="progress" className="flex-1 md:flex-none gap-2">
            <BarChart3 className="h-4 w-4" />
            Progress
          </TabsTrigger>
          <TabsTrigger value="assignments" className="flex-1 md:flex-none gap-2">
            <ClipboardList className="h-4 w-4" />
            Assignments
          </TabsTrigger>
        </TabsList>

        {/* Progress Tab */}
        <TabsContent value="progress" className="space-y-6 mt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Progress Over Time Chart */}
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Progress Over Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={progressHistory}>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="week" className="text-xs" tick={{ fontSize: 10 }} />
                      <YAxis domain={[50, 100]} className="text-xs" tick={{ fontSize: 10 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                          fontSize: "12px",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                        name="Score"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Skill Breakdown Chart */}
            <Card className="bg-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Target className="h-5 w-5 text-info" />
                  Skills Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={skillBreakdown} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis type="number" domain={[0, 100]} className="text-xs" tick={{ fontSize: 10 }} />
                      <YAxis dataKey="skill" type="category" width={70} className="text-xs" tick={{ fontSize: 10 }} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                          fontSize: "12px",
                        }}
                      />
                      <Bar dataKey="score" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} name="Score" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

        </TabsContent>

        {/* Assignments Tab */}
        <TabsContent value="assignments" className="mt-6">
          <Card className="bg-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-base">
                  <ClipboardList className="h-5 w-5 text-primary" />
                  Assignment History
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{completedAssignments}/{assignmentHistory.length} completed</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="space-y-3">
                  {assignmentHistory.map((assignment) => (
                    <div
                      key={assignment.id}
                      onClick={() => setSelectedAssignment(assignment)}
                      className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-4 rounded-lg border border-border bg-muted/30 hover:bg-muted/50 transition-colors cursor-pointer group"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start gap-3">
                          <div className={`mt-1 flex-shrink-0 ${
                            assignment.status === "completed" ? "text-success" :
                            assignment.status === "late" ? "text-info" :
                            assignment.status === "pending" ? "text-warning" : "text-destructive"
                          }`}>
                            {assignment.status === "completed" || assignment.status === "late" ? (
                              <CheckCircle2 className="h-5 w-5" />
                            ) : assignment.status === "pending" ? (
                              <Clock className="h-5 w-5" />
                            ) : (
                              <XCircle className="h-5 w-5" />
                            )}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-foreground truncate">{assignment.title}</p>
                            <p className="text-sm text-muted-foreground truncate">{assignment.method}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 md:gap-4 text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="h-4 w-4 flex-shrink-0" />
                          <span className="whitespace-nowrap">Due: {assignment.dueDate}</span>
                        </div>
                        
                        {assignment.timeSpent && (
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Timer className="h-4 w-4 flex-shrink-0" />
                            <span className="whitespace-nowrap">{assignment.timeSpent} min</span>
                          </div>
                        )}

                        {assignment.score !== null && (
                          <div className={`font-bold ${getScoreColor(assignment.score)}`}>
                            {assignment.score}%
                          </div>
                        )}

                        {getAssignmentStatusBadge(assignment.status)}
                        
                        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
