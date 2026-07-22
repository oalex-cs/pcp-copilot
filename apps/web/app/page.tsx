"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { AuthUser, HealthStatus } from "@factory-copilot/shared";
import { clearToken, fetchMe, getToken } from "@/lib/auth";
import { getHealth } from "@/lib/api";

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [health, setHealth] = useState<HealthStatus | null>(null);
  const [healthError, setHealthError] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }

    let active = true;
    (async () => {
      try {
        const me = await fetchMe();
        if (!active) return;
        setUser(me);
      } catch {
        clearToken();
        router.replace("/login");
        return;
      }

      try {
        const status = await getHealth();
        if (active) setHealth(status);
      } catch (e) {
        if (active) {
          setHealthError(e instanceof Error ? e.message : "sem resposta");
        }
      } finally {
        if (active) setChecking(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [router]);

  function onLogout() {
    clearToken();
    router.replace("/login");
  }

  if (!user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-neutral-950">
        <p className="text-sm text-neutral-500">Carregando…</p>
      </main>
    );
  }

  const online = health?.status === "ok";

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 p-6 dark:bg-neutral-950">
      <section className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
              Factory Copilot
            </h1>
            <p className="mt-1 text-sm text-neutral-500">
              Copilot Operacional para PCP
            </p>
          </div>
          <button
            onClick={onLogout}
            className="rounded-lg border border-neutral-300 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            Sair
          </button>
        </div>

        <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
          Logado como{" "}
          <span className="font-medium text-neutral-900 dark:text-neutral-100">
            {user.email}
          </span>
        </p>

        <div className="mt-6 flex items-center gap-3">
          <span
            className={`inline-block h-3 w-3 rounded-full ${
              online ? "bg-green-500" : "bg-red-500"
            }`}
            aria-hidden
          />
          <span className="text-base font-medium text-neutral-900 dark:text-neutral-100">
            {checking
              ? "Verificando…"
              : online
                ? "Sistema no ar"
                : "Sistema indisponível"}
          </span>
        </div>

        <dl className="mt-6 space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-neutral-500">Backend</dt>
            <dd className="text-neutral-900 dark:text-neutral-100">
              {healthError ? "sem resposta" : (health?.status ?? "—")}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-neutral-500">Banco de dados</dt>
            <dd className="text-neutral-900 dark:text-neutral-100">
              {healthError ? "—" : (health?.db ?? "—")}
            </dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
