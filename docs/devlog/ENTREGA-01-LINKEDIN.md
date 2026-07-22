# Entrega 01 — Esqueleto do sistema + deploy (walking skeleton)

## Contexto

Estou desenvolvendo o **Factory Copilot**, um projeto de estudo que funciona como
uma camada inteligente sobre o ERP para times de Planejamento e Controle da
Produção (PCP). A ideia é ajudar o profissional a responder perguntas do dia a dia
("o que posso produzir hoje?", "quais OPs estão atrasadas?") sem precisar caçar
informação em várias planilhas e sistemas.

Antes de qualquer funcionalidade de negócio, esta primeira entrega é a **fundação**:
um "walking skeleton" — o menor esqueleto possível que já atravessa toda a stack
(banco → backend → frontend). O valor dela não é uma tela bonita, e sim provar que
todas as peças conversam entre si e que existe uma base saudável para as próximas
entregas.

## O que foi desenvolvido

- Um **monorepo** (pnpm workspaces) com três partes: `apps/web` (frontend),
  `apps/api` (backend) e `packages/shared` (tipos compartilhados entre os dois).
- No backend (NestJS + Prisma), um endpoint **`GET /health`** que responde se a
  aplicação está de pé e se consegue falar com o banco PostgreSQL.
- No frontend (Next.js + Tailwind), uma **home** que chama esse `/health` e mostra
  se o sistema está "no ar", incluindo o estado do backend e do banco.

Fluxo principal: a home faz uma requisição para o backend → o backend tenta uma
consulta simples no banco → devolve um JSON com o status → a tela exibe esse status.

Tecnologias desta entrega: TypeScript, pnpm workspaces, NestJS, Prisma, PostgreSQL,
Next.js, Tailwind CSS, Jest e Docker (para o banco local).

## O que aprendi

- Como organizar um **monorepo** com pnpm workspaces e compartilhar tipos entre
  frontend e backend a partir de um único pacote.
- Como expor um **health check** e por que ele é útil para saber, de forma objetiva,
  se a aplicação e o banco estão saudáveis.
- Que **testar cedo revela problemas de design**: meu primeiro código tentava
  conectar no banco logo na inicialização, e o teste mostrou que, com o banco fora,
  a aplicação nem subia. Aprendi a deixar o Prisma conectar de forma preguiçosa
  (na primeira consulta), assim o sistema sobe mesmo com o banco indisponível e o
  `/health` consegue reportar "banco fora" em vez de quebrar.
- Como escrever testes **unitário** (com mock) e **e2e** (subindo a aplicação de
  verdade) com Jest.
- Configurar **CORS** para o backend aceitar só a origem do frontend.
- Noções do **Tailwind CSS v4** e do App Router do Next.

## Desafios encontrados

- **ESLint no monorepo:** o `next lint` não encontrava um plugin porque o pnpm 10
  não "eleva" (hoist) os pacotes de ESLint por padrão. Precisei pesquisar e resolver
  com um `.npmrc` configurando o hoist desses pacotes.
- **Teste que falhou de propósito (e ajudou):** o e2e falhou ao subir a aplicação
  quando o banco estava fora. Investigando, entendi que o erro vinha da conexão
  ansiosa do Prisma. Troquei para conexão preguiçosa e o teste passou, agora
  validando o comportamento correto (banco fora → resposta 503 tratada).
- **Banco para testar:** o Docker Desktop não terminou de iniciar na minha máquina
  durante a sessão. Contornei conectando a um **PostgreSQL gerenciado (Neon)**, e aí
  consegui confirmar o caminho "banco no ar": o `/health` respondeu **200** com
  `db: "up"` e a home exibiu **"Sistema no ar"**. Também aprendi a manter a string de
  conexão fora do versionamento (arquivo `.env` ignorado pelo Git).
