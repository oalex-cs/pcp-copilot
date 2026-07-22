/**
 * Contratos compartilhados entre o backend (NestJS) e o frontend (Next.js).
 * Fonte única de tipos do monorepo (ver docs/ARCHITECTURE.md, seção 4).
 */

/** Estado da conexão do backend com o banco de dados. */
export type HealthDbState = "up" | "down";

/** Resposta do endpoint `GET /health`. */
export interface HealthStatus {
  /** "ok" quando backend e banco respondem; "error" caso contrário. */
  status: "ok" | "error";
  /** Estado da conexão com o PostgreSQL. */
  db: HealthDbState;
  /** Momento da verificação, em ISO-8601. */
  timestamp: string;
}

/** Usuário autenticado (apenas dados não sensíveis). */
export interface AuthUser {
  id: string;
  email: string;
}

/** Resposta do endpoint `POST /auth/login`. */
export interface LoginResponse {
  /** JWT a ser enviado no header `Authorization: Bearer <token>`. */
  accessToken: string;
  user: AuthUser;
}
