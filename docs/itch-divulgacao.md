# Plano de divulgação do jogo no itch.io

Plano do agente `itch-publicador`. Proposto em 03/12/2026 e **atualizado com as decisões aprovadas pelo usuário em
03/12/2026** (ver `docs/decisoes.md`, seção "03/12/2026 — Publicação no itch.io"). **Nada foi publicado, nenhuma conta
foi criada e nenhum zip foi gerado ainda.**

Convenções deste documento:

- **D** = dia em que a página fica pública no itch.io. D-14 = duas semanas antes; D+7 = uma semana depois.
- **G** = dia do lançamento na Google Play. Decidido: o itch.io vem **2 a 4 semanas antes**, ou seja, G fica entre
  **D+14 e D+28**. Nesse intervalo o itch.io funciona como **teste aberto**.
- **"conferir"** = fato do itch.io (ou do Reddit) que precisa ser confirmado na documentação ou na página atual antes de
  usar. Não há números inventados sobre o itch.io aqui.
- **Marcadores que ainda faltam preencher** (não publicar com eles):
  - **[NOME DO JOGO]** — nome do jogo e título da página: **PENDENTE** (o nome ainda está sendo decidido).
  - **[endereço]** — endereço da página no itch (`<perfil>.itch.io/[endereço]`): **PENDENTE**, depende do nome.
  - **[duração medida — aguardando cronometragem do qa-testes]** — tempo de uma partida, a medir em partidas reais no
    celular.
  - **[frase do tradutor — it/de/fr]** — frases curtas em italiano, alemão e francês, a escrever pelo agente `tradutor`.
- Toda ação externa (deixar a página pública, postar devlog, postar no fórum do itch, inscrever em jam, postar no
  Reddit) **só acontece com aprovação explícita do usuário**.
- **Quem envia:** o **usuário**, pelo site do itch.io, com a conta dele. O agente entrega prontos o zip, os textos e as
  imagens. Sem butler e sem chave de API por enquanto (ver nota no fim da seção 2).

---

## 1. Posicionamento

### Frase de venda

- **pt-BR:** "Uma guerra de impérios inteira na palma da mão, em [duração medida — aguardando cronometragem do
  qa-testes]: divida o ouro, ataque e vença, uma era de cada vez."
- **Inglês:** "A whole war of empires in your pocket, in [duração medida — aguardando cronometragem do qa-testes]:
  split your gold, attack, and win — one era at a time."

("Uma era de cada vez" / "One era at a time" já é o lema da tela inicial.) Decidido: **não anunciar duração estimada**.
O qa-testes / mobile-ux cronometram 3–5 partidas reais no celular (mapa Original, 1 rival, 15 e 30 eras) e só então o
número medido entra no lugar do marcador, em todos os textos deste documento.

### Público-alvo

1. **Quem gosta de Civilization / 4X, mas não tem 4 horas.** Quer a sensação de "mais uma era" numa pausa, no
   ônibus, no celular.
2. **Jogadores de jogos de navegador e de estratégia por turnos leve** (quem procura "turn-based", "strategy",
   "short" no itch.io).
3. **Jogadores que não falam inglês** — o jogo está completo em 6 idiomas, o que é raro em jogos pequenos.
4. **Quem gosta de desafios e medalhas** — quer voltar para vencer no Lendário ou pegar as 12 medalhas.

Não é para: quem procura batalhas em tempo real, gráficos 3D, multijogador ou campanhas longas com história.

### Diferenciais reais (só o que existe no jogo)

- **Partidas curtas e completas.** Duração 15 eras (curta), 30 (média, padrão), "Sem limite" (até alguém vencer) ou
  outro número de 10 a 150. Ritmo Normal ou Rápido.
- **Regras simples, decisões difíceis.** A cada era, 3 passos: dividir o ouro entre **Militar** (Força), **Obras** e
  **Ciência**; dar ordens de ataque; encerrar a era. Todas as ordens se resolvem juntas. Cada investimento rende em
  outro prazo: a Força serve já na era seguinte, as Obras crescem e acabam, a Ciência demora 2 eras mas rende para
  sempre e barateia os ataques.
