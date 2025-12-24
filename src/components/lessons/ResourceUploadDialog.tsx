import { useState, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Upload,
  FileText,
  X,
  CheckCircle2,
  Loader2,
  BookOpen,
  Layers,
} from "lucide-react";
import type { Resource } from "@/pages/Lessons";
import { cn } from "@/lib/utils";

interface ResourceUploadDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpload: (resources: Resource[]) => void;
}

interface UploadedFile {
  id: string;
  file: File;
  status: "uploading" | "processing" | "ready" | "error";
  progress: number;
  extractedSections?: { title: string; type: string; pages: string }[];
}

export function ResourceUploadDialog({ open, onOpenChange, onUpload }: ResourceUploadDialogProps) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);

  const processFile = async (file: File): Promise<UploadedFile> => {
    const uploadedFile: UploadedFile = {
      id: Date.now().toString() + Math.random(),
      file,
      status: "uploading",
      progress: 0,
    };

    // Simulate upload progress
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 20;
        uploadedFile.progress = progress;

        if (progress >= 100) {
          clearInterval(interval);
          uploadedFile.status = "processing";

          // Simulate processing - extract sections from PDF
          setTimeout(() => {
            if (file.type === "application/pdf") {
              uploadedFile.extractedSections = [
                { title: "Chapter 1: Introduction", type: "reading", pages: "1-15" },
                { title: "Vocabulary List A", type: "vocabulary", pages: "16-20" },
                { title: "Grammar Exercises", type: "grammar", pages: "21-30" },
                { title: "Audio Scripts", type: "listening", pages: "31-35" },
                { title: "Speaking Activities", type: "speaking", pages: "36-40" },
              ];
            }
            uploadedFile.status = "ready";
            resolve(uploadedFile);
          }, 1500);
        }
      }, 200);
    });
  };

  const handleFiles = async (fileList: FileList | File[]) => {
    const newFiles = Array.from(fileList);
    const processedFiles: UploadedFile[] = [];

    for (const file of newFiles) {
      const processed = await processFile(file);
      processedFiles.push(processed);
      setFiles((prev) => [...prev.filter((f) => f.id !== processed.id), processed]);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  };

  const removeFile = (id: string) => {
    setFiles(files.filter((f) => f.id !== id));
  };

  const handleCreateUnits = () => {
    // In a real app, this would create units from the extracted sections
    const resources: Resource[] = files.map((f) => ({
      id: f.id,
      type: f.file.type === "application/pdf" ? "pdf" : "document",
      name: f.file.name,
      url: URL.createObjectURL(f.file),
      size: `${(f.file.size / 1024 / 1024).toFixed(2)} MB`,
    }));
    onUpload(resources);
    setFiles([]);
  };

  const readyFiles = files.filter((f) => f.status === "ready");
  const hasExtractedSections = readyFiles.some((f) => f.extractedSections);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Upload Teaching Resources</DialogTitle>
          <DialogDescription>
            Upload PDF books or documents. The system will analyze and extract sections to create
            units automatically.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-4">
          {/* Drop Zone */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={cn(
              "border-2 border-dashed rounded-xl p-8 text-center transition-colors",
              isDragging
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            )}
          >
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept=".pdf,.doc,.docx"
              multiple
              onChange={handleFileInput}
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <div className="flex flex-col items-center gap-3">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <Upload className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    Drop files here or click to upload
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Supports PDF and Word documents
                  </p>
                </div>
              </div>
            </label>
          </div>

          {/* Uploaded Files */}
          {files.length > 0 && (
            <div className="space-y-3">
              {files.map((uploadedFile) => (
                <Card key={uploadedFile.id} className="overflow-hidden">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-muted">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium truncate">{uploadedFile.file.name}</p>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 shrink-0"
                            onClick={() => removeFile(uploadedFile.id)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {(uploadedFile.file.size / 1024 / 1024).toFixed(2)} MB
                        </p>

                        {/* Status */}
                        <div className="mt-2">
                          {uploadedFile.status === "uploading" && (
                            <div className="space-y-1">
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Loader2 className="h-3 w-3 animate-spin" />
                                Uploading...
                              </div>
                              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-primary transition-all"
                                  style={{ width: `${uploadedFile.progress}%` }}
                                />
                              </div>
                            </div>
                          )}
                          {uploadedFile.status === "processing" && (
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Loader2 className="h-3 w-3 animate-spin" />
                              Analyzing document and extracting sections...
                            </div>
                          )}
                          {uploadedFile.status === "ready" && (
                            <div className="flex items-center gap-2 text-xs text-success">
                              <CheckCircle2 className="h-3 w-3" />
                              Ready
                            </div>
                          )}
                        </div>

                        {/* Extracted Sections Preview */}
                        {uploadedFile.extractedSections && (
                          <div className="mt-3 pt-3 border-t">
                            <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1">
                              <Layers className="h-3 w-3" />
                              Detected Sections
                            </p>
                            <div className="space-y-1">
                              {uploadedFile.extractedSections.map((section, i) => (
                                <div
                                  key={i}
                                  className="flex items-center gap-2 text-xs p-1.5 rounded bg-muted/50"
                                >
                                  <BookOpen className="h-3 w-3 text-muted-foreground" />
                                  <span className="flex-1 truncate">{section.title}</span>
                                  <span className="text-muted-foreground capitalize">
                                    {section.type}
                                  </span>
                                  <span className="text-muted-foreground">p. {section.pages}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          {hasExtractedSections ? (
            <Button onClick={handleCreateUnits} className="gap-2">
              <Layers className="h-4 w-4" />
              Create Units from Sections
            </Button>
          ) : (
            <Button onClick={handleCreateUnits} disabled={readyFiles.length === 0}>
              Add Resources
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
