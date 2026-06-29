/**
 * Axios base instance
 *
 * HOW TO CONNECT TO YOUR BACKEND
 * ─────────────────────────────────────────────────────────────
 * 1. Set VITE_API_URL in a .env file at the project root:
 *      VITE_API_URL=http://localhost:8000/api
 *
 * 2. Your backend must expose a REST API with these routes:
 *      POST   /auth/login
 *      POST   /auth/register
 *      GET    /books          GET /books/:id
 *      POST   /books          PUT /books/:id   DELETE /books/:id
 *      GET    /reservations   POST /reservations
 *      PUT    /reservations/:id   DELETE /reservations/:id
 *      GET    /users          DELETE /users/:id
 *
 * 3. The token interceptor below automatically attaches the JWT
 *    returned by your login endpoint to every subsequent request.
 *
 * 4. Update each *Service file to un-comment the real API calls
 *    and remove / comment-out the mock-data fallbacks.
 * ─────────────────────────────────────────────────────────────
 */

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://localhost:8000/api",
  headers: { "Content-Type": "application/json" },
  timeout: 10_000,
});

// Attach JWT token on every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("lib_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally → redirect to login
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("lib_token");
      localStorage.removeItem("lib_user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default api;
