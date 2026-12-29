import type { LoginResponse } from "../components/types/student.type";

const KEY = "integrity_session";

export const clearSession = () => {
  sessionStorage.removeItem(KEY);
  localStorage.removeItem(KEY);
};

export const saveSession = (session: LoginResponse, remember: boolean) => {
  clearSession();
  (remember ? localStorage : sessionStorage).setItem(
    KEY,
    JSON.stringify(session),
  );
};

const isExpired = (token: string) => {
  const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  return JSON.parse(atob(payload)).exp * 1000 <= Date.now();
};

export const getSession = (): LoginResponse | null => {
  const raw = sessionStorage.getItem(KEY) ?? localStorage.getItem(KEY);
  if (!raw) return null;

  try {
    const session: LoginResponse = JSON.parse(raw);
    if (!isExpired(session.token)) return session;
  } catch {
    // sirang data: buburahin sa baba
  }

  clearSession();
  return null;
};
