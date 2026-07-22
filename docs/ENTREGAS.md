# ENTREGAS.md

# Factory Copilot - Entregas Verticais do MVP

## Objetivo do documento

Decompor o MVP (`docs/MVP.md`) em **entregas verticais pequenas**. Cada entrega atravessa a stack de ponta a ponta (banco → backend NestJS → frontend Next.js), entrega valor observável e deixa o sistema funcionando.

Este documento refina — de forma mais granular — as "Entregas Planejadas" (sprints) do `docs/MVP.md`. Em caso de conflito, valem as regras de negócio (`BUSINESS_RULES.md`), a arquitetura (`ARCHITECTURE.md`) e as decisões (`DECISIONS.md`).

---

## Princípios de cada entrega

Toda entrega desta lista respeita:

- gera valor observável;
- pode ser testada isoladamente;
- altera o menor número possível de áreas;
- tem critérios de aceite claros;
- termina com o sistema funcionando;
- **não depende de funcionalidades futuras** (só de entregas anteriores).

Regra de ordenação: uma entrega só pode depender de entregas de número **menor**.

---

## Definição de Pronto (DoD) global

Aplica-se a **todas** as entregas. Cada entrega abaixo lista apenas o que acrescenta a este DoD.

- Código em TypeScript, sem `any` (DEC-027), seguindo a modularidade por domínio (DEC-024) e a arquitetura (`ARCHITECTURE.md`).
- Regra de negócio no backend; frontend apenas apresenta (DEC-025).
- Entrada externa validada; erros tratados explicitamente (AGENTS.md; BR-034/035/036 quando houver UI).
- Estado vazio, entrada inválida e caminho feliz tratados na UI.
- Testes da entrega escritos e passando (ver "Testes necessários").
- `lint` + `type-check` + testes executados, com resultados reais reportados.
- Sem segredos no código; configuração por variáveis de ambiente.
- Deploy atualizado; funcionalidade **verificável na URL publicada** (classificação VERIFICADO, AGENTS.md).
- Sem regressão nas entregas anteriores.
- Documentação afetada atualizada.

---

## Mapa rápido

| # | Entrega | Valor observável | Áreas tocadas | Depende de |
|---|---|---|---|---|
| E01 | Esqueleto + deploy | App no ar, ponta a ponta | infra, web, api, db | — |
| E02 | Autenticação básica | Login/logout | api(auth), web | E01 |
| E03 | Lista de OPs + seed | Ver as OPs da empresa fictícia | db(schema), api(op), web, seed | E01, E02 |
| E04 | Busca, filtros e ordenação | Encontrar uma OP rápido | api(op), web | E03 |
| E05 | Detalhe da OP | Abrir a página de uma OP | api(op), web | E03 |
| E06 | Timeline da OP | Ver o ciclo de vida da OP | db(timeline), api(op), web, seed | E05 |
| E07 | Dashboard operacional | Situação da fábrica em 30s | api(dashboard), web | E03 |
| E08 | Kanban operacional | OPs por etapa | api(kanban), web | E03 |
| E09 | Radar de Gargalos | Gargalos automáticos | db(componente/estoque), api(radar), web, seed | E03 |
| E10 | Priorizador (Score) | OPs ranqueadas | api(priorizador), web | E03, E09 |
| E11 | Importação CSV | Subir CSV e ver dados/erros | api(importacao), web | E03, E09 |
| E12 | Importação Excel | Subir .xlsx reaproveitando o motor | api(importacao) | E11 |
| E13 | Copilot | Perguntar em linguagem natural | api(copilot), web | E03, E06, E09 |

---

# E01 — Esqueleto do sistema + deploy (walking skeleton)

## Objetivo
Provar o pipeline completo no ar: Next.js (Vercel) → NestJS (Railway) → PostgreSQL (Neon), no monorepo. É a única entrega cujo valor principal é de-riscar a infraestrutura; ainda assim é observável.

## História do usuário
Como responsável pelo projeto, quero acessar uma URL pública e ver a aplicação respondendo com um dado vindo do backend/banco, para confirmar que toda a stack está integrada e publicada.

## Critérios de aceite
- Monorepo criado com `apps/web` (Next.js) e `apps/api` (NestJS) e `packages/shared` (ARCHITECTURE §4).
- Endpoint `GET /health` no NestJS retorna `200` e confirma conexão com o banco (`SELECT 1` via Prisma).
- A home do frontend consome `/health` e exibe "Sistema no ar" com o status do backend.
- Frontend publicado na Vercel e backend no Railway, banco no Neon; CORS liberado só para a origem do frontend.