- **Feito para o celular, em retrato**, com botões grandes; também funciona no computador.
- **6 idiomas**: português do Brasil, inglês, português de Portugal, italiano, alemão e francês; troca a qualquer
  momento, até no meio da partida, sem perder nada.
- **Tutorial guiado** de cerca de 2 minutos (5 passos) e tela "Como jogar".
- **5 dificuldades**: Muito fácil, Fácil, Médio, Difícil e Lendário (rivais estrategas com +12% de receita).
- **1 a 3 rivais**, cada um com nome de cor e um estilo de jogo: Equilibrado, Militar, Agressivo, Construtor,
  Científico ou Adaptativo (ou aleatório).
- **6 formas de vencer**: Domínio (70% do mapa — e você escolhe "Vencer agora" ou continuar), Eliminação, Supremacia,
  Pontos, e nos mapas maiores **Grande Descoberta** (Ciência) e **Maravilha da Humanidade** (Obras). O jogador pode
  desligar Domínio, Supremacia, Grande Descoberta e Maravilha em "Como vencer".
- **Mapas**: padrão (sempre igual) ou sorteado (novo a cada partida); **4 tamanhos** (Original com 24 regiões, 2×, 3×,
  4× com 96 regiões).
- **7 terrenos** com arte própria (Campina, Floresta, Colinas, Montanha, Deserto, Pântano, Tundra): "Só visual" ou
  "Com efeitos" (cada terreno dá 2 vantagens e 1 desvantagem).
- **12 medalhas / desafios** (Primeira coroa, Relâmpago, Diplomata, Contra a maré, Sobrevivente…).
- **Partida salva sozinha** no navegador; dá para fechar e continuar depois ("Continuar · Era N").
- **Sem anúncios, sem cadastro, sem rastreamento**: o jogo não faz nenhuma chamada a serviços externos (as fontes
  vêm dentro do jogo).
- **Batalhas sorteadas a cada partida** e IAs balanceadas com dezenas de milhares de partidas simuladas (dá para dizer
  "IA testada em milhares de partidas", sem citar números exatos na página).

O que **não** dizer: "funciona offline" (o jogo não é instalável/PWA; só confirmar se isso mudar), "multijogador",
"campanha", "história".

---

## 2. Preparação da página

### Nome e endereço — PENDENTE

- **Título da página:** **[NOME DO JOGO]** — pendente; o nome do jogo ainda está sendo decidido (retomar antes do
  lançamento). Quando decidido, trocar o marcador em todos os textos deste documento.
- **Endereço:** `<perfil>.itch.io/[endereço]` — pendente; depende do nome. Conferir se o itch aceita/normaliza acentos
  no endereço (preferir sem acento).
- **Subtítulo curto** (campo "short description / tagline" — conferir o limite de caracteres):
  - en: "Split your gold, attack, win. A pocket-sized 4X in [duração medida — aguardando cronometragem do qa-testes]."
  - pt-BR: "Divida o ouro, ataque, vença. Estratégia de bolso em [duração medida — aguardando cronometragem do
    qa-testes]."

### Texto longo — inglês (vai primeiro na página)

> **A whole war of empires in your pocket, in [duração medida — aguardando cronometragem do qa-testes].**
>
> [NOME DO JOGO] is a turn-based strategy game made for your phone. Each era you do three things:
>
> 1. **Split your gold** between Military, Works and Science.
> 2. **Give attack orders** on neighbouring regions.
> 3. **End the era** — everyone's orders are resolved at the same time.
>
> Easy to learn, hard to master: Might is ready next era, Works grow and run out, Science takes two eras but pays
> forever and makes your attacks cheaper. Every choice is a bet on the future.
>
> **Features**
> - Short, complete games: 15 eras, 30 eras, or unlimited until someone wins
> - Guided 2-minute tutorial
> - 5 difficulty levels, from Very easy to Legendary
> - 1 to 3 rivals, each with its own style (Military, Builder, Scientific, Aggressive…)
> - 6 ways to win: Domination, Elimination, Supremacy, Points, Great Discovery and Wonder of Humanity — and you
>   choose which ones are on
> - 4 map sizes, standard or random maps, 7 terrains (just for looks, or with real effects)
> - 12 medals to earn
> - Plays in portrait on your phone, and on desktop too
> - 6 languages: English, Português (Brasil), Português (Portugal), Italiano, Deutsch, Français
> - No ads, no sign-up. Your game is saved automatically in your browser.
>
> Free to play — pay what you want if you'd like to support the game.
>
> *Note: clearing your browser data erases your saved game and medals.*
>
> I'd love to hear from you: what was your best strategy? Which difficulty beat you? Leave a comment or a rating!
>
> Font: Marcellus SC, by Astigmatic — SIL Open Font License (included with the game).

