import { useParams, useNavigate } from "react-router-dom";
import { useLanguage } from "@/lib/LanguageProvider";
import { useSection } from "../hooks/useSection";
import { useUploadFile } from "../hooks/useFile";
import { useSectionResources } from "../hooks/useSectionResources";
import {
  ArrowLeft,
  Link,
  Upload,
  Trash2,
  BookOpen,
  Loader2,
  Image,
  Video,
  Headphones,
  FileText,
  File,
} from "lucide-react";

import { toast } from "@/components/ui/sonner";
import { UploadResourceDialog } from "./UploadResourceDialog";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEffect, useState } from "react";

export function SectionDetail() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { sectionId, unitId } = useParams<{
    sectionId: string;
    unitId: string;
  }>();
  const { section, deleteSection } = useSection(sectionId);
  const {
    resources,
    addResource,
    removeResource,
    isLoading: isResourcesLoading,
  } = useSectionResources(sectionId);
  const { uploadFile } = useUploadFile();

  const [title, setTitle] = useState("");
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [deletingResource, setDeletingResource] = useState<string | null>(null);

  const handleUploadSectionResource = async (file: File) => {
    try {
      const res = await uploadFile(file);
      await addResource(res.id);

      toast.success(t("resource.created"));
    } catch (error) {
      toast.error(t("resource.createError"));
      console.log(error);
    }
  };

  const handleDeleteSectionResource = async (id: string) => {
    setDeletingResource(id);
    try {
      await removeResource(id);
      toast.success(t("resource.deleted"));
    } catch (error) {
      toast.error(t("resource.deleteError"));
      console.log(error);
    } finally {
      setDeletingResource(null);
    }
  };

  useEffect(() => {
    setTitle(section?.title ?? "");
  }, [section]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div>
          <h1 className="text-xl font-semibold">{t("section.edit")}</h1>
          <p className="text-sm text-muted-foreground">
            {t("section.configureDescription")}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="content" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="content">{t("common.content")}</TabsTrigger>
          <TabsTrigger value="resources">
            {t("common.resources")} ({resources.length})
          </TabsTrigger>
        </TabsList>

        {/* Content tab */}
        <TabsContent value="content" className="space-y-4 mt-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Section Title</Label>
            <Input
              id="title"
              placeholder="Enter section title"
              value={title}
              onChange={() => {}}
            />
          </div>

          <div className="h-32 rounded-lg border border-dashed flex items-center justify-center text-sm text-muted-foreground">
            Section content goes here
          </div>
        </TabsContent>

        {/* Resources tab */}
        <TabsContent value="resources" className="space-y-4 mt-4">
          <div className="flex items-center justify-between">
            <Label>{t("section.attachedResources")}</Label>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-1"
                onClick={() => {
                  setUploadDialogOpen(true);
                }}
              >
                <Upload className="h-3.5 w-3.5" />
                {t("common.upload")}
              </Button>
            </div>
          </div>

          {/* RESOURCES STATE */}
          {isResourcesLoading ? (
            /* LOADING STATE */
            <Card className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center py-10 text-center">
                <div className="rounded-full bg-muted p-4 animate-pulse">
                  <BookOpen className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  {t("common.loading")}
                </p>
              </CardContent>
            </Card>
          ) : resources.length === 0 ? (
            /* EMPTY STATE */
            <Card className="border-dashed">
              <CardContent className="px-6 py-12 flex flex-col items-center justify-center text-center">
                <div className="rounded-full bg-muted p-3.5">
                  <BookOpen className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {t("section.noResources")}
                </p>
              </CardContent>
            </Card>
          ) : (
            /* CONTENT STATE */
            <div className="space-y-2">
              {resources.map((resource, index) => (
                <Card key={index}>
                  <CardContent className="px-4 py-3.5">
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div className="p-2 rounded-lg shrink-0 bg-muted">
                        {getResourceIcon(resource.mimetype)}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm text-foreground truncate">
                          {resource.filename}
                        </h3>

                        <p className="text-xs text-muted-foreground truncate">
                          {resource.mimetype}
                        </p>
                      </div>

                      {/* Delete */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="shrink-0 text-muted-foreground hover:text-destructive"
                        onClick={async (e) => {
                          e.stopPropagation();
                          handleDeleteSectionResource(resource.id);
                        }}
                        disabled={deletingResource === resource.id}
                      >
                        {deletingResource === resource.id ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Trash2 className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Footer actions */}
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={() => navigate(-1)}>
          {t("common.cancel")}
        </Button>
        <Button>{t("common.saveChanges")}</Button>
      </div>

      <UploadResourceDialog
        open={uploadDialogOpen}
        onOpenChange={setUploadDialogOpen}
        onUpload={handleUploadSectionResource}
      />
    </div>
  );
}

function getResourceIcon(mimetype: string) {
  if (!mimetype) {
    return <File className="h-4 w-4 text-muted-foreground" />;
  }

  if (mimetype.startsWith("image/")) {
    return <Image className="h-4 w-4 text-muted-foreground" />;
  }

  if (mimetype.startsWith("video/")) {
    return <Video className="h-4 w-4 text-muted-foreground" />;
  }

  if (mimetype.startsWith("audio/")) {
    return <Headphones className="h-4 w-4 text-muted-foreground" />;
  }

  if (mimetype === "application/pdf") {
    return <FileText className="h-4 w-4 text-muted-foreground" />;
  }

  return <File className="h-4 w-4 text-muted-foreground" />;
}
