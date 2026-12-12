// PROTOTYPE - NOT FOR PRODUCTION
// Question: Transformar captura em duelo com HP deixa o xadrez mais interessante, ou só mais aleatório?
// Date: 2026-12-10 (iteration 1: roguelike de efeitos + 3D isométrico, 2026-12-11)
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Run: picks, opponents, coins ----
  pick_choices:      { value: 3,    min: 2, max: 5,   step: 1 },    // effects offered per pick
  kills_per_pick:    { value: 1,    min: 1, max: 5,   step: 1 },    // eliminations that earn a pick
  kill_pick_cap:     { value: 16,   min: 0, max: 16,  step: 1 },    // most kill picks in one match
  synergy_weight:    { value: 1.5,  min: 0, max: 5,   step: 0.1 },  // extra odds per owned effect of the same build
  rare_chance:       { value: 0.35, min: 0, max: 1,   step: 0.01 }, // odds of a rare effect next to a common one (1)
  max_stacks:        { value: 5,    min: 1, max: 10,  step: 1 },
  foe_hp_per_ante:   { value: 0.15, min: 0, max: 1,   step: 0.01 }, // AI HP x(1 + this x (ante-1))
  foe_atk_per_ante:  { value: 1,    min: 0, max: 5,   step: 1 },    // AI +atk per ante past the first
  boss_hp_mult:      { value: 1.25, min: 1, max: 3,   step: 0.05 },
  boss_atk_bonus:    { value: 2,    min: 0, max: 10,  step: 1 },
  boss_extra_passives:{ value: 2,   min: 0, max: 6,   step: 1 },    // boss passives = ante + this
  coin_win_base:     { value: 10,   min: 0, max: 100, step: 1 },
  coin_per_ante:     { value: 6,    min: 0, max: 50,  step: 1 },
  coin_boss_bonus:   { value: 15,   min: 0, max: 100, step: 1 },
  coin_per_kept:     { value: 1,    min: 0, max: 10,  step: 1 },    // per own piece left on the board

  // ---- Meta shop (permanent, bought with coins between runs) ----
  shop_base_cost:  { value: 25,  min: 1, max: 200, step: 1 },
  shop_cost_growth:{ value: 1.8, min: 1, max: 4,   step: 0.1 },
  up_atk:          { value: 1,   min: 0, max: 5,   step: 1 },   // +atk per level of Treino
  up_def:          { value: 1,   min: 0, max: 5,   step: 1 },   // +def per level of Armadura
  up_hp:           { value: 3,   min: 0, max: 10,  step: 1 },   // +hp per level of Vitalidade
  up_greed:        { value: 0.2, min: 0, max: 1,   step: 0.05 },// +coin share per level of Ganância
  skin_cost:       { value: 60,  min: 0, max: 500, step: 5 },

  // ---- Piece attributes (hp: hit points, atk/def: points, crit: chance 0..1) ----
  pawn_hp:     { value: 6,    min: 1, max: 40, step: 1 },
  pawn_atk:    { value: 5,    min: 1, max: 30, step: 1 },
  pawn_def:    { value: 1,    min: 0, max: 20, step: 1 },
  pawn_crit:   { value: 0.10, min: 0, max: 1,  step: 0.01 },
  knight_hp:   { value: 12,   min: 1, max: 40, step: 1 },
  knight_atk:  { value: 9,    min: 1, max: 30, step: 1 },
  knight_def:  { value: 2,    min: 0, max: 20, step: 1 },
  knight_crit: { value: 0.15, min: 0, max: 1,  step: 0.01 },
  bishop_hp:   { value: 11,   min: 1, max: 40, step: 1 },
  bishop_atk:  { value: 9,    min: 1, max: 30, step: 1 },
  bishop_def:  { value: 1,    min: 0, max: 20, step: 1 },
  bishop_crit: { value: 0.20, min: 0, max: 1,  step: 0.01 },
  rook_hp:     { value: 16,   min: 1, max: 40, step: 1 },
  rook_atk:    { value: 10,   min: 1, max: 30, step: 1 },
  rook_def:    { value: 3,    min: 0, max: 20, step: 1 },
  rook_crit:   { value: 0.10, min: 0, max: 1,  step: 0.01 },
  queen_hp:    { value: 20,   min: 1, max: 40, step: 1 },
  queen_atk:   { value: 12,   min: 1, max: 30, step: 1 },
  queen_def:   { value: 3,    min: 0, max: 20, step: 1 },
  queen_crit:  { value: 0.15, min: 0, max: 1,  step: 0.01 },
  king_hp:     { value: 20,   min: 1, max: 40, step: 1 },   // shown only: the king never duels
  king_atk:    { value: 8,    min: 1, max: 30, step: 1 },
  king_def:    { value: 4,    min: 0, max: 20, step: 1 },
  king_crit:   { value: 0.05, min: 0, max: 1,  step: 0.01 },

  // ---- Duel formula: strike = max(min_damage, atk + attack_bonus - def), x crit_mult on a crit ----
  attack_bonus: { value: 2,  min: 0, max: 10, step: 1 },    // the charging attacker's extra damage
  crit_mult:    { value: 2,  min: 1, max: 4,  step: 0.25 },
  min_damage:   { value: 1,  min: 0, max: 5,  step: 1 },

  // ---- Effects: each value is per stack ----
  fx_lamina_atk:     { value: 2,    min: 0, max: 10, step: 1 },     // Lâmina Afiada
  fx_olho_crit:      { value: 0.08, min: 0, max: 0.5, step: 0.01 }, // Olho Certeiro
  fx_brutal_mult:    { value: 0.5,  min: 0, max: 2,  step: 0.25 },  // Golpe Brutal
  fx_investida_dmg:  { value: 3,    min: 0, max: 10, step: 1 },     // Investida
  fx_executor_mult:  { value: 0.5,  min: 0, max: 2,  step: 0.05 },  // Executor (vs half HP or less)
  fx_gloria_atk:     { value: 2,    min: 0, max: 10, step: 1 },     // Sede de Glória
  fx_veneno_stacks:  { value: 2,    min: 0, max: 10, step: 1 },     // Lâmina Envenenada
  fx_toxina_extra:   { value: 1,    min: 0, max: 5,  step: 1 },     // Toxina Concentrada
  fx_nuvem_stacks:   { value: 2,    min: 0, max: 10, step: 1 },     // Nuvem Tóxica
  fx_corrosao_def:   { value: 2,    min: 0, max: 10, step: 1 },     // Corrosão
  fx_revtox_stacks:  { value: 2,    min: 0, max: 10, step: 1 },     // Revide Tóxico
  fx_ferro_def:      { value: 2,    min: 0, max: 10, step: 1 },     // Escudo de Ferro
  fx_pele_hp:        { value: 4,    min: 0, max: 20, step: 1 },     // Pele de Pedra
  fx_espinhos_dmg:   { value: 2,    min: 0, max: 10, step: 1 },     // Espinhos
  fx_fortaleza_mult: { value: 0.5,  min: 0, max: 2,  step: 0.05 },  // Fortaleza (counter)
  fx_guarda_def:     { value: 2,    min: 0, max: 10, step: 1 },     // Guarda Real
  fx_balsamo_hp:     { value: 1,    min: 0, max: 5,  step: 1 },     // Bálsamo
  fx_ressur_every:   { value: 3,    min: 1, max: 8,  step: 1 },     // Ressurreição: kills per revive (-1 per extra stack)
  fx_fenix_atk:      { value: 2,    min: 0, max: 10, step: 1 },     // Fênix
  fx_vampiro_heal:   { value: 0.3,  min: 0, max: 1,  step: 0.05 },  // Vampirismo
  fx_martir_heal:    { value: 3,    min: 0, max: 10, step: 1 },     // Mártir
  fx_pacto_dmg:      { value: 4,    min: 0, max: 10, step: 1 },     // Pacto de Sangue: damage
  fx_pacto_cost:     { value: 2,    min: 0, max: 10, step: 1 },     // Pacto de Sangue: own HP lost
  fx_furia_per_hp:   { value: 3,    min: 1, max: 10, step: 1 },     // Fúria: +1 atk per this many HP missing
  fx_frenesi_crit:   { value: 0.25, min: 0, max: 1,  step: 0.05 },  // Frenesi (below half HP)
  fx_ouro_per_hp:    { value: 0.5,  min: 0, max: 3,  step: 0.1 },   // Ouro Rubro: coins per HP lost
  fx_sangue_atk:     { value: 1,    min: 0, max: 5,  step: 1 },     // Sangue por Sangue

  // ---- AI (values in pawns) ----
  ai_delay:             { value: 0.55, min: 0,   max: 3,   step: 0.05 }, // seconds before it moves
  ai_noise_easy:        { value: 1.6,  min: 0,   max: 5,   step: 0.1 },
  ai_noise_medium:      { value: 0.6,  min: 0,   max: 5,   step: 0.1 },
  ai_noise_hard:        { value: 0.08, min: 0,   max: 5,   step: 0.02 },
  ai_blunder_easy:      { value: 0.30, min: 0,   max: 1,   step: 0.05 }, // chance to pick a worse move
  ai_blunder_medium:    { value: 0.12, min: 0,   max: 1,   step: 0.02 },
  ai_late_noise_factor: { value: 0.35, min: 0,   max: 1,   step: 0.05 }, // noise multiplier after the ramp
  ai_ramp_ply:          { value: 16,   min: 0,   max: 80,  step: 1 },    // half-moves before it sharpens
  value_p: { value: 1,   min: 0, max: 20, step: 0.1 },
  value_n: { value: 3,   min: 0, max: 20, step: 0.1 },
  value_b: { value: 3.2, min: 0, max: 20, step: 0.1 },
  value_r: { value: 5,   min: 0, max: 20, step: 0.1 },
  value_q: { value: 9,   min: 0, max: 20, step: 0.1 },

  // ---- Feel (seconds; camera in board squares) ----
  anim_move:    { value: 0.2,  min: 0.05, max: 1, step: 0.01 },
  anim_lunge:   { value: 0.22, min: 0.05, max: 1, step: 0.01 },
  anim_hold:    { value: 0.45, min: 0.05, max: 2, step: 0.05 },
  anim_counter: { value: 0.35, min: 0.05, max: 2, step: 0.05 },
  anim_return:  { value: 0.25, min: 0.05, max: 1, step: 0.01 },
  end_delay:    { value: 1.6,  min: 0,    max: 5, step: 0.1 },
  cam_zoom:     { value: 56,   min: 30,   max: 100, step: 1 },     // pixels per square
  cam_pitch:    { value: 35,   min: 20,   max: 70, step: 1 },      // degrees above the board
  cam_turn:     { value: 0.35, min: 0.05, max: 2, step: 0.05 },    // seconds for a Q/E turn

  // ---- Rules ----
  max_plies: { value: 300, min: 40, max: 1000, step: 10 }, // half-moves before a draw
};
