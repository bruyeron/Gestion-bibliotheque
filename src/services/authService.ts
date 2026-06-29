/**
 * Auth service
 * Switch to real API: un-comment the api.post calls and remove mock logic.
 */
import type { LoginPayload, RegisterPayload, UserProfile } from "../types";
import { MOCK_USERS } from "../data/mockData";
// import api from "./api";

interface LoginResponse {
  user: UserProfile;
  token: string;
}

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  // ── REAL API ──────────────────────────────────────────────
  // const { data } = await api.post<LoginResponse>("/auth/login", payload);
  // localStorage.setItem("lib_token", data.token);
  // return data;
  // ─────────────────────────────────────────────────────────

  // ── MOCK ──────────────────────────────────────────────────
  await new Promise((r) => setTimeout(r, 700));
  const user = MOCK_USERS.find((u) => u.email === payload.email);
  if (!user || payload.password.length < 4) throw new Error("Identifiants invalides");
  const token = `mock-token-${user.id}`;
  localStorage.setItem("lib_token", token);
  return { user, token };
  // ─────────────────────────────────────────────────────────
}

export async function register(payload: RegisterPayload): Promise<void> {
  // ── REAL API ──────────────────────────────────────────────
  // await api.post("/auth/register", payload);
  // ─────────────────────────────────────────────────────────

  // ── MOCK ──────────────────────────────────────────────────
  await new Promise((r) => setTimeout(r, 600));
  if (MOCK_USERS.find((u) => u.email === payload.email)) {
    throw new Error("Cet email est déjà utilisé.");
  }
  // ─────────────────────────────────────────────────────────
}

export function logout(): void {
  localStorage.removeItem("lib_token");
  localStorage.removeItem("lib_user");
}