## Dependências
Nenhuma.

## Riscos
- Configuração de deploy Vercel/Railway/Neon (variáveis de ambiente, CORS, connection pooling do Neon).
- Divergência de versões no monorepo.

## Testes necessários
- Unit: handler de `/health`.
- e2e (api): `/health` retorna `200` com banco conectado.
- Manual: abrir a URL da Vercel e ver o status do backend.

## Definição de pronto
DoD global + pipeline de deploy funcionando dos dois lados e URL pública compartilhável.

---

# E02 — Autenticação básica

## Objetivo
Proteger o sistema com login simples (sem perfis, SSO ou auditoria — fora do escopo do MVP).

## História do usuário
Como usuário de PCP, quero entrar com e-mail e senha para acessar o sistema de forma protegida.

## Critérios de aceite
- Login com e-mail e senha; sessão/token emitido pelo backend (JWT).
- Rotas da aplicação exigem autenticação; sem sessão válida, redireciona para login.
- Logout encerra a sessão.
- Senha nunca trafega/armazena em texto puro (hash no backend).

## Dependências
E01.

## Riscos
- Guardar segredo do JWT; expiração de token.
- Escopo criar: manter simples (um único perfil), sem permissões complexas.

## Testes necessários
- Unit: emissão/validação de token; hash de senha.
- e2e (api): rota protegida retorna `401` sem token e `200` com token.
- e2e UI: fluxo login → área logada → logout.

## Definição de pronto
DoD global + toda rota subsequente já nasce protegida (evita retrabalho de auth nas próximas entregas).

---

# E03 — Lista de OPs + dados demonstrativos (seed)

## Objetivo
Modelar a Ordem de Produção e as entidades que ela exige, carregar a empresa fictícia e exibir a lista de OPs. É a base de dados de todas as entregas seguintes.

## História do usuário
Como analista de PCP, quero ver a lista das Ordens de Produção da empresa para ter visibilidade da operação sem cadastrar nada.

## Critérios de aceite
- Schema Prisma com `OrdemProducao` e relações mínimas obrigatórias: `Cliente`, `Produto`, `LinhaProducao` (BR-005).
- `OrdemProducao` possui identificador único no padrão `OP-000000` (BR-004), `status` não nulo (BR-006) restrito aos valores de BR-007, e todos os campos obrigatórios de BR-005.
- Enum de status vive em `packages/shared` (fonte única).
- Seed gera a empresa fictícia com relações consistentes (BR-028, BR-029) — mínimo compatível com `MVP §9` (ex.: ~80 clientes, ~150 produtos, ~350 OPs, ~8 linhas).
- Tela lista as OPs com colunas: número, produto, cliente, status, prioridade, prazo, responsável.
- Estado vazio tratado (caso a base seja limpa).

## Dependências
E01, E02.

## Riscos
- Modelar campos como relação vs. texto (evitar migração destrutiva depois — decidir agora os relacionamentos obrigatórios).
- Volume do seed impactar performance da lista (usar paginação simples).

## Testes necessários
- Unit: geração de identificador `OP-000000`; invariantes (status obrigatório e válido).
- Integração: seed cria relações consistentes (toda OP tem cliente/produto/linha válidos).
- e2e UI: lista renderiza as OPs seedadas.

## Definição de pronto
DoD global + migration versionada em `apps/api/prisma` + seed reexecutável.

---

# E04 — Busca, filtros e ordenação de OPs

## Objetivo
Localizar rapidamente qualquer OP na lista.

## História do usuário
Como analista de PCP, quero pesquisar, filtrar e ordenar as OPs para encontrar uma ordem em poucos segundos.

## Critérios de aceite
- Busca por número/cliente/produto.
- Filtros por status, prioridade, cliente e responsável.
- Ordenação por prazo e por prioridade.
- Filtros respondem de forma imediata em base pequena/média (BR-032).
- Combinação de busca + filtros funciona em conjunto; estado "nenhum resultado" tratado.

## Dependências
E03.

## Riscos
- Filtragem no cliente vs. no backend — manter no backend (DEC-025) para escalar.

