# Game Brief: Duelo de Peças

## In your words
Duelo de peças: xadrez com movimentos normais, onde cada captura é um duelo automático de ataque, defesa, crítico e HP (a peça com HP abaixo de zero sai do tabuleiro), e o jogador monta antes da partida um deck de cartas de habilidade que muda atributos e comportamento das peças

Pedido original: "Quero criar um jogo de xadrez misturado com rpg, a ideia é que cada peça tenha um valor de ataque, defesa, chance de critico, hp, etc e os movimentos serão os movimentos do xadrez comum, porém quando for comer uma peça, uma deve bater na outra, quer ficar com o hp abaixo de zero é retirado do tabuleiro, O jogador pode escolher algumas cartas de habilidades que mudam o comportamento e atributo das peças". Conceito escolhido no /brainstorm: Duelo de peças.

1-8. Respostas: "Siga com o usual"

After play: "Quero mudar a questão de "cartas" ao inves de cartas o jogador escolhera 1 entre 3 efeitos que podem ir de aumentar o dano, aumentar defesa, causar envenenamento nas peças, etc e ao capturar uma peça ele tem direito a escolher mais 1 entre 3 e no final da partida se ele vencer ele ganhará uma quantia em moedas e aparecerá mais 3 efeitos, como se fosse um slay the spire so que de xadrez, a ia(oponente) pode também ter passivas, sendo que a cada 3 oponentes o terceiro tera uma passiva ou varias melhorias para bater de frente com o jogador, parecido com o balatro. A ideia é ir subindo e adquirindo mais passivas, quando o jogador morre ele pode usar as moedas que ganhou para comprar melhorias que gerais. Pensei em as 3 cartas aparecerem no inicio e ao capturar peças. As cartas poderiam seguir uma logica, fazendo o usuário criar builds como: Builds de veneno, Builds de dano, builds de reviver, Builds de defesa, Builds de causar dano a si proprio e com isso ganhar algo. Além disso quero que o jogo seja um isometrico 3d, assim podendo ter skins para as peças"

After play: "Não gostei da posição da camera, daria para modificar mantendo ela vista na parte de tras das peças, que é a meira que um jogador normalmente ve  o tabuleiro durante o jogo"

**Pitch:** Xadrez em que toda captura é uma luta: o cavalo pode quebrar a torre ou ricochetear nela, e os efeitos que você coleta subindo de andar decidem quem vence.

**Genre:** roguelike de xadrez + RPG tático: jornada de oponentes, escolha de 1 entre 3 efeitos, chefes a cada 3 lutas, loja permanente (board-and-abstract + tactical-rpg + roguelike deckbuilder)

**Controls:** mouse: clique (ou arraste) numa peça, depois numa casa iluminada; passar o mouse sobre um alvo mostra a prévia do duelo. 1 2 3 ou clique escolhem um efeito, R rerola. Q / E giram a câmera, T mostra ameaças, M liga e desliga o som.

**Question:** Transformar captura em duelo com HP deixa o xadrez mais interessante, ou só mais aleatório? *(guessed)*

**Hooks:** uma captura pode falhar (o atacante bate, o defensor sobrevive e revida, e o atacante volta para sua casa); o HP perdido continua nas peças pela partida; os efeitos se somam em builds (veneno, dano, defesa, reviver, sangue) que mudam quem ganha cada troca; cada eliminação dá uma nova escolha.

**Intent:**

## Look and references
- Look: 3D (three.js, câmera ortográfica atrás das suas peças, a 45° acima do tabuleiro; gira de 90 em 90° com Q/E). Tabuleiro de pedra clara e escura com moldura dourada, tochas com luz quente, sombras. Peças torneadas em 3D com silhueta própria por tipo; lado do jogador em skins (Marfim Real, Cristal Glacial, Bronze Antigo, Jade Imperial, Osso e Sombra), inimigo em obsidiana e carmesim, chefe com brilho vermelho. Ciano para casas de movimento, vermelho para capturas. HUD 2D por cima: barras de HP só em peças feridas, envenenadas ou sob o cursor; números e faíscas saltam no duelo. Cada build tem um emblema desenhado: espada (dano), frasco (veneno), escudo (defesa), ankh (reviver), gota (sangue).
- References: Into the Breach (ameaça legível no grid), Fire Emblem (prévia de dano dos dois lados), Slay the Spire (escolha 1 de 3 e subida), Balatro (chefe a cada 3 lutas com regras próprias). *(you said: Slay the Spire, Balatro)*
- View: 3D · Camera: ortográfica, atrás das suas peças como um jogador vê o tabuleiro, inclinada a 45°; gira em passos de 90°.

