# Eracrest

Jogo de estratégia por eras, inspirado em jogos de civilização, feito em HTML, CSS e JavaScript puro (sem
dependências). **Eracrest** é o nome do jogo em todos os idiomas (decisão de 03/12/2026 em `docs/decisoes.md`).

> **Nomes antigos.** O jogo se chamava "Impérios" e o repositório continua `Era_Empires`. O nome interno
> `imperios` foi mantido de propósito nas chaves de salvamento (`imperios-…`), no nome de variáveis de depuração
> (`__imperios`, `__IMPERIOS_TEST__`) e em comentários: mudar as chaves apagaria as partidas e medalhas já
> guardadas. Não é para trocar.

## App Android (futuro)

Quando o app for criado com o Capacitor, o id do pacote recomendado é **`com.<estúdio>.eracrest`** (minúsculas, sem
acento). O id **não pode ser trocado** depois que o app é publicado no Play Console, então o `<estúdio>` precisa ser
**decidido com o usuário antes** de criar o app lá. O nome visível do app é "Eracrest"; o título na loja usa a marca
mais palavras de busca no idioma (ex.: "Eracrest: Estratégia por Eras").

## Versão do jogador e versão de desenvolvimento

São duas páginas feitas a partir do mesmo código:

- **Jogador** — `index.html` (é o que o site publicado mostra): só o jogo, o tutorial e a configuração da partida.
  Não tem as abas de laboratório, o botão "Exportar", o cabeçalho "Versão completa · laboratórios" nem os botões
  "Balanceamento"/"Configurações" da tela inicial — e **não baixa** o código nem o HTML dos laboratórios
  (cerca de 228 KB, ou 86 KB comprimidos, contra 404 KB / 121 KB antes).
- **Desenvolvimento** — `dev.html`: o jogo e todos os laboratórios, como antes.
  Endereços antigos com `?dev=1` (ex.: `index.html?dev=1`) abrem o `dev.html` automaticamente.

Cada versão guarda a partida na sua própria chave do navegador (`imperios-jogador-partida` e
`imperios-dev-partida`), para os testes e os laboratórios nunca estragarem a partida do jogador. A partida que
estava guardada na chave antiga (`imperios-completo-partida`) passa sozinha para a do jogador na primeira vez
que se abre o `index.html` — nada se perde.

**Como gerar a versão do jogador.** O `dev.html` é a fonte; o `index.html` é gerado a partir dele (tira tudo o que
tem a classe `dev-only` e troca o código de entrada). Depois de mudar o HTML do jogo, edite o `dev.html` e rode:

```
npm run build:jogador
```

Se alguém editar o `index.html` à mão, o `npm test` avisa (`tests/structure.test.js`).

## Jogar no computador

O jogo agora é feito de módulos JavaScript (`<script type="module">`), que o navegador **não abre com duplo
clique** (endereço `file://`). É preciso um pequeno servidor local — qualquer um destes, na pasta do projeto:

```
npm start                      # sem instalar nada além do Node.js
python3 -m http.server 8080    # se tiver Python
npx serve .                    # outra opção com Node.js
```

Depois abra http://localhost:8080/ (jogador) ou http://localhost:8080/dev.html (desenvolvimento).
No GitHub Pages nada muda: o site continua a ser publicado a partir do `index.html` do branch `main`.

## Terrenos

Cada região tem um terreno (Campina, Floresta, Colinas, Montanha, Deserto, Pântano, Tundra). Em **Nova partida →
Personalizar → Terrenos** o jogador escolhe:

- **Só visual** (padrão para jogador novo e sempre no tutorial): o terreno só enfeita o mapa; as regras são as de
  sempre (impressão digital `39190b06`). Saves antigos abrem assim.
- **Com efeitos**: cada terreno dá 2 vantagens e 1 desvantagem (`TERRAIN_EFFECTS` em `src/core/terrain.js`):

| Terreno | Vantagens | Desvantagem |
|---|---|---|
| Campina | +20% ouro · +5% Obras | −2 defesa |
| Floresta | +10% Obras · +2 defesa | −20% ouro |
| Colinas | +10% Força · +2 defesa | −20% ouro |
| Montanha | +4 defesa · +20% ouro | −10% Ciência |
| Deserto | +10% Ciência · +20% ouro | −2 defesa |
| Pântano | +20% Ciência · atacar custa +20% | −20% ouro |
| Tundra | +15% Ciência · +2 defesa | −20% ouro |

  O ouro vale para o que a região rende; as % de Obras, Força e Ciência somam-se por região desse terreno que o
  império tem (Força: nos pontos de cada novo investimento militar). Defesa e custo de ataque do terreno só valem
  em regiões com dono (uma região livre custa o normal). A região inicial de cada império conta como Campina.
  A IA escolhe alvos pelo custo dividido pelo valor do terreno (ouro + afinidade do estilo: Construtor →
  Campina/Floresta, Científico → Deserto/Pântano/Tundra, Militar/Agressivo → Colinas). A partida guarda
  `state.terrainEffects=true` e as regiões iniciais em `state.terrain.starts`. Nos laboratórios,
  `runMatch`/`runFixedGame` aceitam `terrain: {type, seed, effects}`.

