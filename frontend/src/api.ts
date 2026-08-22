// Thin API client for the GlobeTrotter Django REST backend.
//
// The React UI is unchanged: every call degrades gracefully. When the backend
// is reachable it returns real data; when it is not (e.g. the preview without a
// running server), callers fall back to the local sample data in `data.ts` so
// the interface still renders exactly as before.
//
// Point the app at your Django server with a `VITE_API_URL` env var, e.g.
//   VITE_API_URL=http://localhost:8000
// It defaults to http://localhost:8000 for local development.

import type { Trip } from "./data";

const BASE = (import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000").replace(/\/$/, "");
const TOKEN_KEY = "gt_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (t: string) => localStorage.setItem(TOKEN_KEY, t);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);
export const isAuthed = () => Boolean(getToken());

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE}/api${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Token ${token}` } : {}),
      ...(init.headers ?? {}),
    },
  });
  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      detail = body.detail ?? Object.values(body).flat().join(" ") ?? detail;
    } catch {
      /* keep default */
    }
    throw new Error(detail);
  }
  return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}

// ---- Auth ----------------------------------------------------------------

export type UserData = {
  id?: number;
  username?: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  profile?: {
    phone?: string;
    city?: string;
    country?: string;
    bio?: string;
    avatar?: string;
  };
};

const USER_KEY = "gt_user_data";

export const getStoredUser = (): UserData | null => {
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const setStoredUser = (u: UserData) => {
  localStorage.setItem(USER_KEY, JSON.stringify(u));
};

export const clearStoredUser = () => {
  localStorage.removeItem(USER_KEY);
};

type AuthResponse = { token: string; user: UserData };

export async function login(identifier: string, password: string) {
  const data = await request<AuthResponse>("/auth/login/", {
    method: "POST",
    body: JSON.stringify({ username: identifier, password }),
  });
  setToken(data.token);
  if (data.user) setStoredUser(data.user);
  return data;
}

export type RegisterPayload = {
  username: string;
  email: string;
  password: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  city?: string;
  country?: string;
  bio?: string;
};

export async function register(payload: RegisterPayload) {
  const data = await request<AuthResponse>("/auth/register/", {
    method: "POST",
    body: JSON.stringify(payload),
  });
  setToken(data.token);
  if (data.user) setStoredUser(data.user);
  return data;
}

export async function fetchMe(): Promise<UserData> {
  const user = await request<UserData>("/auth/me/");
  if (user) setStoredUser(user);
  return user;
}

export async function updateProfile(payload: {
  first_name?: string;
  last_name?: string;
  phone?: string;
  city?: string;
  country?: string;
  bio?: string;
}): Promise<UserData> {
  const user = await request<UserData>("/auth/me/", {
    method: "PATCH",
    body: JSON.stringify(payload),
  });
  if (user) setStoredUser(user);
  return user;
}

export async function logout() {
  try {
    if (isAuthed()) await request<void>("/auth/logout/", { method: "POST" });
  } finally {
    clearToken();
    clearStoredUser();
  }
}

// ---- Trips ---------------------------------------------------------------

type ApiTrip = {
  id: number;
  title: string;
  date_range: string;
  cover: string;
  status: Trip["status"];
  stops_count: number;
  stops: { country: string; city: string }[];
};

// Maps a backend trip onto the shape the existing UI already renders.
function toTrip(t: ApiTrip): Trip {
  const countries = new Set(t.stops.map((s) => s.country).filter(Boolean));
  return {
    id: String(t.id),
    title: t.title,
    dateRange: t.date_range,
    stops: t.stops_count,
    countries: countries.size || 1,
    cover: t.cover,
    status: t.status,
    route: t.stops.map((s) => s.city),
  };
}

export async function fetchTrips(): Promise<Trip[]> {
  const data = await request<ApiTrip[]>("/trips/");
  return data.map(toTrip);
}
