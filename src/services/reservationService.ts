/**
 * Reservation service — switch to real API by un-commenting the axios calls.
 */
import type { Reservation, ReservationPayload, ResStatus } from "../types";
import { MOCK_RESERVATIONS } from "../data/mockData";
// import api from "./api";

export async function fetchReservations(): Promise<Reservation[]> {
  // return (await api.get<Reservation[]>("/reservations")).data;
  await new Promise((r) => setTimeout(r, 300));
  return [...MOCK_RESERVATIONS];
}

export async function fetchMyReservations(userId: number): Promise<Reservation[]> {
  // return (await api.get<Reservation[]>(`/reservations?user_id=${userId}`)).data;
  await new Promise((r) => setTimeout(r, 200));
  return MOCK_RESERVATIONS.filter((r) => r.user_id === userId);
}

export async function createReservation(payload: ReservationPayload): Promise<Reservation> {
  // return (await api.post<Reservation>("/reservations", payload)).data;
  await new Promise((r) => setTimeout(r, 400));
  return { ...payload, id: Date.now() };
}

export async function updateReservationStatus(id: number, status: ResStatus): Promise<Reservation> {
  // return (await api.put<Reservation>(`/reservations/${id}`, { status })).data;
  await new Promise((r) => setTimeout(r, 300));
  const res = MOCK_RESERVATIONS.find((r) => r.id === id);
  if (!res) throw new Error("Réservation introuvable");
  return { ...res, status };
}

export async function deleteReservation(id: number): Promise<void> {
  // await api.delete(`/reservations/${id}`);
  await new Promise((r) => setTimeout(r, 300));
}