### Texto longo — português (logo abaixo do inglês)

> **Uma guerra de impérios inteira na palma da mão, em [duração medida — aguardando cronometragem do qa-testes].**
>
> [NOME DO JOGO] é um jogo de estratégia por turnos feito para o celular. A cada era você faz três coisas:
>
> 1. **Divide o ouro** entre Militar, Obras e Ciência.
> 2. **Dá ordens de ataque** às regiões vizinhas.
> 3. **Encerra a era** — as ordens de todos se resolvem ao mesmo tempo.
>
> Fácil de aprender, difícil de dominar: a Força serve já na era seguinte, as Obras crescem e acabam, a Ciência
> demora duas eras mas rende para sempre e barateia os ataques. Cada escolha é uma aposta no futuro.
>
> **O que tem no jogo**
> - Partidas curtas e completas: 15 eras, 30 eras ou sem limite, até alguém vencer
> - Tutorial guiado de 2 minutos
> - 5 dificuldades, do Muito fácil ao Lendário
> - 1 a 3 rivais, cada um com seu estilo (Militar, Construtor, Científico, Agressivo…)
> - 6 formas de vencer: Domínio, Eliminação, Supremacia, Pontos, Grande Descoberta e Maravilha da Humanidade — e você
>   escolhe quais valem
> - 4 tamanhos de mapa, mapa padrão ou sorteado, 7 terrenos (só visual ou com efeitos de verdade)
> - 12 medalhas para conquistar
> - Joga em pé no celular, e também no computador
> - 6 idiomas: português (Brasil e Portugal), inglês, italiano, alemão e francês
> - Sem anúncios e sem cadastro. A partida fica salva sozinha no navegador.
>
> Grátis para jogar — se quiser apoiar o jogo, pague quanto quiser.
>
> *Atenção: limpar os dados do navegador apaga a partida salva e as medalhas.*
>
> Conte nos comentários ou deixe uma avaliação: qual foi a sua melhor estratégia? Qual dificuldade te venceu?
>
> Fonte: Marcellus SC, de Astigmatic — SIL Open Font License (incluída no jogo).

(Autor conferido em `assets/fonts/OFL.txt`: Brian J. Bonislawsky, Astigmatic.)

### Frases curtas em italiano, alemão e francês (no fim da página)

Decidido: além do texto completo em inglês e português, a página tem **uma frase curta** em cada um destes idiomas,
dizendo que o jogo está no idioma da pessoa. **Quem escreve é o agente `tradutor`** — o `itch-publicador` não inventa
essas frases.

| Idioma | Frase | Status |
|---|---|---|
| Italiano | [frase do tradutor — it] | aguardando o tradutor |
| Alemão | [frase do tradutor — de] | aguardando o tradutor |
| Francês | [frase do tradutor — fr] | aguardando o tradutor |

Pedido ao tradutor: uma frase por idioma, no tom da frase de venda, dizendo que o jogo é de estratégia por turnos
para o celular e está completo no idioma; usar o nome do jogo naquele idioma (hoje IMPERI no italiano, IMPERIEN no alemão,
EMPIRES no francês, conforme `docs/idiomas.md`), depois que [NOME DO JOGO] for decidido.

### Classificação e campos da página

