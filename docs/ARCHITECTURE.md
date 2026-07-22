# ARCHITECTURE.md

# Factory Copilot - Arquitetura

## Objetivo

Este documento descreve a arquitetura técnica do Factory Copilot.

Ele detalha como as decisões registradas em `docs/DECISIONS.md` se traduzem em estrutura de código, camadas, módulos e fluxos.

Em caso de conflito, a ordem de prioridade é a definida em `docs/AGENTS.md`:

1. requisitos e regras de negócio aprovados (`PRODUCT.md`, `MVP.md`, `BUSINESS_RULES.md`);
2. arquitetura documentada (este arquivo);
3. padrões existentes no repositório;
4. instrução atual da tarefa.

Toda referência `DEC-xxx` aponta para `docs/DECISIONS.md`; toda `BR-xxx` para `docs/BUSINESS_RULES.md`.

---

# 1. Visão Geral

O Factory Copilot é um **SaaS** (DEC-002) que atua como camada inteligente sobre ERPs existentes (DEC-001, BR-001). Ele **lê** dados operacionais, calcula indicadores, detecta gargalos, prioriza Ordens de Produção (OPs) e responde perguntas. Ele **nunca** é a fonte oficial dos dados (BR-002).

A arquitetura segue três princípios inegociáveis:

- **Backend é o dono das regras** (DEC-025): o frontend apenas apresenta resultados.
- **Modularidade por domínio** (DEC-024): cada domínio é um módulo isolado.
- **Simplicidade antes de otimização** (DEC-028, DEC-029): a solução mais simples que cumpra o requisito atual.

---

# 2. Stack

Conforme DEC-004 e DEC-009:

| Camada | Tecnologia | Deploy |
|---|---|---|
| Frontend | Next.js + TypeScript | Vercel |
| Backend | NestJS + TypeScript | Railway |
| ORM | Prisma | — |
| Banco | PostgreSQL | Neon |

Regras transversais:

- **TypeScript obrigatório**, sem `any` (DEC-027).
- Toda entrada externa é validada antes de uso (AGENTS.md, BR-026, BR-038).
- Nenhum segredo em código; configuração por variáveis de ambiente.

---

# 3. Topologia (alto nível)

```
Navegador (Desktop-first, DEC-022)
        |
        v
Next.js (Vercel)  ── apresenta dados, sem regra crítica (DEC-025)
        |  HTTP/JSON (REST)
        v
NestJS (Railway)  ── regras de negócio, priorização, radar, copilot
        |  Prisma
        v
PostgreSQL (Neon)
```

O backend é **fisicamente separado** do frontend. Essa separação é justificada por um consumidor real da API além do frontend: a futura integração com ERP (DEC-030, DEC-015, BR-040).

---

# 4. Estrutura de Repositório

Baseline recomendada: **monorepo** com workspaces (pnpm), para compartilhar tipos entre frontend e backend sem duplicação (DEC-026, DEC-027).

```
factory-copilot/
├─ apps/
│  ├─ web/            # Next.js (frontend)
│  └─ api/            # NestJS (backend)
│     └─ prisma/      # schema.prisma, migrations, seed
├─ packages/
│  └─ shared/         # contratos compartilhados: DTOs, enums (ex.: StatusOP), tipos
├─ docs/
└─ package.json       # workspaces
```

Notas:

- `packages/shared` é a **única fonte** de constantes de domínio compartilhadas (ex.: o conjunto de status de BR-007). Frontend e backend importam daqui.
- Turborepo é **opcional** e só deve entrar se a orquestração de builds justificar; não é requisito do MVP.
- Dois repositórios separados são aceitáveis, mas exigem duplicar/publicar os tipos — por isso o monorepo é a baseline.

---

# 5. Backend (NestJS)

## 5.1. Organização modular

Cada domínio é um módulo NestJS independente (DEC-024), com a separação padrão `controller → service → repository`:

- **controller**: expõe a rota HTTP, valida DTO de entrada, não contém regra.
- **service**: concentra a regra de negócio do domínio.
- **repository**: acesso a dados via Prisma; nenhum outro lugar acessa o Prisma diretamente.

