// PROTOTYPE - NOT FOR PRODUCTION
// Question: Transformar captura em duelo com HP deixa o xadrez mais interessante, ou só mais aleatório?
// Date: 2026-12-10
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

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

  // ---- Skill cards ----
  deck_size:         { value: 4,    min: 1, max: 6,  step: 1 },
  card_feroz_atk:    { value: 3,    min: 0, max: 10, step: 1 },     // Cavaleiros Ferozes: knights +atk
  card_muralha_def:  { value: 3,    min: 0, max: 10, step: 1 },     // Muralhas Vivas: rooks +def
  card_fe_crit:      { value: 0.20, min: 0, max: 1,  step: 0.05 },  // Fé Afiada: bishops +crit
  card_milicia_hp:   { value: 4,    min: 0, max: 20, step: 1 },     // Milícia Teimosa: pawns +hp
  card_vampira_heal: { value: 0.5,  min: 0, max: 1,  step: 0.05 },  // Dama Vampira: share of damage healed
  card_escudo_def:   { value: 2,    min: 0, max: 10, step: 1 },     // Guarda Real: +def next to own king
  card_retal_mult:   { value: 2,    min: 1, max: 4,  step: 0.25 },  // Retaliação: rook/queen counter x
  card_recup_hp:     { value: 1,    min: 0, max: 5,  step: 1 },     // Bálsamo: hp healed after each own move
  card_gloria_atk:   { value: 2,    min: 0, max: 10, step: 1 },     // Sede de Glória: +atk per kill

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

  // ---- Feel (seconds) ----
  anim_move:    { value: 0.2,  min: 0.05, max: 1, step: 0.01 },
  anim_lunge:   { value: 0.22, min: 0.05, max: 1, step: 0.01 },
  anim_hold:    { value: 0.45, min: 0.05, max: 2, step: 0.05 },
  anim_counter: { value: 0.35, min: 0.05, max: 2, step: 0.05 },
  anim_return:  { value: 0.25, min: 0.05, max: 1, step: 0.01 },
  end_delay:    { value: 1.6,  min: 0,    max: 5, step: 0.1 },

  // ---- Rules ----
  max_plies: { value: 300, min: 40, max: 1000, step: 10 }, // half-moves before a draw
};
