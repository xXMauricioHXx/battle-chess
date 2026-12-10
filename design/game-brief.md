# Game Brief: Duelo de Peças

## In your words
Duelo de peças: xadrez com movimentos normais, onde cada captura é um duelo automático de ataque, defesa, crítico e HP (a peça com HP abaixo de zero sai do tabuleiro), e o jogador monta antes da partida um deck de cartas de habilidade que muda atributos e comportamento das peças

Pedido original: "Quero criar um jogo de xadrez misturado com rpg, a ideia é que cada peça tenha um valor de ataque, defesa, chance de critico, hp, etc e os movimentos serão os movimentos do xadrez comum, porém quando for comer uma peça, uma deve bater na outra, quer ficar com o hp abaixo de zero é retirado do tabuleiro, O jogador pode escolher algumas cartas de habilidades que mudam o comportamento e atributo das peças". Conceito escolhido no /brainstorm: Duelo de peças.

1-8. Respostas: "Siga com o usual"

**Pitch:** Xadrez em que toda captura é uma luta: o cavalo pode quebrar a torre ou ricochetear nela, e o seu deck de cartas decide quem vence. *(guessed)*

**Genre:** xadrez + RPG tático, com deck montado antes da partida (board-and-abstract + tactical-rpg + card-battler)

**Controls:** mouse: clique (ou arraste) numa peça, depois numa casa iluminada; passar o mouse sobre um alvo mostra a prévia do duelo. *(guessed)*

**Question:** Transformar captura em duelo com HP deixa o xadrez mais interessante, ou só mais aleatório? *(guessed)*

**Hooks:** uma captura pode falhar (o atacante bate, o defensor sobrevive e revida, e o atacante volta para sua casa); o HP perdido continua nas peças pela partida; as cartas mudam quem ganha cada troca. *(guessed)*

**Intent:**

## Look and references
- Look: pedra iluminada com peças em pixel art detalhado, estilo jogos de tática. Tabuleiro de pedra clara e escura sob luz quente de tochas, sombras frias. Lado do jogador marfim e dourado, IA obsidiana e carmesim; azul-ciano para casas de movimento, vermelho para ameaças. Cada tipo de peça tem silhueta própria, com barra de HP embaixo. Assinatura: no duelo as peças avançam uma contra a outra, e o crítico solta faíscas com o número saltando. Todas as figuras desenhadas, sem emoji e sem círculos simples. *(provisional)*
- References: Into the Breach (ameaça legível no grid), Triangle Strategy (pixel art iluminado), Fire Emblem (prévia de dano dos dois lados antes do ataque). *(guessed)*
- View: 2D · Camera: estática, vista de cima, tabuleiro ocupando a janela. *(provisional)*

## First minute
Uma tela de deck mostra umas 10 cartas; você escolhe 4 (ou usa o deck pronto com uma tecla). A partida começa na posição inicial do xadrez. Você move um peão e a IA responde após uma pausa curta, deixando o lance dela marcado. Por volta do lance 3-4 aparece a primeira captura possível: ao passar o mouse sobre o alvo, a prévia mostra "você causa 6, ele revida 3, crítico 15%". Você captura e as duas peças se chocam; se o defensor sobrevive, ele revida e seu atacante volta para casa, ferido. É o gancho: no xadrez aquilo seria uma troca garantida, aqui não é, e a carta do seu deck foi o que fez o cavalo matar de um golpe. *(guessed)*

## Challenge
Nos primeiros lances a IA joga solto. Do meio da partida em diante ela captura peças feridas e protege as suas. A derrota (xeque-mate) só reinicia a partida, com revanche a uma tecla. Mais tarde, subir o nível da IA ou dar cartas a ela endurece o jogo. *(provisional)*

## Core loop
- Montar o deck: escolher 4 cartas passivas que reforçam tipos de peça.
- Mover pelo xadrez normal e ler a prévia de cada captura (dano dos dois lados, crítico).
- Capturar: duelo automático; o golpe pode matar, ferir, ou sofrer revide e voltar.
- Jogar até o xeque-mate; revanche, ajustando o deck.
- Leads: o xadrez manda nos movimentos, no turno, no xeque/mate e na IA; o RPG tático manda nos atributos, no duelo e na prévia de odds; o card battler manda no deck montado antes da partida. *(inferred (strong))*

## Goal & fail state
- Dar xeque-mate na IA. Levar xeque-mate é a derrota. O rei não entra em duelo e é capturado só por mate. *(provisional)*

## Features
- [x] Xadrez completo: movimentos legais, xeque, mate, roque, promoção, afogamento.
- [x] Atributos por peça (HP, ataque, defesa, crítico) com barra de HP; o dano persiste na partida.
- [x] Duelo de captura: o atacante bate primeiro; se o defensor sobrevive, revida uma vez e o atacante volta para sua casa.
- [x] Prévia do duelo ao passar o mouse, com dano dos dois lados e a chance real de crítico.
- [x] Tela de deck: escolher 4 de umas 10 cartas passivas por tipo de peça, com deck pronto a uma tecla.
- [x] IA com nível escolhível, que comete pequenos erros e considera o resultado dos duelos.
- [x] Fim de partida no tabuleiro (rei tombado, fanfarra) e revanche com uma tecla.

## Your systems
- movimentos do xadrez comum · in the slice
- atributos das peças (ataque, defesa, crítico, HP) · in the slice
- duelo ao capturar · in the slice
- cartas de habilidade que mudam atributos e comportamento · in the slice

## Keep
-

## Avoid
-

## Out of scope
- Partida online e ranking: needs a server: not built yet
- Dois jogadores no mesmo computador: change it after play
- Dica do melhor lance e revisão da partida: change it after play
- Relógio por lado: change it after play
- Variantes e regras da casa: change it after play
- Coleção de cartas que cresce com pacotes: add it as a feature
- Campanha de oponentes em mapa: grow it
- Muitos conjuntos de cartas e palavras-chave: grow it

## Build order
1. A fatia: uma partida completa contra a IA: deck → xadrez com duelos → xeque-mate (vitória ou derrota) → revanche.
2. Prévia do duelo e juice do combate (choque, faíscas de crítico, números).
3. Equilibrar atributos e cartas em `config.js`.

---
**Kill condition:** se, depois de duas rodadas de ajuste, os duelos parecerem só sorte que estraga o xadrez. *(guessed)*

**Who it's for / what they feel:** quem gosta de xadrez e de RPG tático, e quer se sentir esperto montando uma troca que um enxadrista comum veria como ruim. *(guessed)*

**Games you love / don't:**