Módulos previstos para o MVP:

| Módulo | Responsabilidade | Referências |
|---|---|---|
| `ordens-producao` | CRUD interno de OPs importadas, busca, filtros, ordenação, página de detalhe, **timeline** | MVP §2, §3; BR-004..011 |
| `dashboard` | Cálculo de KPIs a partir dos dados atuais | MVP §1; BR-012..014 |
| `kanban` | Leitura das OPs agrupadas por status | MVP §4; BR-007 |
| `radar` | Detecção automática de gargalos, ordenados por impacto | MVP §5; BR-015..017 |
| `priorizador` | Cálculo do Score de cada OP | MVP §6; BR-018..020 |
| `copilot` | Perguntas em linguagem natural → consultas estruturadas | MVP §7; BR-021..024, DEC-011 |
| `importacao` | Ingestão e validação de CSV/Excel | MVP §8; BR-025..027, BR-038, BR-039 |
| `seed` | Carga da empresa fictícia | MVP §9; BR-028..030 |
| `auth` | Autenticação básica | MVP (auth básica) |

Módulos de infraestrutura compartilhada:

- `prisma` (PrismaModule/PrismaService);
- `common` (DTOs base, filtros de exceção, validação, tratamento de erro padronizado).

A **Timeline** faz parte do domínio `ordens-producao` (uma OP possui sua timeline), não é um serviço à parte. Toda mudança de status gera um evento e nunca apaga histórico (BR-009).

## 5.2. Camada de domínio pura

A regra de negócio (cálculo de Score, detecção de gargalo, cálculo de tempo parado, KPIs) fica em funções/serviços **puros e testáveis**, sem dependência de HTTP ou do Prisma. Isso atende a exigência de testes por risco (AGENTS.md) e mantém baixo acoplamento (DEC-028).

---

# 6. Modelo de Dados (Prisma + PostgreSQL)

Entidades centrais (todas consideradas **espelho** do ERP, nunca fonte oficial — BR-002):

```
Cliente ─┐
         ├─< Pedido ─< OrdemProducao >── Produto ─< ProdutoComponente >── Componente ─ Estoque
Fornecedor ┘                    │                                              │
                                ├─ LinhaProducao                               └─ Fornecedor
                                └─< TimelineEvento
```

Pontos-chave:

- `OrdemProducao` possui identificador único (BR-004, ex.: `OP-000154`) e os campos obrigatórios de BR-005 (número, produto, cliente, quantidade, prazo, status, prioridade, linha, responsável).
- `status` nunca é nulo (BR-006) e só aceita os valores de BR-007. O enum vive em `packages/shared`.
- `TimelineEvento` registra data, hora, responsável, observação e duração da etapa (BR-010), em ordem cronológica (BR-011), sem perda de histórico (BR-009).
- `ProdutoComponente` (estrutura/BOM) sustenta a pergunta "qual componente trava mais OPs" do Copilot e do Radar.
- Os dados demonstrativos devem manter relações consistentes (BR-029).

O schema Prisma e as migrations são versionados em `apps/api/prisma`. Migrations destrutivas exigem aprovação (AGENTS.md).

---

# 7. Frontend (Next.js)

- **Desktop-first**, responsividade básica (DEC-022, DEC-023).
- Uma tela por funcionalidade do MVP: Dashboard (tela principal, DEC-016), Lista de OPs, Página da OP + Timeline, Kanban, Radar, Copilot, Importação.
- O frontend **consome a API** do NestJS e apenas apresenta; nenhuma regra crítica no cliente (DEC-025).
- Componentes reutilizáveis antes de criar novos (DEC-026).
- Interface prioriza clareza sobre volume de informação; todo indicador tem significado explícito (BR-034, BR-035, BR-036).

---

# 8. Fluxos Principais

## 8.1. Importação de Dados