| Campo | Valor |
|---|---|
| Tipo do projeto | HTML ("This file will be played in the browser") |
| Classificação | Games |
| Gênero | **Strategy** |
| Plataforma | HTML5 (navegador) |
| Idiomas | English, Portuguese (Brazil), Portuguese (Portugal), Italian, German, French — conferir como o itch lista pt-BR/pt-PT |
| Entrada | Touchscreen, Mouse |
| Duração média ("average session") | Escolher depois da cronometragem a opção que mais se aproxima da [duração medida — aguardando cronometragem do qa-testes] (conferir as opções atuais) |
| Multijogador | Não (single player) |
| Classificação de conteúdo | Sem violência gráfica (combate abstrato num mapa); conferir o questionário de conteúdo do itch |
| Preço | **Decidido:** "pague quanto quiser" ("No payments" não; "Donate"/"Pay what you want" com **mínimo 0**). Não pedir doação antes de jogar: conferir a opção que mostra o pedido só depois ou nunca. Conferir se o itch exige configurar pagamentos/dados fiscais para receber. |
| Comentários | **Ligados** (decidido) |
| Avaliações (ratings) | **Ligadas** (decidido) |
| Link do GitHub | **Não aparece** na página (decidido). O itch.io é o endereço principal para jogar. |
| Visibilidade | Rascunho → "Restricted" (só com link, para teste) → Público no dia D |

### Tags sugeridas

O itch limita o número de tags (conferir o limite atual). Em ordem de prioridade:

1. `strategy`
2. `turn-based`
3. `4x`
4. `civilization`
5. `singleplayer`
6. `mobile` (ou a tag equivalente; conferir se "Mobile friendly" já basta)
7. `short`
8. `html5`
9. `minimalist` (ou `abstract`) — escolher a que a página realmente parece
10. `multiple-languages` / `translated` (conferir o nome exato da tag no itch)

Reservas: `turn-based-strategy`, `war`, `simple`, `casual`, `browser`. Antes de decidir, conferir no itch quais
dessas tags têm mais jogos/buscas (a página de cada tag mostra o volume) e evitar tags vazias.

### Configuração do embed (celular primeiro)

- Arquivo HTML marcado como "played in the browser"; `index.html` na raiz do zip.
- **Mobile friendly: ligado**, orientação **retrato** (portrait).
- **Tamanho do quadro:** 360 × 640 (proporção 9:16) no computador; conferir se fica bom em 405 × 720 também.
- **Botão de tela cheia: ligado.**
- "Automatically start on page load": **desligado** (o jogador clica em "Run game"; mais leve para quem só olha).
  Conferir o comportamento no celular, onde o itch costuma abrir o jogo em tela cheia.
- Barras de rolagem: desligadas (o jogo já cabe em 360 × 640 sem rolar).
- Testar antes de D: Android (Chrome), iPhone (Safari), computador (Chrome/Firefox), com a página em "Restricted".
  Verificar: carrega sem erro, salva e continua depois de recarregar, troca de idioma, tela cheia.

### Imagens a produzir

Todas em retrato (exceto a capa), a partir da versão do jogador, sem nada de laboratório. Base: capturas que o
`mobile-ux` já fez em `docs/img/` (servem de referência, mas refazer com a versão final).

| # | Arquivo | Tamanho | O que mostra |
|---|---|---|---|
| 1 | Capa | 630 × 500 (mínimo 315 × 250 — conferir) | Cena "Aurora" (céu, sol, colinas com as bandeiras) + **[NOME DO JOGO]** na fonte Marcellus SC + lema curto. Legível em miniatura: pouco texto, contraste forte. Só pode ser feita depois que o nome for decidido. |
| 2 | Captura 1 — Mapa | 1080 × 1920 (ou 720 × 1280) | Meio de partida no mapa Original, com várias cores de impérios, terrenos visíveis, regiões marcadas com ⚔. Legenda: "Attack neighbouring regions". |
| 3 | Captura 2 — Dividir o ouro | idem | Folha "Dividir o ouro" com Militar / Obras / Ciência e os planos rápidos. Legenda: "Split your gold each era". |
| 4 | Captura 3 — Vitória | idem | Tela de resultado com vitória (ex.: "Vitória por domínio do mapa!") e faixa de medalha. |
| 5 | Captura 4 — Mapa grande | idem | Mapa 4× com terrenos com efeito, vários rivais (mostra profundidade). |
| 6 | Captura 5 — Idiomas / Medalhas | idem | Folha de idiomas aberta (6 nomes nativos) **ou** tela Medalhas N/12. |
| 7 | GIF curto | ~360 × 640, poucos segundos, em loop | Uma era inteira: dividir o ouro → tocar numa região ⚔ → "Encerrar era" → mapa muda de cor. Serve para a página, o devlog 1 e o Reddit. Conferir o limite de tamanho de imagem do itch e manter o GIF leve. |

