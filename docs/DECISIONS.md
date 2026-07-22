# DECISIONS.md

# Factory Copilot - Registro de Decisões Arquiteturais

## Objetivo

Este documento registra todas as decisões técnicas, arquiteturais e de produto tomadas durante o desenvolvimento do Factory Copilot.

Seu objetivo é evitar que agentes de IA, desenvolvedores ou futuras evoluções do projeto rediscutam decisões já aprovadas.

**Este documento é considerado a fonte oficial das decisões arquiteturais do projeto.**

---

# Como utilizar

Sempre que uma decisão importante for tomada, ela deverá ser registrada neste documento.

Toda IA envolvida no projeto deverá:

- consultar este documento antes de sugerir alterações;
- respeitar as decisões registradas;
- somente propor mudanças quando existir justificativa técnica relevante.

---

# Decisões de Produto

---

## DEC-001

### O Factory Copilot NÃO é um ERP.

### Status

✅ Aprovado

### Motivo

O objetivo do produto é atuar como uma camada inteligente sobre ERPs existentes.

Competir com ERPs tornaria o projeto inviável para um MVP e descaracterizaria sua proposta de valor.

### Consequências

O sistema:

- lê dados;
- interpreta dados;
- gera inteligência;
- nunca será a fonte oficial das informações.

---

## DEC-002

### O produto será um SaaS.

### Status

✅ Aprovado

### Motivo

Permite escalabilidade futura e demonstra arquitetura moderna para portfólio.

---

## DEC-003

### O MVP terá foco exclusivo no Planejamento e Controle da Produção (PCP).

### Status

✅ Aprovado

### Motivo

Evitar aumento desnecessário do escopo.

---

# Decisões de Arquitetura

---

## DEC-004

### Arquitetura Full Stack

### Status

✅ Aprovado

### Stack

Frontend

- Next.js

Backend

- NestJS

Banco

- PostgreSQL

ORM

- Prisma

### Motivo

Stack moderna, amplamente utilizada pelo mercado e adequada para aplicações SaaS.

---

## DEC-005

### Banco de Dados

### Status

✅ Aprovado

### Tecnologia

PostgreSQL

### Motivo

Banco relacional robusto e excelente integração com Prisma.

---

## DEC-006

### ORM

### Status

✅ Aprovado

### Tecnologia

Prisma ORM

### Motivo

Maior produtividade, tipagem forte e excelente experiência para desenvolvimento.

---

## DEC-009

### Deploy

### Status

✅ Aprovado

Frontend

- Vercel

Backend

- Railway

Banco

- Neon PostgreSQL

### Motivo

Baixo custo, simplicidade e ótima integração para projetos pessoais.

---

# Decisões sobre IA

---

## DEC-010

### IA não será utilizada como núcleo do sistema.

### Status

✅ Aprovado

### Motivo

O valor do produto está nas regras de negócio e na consolidação dos dados.

A IA será apenas uma camada adicional de consulta.

---

## DEC-011

### O Copilot utilizará consultas estruturadas antes de utilizar LLM.

### Status

✅ Aprovado

### Fluxo

Usuário

↓

Backend

↓

Consulta SQL

↓

Resposta

↓

LLM (quando necessário)

### Motivo

Melhor performance.

Maior precisão.

Menor custo.

Menor alucinação.

---

## DEC-012

### O sistema deverá funcionar mesmo sem IA.

### Status

✅ Aprovado

### Motivo

A IA será opcional.

Todo o sistema deve continuar funcionando normalmente caso nenhum modelo esteja disponível.

---

# Decisões sobre Dados

---

## DEC-013

### O sistema possuirá uma empresa fictícia.

### Status

✅ Aprovado

### Motivo

Permitir demonstrações sem necessidade de cadastro manual.

---

## DEC-014

### O MVP utilizará importação por CSV e Excel.

### Status

✅ Aprovado

### Motivo

Evitar integrações complexas no início do projeto.

---

## DEC-015

### Integrações com ERP ficarão para versões futuras.

### Status

✅ Aprovado

### Futuras integrações

- SAP
- TOTVS
- Sankhya
- Protheus
- Omie

---

# Decisões de UX

---

## DEC-016

### Dashboard será a tela principal.

### Status

✅ Aprovado

### Motivo

O usuário deve entender a situação da fábrica em menos de 30 segundos.

---

## DEC-017

### Todas as OPs possuirão uma Timeline.

### Status

✅ Aprovado

### Motivo

Acompanhar o ciclo completo da produção é uma funcionalidade central do produto.

---

## DEC-018

### O Kanban será utilizado como visualização operacional.

### Status

✅ Aprovado