## Testes necessários
- Unit/integração (api): query com combinações de filtro/busca/ordenação retorna o conjunto correto.
- e2e UI: aplicar filtro e ver a lista reduzir corretamente; limpar filtros.

## Definição de pronto
DoD global + critério do MVP "Pesquisa funcionando / Filtros funcionando" atendido.

---

# E05 — Página de detalhe da OP

## Objetivo
Cada OP possui sua própria página com todos os dados obrigatórios.

## História do usuário
Como analista de PCP, quero abrir uma OP e ver todos os seus dados em uma página dedicada.

## Critérios de aceite
- Rota de detalhe por identificador da OP.
- Exibe todos os campos de BR-005 (número, produto, cliente, quantidade, prazo, status, prioridade, linha, responsável).
- OP inexistente exibe estado "não encontrado".
- Navegação da lista (E04) para o detalhe e retorno.

## Dependências
E03.

## Riscos
- Baixo. Cuidar apenas do caso de identificador inválido.

## Testes necessários
- Integração (api): detalhe por id retorna a OP; id inexistente retorna `404`.
- e2e UI: clicar em uma OP na lista abre o detalhe correto.

## Definição de pronto
DoD global + critério do MVP "Página de detalhes disponível" atendido.

---

# E06 — Timeline da OP

## Objetivo
Mostrar o ciclo de vida completo da OP com histórico imutável.

## História do usuário
Como analista de PCP, quero ver a linha do tempo de uma OP para acompanhar por quais etapas ela passou e onde ficou parada.

## Critérios de aceite
- Entidade `TimelineEvento` ligada à OP, armazenando data, hora, responsável, observação e duração da etapa (BR-010).
- Seed popula eventos coerentes com o status atual de cada OP.
- Timeline exibida em ordem cronológica (BR-011), sem perda de histórico (BR-009).
- **Tempo parado calculado automaticamente** por etapa (critério do MVP).
- Etapas cobrem o fluxo padrão do produto (Engenharia → … → Expedição).

## Dependências
E05 (usa a página de detalhe), E03.

## Riscos
- Cálculo de "tempo parado" (fuso/horário, etapas sem data-fim) — definir regra clara e testável.

## Testes necessários
- Unit: cálculo de tempo parado (etapa aberta, etapa concluída, sem data).
- Integração: eventos retornados em ordem cronológica.
- e2e UI: timeline aparece no detalhe da OP com as etapas e o tempo parado.

## Definição de pronto
DoD global + critérios do MVP "Todas as etapas exibidas / Histórico consistente / Tempo parado automático".

---

# E07 — Dashboard operacional (KPIs)

## Objetivo
Visão geral da fábrica em menos de 30 segundos (DEC-016).

## História do usuário
Como engenheiro de produção, quero um painel com os indicadores principais para entender a situação da fábrica rapidamente.

## Critérios de aceite
- KPIs calculados no backend a partir dos dados atuais (BR-012, BR-013, BR-014): OPs abertas, em produção, atrasadas, aguardando material, aguardando qualidade, concluídas e entregas em risco.
- "Entregas em risco" e "aguardando material" derivam de `status` + `prazo` da própria OP (sem depender do Radar/estoque — evita dependência futura).
- Cada indicador tem rótulo e significado claros (BR-036).
- Carregamento inferior a 2s em ambiente local (BR-031).

## Dependências
E03.

## Riscos
- Definições ambíguas de "atrasada"/"em risco" — fixar regra explícita e documentá-la.
- Performance dos agregados (usar contagens indexadas).

## Testes necessários
- Unit: cada regra de KPI (atrasada, em risco, aguardando material) com casos de borda de prazo/status.
- Integração: números do dashboard batem com a base seedada.
- e2e UI: dashboard renderiza os indicadores.

## Definição de pronto
DoD global + critérios do MVP "Exibe indicadores corretamente / Carregamento < 2s".

---

# E08 — Kanban operacional

## Objetivo
Visualizar as OPs distribuídas por etapa.

## História do usuário
Como líder de produção, quero ver as OPs em colunas por etapa para entender o fluxo produtivo visualmente.

## Critérios de aceite
- Colunas mínimas: Liberada, Separação, Produção, Testes, Qualidade, Expedição, Finalizada (MVP §4).
- Cada OP aparece na coluna correspondente ao seu status, sem duplicação nem inconsistência.
- Filtros e busca aplicáveis ao Kanban.
- Atualização visual dos cartões ao recarregar (polling/refetch simples é suficiente; sem drag-and-drop de mudança de status no MVP — Copilot/edição não alteram dados: BR-024/BR-037).