### Rodada de balanceamento (20/11/2026)

- **Posições iniciais** (mapa de 24 regiões, `START_ORDER_24` em `src/core/map.js`): Arvela, Zênite, Esmera, Torva,
  Musgo, Ombral. Pedral (centro, espremida por todos) saiu; 2 e 3 impérios ficam como antes. A posição aleatória e
  outros tamanhos de mapa seguem a regra de sempre (o mais afastado).
- **Mapa padrão**: Jaspe é Montanha e Rochedo é Colinas (antes o contrário), para as 3 Montanhas não ficarem todas do
  lado de Zênite.
- **Difícil**: rivais com +5% de receita com 2 ou mais rivais (+3% no 1×1). **Difícil e Lendário no Só visual com 2+
  rivais em jogo**: vão primeiro às regiões livres (atacando sempre) em vez da coligação contra o líder
  (`leaderTargetMode` em `src/ai/decide.js`); no 1×1 e com terrenos com efeito, a coligação continua.
- **Médio com terrenos com efeito**: rivais +3% de ouro (1,06 com 2+ rivais, 1,03 no 1×1; `effectsIncome` em
  `DIFFICULTIES.medio`). Fica gravado na partida (`state.aiIncomeEffects`): saves já em curso não mudam.

### Rodada 2 de balanceamento (20/11/2026)

- **Reflexo de defesa** (`defenseReflexOn`/`applyDefenseReflex` em `src/ai/decide.js`): o rival que faz fronteira
  com o jogador humano, quando o exército (Força) do jogador é maior que o dele, ganha **+15 pontos de Militar**
  nessa era, tirados de Obras e Ciência na proporção de cada uma (nunca abaixo de 0). Cada estilo mantém a sua
  prioridade principal (o Científico, por exemplo, fica com 20/20/60 → 35/16/49). Não dispara em partidas só de IAs.
- **Científico decide atacar já com o desconto da Ciência** (`attackNeed`); os outros estilos continuam a decidir
  pelo custo cheio (e todos pagam o custo com desconto).
- O ouro das dificuldades não mudou: Difícil e Lendário ficam um pouco mais duros (aceito pelo usuário).
- Não há nada novo no save: partidas em curso passam a usar a IA nova a partir da era seguinte.

### Rodada 4 de balanceamento (20/11/2026) — "só Ataque"

Atacar todas as eras ganhava demais com 2 ou 3 rivais. Mudou, nos dois modos de terreno:

- **Saque limitado a 20%** (`pillageMaxShare` em `DEFAULTS.military`): cada conquista leva no máximo 20% das Obras
  ativas e da Ciência do derrotado (antes min(50%, 3/regiões)); o espólio em ouro não mudou.
- **Força guardada defende** (`defensePerReserveForce`): cada ponto de Força que o dono **não** usou em ordens de
  ataque soma 1 à defesa das suas regiões, repartido como a defesa das Obras (÷ raiz do número de regiões). A Força
  reservada em ordens não conta; durante a resolução vale a Força livre de antes de devolver as reservas
  (`resolveOrders`). Entra no custo de ataque que o jogador vê, no `attackNeed` e, por isso, na decisão das IAs.
  A folha da região mostra "Força guardada +X" (`defenseParts` em `src/core/military.js`).
- **Ouro dos rivais com 2+ rivais** (para a escada de dificuldade continuar em ordem): Médio 1,03 → 1,00 (com
  terrenos com efeito 1,06 → 1,03) e Difícil 1,05 → 1,03. O 1×1 e o Lendário não mudaram.
- **Sorteio novo a cada partida**: `newGame()` sorteia `state.rngSeed` (guardado no save; saves antigos mantêm o
  seu). O tutorial (`newGame({fixedSeed:true})`), os laboratórios, os testes de regressão e as impressões digitais
  continuam com a semente fixa.
- Saves em curso: abrem com as regras novas (saque e Força guardada) a partir da era seguinte, mas mantêm o ouro dos
  rivais e a semente com que começaram (estão gravados no save).

## Domínio com escolha e duração "Sem limite" (21/11/2026)