- **Um detalhe que me pegou:** ao carregar o `.env` no terminal, a variável `PORT`
  do backend "vazou" e o frontend tentou subir na mesma porta. Ajustar a porta
  explicitamente resolveu — um bom lembrete de como variáveis de ambiente se
  propagam.
- **Ainda preciso estudar:** o processo de **deploy** (Vercel + Railway + Neon), que
  é a próxima parte e depende de configurar as contas.

## Boas práticas aplicadas

- **Separação de responsabilidades:** controller (rota), service (regra) e um
  serviço dedicado para o acesso ao banco.
- **Tipagem forte:** TypeScript em tudo, sem `any`, com o contrato do `/health`
  definido em um único lugar compartilhado.
- **Tratamento de erros:** a aplicação não quebra se o banco estiver fora; ela
  responde de forma controlada.
- **Testes automatizados:** unitário e e2e cobrindo o caminho feliz e o de falha.
- **Documentação:** um README explicando como rodar o projeto localmente.
- **Escopo pequeno:** entreguei só a fundação, sem adiantar funcionalidades futuras.
- **Revisão do diff** antes de considerar a entrega concluída.

## Resultado

O que já funciona (validado localmente):

- Rodar o projeto localmente e acessar a home, que mostra o status do sistema.
- Com o banco conectado (Neon), o `/health` responde **200** com `db: "up"` e a home
  exibe **"Sistema no ar"**.
- Com o banco fora, o sistema não quebra: responde de forma tratada (503) e a home
  mostra "Sistema indisponível".

Critérios de aceite atendidos e validações executadas:

- Estrutura do monorepo (`apps/web`, `apps/api`, `packages/shared`) — ok.
- Verificações passando: **type-check, lint, testes (unit + e2e) e build** dos três
  pacotes.
- `/health` e a home verificados em execução, tanto com o banco no ar quanto fora.

O que **ainda não foi validado**:

- O **deploy** em Vercel/Railway/Neon — depende de configurar as contas.

Ou seja: é a primeira entrega (a fundação), não o projeto pronto.

## Ideia de postagem

Comecei um novo projeto de estudo, o Factory Copilot — uma camada inteligente sobre
o ERP para ajudar times de Planejamento e Controle da Produção a encontrar
informação e tomar decisões mais rápido.

Nesta primeira entrega, resisti à vontade de já sair fazendo telas e foquei na
fundação: um "walking skeleton" que conecta banco, backend e frontend de ponta a
ponta. Na prática, montei um monorepo (frontend em Next.js, backend em NestJS com
Prisma) e um endpoint de health check que diz se a aplicação e o banco estão de pé,
com uma tela simples exibindo esse status.

O aprendizado que mais me marcou veio de um teste que falhou. Meu código tentava
conectar no banco logo na inicialização e, com o banco fora, a aplicação nem subia.
O teste apontou isso e me fez mudar a abordagem para uma conexão preguiçosa — agora
o sistema sobe mesmo sem banco e informa o problema de forma tratada, em vez de
quebrar. Foi um ótimo lembrete de que teste não é só "passar ou falhar": ele ajuda
a melhorar o design.

Tentei manter algumas boas práticas simples: tipagem forte sem `any`, separação de
responsabilidades, tratamento de erros e testes automatizados (unitário e e2e).
Validei os dois cenários: com o banco conectado, a home mostra "Sistema no ar"; com
o banco fora, ela avisa o problema em vez de quebrar. Como ainda sou júnior, prefiro
ser honesto: o deploy é o próximo passo e ainda tenho o que aprender ali.

Próximo passo do projeto: publicar essa fundação (Vercel + Railway + Neon) e começar
a primeira funcionalidade de verdade — a listagem das Ordens de Produção.

Fica uma reflexão que levo dessa etapa: quando um teste falha, você vê como um
obstáculo ou como um conselho? Para mim, dessa vez, foi conselho. Como vocês lidam
com isso no começo da carreira?

#desenvolvimento #typescript #nestjs #nextjs #aprendizadocontinuo