## Dependências
E03.

## Riscos
- Tentação de implementar movimentação de cartões (fora do escopo do MVP e conflita com "somente leitura" dos dados operacionais).

## Testes necessários
- Integração: agrupamento por status retorna a contagem/coluna correta.
- e2e UI: OP em cada status aparece na coluna certa; aplicar filtro reflete no Kanban.

## Definição de pronto
DoD global + critérios do MVP "OPs distribuídas corretamente / sem inconsistências / filtros".

---

# E09 — Radar de Gargalos

## Objetivo
Detectar automaticamente o que trava a produção. Introduz o modelo de componentes/estoque.

## História do usuário
Como analista de PCP, quero que o sistema aponte sozinho os gargalos para eu agir sem ter que procurá-los.

## Critérios de aceite
- Schema estendido com `Componente`, `Estoque`, `ProdutoComponente` (BOM) e `Fornecedor`; seed atualizado com relações consistentes (BR-029).
- Radar identifica automaticamente (BR-016): componentes indisponíveis, OPs bloqueadas, linhas sobrecarregadas, recursos indisponíveis e filas excessivas.
- Gargalos ordenados por impacto operacional (BR-017).
- Componentes críticos exibidos (quais/quantas OPs cada um trava).
- Estado "sem gargalos" tratado.

## Dependências
E03. (É a entrega que traz componentes/estoque; por isso vem antes do Priorizador e da Importação, evitando retrabalho.)

## Riscos
- Definição de "linha sobrecarregada" e "fila excessiva" — precisa de regra explícita e configurável de limiar.
- Complexidade de consultas de BOM (componente → produtos → OPs).

## Testes necessários
- Unit: cada detector de gargalo com base sintética controlada.
- Unit: ordenação por impacto.
- Integração: componente indisponível aparece como crítico com a contagem correta de OPs afetadas.
- e2e UI: radar lista os gargalos ordenados.

## Definição de pronto
DoD global + critérios do MVP "Gargalos automáticos / Componentes críticos / Recursos sobrecarregados".

---

# E10 — Priorizador Inteligente (Score)

## Objetivo
Atribuir um Score a cada OP e permitir ranqueamento.

## História do usuário
Como planejador de produção, quero ver as OPs ordenadas por prioridade para saber o que atacar primeiro.

## Critérios de aceite
- Toda OP possui Score; nenhuma fica sem classificação (BR-018).
- Cálculo considera os fatores de BR-019: prazo, atraso, disponibilidade de material, importância do cliente, impacto financeiro e tempo estimado.
- "Disponibilidade de material" usa o modelo de estoque/BOM introduzido em E09 (sem dependência futura).
- Pesos ficam isolados em configuração (fixos no MVP, mas ajustáveis por config — BR-020, DEC-020).
- Lista/telas podem ordenar OPs por Score.

## Dependências
E03, E09 (material).

## Riscos
- Pesos "mágicos" no meio do código — manter em um único ponto de configuração.
- Fatores em escalas diferentes — normalizar antes de somar.

## Testes necessários
- Unit: cálculo do Score por fator e combinado; empates; OP sem material.
- Unit: mudança de pesos altera o ranking de forma previsível.
- Integração: todas as OPs recebem Score após o cálculo.
- e2e UI: ordenar por Score reflete o ranking.

## Definição de pronto
DoD global + critérios do MVP "Todas as OPs com Score / Ordenação correta".

---

# E11 — Importação via CSV (motor + validação)

## Objetivo
Trazer dados por CSV com validação, estabelecendo a porta `FonteDeDados` (ARCHITECTURE §9).

## História do usuário
Como analista de PCP, quero importar um arquivo CSV para atualizar os dados sem editar o banco manualmente.

## Critérios de aceite
- Upload de CSV para as entidades do MVP (clientes, fornecedores, produtos, componentes, estoque, OPs — MVP §8).
- Validações antes de persistir (BR-026): colunas obrigatórias, campos vazios, datas inválidas, números negativos, duplicidade e integridade referencial.
- Nenhum dado inválido é importado silenciosamente; toda inconsistência é apresentada ao usuário em um relatório (BR-027).
- Importação em transação: falha não corrompe dados existentes (BR-038, BR-039).
- Implementa a interface `FonteDeDados` com o adaptador CSV (ARCHITECTURE §9), sem acoplar ao futuro conector de ERP.

