import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Cookies from "js-cookie";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/sonner";
import { useLanguage } from "@/lib/LanguageProvider";
import { Mail } from "lucide-react";

interface InviteStudentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function InviteStudentDialog({ open, onOpenChange, onSuccess }: InviteStudentDialogProps) {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);

  const inviteSchema = z.object({
    studentEmail: z.string().email(t("validation.email.invalid")),
    message: z.string().min(1, "Message is required").max(500, "Message is too long"),
  });

  type InviteSchema = z.infer<typeof inviteSchema>;
  const form = useForm<InviteSchema>({
    resolver: zodResolver(inviteSchema),
    defaultValues: {
      studentEmail: "",
      message: "",
    },
  });

  async function onSubmit(values: InviteSchema) {
    setLoading(true);
    try {
      // Get token from cookie
      const token = Cookies.get("access_token");

      if (!token) {
        toast.error(t("error.unauthorized"), {
          description: t("error.unauthorized.desc"),
        });
        setLoading(false);
        return;
      }

      const response = await fetch("http://localhost:3000/teacher/invitations/send", {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentEmail: values.studentEmail,
          message: values.message,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        let errorKey = "error.unknown";

        if (response.status === 400) {
          // Check if it's an "already sent" error
          if (errorData.message?.includes("already sent") || errorData.message?.includes("pending")) {
            errorKey = "error.invitation.alreadySent";
          } else {
            errorKey = "error.invitation.badRequest";
          }
        } else if (response.status === 404) {
          errorKey = "error.student.notFound";
        } else if (response.status === 401) {
          errorKey = "error.unauthorized";
        }

        toast.error(t(errorKey), {
          description: errorData.message || t(errorKey + ".desc"),
        });
        setLoading(false);
        return;
      }

      toast.success(t("toast.invitationSent"), {
        description: t("toast.invitationSent.desc"),
      });

      form.reset();
      onOpenChange(false);
      onSuccess?.();
    } catch (err: any) {
      toast.error(t("error.network"), {
        description: t("error.network.desc"),
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
              <Mail className="h-4 w-4" />
            </div>
          </div>
          <DialogTitle>{t("dialog.inviteStudent.title")}</DialogTitle>
          <DialogDescription>{t("dialog.inviteStudent.description")}</DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="studentEmail"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("form.studentEmail")}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="student@example.com"
                      type="email"
                      {...field}
                      disabled={loading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("form.message")}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Join my course and start learning..."
                      className="resize-none"
                      rows={4}
                      {...field}
                      disabled={loading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-2 justify-end pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={loading}
              >
                {t("common.cancel")}
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? t("dialog.inviteStudent.sending") : t("dialog.inviteStudent.send")}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
