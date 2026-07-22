# MVP.md

# Factory Copilot - MVP

## Objetivo do MVP

O objetivo do MVP é validar que um **Copilot Operacional** consegue reduzir o tempo gasto pelo Planejamento e Controle da Produção (PCP) para localizar informações, identificar gargalos e priorizar Ordens de Produção.

O MVP não pretende substituir um ERP. Seu objetivo é demonstrar que uma camada inteligente sobre os dados operacionais gera valor imediato para a operação.

---

# Funcionalidades Obrigatórias

## 1. Dashboard Operacional

### Descrição

Tela inicial da aplicação.

Apresenta uma visão geral da operação em tempo real.

### Deve conter

- Total de OPs abertas
- OPs em produção
- OPs atrasadas
- OPs aguardando material
- OPs aguardando qualidade
- OPs concluídas
- Entregas em risco
- Indicadores principais da operação

### Valor para o usuário

Permitir entender a situação da fábrica em menos de 30 segundos.

---

## 2. Gestão de Ordens de Produção (OP)

### Descrição

Listagem completa das Ordens de Produção.

### Funcionalidades

- Pesquisa
- Filtros
- Ordenação
- Status
- Responsável
- Prioridade
- Cliente
- Prazo

Cada OP deverá possuir uma página própria.

---

## 3. Timeline da Ordem de Produção

### Descrição

Visualização completa do ciclo de vida da OP.

Fluxo padrão:

```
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
```

Cada etapa deverá informar:

- status
- responsável
- data
- tempo parado
- observações

---

## 4. Kanban Operacional

Visualização das OPs por etapa.

Colunas mínimas:

- Liberada
- Separação
- Produção
- Testes
- Qualidade
- Expedição
- Finalizada

Funcionalidades:

- filtros
- pesquisa
- atualização automática dos cartões

---

## 5. Radar de Gargalos

O sistema deverá identificar automaticamente:

- componentes críticos
- OPs bloqueadas
- linhas sobrecarregadas
- recursos indisponíveis
- maiores causadores de atraso

Os gargalos deverão ser apresentados por prioridade.

---

## 6. Priorizador Inteligente

Cada OP deverá receber um Score.

O cálculo deverá considerar:

- prazo de entrega
- disponibilidade de material
- importância do cliente
- impacto financeiro
- tempo estimado
- atraso atual

O algoritmo deverá ser configurável futuramente.

---

## 7. Copilot

Campo de perguntas em linguagem natural.

Exemplos:

- Quais OPs estão atrasadas?
- O que posso produzir hoje?
- Qual componente trava mais ordens?
- Quais entregas vencem amanhã?
- Quais OPs aguardam qualidade?

No MVP, as respostas poderão utilizar regras de negócio e consultas ao banco de dados.

Não é obrigatório utilizar IA Generativa.

---

## 8. Importação de Dados

Permitir importar:

- CSV
- Excel

Entidades mínimas:

- Produtos
- Componentes
- Estoque
- Clientes
- Fornecedores
- Ordens de Produção

---

## 9. Dados Demonstrativos

O sistema deverá possuir uma empresa fictícia já carregada.

Sugestão:

- 80 clientes
- 30 fornecedores
- 500 componentes
- 150 produtos
- 350 Ordens de Produção
- 8 linhas de produção

Objetivo:

Permitir que qualquer recrutador consiga testar o sistema sem precisar cadastrar informações.

---

# Critérios de Aceite

O MVP será considerado concluído quando atender aos seguintes critérios.

## Dashboard

- Exibe indicadores corretamente.
- Atualiza informações após importação.
- Carregamento inferior a 2 segundos em ambiente local.

---

## Ordens de Produção

- Pesquisa funcionando.
- Filtros funcionando.
- Página de detalhes disponível.

---

## Timeline

- Todas as etapas exibidas corretamente.
- Histórico consistente.
- Tempo parado calculado automaticamente.

---

## Kanban

- OPs distribuídas corretamente.
- Atualização visual sem inconsistências.
- Filtros aplicados corretamente.

---

## Radar

- Gargalos identificados automaticamente.
- Componentes críticos exibidos.
- Recursos sobrecarregados apresentados.

---

## Priorizador

- Todas as OPs possuem Score.
- Ordenação correta por prioridade.

---

## Copilot

Responder corretamente perguntas como:

- Quais OPs estão atrasadas?
- Quais entregas estão em risco?
- O que posso produzir hoje?

---

## Importação

Importação funcional de:

- CSV
- Excel

Sem necessidade de edição manual no banco.

---

## Experiência

O usuário deve conseguir utilizar o sistema sem treinamento técnico.

---

# Fora do Escopo

As funcionalidades abaixo NÃO fazem parte do MVP.

## ERP

- Cadastro completo de produtos
- Compras
- Financeiro
- Fiscal
- RH
- Estoque oficial
- Emissão de NF
- MRP
- PCP completo

---

## IA

Não faz parte do MVP:

- Agentes autônomos
- IA tomando decisões
- Fine-tuning
- Machine Learning
- Predição avançada
- Recomendações automáticas complexas

O Copilot utilizará apenas consultas inteligentes aos dados.

---

## Integrações

Ficam para versões futuras.

- SAP
- TOTVS
- Sankhya
- Omie
- Protheus

Inicialmente:

- CSV
- Excel

---

## Mobile

O MVP será desenvolvido para Desktop.

A responsividade será básica.

Não haverá aplicativo mobile.

---

## Multiempresa

O MVP suportará apenas uma empresa por ambiente.

---

## Controle de Usuários Avançado

Não haverá:

- permissões complexas
- múltiplos perfis
- auditoria
- SSO

---

# Entregas Planejadas

## Sprint 1 — Fundação

Objetivo:

Criar a estrutura inicial do sistema.

Entregas:

- Setup do projeto
- Autenticação básica
- Banco de dados
- Seed da empresa fictícia
- Layout inicial
- Dashboard básico

---

## Sprint 2 — Produção

Entregas:

- Cadastro interno de OPs (dados importados)
- Lista de OPs
- Pesquisa
- Filtros
- Página da OP
- Timeline

---

## Sprint 3 — Operação

Entregas:

- Kanban
- Radar de Gargalos
- Indicadores
- Atualizações automáticas

---

## Sprint 4 — Inteligência

Entregas:

- Priorizador
- Score das OPs
- Regras de negócio
- Ranking de prioridades

---

## Sprint 5 — Copilot

Entregas:

- Campo de perguntas
- Consultas em linguagem natural
- Respostas estruturadas
- Histórico de consultas

---

## Sprint 6 — Importação

Entregas:

- Importação CSV
- Importação Excel
- Mapeamento de colunas
- Validação dos dados

---

## Sprint 7 — Polimento

Entregas:

- Melhorias de UX
- Ajustes visuais
- Tratamento de erros
- Testes
- Documentação
- Deploy

---

# Definição de Sucesso do MVP

O MVP será considerado bem-sucedido quando um Engenheiro de Produção conseguir:

- entender a situação da fábrica em menos de 30 segundos;
- identificar rapidamente o principal gargalo da operação;
- localizar qualquer Ordem de Produção em poucos segundos;
- acompanhar todo o ciclo de vida de uma OP;
- descobrir automaticamente quais OPs devem ser priorizadas;
- responder às principais perguntas da operação utilizando o Copilot.

Em outras palavras:

> **O MVP será um sucesso quando conseguir demonstrar que uma camada inteligente sobre o ERP reduz o tempo gasto procurando informações e aumenta a qualidade das decisões do PCP.**