```
Upload CSV/Excel → parse → validação (colunas, vazios, datas, negativos, duplicidade)
   → erros? → apresenta ao usuário, NÃO persiste (BR-027, BR-039)
   → ok?    → persiste em transação → recalcula KPIs (BR-012, BR-013)
```

Nenhum dado inválido é importado silenciosamente (BR-027). Falha na importação nunca corrompe dados existentes — usar transação (BR-039).

## 8.2. Copilot (structured-first)

Conforme DEC-011:

```
Pergunta do usuário
   → backend interpreta a intenção
   → executa CONSULTA ESTRUTURADA ao banco (Prisma)  ← caminho padrão
   → monta resposta a partir dos dados reais
   → LLM só quando necessário (opcional, DEC-010, DEC-012)
```

Regras: o Copilot **nunca inventa** dados (BR-021); se faltar dado, informa claramente (BR-022); responde apenas sobre dados operacionais (BR-023); é **somente leitura** — nunca altera dados (BR-024, BR-037). O sistema funciona sem IA (DEC-012).

## 8.3. Priorizador

Todo OP recebe um Score (BR-018) calculado a partir de prazo, atraso, disponibilidade de material, importância do cliente, impacto financeiro e tempo estimado (BR-019). No MVP os pesos podem ser fixos, mas devem ficar isolados em configuração para permitir ajuste futuro (BR-020, DEC-020).

---

# 9. Extensibilidade para ERP (o motivo da Opção B)

A integração com ERP está **fora do MVP** (DEC-015), mas é um requisito próximo real (DEC-030). Para que ela seja adicionada sem reescrever a arquitetura (BR-040), o backend define uma **porta (interface) de origem de dados**:

```
        interface FonteDeDados (porta)
                 ▲            ▲
                 │            │
   ImportadorCsvExcel   ConectorErp (SAP, TOTVS, Sankhya, Protheus, Omie)
      [MVP]                 [futuro]
```

- No MVP existe apenas a implementação `ImportadorCsvExcel`.
- Cada ERP futuro implementa a **mesma** interface; o núcleo (dashboard, radar, priorizador, copilot) não muda.
- Essa é a única abstração antecipada, e é justificada por requisito atual — não é over-engineering (AGENTS.md).

Explicitamente **fora de escopo** (evitar complexidade sem requisito): microsserviços, filas, Kubernetes, event sourcing.

---

# 10. Segurança

- Autenticação básica; sem permissões complexas, múltiplos perfis, auditoria ou SSO no MVP (MVP §Controle de Usuários).
- Copilot é somente leitura (BR-024, BR-037).
- Importações validam o arquivo antes de persistir (BR-038) e usam transação para não corromper dados (BR-039).
- CORS do NestJS restrito à origem do frontend.
- Segredos apenas em variáveis de ambiente (Vercel/Railway/Neon).

---

# 11. Testes

Cada funcionalidade nova tem validação compatível com seu risco (AGENTS.md). Cobrir: caminho feliz, entradas inválidas, estados vazios, duplicidade, falhas externas e casos de borda.

- **Unitários** (Vitest/Jest) na camada de domínio pura: priorizador, radar, cálculo de tempo parado, validação de importação.
- **e2e/integração** nos controllers do NestJS.
- **e2e de UI** (Playwright) opcional nos fluxos-chave: Dashboard, busca de OP, importação.

Nunca enfraquecer testes só para fazê-los passar (AGENTS.md).

---

# 12. Deploy

Conforme DEC-009:

- **Frontend** → Vercel (variável `NEXT_PUBLIC_API_URL` apontando para o backend).
- **Backend** → Railway (variável `DATABASE_URL`, CORS liberado só para a origem da Vercel).
- **Banco** → Neon PostgreSQL (usar connection pooling do Neon com Prisma).

Mudanças de infraestrutura/deploy exigem aprovação (AGENTS.md).

---

# Regra Suprema

Esta arquitetura serve à premissa do produto: **transformar dados operacionais existentes em inteligência para a tomada de decisão do PCP**. Qualquer decisão técnica que não reforce esse objetivo deve ser questionada.
