import { useState, useEffect } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/sonner";
import { useLanguage } from "@/lib/LanguageProvider";
import { StudentLevel } from "@/pages/Students";
import { Mail } from "lucide-react";

interface InviteStudentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
  classes?: { id: string; name: string }[];
  selectedClass?: string;
  onAddClass?: () => void;
  newlyCreatedClassId?: string | null;
}

export function InviteStudentDialog({ open, onOpenChange, onSuccess, classes = [], selectedClass, onAddClass, newlyCreatedClassId }: InviteStudentDialogProps) {
  const { t } = useLanguage();
  const [loading, setLoading] = useState(false);

  const inviteSchema = z.object({
    studentEmail: z.string().email(t("validation.email.invalid")),
    message: z.string().min(1, "Message is required").max(500, "Message is too long"),
    level: z.string().min(1, "Level is required"),
    class_id: z.string().min(1, "Class is required"),
  });

  type InviteSchema = z.infer<typeof inviteSchema>;
  const defaultClassId = selectedClass || (classes.length > 0 ? classes[0].id : "");
  const form = useForm<InviteSchema>({
    resolver: zodResolver(inviteSchema),
    defaultValues: {
      studentEmail: "",
      message: "",
      level: StudentLevel.beginner,
      class_id: defaultClassId,
    },
  });

  // Update form when dialog opens or classes change
  useEffect(() => {
    if (open && classes.length > 0) {
      // If a new class was just created, select it
      if (newlyCreatedClassId && newlyCreatedClassId !== "pending") {
        form.setValue("class_id", newlyCreatedClassId);
      } else {
        // Otherwise use selected class or first class
        const newDefaultClassId = selectedClass || classes[0].id;
        form.setValue("class_id", newDefaultClassId);
      }
    }
  }, [open, classes, selectedClass, newlyCreatedClassId, form]);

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
          level: values.level,
          class_id: values.class_id,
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

            <FormField
              control={form.control}
              name="level"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("students.filterLevel")}</FormLabel>
                  <Select value={field.value} onValueChange={field.onChange} disabled={loading}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value={StudentLevel.beginner}>{t("level.beginner")}</SelectItem>
                      <SelectItem value={StudentLevel.intermediate}>{t("level.intermediate")}</SelectItem>
                      <SelectItem value={StudentLevel.advanced}>{t("level.advanced")}</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="class_id"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("students.filterClass")}</FormLabel>
                  {classes.length === 0 ? (
                    <div className="flex flex-col gap-2">
                      <p className="text-sm text-muted-foreground">
                        {t("students.noClasses")}
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          onOpenChange(false);
                          onAddClass?.();
                        }}
                        disabled={loading}
                      >
                        {t("students.addClass")}
                      </Button>
                    </div>
                  ) : (
                    <Select value={field.value} onValueChange={field.onChange} disabled={loading}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {classes.map((cls) => (
                          <SelectItem key={cls.id} value={cls.id}>
                            {cls.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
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
