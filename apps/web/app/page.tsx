import type { HealthStatus } from "@factory-copilot/shared";
import { getHealth } from "@/lib/api";

// A saúde é consultada a cada request; nunca é pré-renderizada estaticamente.
export const dynamic = "force-dynamic";

export default async function Home() {
  let health: HealthStatus | null = null;
  let error: string | null = null;

  try {
    health = await getHealth();
  } catch (e) {
    error =
      e instanceof Error ? e.message : "Erro desconhecido ao contatar a API.";
  }

  const online = health?.status === "ok";

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 p-6 dark:bg-neutral-950">
      <section className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <h1 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
          Factory Copilot
        </h1>
        <p className="mt-1 text-sm text-neutral-500">
          Copilot Operacional para PCP
        </p>

        <div className="mt-6 flex items-center gap-3">
          <span
            className={`inline-block h-3 w-3 rounded-full ${
              online ? "bg-green-500" : "bg-red-500"
            }`}
            aria-hidden
          />
          <span className="text-base font-medium text-neutral-900 dark:text-neutral-100">
            {online ? "Sistema no ar" : "Sistema indisponível"}
          </span>
        </div>

        <dl className="mt-6 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-neutral-500">Backend</dt>
            <dd className="text-neutral-900 dark:text-neutral-100">
              {error ? "sem resposta" : health?.status}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-neutral-500">Banco de dados</dt>
            <dd className="text-neutral-900 dark:text-neutral-100">
              {error ? "—" : health?.db}
            </dd>
          </div>
          {health?.timestamp && (
            <div className="flex justify-between">
              <dt className="text-neutral-500">Verificado em</dt>
              <dd className="text-neutral-900 dark:text-neutral-100">
                {health.timestamp}
              </dd>
            </div>
          )}
        </dl>

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700 dark:bg-red-950/40 dark:text-red-300">
            {error}
          </p>
        )}
      </section>
    </main>
  );
}
