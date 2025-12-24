import Cookies from "js-cookie";

const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:3000";

export async function apiFetch<T = any>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = Cookies.get("access_token");

  // Don't set Content-Type if body is FormData - browser will set it automatically with boundary
  const isFormData = opts.body instanceof FormData;
  
  const headers: Record<string, string> = isFormData 
    ? {} 
    : { "Content-Type": "application/json" };
  
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  // Merge with any provided headers
  const finalHeaders = {
    ...headers,
    ...(opts.headers as Record<string, string> | undefined),
  };

  const url = `${API_BASE}${path}`;
  const res = await fetch(url, { 
    ...opts, 
    headers: finalHeaders
  });
  const contentType = res.headers.get("content-type") ?? "";
  const data = contentType.includes("application/json") ? await res.json() : null;

  if (!res.ok) throw data || { status: res.status, message: res.statusText };
  return data as T;
}
