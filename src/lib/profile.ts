import { apiFetch } from "./api";

export interface ProfilePicture {
  id: string;
  filename: string;
  path: string;
  mimetype: string;
  created_at: string;
  url: string;
}

export interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  roles: string[];
  language: string;
  created_at: string;
  xp: string;
  profilePicture?: ProfilePicture;
}

export interface UpdateProfileData {
  firstName: string;
  lastName: string;
  language?: string;
  profilePictureId?: string;
}

export interface UploadResponse {
  id: string;
  filename: string;
  path: string;
  mimetype: string;
  url: string;
}

// Get user profile
export async function getUserProfile(): Promise<UserProfile> {
  return apiFetch<UserProfile>("/users/profile");
}

// Update user profile
export async function updateUserProfile(data: UpdateProfileData): Promise<UserProfile> {
  return apiFetch<UserProfile>("/users/profile", {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

// Upload file using FormData
export async function uploadFile(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("file", file);

  return apiFetch<UploadResponse>("/uploads", {
    method: "POST",
    body: formData,
  });
}

// Get profile picture URL with base URL
export function getProfilePictureUrl(profilePicture?: ProfilePicture): string {
  if (!profilePicture) return "";

  const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:3000";
  return `${API_BASE}${profilePicture.url}`;
}
