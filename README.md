# Factory Copilot

Copilot Operacional para Planejamento e Controle da Produção (PCP). Camada
inteligente sobre ERPs existentes — **não** é um ERP. Ver `docs/` para produto,
regras de negócio, arquitetura, decisões e o plano de entregas.

## Stack

Monorepo (pnpm workspaces):

- `apps/web` — Next.js + React + TypeScript + Tailwind CSS
- `apps/api` — NestJS + Prisma + TypeScript
- `packages/shared` — tipos/contratos compartilhados

Banco: PostgreSQL. Deploy alvo: Vercel (web) · Railway (api) · Neon (banco).

## Pré-requisitos

- Node.js >= 20 (recomendado 24 — ver `.nvmrc`)
- pnpm 10+
- Um PostgreSQL acessível (local via Docker ou Neon)

## Rodando localmente

```bash
# 1. Instalar dependências
pnpm install

# 2. Gerar o Prisma Client e compilar os tipos compartilhados
pnpm build:shared
pnpm --filter @factory-copilot/api prisma:generate

# 3. Banco local (exemplo com Docker)
docker run -d --name fc-pg \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=factory_copilot \
  -p 5432:5432 postgres:16

# 4. Variáveis de ambiente
#    apps/api/.env  -> DATABASE_URL, PORT, WEB_ORIGIN
#    apps/web/.env  -> NEXT_PUBLIC_API_URL
#    (use os arquivos .env.example como base)

# 5. Subir os dois apps (em terminais separados)
pnpm dev:api   # http://localhost:3001
pnpm dev:web   # http://localhost:3000
```

Abra `http://localhost:3000`: a home deve exibir **"Sistema no ar"** com o
status do backend e do banco (endpoint `GET /health`).

## Verificações

```bash
pnpm typecheck   # tsc --noEmit em todos os pacotes
pnpm lint        # eslint / next lint
pnpm test        # testes do backend (Jest)
pnpm build       # build de shared + api + web
```

## Deploy

Publicação a partir do GitHub. Ordem: backend primeiro, depois frontend, e por fim
ajustar o CORS.

- **Neon**: banco PostgreSQL, fornece a `DATABASE_URL`.
- **Render**: backend (`apps/api`); *root directory* na raiz do repositório,
  build `pnpm install --frozen-lockfile && pnpm --filter @factory-copilot/api build`,
  start `pnpm --filter @factory-copilot/api start:prod`; variáveis `DATABASE_URL` e
  `WEB_ORIGIN` (o `PORT` é injetado pelo Render).
- **Vercel**: frontend (`apps/web`); *root directory* `apps/web`, build command
  `pnpm run build`, variável `NEXT_PUBLIC_API_URL` apontando para a URL do Render.

Depois, defina `WEB_ORIGIN` no Render com a URL da Vercel e reinicie a API.
