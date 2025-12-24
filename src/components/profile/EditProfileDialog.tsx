import { useState, useRef, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useLanguage } from "@/lib/LanguageProvider";
import type { UserProfile } from "@/lib/profile";
import { getProfilePictureUrl } from "@/lib/profile";
import { Upload } from "lucide-react";

interface EditProfileDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  profile: UserProfile | null;
  onSave: (data: { firstName: string; lastName: string; profilePictureId?: string }) => Promise<void>;
  onUpload: (file: File) => Promise<{ url: string; id: string }>;
  isLoading?: boolean;
  isUploading?: boolean;
}

export function EditProfileDialog({
  open,
  onOpenChange,
  profile,
  onSave,
  onUpload,
  isLoading = false,
  isUploading = false,
}: EditProfileDialogProps) {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [firstName, setFirstName] = useState(profile?.firstName || "");
  const [lastName, setLastName] = useState(profile?.lastName || "");
  const [profilePictureUrl, setProfilePictureUrl] = useState<string>("");
  const [profilePictureId, setProfilePictureId] = useState<string | undefined>(
    profile?.profilePicture?.id
  );

  // Update profile picture URL when profile or dialog opens
  useEffect(() => {
    if (open && profile?.profilePicture) {
      setProfilePictureUrl(getProfilePictureUrl(profile.profilePicture));
      setProfilePictureId(profile.profilePicture.id);
    } else if (!open) {
      // Reset when dialog closes
      setProfilePictureUrl("");
      setProfilePictureId(undefined);
    }
  }, [open, profile?.profilePicture]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const result = await onUpload(file);
      setProfilePictureUrl(result.url);
      setProfilePictureId(result.id);
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  const handleSave = async () => {
    await onSave({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      profilePictureId,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("profile.editProfile")}</DialogTitle>
          <DialogDescription>
            Update your profile information
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Profile Picture */}
          <div className="flex flex-col items-center gap-4">
            <Avatar className="h-24 w-24 ring-4 ring-primary/20">
              <AvatarImage src={profilePictureUrl} />
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                {firstName[0]?.toUpperCase()}{lastName[0]?.toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <Button
              variant="outline"
              size="sm"
              onClick={handleUploadClick}
              disabled={isUploading}
              className="gap-2"
            >
              <Upload className="h-4 w-4" />
              {isUploading ? "Uploading..." : t("profile.uploadPicture")}
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {/* First Name */}
          <div className="grid gap-2">
            <Label htmlFor="firstName">{t("profile.firstName")}</Label>
            <Input
              id="firstName"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Enter first name"
            />
          </div>

          {/* Last Name */}
          <div className="grid gap-2">
            <Label htmlFor="lastName">{t("profile.lastName")}</Label>
            <Input
              id="lastName"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Enter last name"
            />
          </div>

          {/* Email (read-only) */}
          <div className="grid gap-2">
            <Label htmlFor="email">{t("profile.email")}</Label>
            <Input
              id="email"
              value={profile?.email || ""}
              disabled
              className="bg-muted cursor-not-allowed"
            />
          </div>
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isLoading || isUploading}
          >
            {t("profile.cancel")}
          </Button>
          <Button
            onClick={handleSave}
            disabled={!firstName.trim() || !lastName.trim() || isLoading || isUploading}
          >
            {isLoading ? "Saving..." : t("profile.save")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
