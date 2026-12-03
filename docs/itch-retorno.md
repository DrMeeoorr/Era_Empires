# Registro de retorno dos jogadores (itch.io)

Aqui fica tudo o que os jogadores disserem sobre o jogo durante o teste aberto no itch.io e depois dele (decisão de
03/12/2026 em `docs/decisoes.md`). Plano completo em `docs/itch-divulgacao.md`, seção 5.

## Como usar

- **Quem anota:** o agente `itch-publicador`, a cada 2–3 dias (todo dia na primeira semana depois do lançamento).
- **De onde vem:** comentários e avaliações da página do itch, comentários dos devlogs, fórum da comunidade do itch,
  postagens no Reddit (r/WebGames, r/StrategyGames, r/IndieGaming) e mensagens que o usuário receber.
- **Uma linha por ponto.** Se um comentário traz um bug e uma sugestão, viram duas linhas. Se outra pessoa disser a
  mesma coisa, criar a linha dela também (data e origem dela) e citar no resumo quantas vezes o ponto apareceu.
- **Resumo:** em português, curto e fiel ao que a pessoa disse (sem interpretar além). Se o comentário for em outro
  idioma, resumir em português e indicar o idioma, ex.: "(de)".
- **Jogador / link:** só o nome público que a pessoa usa no site e o link do comentário. Nada de e-mail ou outro dado
  pessoal.
- **Encaminhado para:**
  - `game-designer` — dificuldade, equilíbrio, duração da partida, vitórias, rivais, medalhas.
  - `mobile-ux` — telas, toque, texto cortado, tela cheia, tutorial, tamanho do quadro.
  - `tradutor` — erros ou frases estranhas em en/pt-PT/it/de/fr.
  - `qa-testes` / `arquiteto` — bugs, partida perdida, erro ao carregar.
  - `itch-publicador` — dúvidas sobre a página, preço, onde jogar (responde direto).
- **Status:** `novo` → `encaminhado` → `aprovado pelo usuário` / `recusado` → `feito (versão X)`. Quando virar
  mudança, responder no comentário original e citar no devlog.
- Nunca inventar entradas: só entra o que alguém realmente escreveu.

## Registro

| Data | Origem | Jogador / link | Tipo | Resumo | Encaminhado para | Status |
|---|---|---|---|---|---|---|
| | | | | | | |

Tipos: **bug**, **sugestão**, **elogio**, **dúvida**.
Origens: `itch-página`, `itch-avaliação`, `itch-devlog`, `itch-fórum`, `r/WebGames`, `r/StrategyGames`,
`r/IndieGaming`, `outro (dizer qual)`.

## Modelo do resumo semanal para o usuário

Enviado em D+7, D+14, D+21 (se a Google Play ainda não saiu), G+7 e D+60. Copiar o modelo abaixo e preencher.

```
Resumo semanal — itch.io — semana de [data] a [data]

Números (painel do itch)
- Visualizações: [n] (semana anterior: [n])
- Jogadas no navegador: [n]
- Taxa visualização → jogada: [n]%
- Seguidores: [n] | Avaliações: [n] (média [n]) | Comentários novos: [n]
- Contribuições (pague quanto quiser): [n]
- Origem do tráfego principal: [itch / Reddit / outro]

Retorno da semana ([n] anotações novas: [n] bugs, [n] sugestões, [n] elogios, [n] dúvidas)
1. [ponto mais repetido] — [quantas pessoas] — encaminhado para [agente]
2. [segundo ponto] — [quantas pessoas] — encaminhado para [agente]
3. [terceiro ponto] — [quantas pessoas] — encaminhado para [agente]

Bugs abertos: [lista curta ou "nenhum"]

Proposta para a próxima semana
- [uma melhoria pequena e visível, ou correção antes da Google Play]

Para o usuário decidir
- [pergunta objetiva, se houver]
```
