import { useState } from "react";
import { useLanguage } from "@/lib/LanguageProvider";
import { Upload, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface UploadResourceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpload: (file: File) => Promise<void>;
}

export function UploadResourceDialog({
  open,
  onOpenChange,
  onUpload,
}: UploadResourceDialogProps) {
  const { t } = useLanguage();
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    if (isLoading) return;

    e.preventDefault();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      setFile(droppedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setIsLoading(true);
    try {
      await onUpload(file);
      onOpenChange(false);
      setFile(null);
    } finally {
      setTimeout(() => {
        setIsLoading(false);
      }, 150);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("common.uploadFile")}</DialogTitle>
          <DialogDescription className="hidden"></DialogDescription>
        </DialogHeader>

        {/* DROP ZONE */}
        <div
          onDragOver={(e) => {
            if (isLoading) return;
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => !isLoading && setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "relative flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-6 text-center transition-colors",
            isDragging && !isLoading
              ? "border-primary bg-primary/5"
              : "border-border",
            isLoading && "pointer-events-none opacity-60"
          )}
        >
          {/* ICON */}
          <div className="flex flex-col items-center justify-center gap-2">
            {isLoading ? (
              /* LOADING STATE */
              <div className="flex min-h-[64px] flex-col items-center justify-center gap-3 py-2.5">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
                <p className="text-sm">{t("common.uploading")}...</p>
              </div>
            ) : (
              /* IDLE STATE */
              <div className="flex min-h-[64px] flex-col items-center justify-center gap-2">
                <Upload className="h-6 w-6 text-muted-foreground" />
                <div className="text-center">
                  <p className="text-sm">
                    {file ? file.name : t("common.dragDropHere")}
                  </p>
                  <span className="text-xs text-muted-foreground">
                    {t("common.orClickToSelect")}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* INPUT */}
          <input
            type="file"
            disabled={isLoading}
            className="absolute inset-0 cursor-pointer opacity-0"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            disabled={isLoading}
            onClick={() => onOpenChange(false)}
          >
            {t("common.cancel")}
          </Button>
          <Button onClick={handleUpload} disabled={!file || isLoading}>
            {isLoading ? <>{t("common.uploading")}</> : t("common.upload")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
