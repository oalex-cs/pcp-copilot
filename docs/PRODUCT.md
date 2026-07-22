# PRODUCT.md

# Factory Copilot

## Problema

As equipes de Planejamento e Controle da Produção (PCP) trabalham diariamente com informações distribuídas entre ERP, planilhas, e-mails, WhatsApp e diferentes setores da empresa. Para responder perguntas simples como **"O que posso produzir hoje?"**, **"Quais OPs estão atrasadas?"** ou **"Qual componente está travando a produção?"**, o profissional precisa consultar diversas fontes de informação e interpretar dados manualmente.

Esse processo gera:

- Perda de tempo procurando informações.
- Dependência excessiva de planilhas paralelas.
- Decisões baseadas em dados desatualizados.
- Dificuldade para identificar gargalos rapidamente.
- Falta de visibilidade da operação como um todo.
- Alto volume de comunicação entre PCP, Compras, Estoque, Produção e Qualidade.

O **Factory Copilot** nasce para resolver esse problema.

Ele **não substitui o ERP** da empresa. Atua como uma camada inteligente sobre os sistemas existentes, consolidando informações e transformando dados operacionais em inteligência para tomada de decisão.

---

# Usuário

## Usuário Primário

São os profissionais que utilizarão o sistema diariamente.

- Engenheiro(a) de Produção
- Analista de PCP
- Planejador(a) de Produção

Esses usuários precisam tomar decisões rápidas sobre prioridades, capacidade produtiva e cumprimento de prazos.

---

## Usuários Secundários

Também podem utilizar a plataforma para acompanhar indicadores e apoiar decisões.

- Supervisor de Produção
- Coordenador Industrial
- Gerente Industrial
- Gerente de Operações
- Líder de Produção
- Equipe da Qualidade

---

# Proposta de Valor

O Factory Copilot transforma dados operacionais dispersos em decisões rápidas.

Em vez de navegar entre ERP, planilhas e mensagens, o usuário acessa uma única plataforma capaz de:

- Consolidar informações da operação.
- Identificar gargalos automaticamente.
- Priorizar Ordens de Produção.
- Mostrar o fluxo completo de cada OP.
- Facilitar o acompanhamento da produção.
- Responder perguntas utilizando linguagem natural.

O objetivo é permitir que o profissional dedique seu tempo à tomada de decisão e não à procura de informações.

---

# Fluxo Principal

## 1. Entrada de Dados

Os dados continuam sendo gerenciados pelo ERP da empresa.

O Factory Copilot consome essas informações através de:

- Importação de Excel
- Importação de CSV
- APIs de ERP (futuro)

---

## 2. Processamento

Após a importação dos dados, o sistema:

- Consolida todas as informações.
- Calcula indicadores.
- Identifica gargalos.
- Prioriza Ordens de Produção.
- Atualiza dashboards.
- Disponibiliza os dados para consulta pelo Copilot.

---

## 3. Uso Diário

Fluxo esperado do usuário:

1. Acessar o Dashboard.
2. Verificar indicadores críticos.
3. Identificar gargalos da operação.
4. Visualizar OPs priorizadas.
5. Abrir uma Ordem de Produção.
6. Acompanhar sua Timeline.
7. Navegar pelo Kanban da produção.
8. Fazer perguntas ao Copilot.
9. Tomar decisões utilizando dados atualizados.

---

# Objetivos

## Objetivos do Produto

- Centralizar informações operacionais.
- Reduzir o tempo gasto procurando informações.
- Eliminar dependência de planilhas paralelas.
- Aumentar a visibilidade da operação.
- Evidenciar gargalos automaticamente.
- Facilitar a priorização das OPs.
- Melhorar a tomada de decisão.
- Criar uma experiência moderna para equipes de PCP.
- Integrar-se aos ERPs existentes sem substituí-los.

---

## Objetivos do MVP

O MVP deverá entregar apenas as funcionalidades essenciais.

### Dashboard Operacional

- KPIs da produção.
- OPs abertas.
- OPs atrasadas.
- OPs aguardando material.
- OPs aguardando qualidade.
- Entregas em risco.

---

### Timeline da Ordem de Produção

Visualização completa do ciclo da OP.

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

### Kanban

Visualização das OPs por estágio da produção.

Permitir:

- filtros;
- pesquisa;
- acompanhamento visual.

---

### Radar de Gargalos

Detectar automaticamente:

- componentes críticos;
- recursos indisponíveis;
- linhas sobrecarregadas;
- setores bloqueados.

---

### Priorizador Inteligente

Calcular automaticamente um Score para cada OP utilizando fatores como:

- prazo;
- disponibilidade de material;
- importância do cliente;
- impacto financeiro;
- tempo estimado de produção.

---

### Copilot

Permitir consultas em linguagem natural.

Exemplos:

- Quais OPs estão atrasadas?
- O que posso produzir hoje?
- Qual componente trava mais ordens?
- Quais entregas estão em risco?
- Qual linha possui maior carga?

---

### Importação de Dados

Permitir importar:

- CSV
- Excel

No futuro:

- SAP
- TOTVS
- Sankhya
- Protheus
- Omie

---

### Base Demonstrativa

Disponibilizar uma empresa fictícia com:

- clientes;
- produtos;
- componentes;
- fornecedores;
- estoque;
- linhas de produção;
- Ordens de Produção.

Essa base servirá para demonstrações e para apresentação do projeto em entrevistas.

---

# Não Objetivos

O Factory Copilot não pretende substituir um ERP.

As seguintes responsabilidades permanecerão sendo executadas pelo sistema de gestão da empresa:

- Cadastro de produtos.
- Cadastro de componentes.
- Cadastro de clientes.
- Cadastro de fornecedores.
- Controle financeiro.
- Compras.
- Fiscal.
- RH.
- Emissão de notas fiscais.
- Controle oficial de estoque.
- Apontamento da produção.
- Gestão contábil.
- Folha de pagamento.

O Factory Copilot apenas consome essas informações e transforma os dados em inteligência operacional.

---

# Posicionamento do Produto

O Factory Copilot é um **Copilot Operacional para Indústrias**.

Ele não compete com SAP, TOTVS, Sankhya, Protheus, Omie ou outros ERPs.

Seu papel é complementar esses sistemas oferecendo:

- visualização operacional moderna;
- dashboards inteligentes;
- priorização automática;
- identificação de gargalos;
- acompanhamento das Ordens de Produção;
- consultas em linguagem natural;
- suporte à tomada de decisão.

Em resumo:

> **O ERP registra a operação. O Factory Copilot ajuda a decidir a melhor ação com base nos dados dessa operação.**