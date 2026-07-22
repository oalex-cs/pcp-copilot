import type { HealthStatus } from "@factory-copilot/shared";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

/**
 * Consulta o endpoint de saúde do backend.
 *
 * Lança erro apenas quando a API está inacessível (falha de rede ou resposta
 * inválida). Quando a API responde — inclusive 503 por banco indisponível —
 * retorna o HealthStatus, para que a UI possa exibir o estado real.
 */
export async function getHealth(): Promise<HealthStatus> {
  const res = await fetch(`${API_URL}/health`, { cache: "no-store" });
  return (await res.json()) as HealthStatus;
}