## First minute
Título, depois o acampamento (moedas, melhorias permanentes, skins). Nova jornada: o primeiro oponente aparece (andar 1, luta 1 de 3) e você escolhe 1 de 3 efeitos. Você abre o jogo; por volta do lance 3-4 aparece a primeira captura, com a prévia do duelo. Ao eliminar uma peça, a partida para e vêm mais 3 efeitos, puxados para a build que você já começou. Vencendo, ganha moedas e mais uma escolha, e sobe para o próximo oponente.

## Challenge
Três lutas por andar; a terceira é um chefe. O oponente ganha passivas (do mesmo conjunto de efeitos) conforme o andar: nenhuma na luta 1 do andar 1, mais uma por andar, e o chefe recebe andar + 2 passivas, mais HP e ataque. A IA fica mais afiada a cada andar (Fácil, Médio, Difícil). Levar xeque-mate encerra a jornada; as moedas ficam para a loja.

## Core loop
- Escolher 1 de 3 efeitos no início da jornada, a cada eliminação e a cada vitória.
- Mover pelo xadrez normal e ler a prévia de cada captura (dano dos dois lados, crítico, espinhos, pacto).
- Capturar: duelo automático; o golpe pode matar, ferir, envenenar, ou sofrer revide e voltar.
- Vencer: moedas e mais um efeito; subir de oponente até cair. Morrer: gastar as moedas em melhorias permanentes e skins, e começar outra jornada.
- Leads: o xadrez manda nos movimentos, no turno, no xeque/mate e na IA; o RPG tático manda nos atributos, no duelo e na prévia; o roguelike manda na jornada, nas escolhas de efeito, nos chefes e na loja.

## Goal & fail state
- Subir o mais alto possível: cada xeque-mate dado é uma vitória e um oponente a mais. Levar xeque-mate encerra a jornada. Empate repete a luta. O rei não entra em duelo e é capturado só por mate.

## Features
- [x] Xadrez completo: movimentos legais, xeque, mate, roque, promoção, afogamento.
- [x] Atributos por peça (HP, ataque, defesa, crítico); o dano persiste na partida.
- [x] Duelo de captura: o atacante bate primeiro; se o defensor sobrevive, revida uma vez e o atacante volta para sua casa.
- [x] Prévia do duelo ao passar o mouse, com dano dos dois lados, chance real de crítico, espinhos e pacto.
- [x] Escolha 1 de 3 efeitos no início da jornada, a cada eliminação e a cada vitória, com rerolagem.
- [x] 28 efeitos em 5 builds (dano, veneno, defesa, reviver, sangue), acumuláveis, com sinergia: as opções puxam para as builds que você já tem; alguns só aparecem quando a build começou (Toxina e Praga pedem uma fonte de veneno, Fênix pede Ressurreição).
- [x] Veneno por acúmulo, Segunda Chance, Ressurreição, Espinhos, Vampirismo, Mártir, Pacto de Sangue, Fúria, Ouro Rubro.
- [x] Jornada: 3 lutas por andar, a terceira um chefe; o oponente ganha passivas e força a cada andar.
- [x] Moedas por vitória (andar, chefe, peças de pé, Ouro Rubro) e acampamento com 7 melhorias permanentes e 5 skins, guardados no navegador.
- [x] 3D com peças torneadas, tochas, sombras e câmera atrás das suas peças, que gira.
- [x] Fim da jornada com resumo e volta ao acampamento.

## Your systems
- movimentos do xadrez comum · in the slice
- atributos das peças (ataque, defesa, crítico, HP) · in the slice
- duelo ao capturar · in the slice
- efeitos 1 de 3 (substituem as cartas) com builds · in the slice
- jornada de oponentes com chefe a cada 3 · in the slice
- passivas da IA · in the slice
- moedas e loja permanente · in the slice
- skins das peças em 3D · in the slice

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
- Mapa com caminhos ramificados entre lutas: change it after play
- Lojas e eventos no meio da jornada: change it after play

## Build order
1. A fatia: acampamento → jornada → escolha de efeito → partida com duelos → eliminação → escolha → vitória (moedas + escolha) → próximo oponente; derrota → acampamento.
2. 3D isométrico, prévia do duelo e juice do combate.
3. Equilibrar efeitos, chefes e moedas em `config.js`.

---
**Kill condition:** se, depois de duas rodadas de ajuste, os duelos parecerem só sorte que estraga o xadrez. *(guessed)*

**Who it's for / what they feel:** quem gosta de xadrez e de RPG tático, e quer se sentir esperto montando uma troca que um enxadrista comum veria como ruim. *(guessed)*

**Games you love / don't:**