- **Domínio com escolha**: quando **você** chega a 70% das regiões (17 de 24) antes da última era, a partida pára e
  aparece **"Você domina o mapa!"** com **Vencer agora** (o fim de antes) e **Continuar até a era N** ("Continuando,
  você ainda vence por domínio no fim se mantiver 70%"). Continuando, a partida segue: no limite de eras, com 70% ou
  mais você vence por domínio; senão, decidem os pontos (eliminação e supremacia continuam a valer pelo caminho).
  A pergunta **só volta** se você cair abaixo de 70% e subir de novo. Se outra condição decide a mesma era (por
  exemplo, a supremacia), o domínio conta junto, como antes. **Rival a 70% vence na hora.**
- A janela é uma folha "Atlas" (`role="dialog"`, foco em "Vencer agora", Tab preso, botões de 48 px ou mais).
  **Esc / Voltar = "Vencer agora"**: é a opção segura (garante a vitória que você já tem; continuar arrisca e pede um
  toque de propósito).
- Motor: `src/core/endgame.js` (`state.dominion`, `dominionAsking`, `resolveDominion`); sessão: `chooseDominion` em
  `src/app/session.js` (a era seguinte só abre depois da escolha). A pergunta fica no save: recarregar a meio volta
  a mostrá-la ao tocar em "Continuar". **Partidas só de IAs, laboratórios e saves antigos** não têm `state.dominion`
  e encerram na hora como antes (impressões digitais iguais: **39190b06** / **5c97e2c2**).
- **"Sem limite"** substitui "50 · longa" em Nova partida → Personalizar → Duração (texto: "Termina por domínio,
  eliminação ou supremacia"). Teto de segurança de **100 eras**, decidido por pontos (dito nas regras completas e no
  Placar). A supremacia conta a partir da **era 15** (a mesma era de uma partida padrão de 30), não de metade do teto.
  No Sem limite o seu domínio **vence na hora** (não há fim para onde continuar). Gravado na partida
  (`state.unlimited`); saves antigos de 50 eras continuam de 50 (a opção "Outra", 10–150, continua).
- Medalhas: nada muda. Relâmpago vale a era em que a vitória acontece (vencer agora na era 12: sim; continuar e
  vencer por domínio na era 30: não; numa partida de 15 eras, vencer no fim: sim).

## Tamanho do mapa (22/11/2026)

Nova partida → Personalizar → **Mapa: Original, 2×, 3×, 4×** (área do mapa original). Campo de configuração
**`config.map.mapSize`** (1–4, padrão 1); a partida grava `state.mapSize` (só quando é maior que 1). **Original =
o jogo de sempre, byte a byte** (impressões digitais **39190b06** / **5c97e2c2**); saves antigos abrem como Original.

| Tamanho | Grade | Regiões | Fator k (regiões/24) | Domínio (70%) | Teto do Sem limite | Rivais recomendados |
| --- | --- | --- | --- | --- | --- | --- |
| Original | 6×4 | 24 | 1 | 17 | 100 | 1+ |
| 2× | 8×6 | 48 | 2 | 34 | 125 | 2+ |
| 3× | 10×7 | 70 | 2,92 | 49 | 150 | 2+ |
| 4× | 12×8 | 96 | 4 | 68 | 175 | 3+ |

- Mesma vizinhança (até 4 vizinhas, sem diagonais). Nomes: os 24 de sempre + 72 novos, sem repetir
  (`REGION_NAMES_ALL`). Terrenos: o mapa padrão repete o 6×4 em mosaico; o sorteado escala as quantidades.
- **Regras escaladas** (só nos tamanhos 2–4): custo administrativo ÷ k; territórios ÷ k na pontuação e no ICE
  (`dims.territories`; a contagem real não muda); passo das **ordens extra na mesma era ÷ k no 1×1 e ÷ √k com 2+
  rivais** (`orderStep`, `orderCostMultiplier(cfg, n, state)`); teto do Sem limite **100 + 25 por tamanho acima**
  (`unlimitedMaxEras(mapSize)`); **posições iniciais escolhidas com 4–6 impérios** (`START_ORDERS_BIG`, perto da
  borda). A meta de domínio (70%) e a trava da supremacia (≤ 25% de regiões livres) já são proporções.
- **Rivais recomendados** (`recommendedRivals(mapSize)`): só um aviso na tela; o jogador escolhe.
- Laboratórios: o parâmetro "Tamanho do mapa" (Mapa e simulação) vale para o jogo e os laboratórios; "Número de
  territórios" só vale no tamanho 1. O tutorial usa sempre o Original e devolve o tamanho escolhido.
- Medido (Médio, Sem limite, partidas só de IAs; detalhes em `docs/decisoes.md`): no 1×1 dos mapas maiores o
  Equilibrado vencia 86–90% (faixa entre estilos 64–74 pontos; Original 46); agora 46–66% (faixa 32–54). Com 4–6
  impérios, a diferença entre a melhor e a pior posição inicial caiu de 26–45 para 10–23 pontos.

## Grande Descoberta e Ciência nos mapas maiores (22/11/2026)

- **Grande Descoberta** (nova vitória por Ciência): **sempre ativa nos mapas 2×–4×**; no Original fica **desligada**
  (opção `config.endgame.greatDiscovery`, só nos laboratórios), para o jogo de sempre não mudar (impressões digitais
  **39190b06** / **5c97e2c2**). Vence, no fim de uma era, quem tiver **pontos de Ciência ≥ meta** e **regiões ≥
  mínimo**. Pontos de Ciência = ouro que o próprio império investiu em Ciência × 0,2 (o saqueado não conta).
  Meta = 6000 × k e mínimo = ⌈5 × k⌉ (k = regiões/24): 2× 12.000 / 10 regiões, 3× 17.500 / 15, 4× 24.000 / 20.
  Gravada na partida (`state.greatDiscovery = {goal, minRegions, perGold}`); saves sem o campo não têm a regra.
- **Reação das IAs**: quando um rival passa de 50% da meta e tem mais pontos, a IA põe +20 no Militar e ataca-o
  primeiro se faz fronteira com ele; uma IA perto da meta com menos regiões que o mínimo também reforça o Militar.
- **Saque de Ciência** nos mapas maiores ÷ k^0,25 (÷1,19 no 2×, ÷1,41 no 4×); as Obras saqueadas não mudam.
- Motor para a interface (`src/core/endgame.js`): `greatDiscoveryActive(state)`, `greatDiscoveryGoal(state)`,
  `greatDiscoveryMinRegions(state)`, `greatDiscoveryProgress(state)` (por império: pontos, meta, fração, regiões,
  mínimo, se já cumpre), `discoveryPoints(state, civ)`; motivo de vitória `"discovery"` (`END_REASON_NAMES`).
- Medido (partidas só de IAs, Médio, Sem limite, 9 cenários 2×–4× com 1/3/5 rivais): Científico 0–14% com 3–5 rivais
  → 15–40%; partidas mais curtas (a mais longa: 85 → 60 eras); Grande Descoberta em 8–13% dos finais no 1×1 e
  41–61% com 3–5 rivais. Detalhes em `docs/decisoes.md`.

## Maravilha da Humanidade (22/11/2026)

- Nova vitória **por Obras**, só nos mapas 2×–4× (no Original fica **desligada**: opção `config.endgame.wonder`, só nos
  laboratórios; impressões digitais iguais). Vence, no fim de uma era, quem tiver **pontos de Maravilha ≥ meta** e
  **regiões ≥ mínimo**. Pontos = ouro que o próprio império investiu em Obras **só nas eras em que Obras foi a maior
  fatia do seu investimento** (maior que Força e que Ciência; empate não conta) × 0,2; o saque não conta.
  Meta = 3000 × k, mínimo = ⌈4 × k⌉ (k = regiões/24): 2× 6.000 / 8, 3× 8.750 / 12, 4× 12.000 / 16.
  Gravada na partida (`state.wonder = {goal, minRegions, perGold}`; pontos em `civ.wonderInvested`).
- Reação das IAs igual à da Grande Descoberta (rival acima de 50% da meta com mais pontos → +20 Militar e ataque a
  ele primeiro; a Grande Descoberta tem prioridade).
- Motor para a interface (`src/core/endgame.js`): `wonderActive`, `wonderGoal`, `wonderMinRegions`, `wonderProgress`,
  `wonderPoints`; motivo `"wonder"` ("Maravilha da Humanidade").
- Medido (só IAs, Médio, Sem limite, 2×–4×): Construtor 8–14% → 14–22% com 3–5 rivais e 14–28% → 26–35% no 1×1; faixa
  entre estilos menor em 7 de 9 cenários. **A Força militar não foi reduzida**: as três formas testadas faziam o
  Científico disparar (até 90–96% no 1×1). Detalhes em `docs/decisoes.md`.

## Tipos de vitória escolhidos pelo jogador (23/11/2026)

- Antes de começar, o jogador escolhe quais vitórias valem: **`config.endgame.victories = {dominion, supremacy,
  discovery, wonder}`** (padrão: tudo ligado = o jogo de sempre; a Grande Descoberta e a Maravilha só existem nos mapas
  2×–4×). **Eliminação** (último império) e **pontos no fim** (limite de eras ou teto do Sem limite) ficam sempre
  ligados, para toda partida terminar. A partida grava `state.victories` só quando algo foi desligado (impressões
  digitais e saves antigos iguais). Desligada, a vitória nunca acontece: sem domínio não há a pergunta "Você domina o
  mapa!"; Grande Descoberta/Maravilha desligadas nem são criadas (as IAs não reagem). O modo Conquista
  (`supremacyEnabled: false`) continua a valer. O tutorial usa o padrão e devolve a escolha.
- Motor para a interface (`src/core/endgame.js`): `victoryTypes(mapSize)` (id, nome, se é desligável, se existe no
  tamanho), `activeVictories(state, cfg)`, `victoriesOf(state)`; nos laboratórios, 4 interruptores em "Fim de partida".
- Medido (só IAs, Médio, Sem limite, tudo desligado): termina sempre por eliminação, nunca no teto; Original 37 eras
  em média no 1×1 (mais longa 77) e 43 com 3 rivais (82); 4× 45 no 1×1 (68) e 56 com 3 rivais (101; teto 175).

## Desafios e medalhas

12 medalhas **só de honra** (não mudam regras, números nem IAs; as impressões digitais não mudam). Os critérios
leem só o estado da partida (`src/app/medals.js`, sem tela); a arte, os avisos e a tela ficam em `src/ui/medals.js`.

| Medalha | Como conquistar |
|---|---|
| Primeiros passos | Terminar o tutorial até o último passo (pular não conta). Única medalha do tutorial. |
| Primeira coroa | Vencer uma partida. |
| Muralha | Repelir 3 ataques de rivais às suas regiões na mesma partida. |
| Construtor | Vencer tendo investido mais em Obras do que em Militar e em Ciência (total da partida). |
| Sábio | Vencer tendo investido mais em Ciência do que em Militar e em Obras. |
| Diplomata | Vencer sem tomar nenhuma região de um rival (só regiões livres). |
| Relâmpago | Vencer por domínio do mapa ou eliminação até a era 18. |
| Hegemonia | Vencer por supremacia. |
| Contra a maré | Vencer no Difícil ou no Lendário com 3 rivais ou mais. |
| Explorador | Vencer num mapa sorteado. |
| Terra natal | Vencer com terrenos com efeito. |
| Sobrevivente | Ter 5 regiões, cair para 2 ou menos e voltar a ter 5. |

- **Onde aparecem**: "Nova medalha" no resumo da era (Muralha e Sobrevivente podem sair a meio da partida; se a era
  foi tranquila, o resumo abre na mesma; com o resumo desligado, aviso curto no topo); faixa compacta na tela de
  resultado (as medalhas da partida, ou o "Próximo desafio" quando não houve nenhuma) que abre a tela **Medalhas**;
  tela Medalhas (botão na tela inicial e no menu ☰) com as conquistadas e as que faltam, sempre com o critério à vista.
  Animação curta da medalha, desligada com "reduzir movimento".
- **Uma vez só**: cada medalha é anunciada como nova só na primeira vez no aparelho; numa partida seguinte que cumpra
  o critério ela aparece na lista da partida como "de novo".
- **Gravação**: chave própria por versão (`imperios-jogador-medalhas` / `imperios-dev-medalhas`) pelo
  `src/platform/storage.js`; dados danificados são ignorados (começa do zero). O registo da partida (defesas que
  seguraram e medalhas desta partida) vai no save, em `state.ui.medals` (o motor não o lê).
- **Sem medalhas**: a partida do tutorial (só "Primeiros passos"), partidas com a dificuldade "Configurações" e
  partidas avançadas ou reconfiguradas pelos laboratórios (`state.ui.labs`). As medalhas contam só eras concluídas
  pelo botão "Concluir era" (Muralha) e o fim da partida.

## Organização do código

```
index.html            versão do jogador (gerada a partir do dev.html)
dev.html              versão de desenvolvimento (jogo + laboratórios)
styles/               base.css (comum), game.css (jogo), screens.css (início, Nova partida, Como jogar), labs.css (só laboratórios)
assets/fonts/         Marcellus SC (nome IMPÉRIOS e títulos) e a licença OFL.txt
src/
  core/               regras do jogo: configuração, mapa, terrenos, economia, militar, eras, fim de partida (sem tela)
  ai/                 decisões e perfis das IAs (sem tela)
  app/                sessão (partida atual, dificuldade, rivais), gravação do save, ganchos, depuração
  platform/           armazenamento (localStorage hoje; @capacitor/preferences no app) e ficheiros
  ui/                 telas do jogador: tela inicial, tela da era, mapa, gaveta, folhas, tutorial…
  labs/               laboratórios (só no dev.html), incluindo os 155 testes internos
  main-player.js      entrada do index.html
  main-dev.js         entrada do dev.html
tools/                build-player-html.js (gera o index.html) e serve.js (servidor local do npm start)
tests/                testes automáticos
```

Regras que os testes conferem: as regras (`src/core`) e as IAs (`src/ai`) não usam a tela nem importam o resto;
só `src/platform/storage.js` usa o `localStorage`; nenhuma função é substituída "em cadeia" (usam-se ganchos,
`src/app/hooks.js`); o jogador não carrega nada de `src/labs`.

## Testes

[![Testes](https://github.com/DrMeeoorr/Era_Empires/actions/workflows/testes.yml/badge.svg)](https://github.com/DrMeeoorr/Era_Empires/actions/workflows/testes.yml)

**Execução automática:** o GitHub Actions (`.github/workflows/testes.yml`) roda `npm test` em cada push e pull request, em qualquer branch; o selo acima fica verde quando todos os testes passam. Se falhar, as capturas de `tests/artifacts/` ficam disponíveis para download na página da execução.

O jogo tem uma suíte de testes automáticos na pasta `tests/`. Ela abre o `index.html` e o `dev.html` num
navegador invisível (Chromium, via [Playwright](https://playwright.dev)) e verifica se nada quebrou. Os testes
internos das regras também correm direto no Node, sem navegador.

**Como rodar**

1. Tenha o Node.js 20 ou mais recente.
2. Se o Playwright ainda não estiver instalado no computador:
   `npm i -D playwright` e depois `npx playwright install chromium` (só na primeira vez).
3. Na pasta do projeto, rode:

```
npm test
```

Leva cerca de 30 segundos. No fim aparece quantos testes passaram (`# pass`), falharam (`# fail`)
e quantos são bugs conhecidos ainda por corrigir (`# todo`). Se algum falhar, `npm test` termina com erro.

Para uma verificação rápida só das regras: `npm run test:node` (uns 2 segundos, sem navegador) ou
`npm run test:rapido` (inclui as regras no navegador e a impressão digital).

**O que é testado**

| Ficheiro | O que verifica |
| --- | --- |
| `tests/internal.test.js` | Os 155 testes internos do jogo (`runTests()`, aba "Testes funcionais" do `dev.html`). |
| `tests/internal-node.test.js` | Os mesmos 155 testes internos, mas no Node, sem navegador. |
| `tests/structure.test.js` | Organização do código: regras sem tela, `localStorage` só no `storage`, sem funções substituídas em cadeia, jogador sem laboratórios, `index.html` igual ao gerado a partir do `dev.html`. |
| `tests/rules.test.js` | Regras extra: mapa, economia, ataques, fim de partida, configuração e gravação. |
| `tests/regression.test.js` | Partidas simuladas com semente fixa têm de dar sempre o mesmo resultado. |
| `tests/fingerprint.test.js` | "Impressão digital" de 27 partidas/simulações com `SEED` fixo: tem de continuar `39190b06` (rodada 4 de balanceamento, 20/11/2026: saque até 20% e Força guardada que defende; antes `8ba37eca`, `a911f8cd`, `e82cdda4`, e o jogo original era `5917a5c2`). Mede o jogo com os terrenos só visuais (padrão). Para ver o código e os subcódigos: `npm run fingerprint`. |
| `tests/fingerprint-effects.test.js` | Segunda impressão digital: 37 partidas só de IAs com os **terrenos com efeitos** (mapa padrão e sorteado, 2/4/6 impérios, ritmo normal e rápido): tem de continuar `5c97e2c2` (rodada 4 de balanceamento, 20/11/2026: saque até 20% e Força guardada; antes `4010a086`, `bda662ed` e `75da3210`). Muda se mudar a tabela dos terrenos ou a escolha de alvos da IA. `npm run fingerprint` mostra as duas. |
| `tests/mobile.test.js` | Celulares Pixel 7, Galaxy S9+ e 360×640: sem erros, sem rolagem horizontal, botões visíveis e clicáveis. |
| `tests/screens.test.js` | Telas fora da partida (início "Aurora", Nova partida + Personalizar, Como jogar, convite do tutorial) nos 3 celulares, também com a fonte larga: início sem rolar, sem rolagem horizontal nem textos cortados, alvos ≥ 48 px, Personalizar com todas as opções, "Continuar · Era N" com partida salva, fonte Marcellus SC local. |
| `tests/era-screen.test.js` | Tela da era sem rolagem vertical (Pixel 7, Galaxy S9+, 360×640; também com a fonte larga "DejaVu Sans"), sem textos cortados; folha de ataque (abre, fecha com toque fora/Esc/voltar, atacar, cancelar ordem, "Investir em Militar"); menu ☰ com Reiniciar confirmado; planos, Resto, Zerar e valor exato. |
| `tests/game-flow.test.js` | Partida curta completa até à tela de resultado, salvar/recarregar, a "Posição inicial aleatória" (gravada no aparelho e ignorada pelo tutorial) e o tutorial do início ao fim. |
| `tests/security.test.js` | Um save com HTML no nome de uma IA, na cor ou no registo de eventos não pode executar código. |
| `tests/save.test.js` | Save danificado não trava o jogo (vai para `…-corrompido` e começa partida nova com aviso); falha ao salvar mostra aviso ao jogador. |
| `tests/difficulty.test.js` | Valores de uma dificuldade não "vazam" para outra nem para "Configurações"; o tutorial não grava as suas escolhas (Fácil, 1 IA, 30 eras) nas do jogador. |
| `tests/player-version.test.js` | No `index.html` não aparece (nem é baixado) nada de laboratórios/Exportar/"Versão completa"; no `dev.html` aparece tudo; `index.html?dev=1` abre o `dev.html`; a partida da chave antiga passa para a do jogador e as duas versões não mexem no save uma da outra. |
| `tests/reinforced.test.js` | Versões reforçadas de testes internos fracos (adjacência e resultado dos ataques, botão Reiniciar, Cancelar no avanço rápido, desempenho estável, dificuldades com `aiIncomeMultiplier1v1`). Cinco delas já substituem os internos fracos em `src/labs/tests-def.js`; ver `tests/README.md`. |
| `tests/ptbr.test.js` | Textos do jogador em português do Brasil: telas principais, relatório da era, resultado e tutorial sem palavras de pt-PT ("registo", "Toque num", "resolvem-se"…) nem os nomes antigos ("u.", "Poder militar", "Infraestrutura", "Tecnologia"). |
| `tests/victory-types.test.js` | Tipos de vitória (Node): padrão = jogo de sempre (sem campo no estado), configurações antigas/parciais completadas e inválidas recusadas, lista e vitórias ativas, domínio/supremacia/Grande Descoberta/Maravilha desligados nunca vencem (e as IAs não reagem), tudo desligado em Sem limite termina por eliminação ou pontos, save/load e saves antigos, tutorial no padrão e interruptores dos laboratórios. |
| `tests/wonder.test.js` | Maravilha da Humanidade (Node): ativa só nos mapas 2×–4× (no Original só ligada), meta e mínimo por tamanho, pontos só nas eras com Obras como maior fatia (empate não conta), saque não conta, mínimo de regiões, motivos somados com a Grande Descoberta e empate entre impérios, reação das IAs, save/load (e saves antigos sem o campo) e partidas só de IAs com vitórias pela Maravilha sem dominar. |
| `tests/great-discovery.test.js` | Grande Descoberta (Node): ativa só nos mapas 2×–4× (no Original só ligada), meta e mínimo por tamanho, vitória com pontos próprios e mínimo de regiões (saque não conta), reação das IAs (+Militar e alvo), saque de Ciência ÷ k^0,25, save/load e partidas só de IAs que terminam bem antes do teto. |
| `tests/map-size.test.js` | Tamanho do mapa (Node, sem navegador): grades 6×4/8×6/10×7/12×8, Original idêntico, vizinhança simétrica e ligada, posições (escolhidas com 4–6 impérios, perto da borda), terrenos padrão em mosaico e sorteado válido, 96 nomes sem repetir, regras escaladas (custo administrativo, territórios na pontuação, passo das ordens extra), teto do Sem limite por tamanho, rivais recomendados, save/load (e dados inválidos), tutorial no Original, laboratórios e partidas sem limite até o fim nos 4 tamanhos. |
| `tests/terrain.test.js` | Terrenos do mapa (só visuais): tabela do mapa padrão, sorteio determinístico pela semente e com as regras (milhares de sementes, 1–6 impérios), save/recarregar, save antigo = mapa padrão, opção "Mapa" em Personalizar, tutorial sempre no padrão, folha "ⓘ Terrenos" e Como jogar, fronteira + bandeira do dono, espadas nos alvos (sem tracejado), região escolhida com o resto escurecido, "⚔ ordem", nomes legíveis nos 3 celulares (também com a fonte larga). |
| `tests/terrain-effects.test.js` | Terrenos com efeitos: tabela final, desligado idêntico (também com terrenos variados), um teste por efeito (ouro, defesa, custo de ataque, % de Obras/Força/Ciência), proteção só para quem ocupa, região inicial como Campina, IA prefere o terreno do seu estilo, laboratórios com `terrain`, opção "Terrenos" em Personalizar e resumos, save (ligado sobrevive a recarregar; save antigo = Só visual), tutorial sempre Só visual, folha da região (etiquetas + / + / − e custo com o terreno), folha ⓘ Terrenos e Como jogar ligados e desligados. |
| `tests/acabamento.test.js` | Acabamento visual (21/11/2026), nos 3 celulares e com a fonte larga: etiquetas + / − dos terrenos com efeito sem quebrar nem cortar (ⓘ Terrenos, folha da região, Como jogar; contraste AA, sinal no texto), lista só visual em 2 colunas; o "?" da partida abre o Como jogar novo, que fecha com ✕, Esc, Voltar do Android e Entendi e devolve o foco; janelas no estilo novo (Reiniciar, Nova partida, tutorial, ouro parado, save danificado, aviso de falha ao salvar, menu ☰) com role="dialog", nome, descrição, foco preso, alvos ≥ 48 px e Esc que cancela. |
| `tests/balance-round.test.js` | Rodada de balanceamento de 20/11/2026: ordem das posições iniciais (Pedral nunca; 2–3 impérios e outros mapas como antes), Difícil/Lendário com 2+ rivais no Só visual vão às regiões livres e no 1×1/com efeitos atacam o líder, receitas (desde a rodada 4: Difícil 1,03; Médio 1,00 e com efeitos 1,03 só com o valor gravado na partida; o carimbo de saves antigos 1,06/1,03 continua a valer; valores estranhos ignorados), mapa padrão com Montanhas dos dois lados e, pela interface, Médio com efeitos no save. |
| `tests/balance-round-2.test.js` | Rodada 2 de balanceamento de 20/11/2026: reflexo de defesa (só com fronteira com o jogador humano e o exército dele maior; nunca em partidas só de IAs; +15 p.p. de Militar tirados de Obras/Ciência na proporção; cada estilo mantém a prioridade principal), Científico ataca já com o desconto da Ciência e os outros não, e em partidas contra o jogador o Científico continua a gastar ≥50% em Ciência e mais que todos. |
| `tests/balance-round-4.test.js` | Rodada 4 de balanceamento (20/11/2026): saque ≤ 20% (também em partidas inteiras), Força guardada na defesa (÷ raiz das regiões, na folha e no custo), Força reservada em ordens não defende e a resolução usa a Força livre de antes das devoluções, a IA não ataca quem guarda muita Força, semente nova a cada partida (tutorial e laboratórios fixos; save e recarregar mantêm a semente) e os textos do Como jogar. |
| `tests/dominio.test.js` | Domínio com escolha e Sem limite (21/11/2026): a pergunta só para o jogador e uma vez por subida a 70%, "Vencer agora" igual ao fim de antes, "Continuar" vence por domínio no limite com 70% ou por pontos sem, rival a 70% e partidas só de IAs encerram na hora, Sem limite (100 eras, supremacia a partir da era 15, teto por pontos), save e recarregar a meio da pergunta, saves antigos de 50 eras, medalhas; na interface (Pixel 7): diálogo acessível (foco, Tab, 48 px, Esc = Vencer agora), resultado "Vitória por domínio" no fim e a opção "Sem limite" em Personalizar. |
| `tests/medals.test.js` | Desafios e medalhas (20/11/2026): cada critério com estados montados, Muralha só com defesas de regiões suas, "nova" uma vez só, grava e relê, dados danificados (e armazenamento bloqueado) não quebram, tutorial só dá "Primeiros passos", laboratórios e "Configurações" não dão medalhas, `runTests` no dev.html, e a tela Medalhas e a faixa do resultado nos 3 celulares (também com DejaVu Sans): diálogo, foco, Esc, 48 px, sem cortes nem rolagem lateral. |
| `tests/known-bugs.test.js` | Bugs conhecidos (marcados `BUG:` / `# todo`): descrevem o comportamento certo e não quebram o `npm test`. Hoje não há nenhum em aberto; ficam lá os testes do balão do tutorial nos 3 celulares (bug corrigido). |

**Se o teste de regressão falhar**

Quer dizer que uma mudança alterou o resultado de partidas com semente fixa. Se a mudança de regras
foi **intencional**, grave o novo resultado com `npm run test:update-snapshots` e faça commit do ficheiro
`tests/snapshots/regression.json`. Se **não** foi intencional, é um bug.

As capturas de tela tiradas durante os testes ficam em `tests/artifacts/` (não vão para o git).
