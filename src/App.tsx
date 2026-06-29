import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";

// Providers
import { AuthProvider } from "./context/AuthContext";
import { AppStateProvider } from "./context/AppStateContext";

// Guards
import ProtectedRoute from "./components/auth/ProtectedRoute";

// ── Public pages ──────────────────────────────────────────────────────────────
import Home     from "./pages/public/Home";
import Login    from "./pages/public/Login";
import Register from "./pages/public/Register";

// ── Client pages ──────────────────────────────────────────────────────────────
import ClientDashboard from "./pages/client/ClientDashboard";
import BookList        from "./pages/client/BookList";
import BookDetail      from "./pages/client/BookDetail";
import MyReservations  from "./pages/client/MyReservations";
import Profile         from "./pages/client/Profile";

// ── Admin pages ───────────────────────────────────────────────────────────────
import AdminDashboard    from "./pages/admin/AdminDashboard";
import AdminBooks        from "./pages/admin/AdminBooks";
import AdminAddBook      from "./pages/admin/AdminAddBook";
import AdminEditBook     from "./pages/admin/AdminEditbook";
import AdminUsers        from "./pages/admin/AdminUsers";
import AdminReservations from "./pages/admin/AdminReservations";

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppStateProvider>
          <Toaster position="bottom-right" richColors closeButton />

          <Routes>
            {/* ── Public ─────────────────────────────────────── */}
            <Route path="/"         element={<Home />} />
            <Route path="/login"    element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* ── Client ─────────────────────────────────────── */}
            <Route path="/dashboard" element={
              <ProtectedRoute role="client"><ClientDashboard /></ProtectedRoute>
            } />
            <Route path="/books" element={
              <ProtectedRoute role="client"><BookList /></ProtectedRoute>
            } />
            <Route path="/books/:id" element={
              <ProtectedRoute><BookDetail /></ProtectedRoute>
            } />
            <Route path="/reservations" element={
              <ProtectedRoute role="client"><MyReservations /></ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute role="client"><Profile /></ProtectedRoute>
            } />

            {/* ── Admin ──────────────────────────────────────── */}
            <Route path="/admin" element={
              <ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>
            } />
            <Route path="/admin/books" element={
              <ProtectedRoute role="admin"><AdminBooks /></ProtectedRoute>
            } />
            <Route path="/admin/books/add" element={
              <ProtectedRoute role="admin"><AdminAddBook /></ProtectedRoute>
            } />
            <Route path="/admin/books/edit/:id" element={
              <ProtectedRoute role="admin"><AdminEditBook /></ProtectedRoute>
            } />
            <Route path="/admin/books/:id" element={
              <ProtectedRoute role="admin"><BookDetail /></ProtectedRoute>
            } />
            <Route path="/admin/users" element={
              <ProtectedRoute role="admin"><AdminUsers /></ProtectedRoute>
            } />
            <Route path="/admin/reservations" element={
              <ProtectedRoute role="admin"><AdminReservations /></ProtectedRoute>
            } />

            {/* ── Fallback ────────────────────────────────────── */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppStateProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
