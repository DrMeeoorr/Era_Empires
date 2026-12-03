# Quanto tempo dura uma partida do Eracrest no celular

Estimativa feita por automação em 03/12/2026 (qa-testes), para a frase de venda do itch.io.
**É uma estimativa.** O número final deve ser confirmado pelo usuário jogando 2–3 partidas cronometradas no
próprio celular (ver o fim deste documento).

## Resultado curto

| Jogador | Partida padrão (Médio, 1 rival, 30 eras) | Com 2–3 rivais | Partida curta (15 eras) |
|---|---|---|---|
| Rápido (já conhece o jogo) | **4–5 min** | 5 min | 2–2,5 min |
| Médio | **9–11 min** (média 10) | 11 min | 5 min |
| Novato (primeira partida) | **16–21 min** (média 19) | 20–21 min | 9–10 min |

Tutorial (à parte): **cerca de 30 s a 2 min** (média ~1 min).

**Frase recomendada:** "uma partida inteira em **cerca de 15 minutos**" (en: "in about 15 minutes").
Ela não promete menos do que o jogador médio leva (~10–11 min) e fica perto da primeira partida de um novato
(~19 min). **Não usar "10 minutos"**: é o tempo do jogador médio só no melhor caso e fica bem abaixo de quem joga
pela primeira vez. O texto atual de `docs/itch-divulgacao.md` ("cerca de 15 minutos") pode ficar como está.

## Configuração usada

Versão do jogador (`index.html`), servida localmente, tela de celular **360×640** (toque, `isMobile`), CPU do
navegador **4× mais lenta** (para parecer um celular médio). Padrão de uma partida nova (confirmado no jogo):

- Dificuldade **Médio**, **1 rival** (estilo Adaptativo, escondido), **30 eras**;
- Mapa **Original** (24 regiões), mapa **Padrão**, terrenos **Só visual**, todas as vitórias ligadas;
- Resumo da era em tela cheia ligado (padrão).

Também medido: 2 rivais, 3 rivais (30 eras) e 1 rival com a duração **15 eras** (Personalizar → Duração).

## Método

Um robô (Playwright) jogou as partidas **só por toques na tela**, como um jogador:

1. Tela inicial → **Jogar** → (escolher rivais / duração) → **Jogar**.
2. A cada era: abre **Planos ▾** e toca um plano (**Equilibrado**; numa série, **Ataque**); se há região com o selo
   de espadas, toca na mais barata — se o botão **Atacar** está ativo, ataca; senão, fecha a folha ("espiada");
   toca **Concluir era**; se aparece o **resumo da era** em tela cheia, toca **Era N →**.
3. Na pergunta **"Você domina o mapa!"**, toca **Vencer agora**. Se for eliminado, continua tocando **Concluir era**
   até o fim (é o que o jogo pede).

Medido em cada partida: eras até o fim, toques, telas/avisos que aparecem, palavras de cada tela de texto (resumo,
avisos, janelas, configuração, resultado), tempo que o próprio jogo gasta (do toque em Concluir até a tela seguinte
aparecer) e duração das animações do resumo. Nenhum erro no console em nenhuma partida.

## O que foi medido (médias por partida)

| Configuração | Partidas | Eras (mín–máx) | Toques | Toques/era | Resumos em tela cheia | Palavras por resumo | Avisos curtos | Tempo do jogo + animações | Vitórias do robô |
|---|---|---|---|---|---|---|---|---|---|
| 1 rival · 30 eras · Equilibrado (**padrão**) | 10 | 28,0 (24–30) | 161 | 5,8 | 20,7 | 46 | 6,3 | 30 s | 8 de 10 |
| 1 rival · 30 eras · plano Ataque | 6 | 25,8 (20–30) | 152 | 5,9 | 22,7 | 46 | 2,2 | 33 s | 4 de 6 |
| 2 rivais · 30 eras | 6 | 30,0 (30–30) | 172 | 5,7 | 21,7 | 53 | 7,3 | 35 s | 1 de 6 |
| 3 rivais · 30 eras | 8 | 29,8 (28–30) | 165 | 5,5 | 18,5 | 58 | 9,8 | 26 s | 2 de 8 (1 eliminação) |
| 1 rival · 15 eras | 6 | 15,0 (15–15) | 83 | 5,5 | 7,7 | 45 | 6,3 | 17 s | 3 de 6 |

Notas:

- **O jogo quase não espera:** cerca de 1 s por era (processamento + animação do resumo), ~30 s numa partida
  inteira. O tempo da partida é praticamente todo do jogador (tocar, ler, pensar).
