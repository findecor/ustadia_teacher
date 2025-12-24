import Cookies from "js-cookie";
import { apiFetch } from "./api";

export type RegisterData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: string;
};

type RegisterResponse = { tempId?: string } & Record<string, any>;
type VerifyResponse = { access_token?: string; user?: Record<string, any> } & Record<string, any>;
type LoginResponse = VerifyResponse;

type Profile = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  roles: string[];
  language?: string;
  created_at?: string;
  xp?: string;
} & Record<string, any>;

type ForgotPasswordResponse = { message?: string } & Record<string, any>;
type ResetPasswordResponse = { message?: string; access_token?: string } & Record<string, any>;

export async function register(data: RegisterData): Promise<RegisterResponse> {
  return apiFetch<RegisterResponse>("/auth/register", { method: "POST", body: JSON.stringify(data) });
}

export async function verify(tempId: string, otp: string): Promise<VerifyResponse> {
  const resp = await apiFetch<VerifyResponse>("/auth/verify", { method: "POST", body: JSON.stringify({ tempId, otp }) });
  if (resp.access_token) Cookies.set("access_token", resp.access_token, { expires: 7, sameSite: "Lax" });
  return resp;
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const resp = await apiFetch<LoginResponse>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
  if (resp.access_token) Cookies.set("access_token", resp.access_token, { expires: 7, sameSite: "Lax" });
  return resp;
}

export async function forgotPassword(email: string): Promise<ForgotPasswordResponse> {
  return apiFetch<ForgotPasswordResponse>("/auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) });
}

export async function resetPassword(email: string, otp: string, newPassword: string): Promise<ResetPasswordResponse> {
  const resp = await apiFetch<ResetPasswordResponse>("/auth/reset-password", { method: "POST", body: JSON.stringify({ email, otp, newPassword }) });
  if (resp.access_token) Cookies.set("access_token", resp.access_token, { expires: 7, sameSite: "Lax" });
  return resp;
}

export async function getProfile(): Promise<Profile> {
  return apiFetch<Profile>("/users/profile", { method: "GET" });
}

export function getToken() {
  return Cookies.get("access_token");
}

export function clearToken() {
  Cookies.remove("access_token");
}
