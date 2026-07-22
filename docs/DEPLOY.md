# DEPLOY.md

# Factory Copilot — Guia de Deploy (E01)

Este guia conclui a entrega **E01**: publicar o esqueleto (walking skeleton) em
produção. Alvo (DEC-009):

- **Banco** → Neon (PostgreSQL) — já criado.
- **Backend** (`apps/api`, NestJS) → Railway.
- **Frontend** (`apps/web`, Next.js) → Vercel.

> **Importante:** os passos abaixo exigem login nas suas contas (Neon, Railway,
> Vercel). Essas ações são suas — este guia diz exatamente o que clicar/preencher.
> **Nunca** cole segredos em arquivos versionados: as variáveis de ambiente vão nos
> painéis das plataformas. Os arquivos `.env` locais já são ignorados pelo Git.

---

## Ordem de execução (por causa do CORS)

Há uma dependência circular de URLs: o frontend precisa da URL do backend, e o
backend precisa da URL do frontend (para o CORS). Resolva nesta ordem:

1. Backend no Railway → obtém a URL da API.
2. Frontend na Vercel (usando a URL da API) → obtém a URL do site.
3. Volta no Railway e define `WEB_ORIGIN` = URL do site → reinicia a API.

---

## Passo 0 — Enviar o repositório para o GitHub

Vercel e Railway fazem deploy a partir de um repositório Git. Crie um repositório
**privado** no GitHub e envie o projeto:

```bash
git add .
git commit -m "chore: E01 walking skeleton"
git branch -M main
git remote add origin git@github.com:<seu-usuario>/pcp-copilot.git
git push -u origin main
```

Confirme que os `.env` **não** foram enviados (eles estão no `.gitignore`) e que o
`pnpm-lock.yaml` **foi** enviado.

---

## Passo 1 — Neon (banco) — já pronto

O banco já existe e a `DATABASE_URL` já foi validada localmente. Você só vai
reutilizar essa string no Railway (Passo 2).

Observações:
- Use a string do **pooler** (a que você já tem, com `-pooler` no host).
- Não há migrações no E01 (o schema ainda não tem modelos). A partir da E03, o
  passo de release passará a incluir `prisma migrate deploy`.

---

## Passo 2 — Backend no Railway

1. **New Project → Deploy from GitHub repo** → escolha o repositório.
2. Em **Settings** do serviço:
   - **Root Directory:** `/` (raiz do monorepo — o pnpm precisa da raiz para
     resolver o workspace). **Não** aponte para `apps/api`.
   - **Build Command:**
     ```
     pnpm install --frozen-lockfile && pnpm --filter @factory-copilot/api build
     ```
   - **Start Command:**
     ```
     pnpm --filter @factory-copilot/api start:prod
     ```
3. Em **Variables**, adicione:
   - `DATABASE_URL` = a string do Neon (com `-pooler`, `sslmode=require`).
   - `WEB_ORIGIN` = `http://localhost:3000` **por enquanto** (ajustaremos no Passo 4).
   - **Não** defina `PORT` — o Railway injeta essa variável automaticamente, e o
     código já a respeita (`process.env.PORT`).
4. **Networking → Generate Domain** para criar uma URL pública. Anote-a
   (ex.: `https://factory-copilot-api-production.up.railway.app`).
5. **Verifique:** abra `https://<sua-api>/health`. Deve retornar **200** com
   `{"status":"ok","db":"up",...}`.

---

## Passo 3 — Frontend na Vercel

1. **Add New… → Project** → importe o mesmo repositório do GitHub.
2. Configurações do projeto:
   - **Root Directory:** `apps/web`.
   - **Framework Preset:** Next.js (detectado automaticamente).
   - **Build Command:** sobrescreva para `pnpm run build`
     (o script do web já compila o pacote `shared` antes do `next build`).
   - **Install Command:** `pnpm install` (padrão).
   - Se a Vercel reclamar que não encontra `@factory-copilot/shared`, habilite a
     opção de **incluir arquivos fora do Root Directory** / confirmar que é um
     monorepo pnpm.
3. Em **Environment Variables**, adicione:
   - `NEXT_PUBLIC_API_URL` = a URL da API do Railway (Passo 2).
4. **Deploy** e anote a URL do site (ex.: `https://factory-copilot.vercel.app`).

---

## Passo 4 — Fechar o CORS

1. Volte no **Railway → Variables** e ajuste:
   - `WEB_ORIGIN` = a URL da Vercel (ex.: `https://factory-copilot.vercel.app`).
2. **Redeploy/Restart** do serviço da API para aplicar.

---

## Passo 5 — Verificação final (ponta a ponta)

- Abra `https://<sua-api>/health` → **200** `{"status":"ok","db":"up"}`.
- Abra a URL da Vercel → a home deve mostrar **"Sistema no ar"**, com backend `ok`
  e banco `up`.
- No DevTools do navegador (aba Network), a chamada a `/health` não deve ser
  bloqueada por CORS.

Ao passar nesses três pontos, a **E01 está concluída** também em produção.

---

## Solução de problemas

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| Home mostra "Sistema indisponível" e Network acusa CORS | `WEB_ORIGIN` no Railway ≠ URL exata da Vercel | Ajuste `WEB_ORIGIN` (sem barra no final) e reinicie a API |
| `/health` retorna 503 `db:"down"` | `DATABASE_URL` errada/instável | Confira a string do Neon nas Variables do Railway |
| Build do backend falha em "@prisma/client did not initialize" | `prisma generate` não rodou | Confirme o Build Command do Passo 2 (o script já roda `prisma generate`) |
| Build do frontend falha ao achar `@factory-copilot/shared` | Build Command não é `pnpm run build`, ou monorepo não detectado | Ajuste o Build Command; habilite inclusão de arquivos fora do Root Directory |
| Erro de "prepared statement" sob carga (Prisma + pooler) | PgBouncer em modo transaction | Acrescente `&pgbouncer=true` à `DATABASE_URL` |

---

## Alternativa por CLI (opcional)

Vercel e Railway têm CLIs (`vercel`, `railway`). Elas exigem **login interativo**
(feito por você). Se preferir esse caminho, faça o login e me avise — eu forneço os
comandos exatos de build/deploy para cada serviço.
