import { ArrowLeft, Calendar, Timer, CheckCircle2, XCircle, Clock, Target, FileText, BookOpen, Award, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

interface Assignment {
  id: string;
  title: string;
  method: string;
  dueDate: string;
  submittedDate: string | null;
  score: number | null;
  status: string;
  timeSpent: number | null;
}

interface AssignmentHistoryDetailProps {
  assignment: Assignment;
  onBack: () => void;
}

// Mock detailed results data
const mockQuestionResults = [
  { id: 1, question: "What is the correct formal greeting for a business email?", type: "Multiple Choice", correct: true, points: 10, maxPoints: 10 },
  { id: 2, question: "Identify the appropriate closing statement.", type: "Multiple Choice", correct: true, points: 10, maxPoints: 10 },
  { id: 3, question: "Rewrite the following sentence in formal tone.", type: "Written Response", correct: true, points: 15, maxPoints: 15 },
  { id: 4, question: "Choose the most professional subject line.", type: "Multiple Choice", correct: false, points: 0, maxPoints: 10 },
  { id: 5, question: "Complete the email with appropriate phrases.", type: "Fill in the Blank", correct: true, points: 12, maxPoints: 15 },
  { id: 6, question: "Identify grammatical errors in the email.", type: "Multiple Choice", correct: true, points: 10, maxPoints: 10 },
  { id: 7, question: "Write a brief response to the client inquiry.", type: "Written Response", correct: true, points: 18, maxPoints: 20 },
  { id: 8, question: "Select the appropriate tone for the given scenario.", type: "Multiple Choice", correct: false, points: 0, maxPoints: 10 },
];

const skillPerformance = [
  { skill: "Formal Tone", score: 95, icon: FileText },
  { skill: "Grammar", score: 88, icon: BookOpen },
  { skill: "Vocabulary", score: 82, icon: Target },
  { skill: "Structure", score: 90, icon: BarChart3 },
];

export function AssignmentHistoryDetail({ assignment, onBack }: AssignmentHistoryDetailProps) {
  const getStatusBadge = (status: string) => {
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

  const totalPoints = mockQuestionResults.reduce((acc, q) => acc + q.points, 0);
  const maxPoints = mockQuestionResults.reduce((acc, q) => acc + q.maxPoints, 0);
  const correctAnswers = mockQuestionResults.filter(q => q.correct).length;
  const incorrectAnswers = mockQuestionResults.filter(q => !q.correct).length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground">{assignment.title}</h2>
          <p className="text-muted-foreground">{assignment.method}</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className={`text-3xl font-bold ${getScoreColor(assignment.score)}`}>
                {assignment.score !== null ? `${assignment.score}%` : "N/A"}
              </p>
              <p className="text-sm text-muted-foreground mt-1">Final Score</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-success/10 to-success/5 border-success/20">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-success">{correctAnswers}</p>
              <p className="text-sm text-muted-foreground mt-1">Correct</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-destructive/10 to-destructive/5 border-destructive/20">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-destructive">{incorrectAnswers}</p>
              <p className="text-sm text-muted-foreground mt-1">Incorrect</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-info/10 to-info/5 border-info/20">
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-info">{assignment.timeSpent || 0} min</p>
              <p className="text-sm text-muted-foreground mt-1">Time Spent</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Assignment Info */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Assignment Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Due Date</p>
                <p className="font-medium text-foreground">{assignment.dueDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Submitted</p>
                <p className="font-medium text-foreground">{assignment.submittedDate || "Not submitted"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Target className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Points Earned</p>
                <p className="font-medium text-foreground">{totalPoints} / {maxPoints}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Award className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <div className="mt-1">{getStatusBadge(assignment.status)}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skill Performance */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Skill Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-2">
            {skillPerformance.map((skill) => (
              <div key={skill.skill} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <skill.icon className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium text-foreground">{skill.skill}</span>
                  </div>
                  <span className={`font-bold ${getScoreColor(skill.score)}`}>{skill.score}%</span>
                </div>
                <Progress value={skill.score} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Question Results */}
      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            Question Results
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockQuestionResults.map((result, index) => (
              <div key={result.id}>
                <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <div className={`mt-0.5 flex-shrink-0 ${result.correct ? "text-success" : "text-destructive"}`}>
                    {result.correct ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <XCircle className="h-5 w-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-foreground">Question {index + 1}</p>
                        <p className="text-sm text-muted-foreground mt-0.5">{result.question}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <Badge variant="outline" className="text-xs mb-1">{result.type}</Badge>
                        <p className={`text-sm font-medium ${result.correct ? "text-success" : "text-destructive"}`}>
                          {result.points} / {result.maxPoints} pts
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {index < mockQuestionResults.length - 1 && <Separator className="mt-3" />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
