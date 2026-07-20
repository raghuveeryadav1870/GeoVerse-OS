import { api } from "../shared/api";

function messageFromError(prefix: string, data: unknown) {
  if (data && typeof data === "object" && "detail" in data) {
    const detail = (data as { detail?: unknown }).detail;
    return typeof detail === "string" ? detail : prefix;
  }
  return prefix;
}

export async function register(email: string, password: string) {
  try {
    const res = await api.post("/auth/register", { email, password });
    return res.data;
  } catch (error: any) {
    throw new Error(messageFromError("Registration failed", error.response?.data));
  }
}

export async function login(email: string, password: string) {
  try {
    const res = await api.post("/auth/login", { email, password });
    return res.data;
  } catch (error: any) {
    throw new Error(messageFromError("Login failed", error.response?.data));
  }
}