Capturas em **inglês** na página principal; guardar também a versão pt-BR para os devlogs.
Tema da página (cores): usar a paleta do jogo (azul-noite de fundo, dourado nos destaques), conferir o editor de tema
do itch.

### Pacote e envio

1. O agente roda `npm run build:jogador` → `npm run test:rapido` (não entrega com teste falhando).
2. Monta o zip com `index.html` na raiz + só o que ele carrega (`src/`, `styles/`, `assets/` com `OFL.txt`), conferido
   pelos `<script>`, `<link>` e `import`. Conferir os limites atuais de tamanho e de quantidade de arquivos do HTML5 no
   itch.
3. Testa o zip localmente em 360 × 640 e no computador (sem erro no console nem 404).
4. Entrega ao usuário em `dist/itch/` (fora do commit): o zip, os textos desta página e as imagens.
5. **O usuário envia pelo site do itch.io** (página do projeto → "Upload files"), marca "This file will be played in
   the browser" e segue o checklist da seção 6.

*Nota para o futuro:* se um dia o envio for automatizado, dá para usar o **butler** (ferramenta oficial do itch), com
a chave de API configurada como segredo do ambiente — **nunca colada no chat**. Por decisão do usuário, isso **não**
faz parte do plano atual.

---

## 3. Fases e calendário

O itch.io entra **2 a 4 semanas antes da Google Play (G)**, como **teste aberto**: o objetivo das primeiras semanas
é recolher retorno e corrigir o que aparecer antes de G.

### Pré-lançamento (D-14 a D-1)

| Quando | Tarefa | Quem |
|---|---|---|
| D-14 | Decidir o **nome do jogo e o endereço** (único item pendente). | usuário |
| D-14 | Cronometrar 3–5 partidas no celular (Original, 1 rival, 15 e 30 eras) e trocar o marcador de duração nos textos. | qa-testes / mobile-ux → itch-publicador |
| D-12 | Pedir ao tradutor as frases curtas em it/de/fr (com o nome já decidido). | itch-publicador → tradutor |
| D-12 | Criar ou usar a conta do itch; montar o perfil do criador (foto, bio curta, sem link do GitHub). | usuário |
| D-12 | Gerar o pacote, rodar os testes, testar o zip localmente. | itch-publicador + qa-testes |
| D-10 | Produzir capa, 5 capturas e GIF. | itch-publicador + mobile-ux |
| D-10 | Criar a página como **rascunho**, enviar o zip pelo site, configurar embed, textos, tags, imagens, preço, comentários e avaliações. | usuário (com o checklist deste documento) |
| D-8 | Página em "Restricted": testar em Android, iPhone e computador; pedir a 2–3 amigos que joguem pelo link. | usuário |
| D-6 | Corrigir o que aparecer no teste (repassar ao mobile-ux/arquiteto); novo zip se preciso. | equipe |
| D-5 | Procurar jam que **aceite jogo já pronto** (ver "Jams"); ler as regras. | itch-publicador → usuário aprova |
| D-3 | Deixar pronto o **devlog 1**, o texto do fórum do itch e os textos de Reddit (seção 4). | itch-publicador |
| D-2 | Escolher o dia e a hora: preferir dia útil, de manhã nas Américas (tarde na Europa); conferir se há grande lançamento/evento no itch no mesmo dia. | usuário |
| D-1 | Checklist final (seção 6). | usuário |

### Lançamento no itch e teste aberto (D a G)

