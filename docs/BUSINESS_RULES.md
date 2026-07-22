# BUSINESS_RULES.md

# Factory Copilot - Regras de Negócio

## Objetivo

Este documento define todas as regras de negócio que devem ser respeitadas pelo Factory Copilot durante seu desenvolvimento.

Estas regras possuem prioridade sobre decisões de implementação e servem como fonte oficial de comportamento do sistema.

---

# 1. Posicionamento do Produto

## BR-001

O Factory Copilot **NÃO é um ERP**.

Seu papel é atuar como uma camada inteligente sobre um ERP existente.

Ele consome dados.

Ele não é o dono dos dados.

---

## BR-002

O sistema deve sempre assumir que a origem oficial das informações é o ERP.

Exemplos:

- Produtos
- Componentes
- Estoque
- Clientes
- Fornecedores
- Ordens de Produção

Nunca serão considerados como fonte oficial dentro do Factory Copilot.

---

## BR-003

O sistema deve ser capaz de funcionar mesmo sem integração com ERP.

Neste caso utilizará:

- Dados Demonstrativos
- CSV
- Excel

---

# 2. Ordens de Produção

## BR-004

Toda Ordem de Produção (OP) deverá possuir um identificador único.

Exemplo:

```
OP-000154
```

---

## BR-005

Toda OP obrigatoriamente deverá possuir:

- Número
- Produto
- Cliente
- Quantidade
- Prazo
- Status
- Prioridade
- Linha de Produção
- Responsável

---

## BR-006

Uma OP nunca poderá existir sem status.

---

## BR-007

Status permitidos

- Liberada
- Aguardando Material
- Separação
- Produção
- Testes
- Qualidade
- Expedição
- Finalizada
- Cancelada

Nenhum outro status poderá existir sem alteração das regras de negócio.

---

## BR-008

Uma OP Finalizada não poderá voltar automaticamente para outro status.

Somente uma ação administrativa poderá realizar essa alteração.

---

# 3. Timeline

## BR-009

Toda alteração de status deverá gerar um registro na Timeline.

A Timeline nunca poderá perder histórico.

---

## BR-010

Cada etapa deverá armazenar:

- data
- hora
- responsável
- observação
- duração da etapa

---

## BR-011

A Timeline deve ser exibida em ordem cronológica.

---

# 4. Dashboard

## BR-012

Os indicadores deverão ser calculados automaticamente sempre que houver atualização dos dados.

---

## BR-013

Nenhum indicador poderá depender de atualização manual.

---

## BR-014

Os KPIs deverão refletir exclusivamente os dados mais recentes disponíveis.

---

# 5. Radar de Gargalos

## BR-015

Um gargalo é qualquer evento que impeça ou atrase a evolução de uma Ordem de Produção.

---

## BR-016

O Radar deverá identificar automaticamente:

- componentes indisponíveis
- recursos indisponíveis
- linhas sobrecarregadas
- OPs bloqueadas
- filas excessivas

---

## BR-017

Os gargalos deverão ser ordenados por impacto operacional.

---

# 6. Priorizador

## BR-018

Toda Ordem de Produção deverá possuir um Score.

Nenhuma OP ficará sem classificação.

---

## BR-019

O cálculo deverá considerar:

- prazo
- atraso
- disponibilidade de material
- importância do cliente
- impacto financeiro
- tempo estimado

---

## BR-020

O sistema deverá permitir alteração futura dos pesos utilizados no cálculo.

No MVP os pesos poderão ser fixos.

---

# 7. Copilot

## BR-021

O Copilot nunca deverá inventar informações.

Todas as respostas deverão ser baseadas exclusivamente nos dados disponíveis.

---

## BR-022

Caso a informação não exista, o sistema deverá informar claramente.

Exemplo:

> Não existem dados suficientes para responder esta pergunta.

---

## BR-023

O Copilot deverá responder apenas perguntas relacionadas aos dados operacionais.

---

## BR-024

O Copilot não deverá alterar dados.

Ele apenas consulta.

---

# 8. Importação de Dados

## BR-025

O sistema deverá permitir importação via:

- CSV
- Excel

---

## BR-026

Durante a importação deverão ocorrer validações.

Exemplos:

- colunas obrigatórias
- campos vazios
- datas inválidas
- números negativos
- duplicidade

---

## BR-027

Nenhum dado inválido poderá ser importado silenciosamente.

Toda inconsistência deverá ser apresentada ao usuário.

---

# 9. Dados Demonstrativos

## BR-028

O sistema deverá possuir uma empresa fictícia disponível imediatamente após instalação.

---

## BR-029

Os dados demonstrativos deverão possuir relações consistentes.

Exemplo:

Clientes

↓

Pedidos

↓

Ordens de Produção

↓

Produtos

↓

Componentes

↓

Estoque

---

## BR-030

Os dados deverão permitir demonstrações completas do sistema.

---

# 10. Performance

## BR-031

O Dashboard deverá carregar rapidamente utilizando dados locais.

Meta do MVP:

até 2 segundos.

---

## BR-032

Filtros deverão responder imediatamente para bases pequenas e médias.

---

## BR-033

Consultas do Copilot deverão priorizar consultas estruturadas ao banco antes de utilizar IA.

---

# 11. Interface

## BR-034

A interface deverá priorizar clareza em vez de excesso de informações.

---

## BR-035

Nenhuma tela deverá exigir treinamento técnico para utilização.

---

## BR-036

Todo indicador deverá possuir significado claro.

O usuário nunca deverá visualizar métricas sem contexto.

---

# 12. Segurança

## BR-037

Nenhum dado poderá ser alterado diretamente pelo Copilot.

---

## BR-038

Importações deverão validar arquivos antes da persistência.

---

## BR-039

Falhas durante importação não poderão corromper dados existentes.

---

# 13. Escalabilidade

## BR-040

Toda regra deverá ser desenvolvida pensando em futura integração com:

- SAP
- TOTVS
- Sankhya
- Protheus
- Omie
- APIs proprietárias

Sem necessidade de reescrever a arquitetura.

---

# 14. Princípios do Produto

Estas regras sempre deverão orientar qualquer decisão técnica.

## O Factory Copilot

✔ Lê dados.

✔ Consolida informações.

✔ Calcula indicadores.

✔ Descobre gargalos.

✔ Prioriza Ordens de Produção.

✔ Responde perguntas.

✔ Facilita decisões.

---

## O Factory Copilot NÃO

✘ Substitui ERP.

✘ Controla financeiro.

✘ Emite notas fiscais.

✘ Faz gestão de RH.

✘ Controla compras.

✘ É a fonte oficial dos dados.

---

# Regra Suprema

Sempre que existir dúvida durante o desenvolvimento, prevalece a seguinte premissa:

> **O Factory Copilot existe para transformar dados operacionais já existentes em inteligência para tomada de decisão. Toda funcionalidade deve reforçar esse objetivo.**