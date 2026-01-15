import { useParams, useNavigate } from "react-router-dom";
import { useLanguage } from "@/lib/LanguageProvider";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

import { ArrowLeft, Mail, Clock, BookOpen } from "lucide-react";
import type { StudentLevel } from "@/lib/api/types";
import { useStudent } from "../hooks/useStudent";

export function StudentProfile() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { isLoading, student } = useStudent(id);
  const { t } = useLanguage();

  const getLevelBadge = (level: StudentLevel) => {
    switch (level) {
      case "beginner":
        return (
          <Badge variant="outline" className="border-warning/50 text-warning">
            {t("difficulty.beginner")}
          </Badge>
        );
      case "intermediate":
        return (
          <Badge variant="outline" className="border-primary/50 text-primary">
            {t("difficulty.intermediate")}
          </Badge>
        );
      case "advanced":
        return (
          <Badge variant="outline" className="border-success/50 text-success">
            {t("difficulty.advanced")}
          </Badge>
        );
      default:
        return <Badge variant="outline">{level}</Badge>;
    }
  };

  const initials = (first?: string, last?: string) => {
    const f = (first ?? "").trim();
    const l = (last ?? "").trim();
    return `${f[0] ?? ""}${l[0] ?? ""}`.toUpperCase();
  };

  const joinedAt = student?.created_at
    ? new Date(student.created_at).toLocaleString()
    : "-";

  const pct = Math.max(
    0,
    Math.min(100, Number(student?.lessons_percentage) || 0)
  );

  const getPercentColor = (p: number) => {
    if (p < 35) return "text-destructive";
    if (p < 70) return "text-warning";
    return "text-success";
  };

  return (
    <div className="space-y-4 md:space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div className="flex-1">
          <h1 className="text-2xl font-bold text-foreground">
            {t("students.profileTitle") ?? "Student Profile"}
          </h1>
          <p className="text-muted-foreground">
            {t("students.profileSubtitle") ??
              "View detailed progress and assignment history"}
          </p>
        </div>
      </div>

      {/* Loading skeleton */}
      {isLoading && (
        <Card className="bg-card">
          <CardContent className="p-6">
            <div className="w-full flex flex-col xl:flex-row xl:justify-between gap-6 xl:items-start">
              {/* Left block skeleton (avatar + info) */}
              <div className="flex items-start gap-4">
                <Skeleton className="h-20 w-20 rounded-full" />

                <div className="space-y-2">
                  {/* Name */}
                  <Skeleton className="h-6 w-[220px]" />

                  {/* Badges row */}
                  <div className="flex items-center gap-2 mt-1">
                    <Skeleton className="h-5 w-[110px] rounded-full" />
                    <Skeleton className="h-5 w-[80px] rounded-full" />
                  </div>

                  {/* Email row */}
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                      <Skeleton className="h-4 w-4 rounded" />
                      <Skeleton className="h-4 w-[240px]" />
                    </div>

                    {/* Joined row */}
                    <div className="flex items-center gap-2">
                      <Skeleton className="h-4 w-4 rounded" />
                      <Skeleton className="h-4 w-[180px]" />
                    </div>

                    {/* Class pill */}
                    <div className="pt-1">
                      <Skeleton className="h-5 w-[170px] rounded-full" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats skeleton — exact same grid as content */}
              <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4 xl:ml-auto max-xl:w-full">
                <div className="text-center p-3 rounded-lg bg-muted/50">
                  <Skeleton className="h-7 w-[90px] mx-auto" />
                  <Skeleton className="h-3 w-[120px] mx-auto mt-2" />
                </div>

                <div className="text-center p-3 rounded-lg bg-muted/50">
                  <Skeleton className="h-7 w-[60px] mx-auto" />
                  <Skeleton className="h-3 w-[120px] mx-auto mt-2" />
                </div>

                <div className="text-center p-3 rounded-lg bg-muted/50">
                  <Skeleton className="h-7 w-[60px] mx-auto" />
                  <Skeleton className="h-3 w-[120px] mx-auto mt-2" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Not found */}
      {!isLoading && !student && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/50 py-16">
          <div className="rounded-full bg-muted p-4">
            <BookOpen className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="mt-4 text-md font-medium text-foreground">
            {t("students.notFound") ?? "Student not found"}
          </h3>
        </div>
      )}

      {/* Content */}
      {!isLoading && student && (
        <Card className="bg-card">
          <CardContent className="p-6">
            <div className="w-full flex flex-col xl:flex-row xl:justify-between gap-6 xl:items-start">
              {/* Avatar & Basic Info */}
              <div className="flex items-start gap-4">
                <Avatar className="h-20 w-20 ring-4 ring-background shadow-lg">
                  <AvatarImage src={undefined} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                    {initials(
                      student.student.firstName,
                      student.student.lastName
                    )}
                  </AvatarFallback>
                </Avatar>

                <div className="space-y-2">
                  <div>
                    <h2 className="text-xl font-bold text-foreground">
                      {student.student.firstName} {student.student.lastName}
                    </h2>

                    <div className="flex items-center gap-2 mt-1">
                      {getLevelBadge(student.level)}
                      {student.isActive ? (
                        <Badge className="bg-success/10 hover:bg-success/10 text-success border border-success/20">
                          {t("common.active") ?? "Active"}
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="text-muted-foreground"
                        >
                          {t("common.inactive") ?? "Inactive"}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{student.student.email}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>
                        {t("students.joined") ?? "Joined"}: {joinedAt}
                      </span>
                    </div>

                    <div className="pt-1">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-muted">
                        {t("students.class")}: {student.class?.name ?? "-"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-4 xl:ml-auto max-xl:w-full">
                {/* Overall Progress */}
                <div className="text-center p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center justify-center gap-1 text-2xl font-bold">
                    <span className={getPercentColor(pct)}>{pct}%</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("students.progress")}
                  </p>
                </div>

                {/* Lessons Done */}
                <div className="text-center p-3 rounded-lg bg-muted/50">
                  <div className="text-2xl font-bold text-foreground">
                    {student.completed_lessons}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("students.completedLessons")}
                  </p>
                </div>

                {/* Total Lessons */}
                <div className="text-center p-3 rounded-lg bg-muted/50">
                  <div className="text-2xl font-bold text-foreground">
                    {student.total_lessons}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {t("students.totalLessons")}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