| Quando | Tarefa |
|---|---|
| D | Página **pública**. Publicar o **devlog 1** (dizendo que é uma fase de teste aberto e pedindo opinião). Responder os primeiros comentários no mesmo dia. |
| D | Postar no fórum da comunidade do itch na seção de lançamentos (conferir o nome atual, ex.: "Release Announcements"), **uma vez**, com o texto 1 da seção 4. |
| D+1 | Reddit 1: **r/WebGames** (texto 1; conferir regras). |
| D+3 | Ler todos os comentários e avaliações e anotar em `docs/itch-retorno.md`. |
| D+5 | Reddit 2: **r/IndieGaming** (texto 2, com GIF; conferir regras). |
| D+7 | Primeira leitura das métricas (seção 5) + **resumo semanal** ao usuário. **Devlog 2**. |
| D+7 a D+12 | Juntar os pontos repetidos do retorno; levar ao game-designer e ao mobile-ux; escolher as correções que precisam entrar **antes de G**. |
| D+10 | Reddit 3: **r/StrategyGames** (texto 2 adaptado; em dia/tópico permitido pelas regras). |
| D+14 | Atualização com as correções + **devlog 3** ("o que vocês disseram e o que mudou") + resumo semanal. Se não houver nada grave, G pode ser já em D+14; senão, empurrar G até no máximo D+28. |
| D+14 a D+28 | Se G ainda não aconteceu: nova rodada curta de correções, mesma versão a ir para a Google Play. Resumo semanal em D+21. |

### Lançamento na Google Play (G, entre D+14 e D+28)

| Quando | Tarefa |
|---|---|
| G | **Devlog 4**: "agora também na Google Play" (conferir se o link para a loja pode ir na página do itch e se o usuário quer). |
| G+7 | Resumo semanal comparando o retorno do itch com os primeiros comentários da loja. |

### Manutenção (depois de G)

| Quando | Tarefa |
|---|---|
| D+45 (aprox.) | Atualização pequena pedida nos comentários + **devlog 5**. |
| D+45 | Ver se há jam que aceite jogo pronto (vitrine) com inscrição aberta. |
| D+60 | **Devlog 6** + revisão geral: o que funcionou, o que manter. |
| Depois | Um devlog a cada atualização de verdade (não postar devlog sem novidade). Responder comentários em até 2–3 dias. |

### Calendário de devlogs

| # | Quando | Tema | Ideia do conteúdo |
|---|---|---|---|
| 1 | D | "[NOME DO JOGO] is out — open test before the mobile release" | O que é o jogo, 3 passos de cada era, GIF, aviso de que é teste aberto, convite para comentar e avaliar. |
| 2 | D+7 | "Three investments, three time horizons" | Como Militar, Obras e Ciência rendem em prazos diferentes; dica para quem perdeu no Médio. |
| 3 | D+14 | Atualização 1 + "What you told us" | O que mudou por causa dos comentários (agradecer quem sugeriu). |
| 4 | G | "Now on Google Play too" | Lançamento na loja; o itch continua sendo o lugar para jogar no navegador. |
| 5 | D+45 (aprox.) | Atualização 2 + "Six ways to win" | Domínio com escolha, Supremacia, Grande Descoberta, Maravilha; como desligar cada uma em "Como vencer". |
| 6 | D+60 | "Medal challenge" | Desafio: vencer no Lendário com 3 rivais (medalha "Contra a maré"); pedir capturas nos comentários. |

Cada devlog: em inglês, com um parágrafo curto em português no fim; uma imagem ou GIF; uma pergunta para os
jogadores; marcar o tipo certo do post (conferir as opções: "Major update", "Minor update", "Tutorial" etc.).

### Jams

- Decidido: **só jams que aceitam jogo já pronto** (jams-vitrine). **Nenhum projeto separado** para jam.
- Muitas jams exigem jogo feito durante a jam: **ler as regras e conferir antes**; se não estiver claro que jogo pronto
  é aceito, não inscrever.
- Busca: página de jams do itch, filtrar por "strategy", "mobile", "html5" (conferir filtros).
- Inscrever só com aprovação do usuário, jam por jam.

### Coleções

- Criar 1–2 coleções públicas no perfil (ex.: "Short strategy games for your phone" com jogos de outros criadores
  de que o usuário gostou + o jogo). Coleções úteis para outros jogadores são mais bem recebidas que autopromoção.
- Procurar coleções existentes de "mobile strategy", "turn-based browser games", "short games"; se o criador aceitar
  sugestões, sugerir com educação (uma vez).

### Fórum da comunidade do itch

(É parte do próprio itch, não um canal externo; cada postagem também precisa de aprovação.)

