# PRD.md

# Product Requirements Document (PRD)

# Factory Copilot

**Versão:** 1.0.0  
**Status:** MVP  
**Responsável:** Product Owner  
**Última atualização:** Julho/2026

---

# 1. Visão Geral

## Resumo

O **Factory Copilot** é um SaaS B2B que atua como um **Copilot Operacional para Planejamento e Controle da Produção (PCP)**.

O sistema não substitui o ERP da empresa.

Seu objetivo é consumir informações operacionais já existentes e transformá-las em inteligência para tomada de decisão através de dashboards, indicadores, identificação de gargalos, priorização de Ordens de Produção e consultas em linguagem natural.

O produto nasce inspirado em problemas reais encontrados em indústrias de manufatura discreta, mas foi projetado para atender qualquer empresa que trabalhe com Ordens de Produção.

---

# 2. Problema

O profissional de PCP passa grande parte do dia procurando informações espalhadas entre:

- ERP
- Excel
- E-mails
- WhatsApp
- Compras
- Almoxarifado
- Produção
- Engenharia
- Qualidade
- Expedição

Responder perguntas simples pode levar vários minutos.

Exemplos:

- O que posso produzir hoje?
- Qual componente está travando a produção?
- Quais OPs vencerão amanhã?
- Qual linha está sobrecarregada?

O objetivo do Factory Copilot é reduzir drasticamente esse tempo.

---

# 3. Objetivos do Produto

## Objetivos Estratégicos

- Centralizar informações operacionais.
- Melhorar a tomada de decisão do PCP.
- Reduzir dependência de planilhas.
- Evidenciar gargalos automaticamente.
- Aumentar a visibilidade da operação.
- Facilitar o acompanhamento das Ordens de Produção.
- Criar uma camada inteligente sobre ERPs existentes.

---

## Objetivos do MVP

O MVP deve demonstrar claramente o valor do produto através de seis funcionalidades principais:

- Dashboard Operacional
- Timeline das Ordens de Produção
- Kanban Operacional
- Radar de Gargalos
- Priorizador Inteligente
- Copilot

---

# 4. Público-Alvo

## Usuário Principal

- Engenheiro(a) de Produção
- Analista de PCP
- Planejador(a) de Produção

## Usuários Secundários

- Supervisor de Produção
- Coordenador Industrial
- Gerente Industrial
- Gerente de Operações
- Líder de Produção

---

# 5. Proposta de Valor

O Factory Copilot transforma dados operacionais dispersos em decisões rápidas.

Enquanto o ERP registra a operação, o Factory Copilot interpreta esses dados e responde perguntas que normalmente exigiriam consultas em diversos sistemas.

O usuário deixa de procurar informações e passa a tomar decisões.

---

# 6. Fluxo Principal

## Entrada

Os dados chegam ao sistema através de:

- Empresa Demonstrativa
- CSV
- Excel

Versões futuras:

- APIs SAP
- APIs TOTVS
- APIs Sankhya
- APIs Omie
- APIs Protheus

---

## Processamento

O sistema:

- consolida informações;
- calcula indicadores;
- identifica gargalos;
- calcula prioridades;
- organiza a produção;
- disponibiliza os dados ao Copilot.

---

## Saída

O usuário visualiza:

- Dashboard
- Timeline
- Kanban
- Radar
- Priorização
- Respostas do Copilot

---

# 7. Funcionalidades

## Dashboard Operacional

### Objetivo

Mostrar a situação atual da fábrica em poucos segundos.

### KPIs

- OPs abertas
- OPs em produção
- OPs atrasadas
- OPs aguardando material
- OPs aguardando qualidade
- OPs concluídas
- Entregas em risco

---

## Gestão de Ordens de Produção

Cada OP deverá possuir:

- Número
- Produto
- Cliente
- Quantidade
- Prazo
- Status
- Linha
- Responsável
- Score
- Timeline

---

## Timeline

Cada OP deverá possuir histórico completo.

Fluxo:

Engenharia

↓

Compras

↓

Estoque

↓

Separação

↓

Produção

↓

Testes

↓

Qualidade

↓

Expedição

---

## Kanban

Visualização das OPs por estágio.

Colunas:

- Liberada
- Separação
- Produção
- Testes
- Qualidade
- Expedição
- Finalizada

---

## Radar de Gargalos

O sistema deverá identificar automaticamente:

- componentes críticos;
- recursos indisponíveis;
- OPs bloqueadas;
- linhas sobrecarregadas;
- filas excessivas.

---

## Priorizador

Cada OP receberá um Score.

Critérios iniciais:

- prazo;
- atraso;
- material disponível;
- cliente;
- impacto financeiro;
- tempo estimado.

---

## Copilot

Permitir consultas utilizando linguagem natural.

Exemplos:

- O que posso produzir hoje?
- Quais OPs estão atrasadas?
- Qual componente trava mais ordens?
- Quais entregas estão em risco?
- Qual linha possui maior carga?

---

# 8. Requisitos Funcionais

## RF-001

Visualizar Dashboard Operacional.

## RF-002

Consultar Ordens de Produção.

## RF-003

Pesquisar OPs.

## RF-004

Filtrar OPs.

## RF-005

Visualizar Timeline.

## RF-006

Visualizar Kanban.

## RF-007

Consultar Radar.

## RF-008

Calcular prioridade.

## RF-009

Consultar Copilot.

## RF-010

Importar CSV.

## RF-011

Importar Excel.

## RF-012

Carregar dados demonstrativos.

---

# 9. Requisitos Não Funcionais

## Performance

Dashboard:

- até 2 segundos.

Consultas:

- inferiores a 1 segundo para bases demonstrativas.

---

## Escalabilidade

Arquitetura preparada para:

- múltiplos clientes;
- integração com ERPs;
- novos módulos.

---

## Segurança

- validação de importações;
- tipagem forte;
- isolamento das regras de negócio;
- nenhum dado alterado pelo Copilot.

---

## Usabilidade

O usuário deve conseguir utilizar o sistema sem treinamento técnico.

---

# 10. Fora do Escopo

Não fazem parte do MVP:

- Compras
- Financeiro
- Fiscal
- RH
- Estoque oficial
- Cadastro mestre
- Emissão de NF
- MRP
- Planejamento financeiro
- Aplicativo Mobile
- Multiempresa
- Workflow complexo de permissões

---

# 11. Arquitetura

## Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

---

## Backend

- NestJS
- Prisma ORM

---

## Banco

- PostgreSQL

---

## IA

O sistema deverá funcionar normalmente sem IA.

Quando disponível:

- Claude
- OpenAI
- Gemini

A IA será utilizada apenas como camada de interpretação.

---

# 12. Roadmap

## Sprint 1

- Estrutura do projeto
- Banco
- Dados demo
- Dashboard

---

## Sprint 2

- Gestão de OPs
- Timeline

---

## Sprint 3

- Kanban
- Radar

---

## Sprint 4

- Priorizador

---

## Sprint 5

- Copilot

---

## Sprint 6

- Importação

---

## Sprint 7

- Polimento
- Testes
- Deploy

---

# 13. Métricas de Sucesso

O MVP será considerado validado quando um usuário conseguir:

- compreender o estado da operação em menos de 30 segundos;
- localizar qualquer OP em menos de 10 segundos;
- identificar o principal gargalo sem consultar outros sistemas;
- responder perguntas operacionais utilizando apenas o Copilot;
- reduzir significativamente a necessidade de uso de planilhas.

---

# 14. Visão de Futuro

Após validação do MVP, o produto poderá evoluir para:

- Integração nativa com ERPs.
- Atualização em tempo real.
- Alertas inteligentes.
- Recomendações automáticas.
- Simulação de capacidade produtiva.
- Previsão de atrasos.
- Assistente operacional com IA.
- Dashboards executivos.
- Multiempresa.
- Aplicativo mobile.

---

# 15. Definição de Sucesso

O Factory Copilot será considerado bem-sucedido quando deixar de ser visto como um dashboard e passar a ser percebido como um **Copilot Operacional**.

O ERP continuará sendo responsável por registrar a operação.

O Factory Copilot será responsável por responder à pergunta mais importante da indústria:

> **"Com base na situação atual da fábrica, qual é a melhor decisão que devo tomar agora?"**