## Dependências
E03, E09 (todas as entidades já existem — importar depois do schema completo evita retrabalho).

## Riscos
- Mapeamento de colunas divergente entre arquivos.
- Arquivos grandes e limites de execução — processar em lotes/streaming.
- Resolução de chaves de negócio (ex.: OP referenciando cliente por código).

## Testes necessários
- Unit: cada validação (coluna faltando, data inválida, negativo, duplicado, referência inexistente).
- Integração: arquivo válido persiste em transação; arquivo com erro não altera a base e retorna o relatório.
- e2e UI: subir CSV válido → dados atualizados; subir CSV inválido → lista de erros.

## Definição de pronto
DoD global + critério do MVP "Importação CSV funcional sem edição manual no banco".

---

# E12 — Importação via Excel

## Objetivo
Suportar `.xlsx` reaproveitando o motor de E11 (entrega mínima).

## História do usuário
Como analista de PCP, quero importar planilhas Excel além de CSV, usando as mesmas validações.

## Critérios de aceite
- Novo adaptador Excel implementa a **mesma** interface `FonteDeDados`; validações e persistência de E11 são reaproveitadas sem duplicação (DEC-026).
- Mapeamento de colunas e relatório de erros idênticos ao CSV.
- Nenhuma regressão na importação CSV.

## Dependências
E11.

## Riscos
- Peculiaridades de parsing de Excel (tipos de célula, datas, múltiplas abas).

## Testes necessários
- Integração: `.xlsx` válido e `.xlsx` inválido seguem o mesmo caminho do CSV.
- e2e UI: importar um `.xlsx`.

## Definição de pronto
DoD global + critério do MVP "Importação Excel funcional".

---

# E13 — Copilot (consultas estruturadas)

## Objetivo
Responder perguntas operacionais em linguagem natural, priorizando consultas estruturadas ao banco (DEC-011). IA generativa não é obrigatória (DEC-010, DEC-012).

## História do usuário
Como engenheiro de produção, quero perguntar em linguagem natural e receber respostas baseadas apenas nos dados reais.

## Critérios de aceite
- Campo de pergunta que aciona interpretação de intenção no backend → consulta estruturada (Prisma) → resposta a partir dos dados reais (DEC-011).
- Responde corretamente, no mínimo: "Quais OPs estão atrasadas?", "Quais entregas estão em risco?", "O que posso produzir hoje?" (critério do MVP), reaproveitando as regras de E07/E09/E10.
- Nunca inventa dados (BR-021); quando faltar dado, responde claramente que não há informação suficiente (BR-022).
- Responde apenas sobre dados operacionais (BR-023) e **nunca altera dados** — somente leitura (BR-024, BR-037).
- Histórico das consultas registrado e listável (MVP §Sprint 5).
- Sistema continua funcional sem IA (DEC-012).

## Dependências
E03 (dados), E09 (material, para "o que posso produzir hoje"), E06 (opcional, para perguntas sobre etapas).

## Riscos
- Interpretação de intenção frágil — começar por um conjunto fechado de intenções conhecidas, sem prometer linguagem livre total.
- Tentação de introduzir LLM cedo — manter structured-first.

## Testes necessários
- Unit: mapeamento pergunta → intenção → consulta para cada pergunta suportada.
- Unit: pergunta sem dados retorna a mensagem de BR-022; pergunta fora de escopo é recusada (BR-023).
- Integração: respostas batem com a base seedada.
- e2e UI: fazer as três perguntas obrigatórias e ver respostas corretas; ver o histórico.

## Definição de pronto
DoD global + critério do MVP "Copilot responde corretamente as perguntas obrigatórias" + garantia de somente leitura.

---

# Observações finais

- **Ordem recomendada:** E01 → E13. Cada entrega depende apenas de entregas anteriores.
- **Por que Importação (E11–E12) vem depois do Radar (E09):** o modelo de componentes/estoque só existe a partir de E09; importar antes exigiria refazer o motor de importação — retrabalho evitado.
- **Fora de escopo em todas as entregas** (sem requisito atual que justifique): microsserviços, filas, Kubernetes, event sourcing, integração real de ERP (DEC-015), mobile (DEC-023), multiempresa e controle de usuários avançado (`MVP.md`).