- Postar o lançamento **uma vez** na seção certa (conferir o nome e as regras: em geral há seções próprias para
  lançamentos e para pedir opinião/feedback, e postar fora delas é removido).
- Uma postagem de **pedido de opinião** (seção de feedback), focada numa pergunta concreta: "o tutorial explica bem a
  divisão do ouro?".
- Atualizações grandes: responder no próprio tópico em vez de abrir outro.
- Ler e jogar jogos de outros na mesma seção e comentar com cuidado (a comunidade retribui).

---

## 4. Reddit (único canal externo) e textos prontos

Decidido: o único canal fora do itch é o **Reddit**, em três comunidades. **Cada uma tem regras próprias de
autopromoção — ler antes de postar** (conferir dia permitido, flair, formato do título, proporção de autopromoção,
limite de uma postagem por jogo, se o link vai no post ou nos comentários). Postar como desenvolvedor, de forma
transparente ("I made this"), com a conta do usuário.

| Comunidade | Por quê | Texto | Observação |
|---|---|---|---|
| r/WebGames | Jogos que rodam no navegador, sem instalar | Texto 1 | Conferir se exige link direto ao jogo e o formato do título. |
| r/IndieGaming | Indies em geral; GIF funciona bem | Texto 2 | Conferir regras. |
| r/StrategyGames | Público certo | Texto 2 (adaptado) | Costuma ter regras rígidas para autopromoção — conferir (às vezes só em dia/tópico específico). |

O mesmo texto 1 serve para o fórum do itch (seção de lançamentos).

### Texto 1 — r/WebGames / fórum do itch (lançamento)

**Título:** [NOME DO JOGO] — a pocket 4X you can finish in [duração medida — aguardando cronometragem do qa-testes]
[HTML5, mobile]

> Hi! I made [NOME DO JOGO], a small turn-based strategy game for the phone (it works on desktop too).
>
> Each era you split your gold between Military, Works and Science, give attack orders, and end the era — all
> orders resolve at the same time. Might is ready next era, Works grow and run out, Science is slow but pays forever.
>
> 5 difficulties, 1–3 rival empires with different styles, 6 ways to win, 4 map sizes, 7 terrains, 12 medals,
> and 6 languages. No ads, no sign-up, free to play in the browser (pay what you want).
>
> It's an open test before the mobile release, so I'd really like to know: is the tutorial clear, and which strategy
> worked for you?
>
> Play: https://<perfil>.itch.io/[endereço]

### Texto 2 — r/IndieGaming / r/StrategyGames (com GIF)

**Título:** I made a turn-based strategy game where every investment pays off on a different timeline

> [GIF de uma era]
>
> [NOME DO JOGO] is a short 4X-style game for phones. The core decision each era: Military gives you Might next era
> (and unused Might defends, but decays 20% per era), Works pay gold for a few eras and then run out, Science takes
> two eras to start but pays forever and makes attacks cheaper. Rivals have different styles (Builder, Scientific,
> Aggressive…) and react to you.
>
> A game takes [duração medida — aguardando cronometragem do qa-testes]; there's also an unlimited mode and bigger
> maps with Science and Works victories. Free to play in the browser, pay what you want (link in the comments, if
> the rules allow — otherwise in the post).
>
> Feedback on balance is very welcome!

(Para r/StrategyGames, reler as regras do dia e ajustar o título/formato. Se a regra pedir o link nos comentários ou
proibir link, seguir a regra.)

---

## 5. Métricas, metas e retorno dos jogadores

### O que acompanhar (painel de análise do itch — conferir os nomes exatos)

- **Visualizações** da página.
- **Jogadas no navegador** ("browser plays").
- **Taxa visualização → jogada** (jogadas ÷ visualizações): mostra se capa, título e primeira linha convencem.
- **Seguidores** do perfil/jogo e **coleções** em que o jogo entrou.
- **Comentários** e **avaliações** (as duas ligadas).
- **Origem do tráfego** (itch interno × Reddit × outros): mostra qual comunidade vale repetir.
- **Contribuições** do "pague quanto quiser".
- (Downloads só se um dia houver versão para baixar; hoje é só navegador.)

