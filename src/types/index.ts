// ─── Domain types shared across the entire app ───────────────────────────────

export type Role = "admin" | "client";
export type ResStatus = "pending" | "active" | "returned" | "cancelled";

export interface UserProfile {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  role: Role;
  joined: string;
}

export interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  description: string;
  publication_year: number;
  isbn: string;
  book_image: string;
  available: boolean;
  rating: number;
  copies: number;
}

export interface Reservation {
  id: number;
  book_id: number;
  user_id: number;
  reservation_date: string;
  return_date: string;
  status: ResStatus;
}

// ─── Form payloads ────────────────────────────────────────────────────────────

export interface RegisterPayload {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  password: string;
  confirm_password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export type BookPayload = Omit<Book, "id" | "rating" | "copies">;

export interface ReservationPayload {
  book_id: number;
  user_id: number;
  reservation_date: string;
  return_date: string;
  status: ResStatus;
}
