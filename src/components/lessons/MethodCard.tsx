import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { BookOpen, Layers, Calendar, MoreHorizontal, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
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
import type { Method } from "@/pages/Lessons";
import { cn,formatDate } from "@/lib/utils";

interface MethodCardProps {
  method: Method;
  onClick: () => void;
  onEdit?: () => void;
  onDelete?: (id: string) => void;
  style?: React.CSSProperties;
}

export function MethodCard({ method, onClick, onEdit, onDelete, style }: MethodCardProps) {
  const { t } = useLanguage();
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  return (
    <Card
      className={cn(
        "cursor-pointer transition-all duration-200 hover:shadow-card-hover hover:-translate-y-1",
        "animate-fadeIn"
      )}
      onClick={onClick}
      style={style}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground truncate">{method.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{method.description}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            {(onEdit || onDelete) && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {onEdit && (
                    <DropdownMenuItem className="cursor-pointer" onClick={(e) => {
                      e.stopPropagation();
                      onEdit();
                    }}>
                      <Edit className="mr-2 h-4 w-4" />
                      {t("common.edit") || "Edit"}
                    </DropdownMenuItem>
                  )}
                  {onEdit && onDelete && <DropdownMenuSeparator />}
                  {onDelete && (
                    <DropdownMenuItem
                      className="cursor-pointer text-destructive focus:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsDeleteOpen(true);
                      }}
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      {t("common.delete") || "Delete"}
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Layers className="h-4 w-4" />
            <span>{method.totalUnits} {
              method.totalUnits === 1 ? t("units.title.one") : t("units.title.many")
            }</span>
          </div>
          <div className="flex items-center gap-1.5">
            <BookOpen className="h-4 w-4" />
            <span>{method.totalSections} {
              method.totalSections === 1 ? t("sections.title.one") : t("sections.title.many")
            }</span>
          </div>
        </div>
        <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" />
          <span>{t("common.updatedAt")} {formatDate(method.updatedAt)}</span>
        </div>
      </CardContent>

      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent onClick={(e) => e.stopPropagation()}>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("lessons.dialog.deleteTitle") || "Delete Method"}</AlertDialogTitle>
            <AlertDialogDescription>
              {t("lessons.dialog.deleteDescription") || `Are you sure you want to delete "${method.title}"? This will remove all units and sections. This action cannot be undone.`}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("common.cancel")}</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => onDelete?.(method.id)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {t("common.delete")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