O itch não diz quanto tempo cada pessoa joga. Para saber se terminam a partida, perguntar nos comentários/devlogs
(o jogo hoje não coleta nada, e isso não muda neste plano).

### Metas iniciais (modestas, para o primeiro jogo do perfil)

Não há números garantidos; são metas para orientar, a rever no D+7:

| Até | Meta |
|---|---|
| D+7 | Página sem erro no celular; pelo menos **10 comentários ou mensagens** com opinião; 1 postagem no Reddit feita. |
| G (D+14 a D+28) | Lista dos pontos mais repetidos do teste aberto, com os problemas graves corrigidos antes da Google Play. |
| D+30 | **Algumas centenas de visualizações** e taxa visualização → jogada de pelo menos **20–30%** (se ficar abaixo, trocar capa/primeira linha antes de divulgar mais); **20+ seguidores**. |
| D+60 | Lista com os **3 pedidos mais repetidos** e pelo menos 1 já atendido. |

### Como levar o retorno para a equipe

O registro fica em **`docs/itch-retorno.md`** (decidido), com o modelo de tabela e de resumo semanal.

1. A cada 2–3 dias (todo dia na primeira semana), o `itch-publicador` lê comentários, avaliações, devlogs, fórum do
   itch e as postagens do Reddit, e anota cada ponto no registro.
2. **Para quem vai:**
   - **game-designer**: "difícil/fácil demais", "uma estratégia sempre ganha", "partida longa/curta", vitórias,
     estilos dos rivais, medalhas impossíveis.
   - **mobile-ux**: "não entendi a tela", toque errado, texto cortado, tela cheia no iPhone, tutorial confuso,
     tamanho do quadro do embed.
   - **tradutor**: erros ou frases estranhas em en/pt-PT/it/de/fr.
   - **qa-testes / arquiteto**: bugs, partida perdida, erro ao carregar.
3. **Resumo semanal** para o usuário (D+7, D+14, D+21 se G ainda não aconteceu, G+7, D+60), no modelo de
   `docs/itch-retorno.md`. O usuário decide; o que for aprovado vai para `docs/decisoes.md` pelo agente responsável.
4. **Fechar o ciclo:** quando uma sugestão virar mudança, citar no devlog ("vocês pediram, mudamos") e responder no
   comentário original.

---

## 6. Checklist rápido do dia D

- [ ] Marcadores trocados: [NOME DO JOGO], [endereço], duração medida, frases do tradutor (it/de/fr).
- [ ] Zip testado (360 × 640 e computador, sem erro no console nem 404).
- [ ] Página: título, subtítulo, textos en + pt-BR, frases it/de/fr, capa, 5 capturas, GIF, tags, gênero, idiomas.
- [ ] Preço: "pague quanto quiser", mínimo 0, sem pedido de doação antes de jogar.
- [ ] Comentários e avaliações ligados; nenhum link do GitHub na página.
- [ ] Embed: Mobile friendly + retrato + tela cheia + 360 × 640.
- [ ] Crédito e licença da fonte na página e `OFL.txt` no zip.
- [ ] Aviso de que limpar o navegador apaga a partida e as medalhas.
- [ ] Devlog 1 pronto; texto do fórum pronto; textos de Reddit prontos (D+1, D+5, D+10).
- [ ] `docs/itch-retorno.md` pronto para receber as primeiras anotações.
- [ ] Usuário aprovou deixar público.

---

## 7. Decisões

### Decisões tomadas

Aprovadas pelo usuário em 03/12/2026 — o registro oficial está em `docs/decisoes.md` (seção "03/12/2026 — Publicação
no itch.io"): preço "pague quanto quiser" (mínimo 0); itch.io 2–4 semanas antes da Google Play, como teste aberto;
envio manual pelo usuário no site; duração só depois de cronometrar; só Reddit (r/WebGames, r/StrategyGames,
r/IndieGaming); só jams que aceitam jogo pronto; comentários e avaliações ligados; sem link do GitHub; retorno em
`docs/itch-retorno.md`; página em inglês e português + uma frase em italiano, alemão e francês (do tradutor).

### Ainda pendente

- **Nome do jogo / título da página e endereço** (`[NOME DO JOGO]` e `[endereço]`) — retomar antes do lançamento.
