import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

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
import { Mail } from "lucide-react";

import { useInviteStudent } from "../hooks/useTeacherStudents";
import type { SendInvitationData } from "@/lib/api/types";

const hexToRgba = (hex: string, alpha = 0.1) => {
  const h = hex.replace("#", "").trim();
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

interface InviteStudentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  classes: { id: string; name: string; color: string }[];
}

const inviteSchema = z
  .object({
    contactType: z.enum(["email", "phone"]),
    studentEmail: z.string().email().optional().or(z.literal("")),
    studentPhoneNumber: z.string().optional().or(z.literal("")),
    message: z.string().min(1).max(500),
    level: z.string().min(1),
    class_id: z.string().min(1),
  })
  .superRefine((val, ctx) => {
    if (val.contactType === "email") {
      if (!val.studentEmail || val.studentEmail.trim().length === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Email is required",
          path: ["studentEmail"],
        });
      }
      if (val.studentPhoneNumber && val.studentPhoneNumber.trim().length > 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Phone must be empty when inviting by email",
          path: ["studentPhoneNumber"],
        });
      }
    }

    if (val.contactType === "phone") {
      if (
        !val.studentPhoneNumber ||
        val.studentPhoneNumber.trim().length === 0
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Phone is required",
          path: ["studentPhoneNumber"],
        });
      }
      if (val.studentEmail && val.studentEmail.trim().length > 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Email must be empty when inviting by phone",
          path: ["studentEmail"],
        });
      }
    }
  });

type InviteSchema = z.infer<typeof inviteSchema>;

export function InviteStudentDialog({
  open,
  onOpenChange,
  classes,
}: InviteStudentDialogProps) {
  const { t } = useLanguage();
  const { invite, isLoading } = useInviteStudent();

  const form = useForm<InviteSchema>({
    resolver: zodResolver(inviteSchema),
    defaultValues: {
      contactType: "email",
      studentEmail: "",
      studentPhoneNumber: "",
      message: "",
      level: "beginner",
      class_id: "",
    },
  });

  useEffect(() => {
    if (!open) {
      form.reset();
      return;
    }
    if (classes.length === 0) return;

    const current = form.getValues("class_id");
    if (!current) form.setValue("class_id", classes[0].id);
  }, [open, classes, form]);

  useEffect(() => {
    const sub = form.watch((v, { name }) => {
      if (name !== "contactType") return;

      if (v.contactType === "email") {
        form.setValue("studentPhoneNumber", "");
        form.clearErrors(["studentPhoneNumber"]);
      } else {
        form.setValue("studentEmail", "");
        form.clearErrors(["studentEmail"]);
      }
    });

    return () => sub.unsubscribe();
  }, [form]);

  const onSubmit = async (values: InviteSchema) => {
    try {
      const payload: SendInvitationData =
        values.contactType === "email"
          ? {
              studentEmail: values.studentEmail!.trim(),
              message: values.message,
              level: values.level,
              class_id: values.class_id,
            }
          : {
              studentPhoneNumber: values.studentPhoneNumber!.trim(),
              message: values.message,
              level: values.level,
              class_id: values.class_id,
            };

      await invite(payload);

      toast.success(t("toast.invitationSent") || "Invitation sent");

      form.reset({
        contactType: "email",
        studentEmail: "",
        studentPhoneNumber: "",
        message: "",
        level: "beginner",
        class_id: classes[0]?.id ?? "",
      });

      onOpenChange(false);
    } catch (e) {
      switch (e?.statusCode) {
        case 404:
          toast.error(t("error.student.notFound"), {
            description: t("error.student.notFound.desc"),
          });
          break;
        case 400:
          toast.error(t("error.invitation.alreadySent"), {
            description: t("error.invitation.alreadySent.desc"),
          });
          break;
        default:
          toast.error(t("error.unknown"));
          break;
      }
    }
  };

  const contactType = form.watch("contactType");
  const hasClasses = classes.length > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
              <Mail className="h-4 w-4" />
            </div>
          </div>
          <DialogTitle>
            {t("dialog.inviteStudent.title") || "Invite student"}
          </DialogTitle>
          <DialogDescription>
            {t("dialog.inviteStudent.description") ||
              "Send an invitation by email or phone."}
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* contact type */}
            <FormField
              control={form.control}
              name="contactType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("form.contactType") || "Invite via"}</FormLabel>
                  <Select
                    value={field.value}
                    onValueChange={field.onChange}
                    disabled={isLoading}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="email">
                        {t("form.email") || "Email"}
                      </SelectItem>
                      <SelectItem value="phone">
                        {t("form.phone") || "Phone"}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* email OR phone field */}
            {contactType === "email" ? (
              <FormField
                control={form.control}
                name="studentEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t("form.studentEmail") || "Student email"}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="student@example.com"
                        type="email"
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ) : (
              <FormField
                control={form.control}
                name="studentPhoneNumber"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t("form.studentPhoneNumber") || "Phone number"}
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="+998901234567"
                        type="tel"
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("form.message") || "Message"}</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Join my course..."
                      className="resize-none"
                      rows={3}
                      {...field}
                      disabled={isLoading}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="level"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {t("students.filterLevel") || "Level"}
                    </FormLabel>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={isLoading}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="beginner">
                          {t("level.beginner") || "Beginner"}
                        </SelectItem>
                        <SelectItem value="intermediate">
                          {t("level.intermediate") || "Intermediate"}
                        </SelectItem>
                        <SelectItem value="advanced">
                          {t("level.advanced") || "Advanced"}
                        </SelectItem>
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
                    <FormLabel>
                      {t("students.filterClass") || "Class"}
                    </FormLabel>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      disabled={!hasClasses || isLoading}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue
                            placeholder={
                              hasClasses
                                ? undefined
                                : t("students.noClasses") || "No classes"
                            }
                          />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {classes.map((cls) => (
                          <SelectItem
                            key={cls.id}
                            value={cls.id}
                            style={{
                              backgroundColor: hexToRgba(cls.color, 0.1),
                            }}
                            className="rounded-md dark:!bg-transparent cursor-pointer mb-0.5 last:mb-0"
                          >
                            <span className="text-foreground">{cls.name}</span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {!hasClasses && (
                      <p className="text-xs text-muted-foreground">
                        {t("students.noClasses") || "No classes"}
                      </p>
                    )}

                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex gap-2 justify-end pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={isLoading}
              >
                {t("common.cancel") || "Cancel"}
              </Button>
              <Button type="submit" disabled={isLoading || !hasClasses}>
                {isLoading
                  ? t("dialog.inviteStudent.sending") || "Sending..."
                  : t("dialog.inviteStudent.send") || "Send"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
