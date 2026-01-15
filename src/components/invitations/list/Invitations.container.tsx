import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { useLanguage } from "@/lib/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Trash2,
  Loader2,
  Mail,
  Clock,
  Send,
  MessageSquare,
  ArrowLeft,
} from "lucide-react";
import { toast } from "@/components/ui/sonner";
import { useSentInvitations } from "../hooks/useInvitations";
import { cn } from "@/lib/utils";

function statusBadge(t: (k: string) => string, status?: string) {
  const s = (status ?? "").toLowerCase();

  if (s === "accepted")
    return (
      <Badge className="bg-success/10 text-success border border-success/20 hover:bg-success/10">
        {t("invitations.status.accepted")}
      </Badge>
    );

  if (s === "rejected")
    return (
      <Badge className="bg-destructive/10 text-destructive border border-destructive/20 hover:bg-destructive/10">
        {t("invitations.status.rejected")}
      </Badge>
    );

  if (s === "expired")
    return (
      <Badge variant="outline" className="text-muted-foreground">
        {t("invitations.status.expired")}
      </Badge>
    );

  return (
    <Badge className="bg-warning/10 text-warning border border-warning/20 hover:bg-warning/10">
      {t("invitations.status.pending")}
    </Badge>
  );
}

function formatDate(iso?: string) {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return d.toLocaleString();
}

export function InvitationsContainer() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const { invitations, isLoading, removeInvitation } = useSentInvitations();

  const [deletingIds, setDeletingIds] = useState<Set<string>>(() => new Set());

  const handleDelete = async (id: string) => {
    if (!id) return;
    if (deletingIds.has(id)) return;

    setDeletingIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });

    try {
      await removeInvitation(id);
      toast.success(t("invitation.deleted") ?? "Invitation deleted");
    } catch (e) {
      console.log(e);
      toast.error(t("invitation.deleteError") ?? "Failed to delete invitation");
    } finally {
      setDeletingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-4 md:space-y-6">
        <div className="space-y-4 md:space-y-6 animate-fade-in">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={() => navigate(-1)}
                className="h-10 w-10 rounded-xl"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>

              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Send className="h-5 w-5" />
                </div>

                <div>
                  <h1 className="text-2xl font-bold text-foreground">
                    {t("invitations.title") ?? "Invitations"}
                  </h1>
                  <p className="text-muted-foreground">
                    {t("invitations.subtitle") ??
                      "Manage invitations you’ve sent to students"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Loading */}
          {isLoading && (
            <div className="space-y-3">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="bg-card">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2 flex-1">
                        <Skeleton className="h-5 w-[240px]" />
                        <div className="flex gap-2">
                          <Skeleton className="h-5 w-[110px] rounded-full" />
                          <Skeleton className="h-5 w-[150px] rounded-full" />
                        </div>
                        <Skeleton className="h-4 w-[220px]" />
                      </div>
                      <Skeleton className="h-9 w-9 rounded-md" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Empty */}
          {!isLoading && invitations.length === 0 && (
            <Card className="border-dashed">
              <CardContent className="p-10 flex flex-col items-center justify-center text-center">
                <div className="rounded-full bg-muted p-3">
                  <Mail className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {t("invitations.empty") ?? "No invitations yet"}
                </p>
              </CardContent>
            </Card>
          )}

          {/* List */}
          {!isLoading && invitations.length > 0 && (
            <div className="space-y-3">
              {invitations.map((inv) => {
                const isDeleting = deletingIds.has(inv.id);
                const status = (inv.status ?? "").toLowerCase();
                const canDelete =
                  !inv.isExpired &&
                  status !== "accepted" &&
                  status !== "rejected" &&
                  status !== "expired";

                const studentName =
                  inv.student?.firstName || inv.student?.lastName
                    ? `${inv.student?.firstName ?? ""} ${
                        inv.student?.lastName ?? ""
                      }`.trim()
                    : inv.student_id
                    ? `Student (${inv.student_id.slice(0, 6)}…)`
                    : t("invitations.unknownStudent") ?? "Unknown student";

                const when = formatDate(inv.created_at);

                return (
                  <Card key={inv.id} className="bg-card">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 flex-1 space-y-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-semibold text-foreground truncate">
                              {studentName}
                            </h3>
                            {statusBadge(t, inv.status)}
                            {inv.isExpired && (
                              <Badge
                                variant="outline"
                                className="text-muted-foreground"
                              >
                                {t("invitations.expired") ?? "Expired"}
                              </Badge>
                            )}
                          </div>

                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>
                              {t("invitations.sentAt") ?? "Sent"}: {when}
                            </span>
                          </div>

                          {inv.message && (
                            <div className="rounded-lg border bg-muted/30 px-3 py-2 flex gap-2">
                              <MessageSquare className="h-4 w-4 mt-0.5 text-muted-foreground" />
                              <p className="text-sm text-muted-foreground line-clamp-2">
                                {inv.message}
                              </p>
                            </div>
                          )}
                        </div>

                        <Button
                          variant="ghost"
                          size="icon"
                          className={cn(
                            "shrink-0 text-muted-foreground hover:text-destructive",
                            (!canDelete || isDeleting) &&
                              "pointer-events-none opacity-50"
                          )}
                          onClick={() => handleDelete(inv.id)}
                          disabled={!canDelete || isDeleting}
                        >
                          {isDeleting ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Trash2 className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