- Cerca de **6 toques por era** (Planos ▾, plano, região, Atacar ou fechar, Concluir, Era N →).
- Em ~3 de cada 4 eras aparece o **resumo em tela cheia** (~45–60 palavras); nas outras, um aviso curto (~9 palavras)
  que some sozinho.
- Configuração antes de jogar: ~50 palavras e 2–4 toques. Tela de resultado: ~47 palavras.
- Com 1 rival, ~1 partida em 4 termina antes da era 30 (domínio, ~era 24–25). Com 2–3 rivais quase todas vão até a era 30.

## Como o tempo humano foi estimado

Tempo = tempo do jogo + toques × tempo por toque + palavras lidas ÷ velocidade de leitura + tempo para pensar por era
+ tempo de cada "espiada" numa região que ainda não dá para atacar.

| Hipótese | Rápido | Médio | Novato |
|---|---|---|---|
| Tempo por toque (achar o botão e tocar) | 0,5 s | 0,8 s | 1,2 s |
| Toques extras por era (ajustar o ouro com + / −, abrir ajuda) | 0 | 1 | 3 |
| Velocidade de leitura | 300 palavras/min | 200 palavras/min | 150 palavras/min |
| Quanto do texto lê de fato | 40% | 70% | 100% |
| Pensar / olhar o mapa e o placar, por era | 2 s | 6 s | 12 s |
| Cada espiada numa região sem Força suficiente | 1 s | 2 s | 4 s |

Isso dá **~21 s por era para o jogador médio** (≈ 5 s tocando, 7 s lendo o resumo, 6 s pensando, o resto em
espiadas e no jogo). Para comparação, a estimativa antiga do game-designer (25 s por era + 5 s por ordem) dava
~12 min para a partida padrão — o mesmo intervalo.

**O que mais pesa é o tempo para pensar**, que a automação não mede: cada 5 s a mais por era somam ~2,5 min numa
partida de 30 eras. Por isso a faixa é larga e a frase deve ficar acima do jogador médio.

## Tutorial (medido à parte)

5 passos, **9 toques**, ~170 palavras no total (convite 25, balões ~105, resumo da era 42). Com as mesmas hipóteses:
rápido ~30 s, médio ~1 min, novato ~2 min. O "tutorial de cerca de 2 minutos" do plano é um teto seguro.
Depois do último passo, a partida do tutorial continua (não foi medida).

## Como confirmar no celular (recomendado antes de publicar)

1. Celular comum, versão publicada ou `npm start`; partida nova com o padrão (Médio, 1 rival, 30 eras).
2. Cronômetro do celular: começar ao tocar **Jogar** na Nova partida, parar quando aparecer a tela de resultado.
3. Jogar 2–3 partidas, de preferência uma delas com alguém que nunca jogou.
4. Se a média ficar acima de 15 min, trocar a frase para "cerca de 20 minutos"; se ficar abaixo de 8 min para
   todos, ainda assim manter 15 (a primeira partida é a mais lenta).

## Problema encontrado durante a medição

**Depois de ser eliminado, em telas baixas, o mapa fica por cima da legenda e da linha "Militar".**

- **Corrigido (03/12/2026, mobile-ux):** com o jogador eliminado, o aviso fica compacto (12,5–13 px, menos margem) e o mapa, que passa a ser só de consulta, pode encolher (classe `player-out`, `styles/game.css` e `src/ui/panels.js`); mapa, legenda e "Militar" cabem em 360×640, Galaxy S9+ e Pixel 7, em todos os idiomas.

- O que acontece: com o aviso "Você foi eliminado na era N…" no topo, o mapa desce ~100 px mas o cartão do mapa não
  cresce; o desenho do mapa passa do cartão e cobre a legenda (Você · Rubro · Ocre · Anil) e a linha
  "Militar · curto prazo" (o botão **Planos ▾** fica coberto pelo mapa).
- O que deveria acontecer: o mapa caber no seu cartão, com a legenda e a área de investimento visíveis, como antes
  da eliminação.
- Onde: **360×640** e **Galaxy S9+** (mapa termina em y≈421, cartão em 347/365, legenda em 435 sobre a linha Militar
  em 414/432). No **Pixel 7** não acontece.
- Como reproduzir: Nova partida com 3 rivais, investir pouco em Militar até ser eliminado (no teste aconteceu na
  era 18 e na era 25); ou, para ver rápido, marcar o jogador como eliminado no console e redesenhar.
- Impacto: baixo (o jogador eliminado só pode concluir eras, e o botão **Concluir era** continua visível), mas a
  tela fica com cara de quebrada.
- Sugestão (mobile-ux): na tela da era sem rolagem (`game-fit`), contar a altura do aviso de eliminação no cálculo
  da altura do mapa, ou encolher o aviso para uma linha nessas telas.
