import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useLanguage } from "@/lib/LanguageProvider";
import { useInviteStudent } from "../hooks/useTeacherStudents";
import { useClasses } from "../hooks/useClasses";
import { useState } from "react";
import { toast } from "@/components/ui/sonner";
import { StudentResponse } from "@/lib/api/types";

interface DeleteStudentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  student: StudentResponse;
  onConfirm: () => void;
}

export function DeleteStudentDialog({
  open,
  onOpenChange,
  student,
  onConfirm,
}: DeleteStudentDialogProps) {
  const { t } = useLanguage();
  const { removeStudent } = useInviteStudent();
  const [isLoading, setIsLoading] = useState(false);

  const handleDeleteStudent = async () => {
    setIsLoading(true)
    
    try {
      await removeStudent(student.id);
      toast.success(t("class.deleted"), {
        description: t("class.deleted.desc").replace(
          "{name}",
          student.firstName
        ),
      });
    } catch (error) {
      console.log(error);
      toast.error(t("class.deleteError"));
    } finally {
      onOpenChange(false);
      setTimeout(() => {
        onConfirm();
        setIsLoading(false);
      }, 100);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("student.deleteTitle")}</AlertDialogTitle>

          <AlertDialogDescription>
            {student
              ? t("student.dialog.deleteDescriptionWithName").replace(
                  "{name}",
                  student.firstName
                )
              : t("student.dialog.deleteDescription")}
            <span className="block mt-2 text-destructive font-medium">
              {t("student.dialog.deleteWarning")}
            </span>
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isLoading}>
            {t("common.cancel")}
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={(e) => {
              e.preventDefault();
              handleDeleteStudent();
            }}
            disabled={isLoading}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {isLoading
              ? t("common.deleting") || "Deleting..."
              : t("common.delete") || "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