### Motivo

Facilita entendimento do fluxo produtivo.

---

## DEC-019

### O Radar de Gargalos será um módulo independente.

### Status

✅ Aprovado

### Motivo

O principal diferencial competitivo do produto é mostrar problemas antes que o usuário precise procurá-los.

---

## DEC-020

### O Priorizador utilizará Score.

### Status

✅ Aprovado

### Motivo

Permite ordenar automaticamente as Ordens de Produção.

Os pesos poderão ser configuráveis futuramente.

---

# Decisões de Escopo

---

## DEC-021

### Não desenvolver funcionalidades de ERP.

### Status

✅ Aprovado

Não desenvolver:

- Compras
- Financeiro
- Fiscal
- RH
- Emissão de NF
- Estoque oficial
- Cadastro mestre de produtos
- MRP

---

## DEC-022

### O produto será Desktop First.

### Status

✅ Aprovado

### Motivo

O público-alvo utiliza computadores durante toda a rotina de trabalho.

---

## DEC-023

### Mobile ficará para versões futuras.

### Status

✅ Aprovado

---

# Decisões de Engenharia

---

## DEC-024

### Arquitetura modular.

### Status

✅ Aprovado

Cada domínio deverá possuir seu próprio módulo.

Exemplos:

- Dashboard
- Produção
- OPs
- Kanban
- Copilot
- Radar
- Importação

---

## DEC-025

### Toda regra de negócio ficará no Backend.

### Status

✅ Aprovado

O Frontend nunca implementará regras críticas.

Ele apenas apresentará os resultados.

---

## DEC-026

### Componentes reutilizáveis.

### Status

✅ Aprovado

Sempre reutilizar componentes antes de criar novos.

---

## DEC-027

### Tipagem obrigatória.

### Status

✅ Aprovado

Todo código deverá utilizar TypeScript.

Evitar uso de `any`.

---

# Decisões de Qualidade

---

## DEC-028

### Código limpo acima de velocidade.

### Status

✅ Aprovado

Priorizar:

- legibilidade;
- organização;
- baixo acoplamento;
- alta coesão.

---

## DEC-029

### Arquitetura antes de otimizações.

### Status

✅ Aprovado

O MVP não deve sofrer otimizações prematuras.

Primeiro entregar valor.

Depois otimizar.

---

# Decisões de Confirmação

---

## DEC-030

### Confirmação da Opção B (backend NestJS separado) motivada por cliente com integração de ERP.

### Status

✅ Aprovado

### Contexto

Foi avaliada a possibilidade de simplificar o MVP para um monólito Next.js full-stack, alternativa mais simples e adequada a um time júnior atuando sozinho.

No entanto, já existe um cliente confirmado que exigirá integração com ERP. Esse cliente representa um **segundo consumidor real do backend**, além do frontend.

### Motivo

A existência de um consumidor externo real da API justifica manter a separação física do backend definida no DEC-004, em vez de adiá-la. A separação deixa de ser antecipação especulativa e passa a atender um requisito atual.

### Consequências

- A stack do DEC-004 (Next.js + NestJS + Prisma + PostgreSQL) e o deploy do DEC-009 (Vercel + Railway + Neon) são **mantidos integralmente**. Nenhuma decisão anterior é substituída.
- O backend NestJS deve expor, desde a Sprint 1, uma API estável e desacoplada, com uma **porta (interface) de origem de dados**, para que integrações de ERP sejam adicionadas sem reescrever a arquitetura (BR-040). Detalhado em `docs/ARCHITECTURE.md`, seção 9.
- O escopo do MVP permanece inalterado: a ingestão continua exclusivamente por CSV/Excel (DEC-014). A integração de ERP em si continua **fora do MVP** (DEC-015).
- Toda regra de negócio permanece no backend (DEC-025).
- A arquitetura completa passa a estar documentada em `docs/ARCHITECTURE.md` (antes vazio).

---

# Decisões Futuras

Sempre que uma nova decisão relevante for tomada, adicionar um novo item seguindo este padrão:

```
## DEC-XXX

Título

Status

Motivo

Consequências
```

Nunca alterar decisões antigas.

Caso uma decisão precise mudar:

- manter o histórico;
- marcar a antiga como **Substituída**;
- criar uma nova decisão explicando o motivo da mudança.

---

# Regra Suprema

Antes de sugerir qualquer alteração de arquitetura, tecnologia ou escopo, todo agente de IA deve consultar este documento.

**Nenhuma decisão registrada aqui deve ser alterada automaticamente.**

Mudanças só poderão ocorrer quando houver uma justificativa técnica clara, consenso do projeto e registro de uma nova decisão neste documento.