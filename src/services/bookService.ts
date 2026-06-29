/**
 * Book service — switch to real API by un-commenting the axios calls.
 */
import type { Book, BookPayload } from "../types";
import { MOCK_BOOKS } from "../data/mockData";
// import api from "./api";

export async function fetchBooks(): Promise<Book[]> {
  // return (await api.get<Book[]>("/books")).data;
  await new Promise((r) => setTimeout(r, 300));
  return [...MOCK_BOOKS];
}

export async function fetchBook(id: number): Promise<Book> {
  // return (await api.get<Book>(`/books/${id}`)).data;
  await new Promise((r) => setTimeout(r, 200));
  const book = MOCK_BOOKS.find((b) => b.id === id);
  if (!book) throw new Error("Livre introuvable");
  return { ...book };
}

export async function createBook(payload: BookPayload): Promise<Book> {
  // return (await api.post<Book>("/books", payload)).data;
  await new Promise((r) => setTimeout(r, 400));
  return { ...payload, id: Date.now(), rating: 0, copies: 1 };
}

export async function updateBook(id: number, payload: Partial<BookPayload>): Promise<Book> {
  // return (await api.put<Book>(`/books/${id}`, payload)).data;
  await new Promise((r) => setTimeout(r, 400));
  const book = MOCK_BOOKS.find((b) => b.id === id);
  if (!book) throw new Error("Livre introuvable");
  return { ...book, ...payload };
}

export async function deleteBook(id: number): Promise<void> {
  // await api.delete(`/books/${id}`);
  await new Promise((r) => setTimeout(r, 300));
}
