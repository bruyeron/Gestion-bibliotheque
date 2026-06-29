/**
 * User service — switch to real API by un-commenting the axios calls.
 */
import type { UserProfile } from "../types";
import { MOCK_USERS } from "../data/mockData";
// import api from "./api";

export async function fetchUsers(): Promise<UserProfile[]> {
  // return (await api.get<UserProfile[]>("/users")).data;
  await new Promise((r) => setTimeout(r, 300));
  return [...MOCK_USERS];
}

export async function deleteUser(id: number): Promise<void> {
  // await api.delete(`/users/${id}`);
  await new Promise((r) => setTimeout(r, 300));
}

export async function updateProfile(id: number, payload: Partial<UserProfile>): Promise<UserProfile> {
  // return (await api.put<UserProfile>(`/users/${id}`, payload)).data;
  await new Promise((r) => setTimeout(r, 400));
  const user = MOCK_USERS.find((u) => u.id === id);
  if (!user) throw new Error("Utilisateur introuvable");
  return { ...user, ...payload };
}
