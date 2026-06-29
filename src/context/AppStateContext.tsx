/**
 * Global in-memory app state.
 * All mutations go through this context; the underlying services are called
 * here so that swapping to a real API only requires updating the service files.
 */
import { createContext, useContext, useState, type ReactNode } from "react";
import type { Book, BookPayload, Reservation, ReservationPayload, ResStatus, UserProfile } from "../types";
import { MOCK_BOOKS, MOCK_RESERVATIONS, MOCK_USERS } from "../data/mockData";

interface AppStateContextValue {
  // data
  books: Book[];
  users: UserProfile[];
  reservations: Reservation[];
  // books
  addBook: (payload: BookPayload) => void;
  updateBook: (id: number, payload: Partial<BookPayload>) => void;
  deleteBook: (id: number) => void;
  // reservations
  addReservation: (payload: ReservationPayload) => void;
  updateReservationStatus: (id: number, status: ResStatus) => void;
  deleteReservation: (id: number) => void;
  // users
  deleteUser: (id: number) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [books, setBooks]               = useState<Book[]>(MOCK_BOOKS);
  const [users, setUsers]               = useState<UserProfile[]>(MOCK_USERS);
  const [reservations, setReservations] = useState<Reservation[]>(MOCK_RESERVATIONS);

  // When you connect a real API, replace the useState initialisers above with
  // useEffect calls that fetch from the service layer, e.g.:
  //
  //   useEffect(() => {
  //     bookService.fetchBooks().then(setBooks);
  //     reservationService.fetchReservations().then(setReservations);
  //     userService.fetchUsers().then(setUsers);
  //   }, []);

  const addBook = (payload: BookPayload) =>
    setBooks((prev) => [...prev, { ...payload, id: Date.now(), rating: 0, copies: 1 }]);

  const updateBook = (id: number, payload: Partial<BookPayload>) =>
    setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, ...payload } : b)));

  const deleteBook = (id: number) =>
    setBooks((prev) => prev.filter((b) => b.id !== id));

  const addReservation = (payload: ReservationPayload) =>
    setReservations((prev) => [...prev, { ...payload, id: Date.now() }]);

  const updateReservationStatus = (id: number, status: ResStatus) =>
    setReservations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));

  const deleteReservation = (id: number) =>
    setReservations((prev) => prev.filter((r) => r.id !== id));

  const deleteUser = (id: number) =>
    setUsers((prev) => prev.filter((u) => u.id !== id));

  return (
    <AppStateContext.Provider value={{ books, users, reservations, addBook, updateBook, deleteBook, addReservation, updateReservationStatus, deleteReservation, deleteUser }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used inside <AppStateProvider>");
  return ctx;
}
