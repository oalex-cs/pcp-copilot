import type { AuthUser, LoginResponse } from "@factory-copilot/shared";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
const TOKEN_KEY = "fc_token";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string): void {
  window.localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken(): void {
  window.localStorage.removeItem(TOKEN_KEY);
}

/** Autentica no backend e retorna o token + usuário. */
export async function login(
  email: string,
  password: string,
): Promise<LoginResponse> {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    if (res.status === 401) throw new Error("E-mail ou senha inválidos.");
    if (res.status === 400) throw new Error("Preencha e-mail e senha corretamente.");
    throw new Error("Não foi possível entrar. Tente novamente.");
  }

  return (await res.json()) as LoginResponse;
}

/** Valida a sessão atual chamando a rota protegida `/auth/me`. */
export async function fetchMe(): Promise<AuthUser> {
  const token = getToken();
  if (!token) throw new Error("Sem sessão.");

  const res = await fetch(`${API_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) throw new Error("Sessão inválida ou expirada.");
  return (await res.json()) as AuthUser;
}
