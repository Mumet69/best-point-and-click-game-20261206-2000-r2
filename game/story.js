// story.js — every word the game speaks. Old Bram remembers what Pip has done:
// his lines change with the phase, so the story answers the player's actions, not a script.

// Bram's lines, one per phase. He is the NPC who remembers.
export const BRAM_LINES = {
  start: 'Pip! The Grand Lantern still sleeps, and midnight is coming. Its wick is damp from the river fog — no flame will catch it as it is.',
  talked: 'The fireflies by my paper stall carry a dry spark, little one. Take the jar, and let them breathe on the wick.',
  jar: 'Ah, you have them! The fireflies hum a dry song. Hold the jar to the Grand Lantern and let them work.',
  dry: 'Look — the wick steams dry! Now strike your tinderbox, Pip. Strike it true, and the festival begins.',
  lit: 'There it is! The Grand Lantern wakes, and every lantern in the market wakes with it. You did it, Pip. You lit the midnight sky.',
};

// Pip's own thoughts when she looks at things before she knows what to do.
export const PIP_THOUGHTS = {
  lanternDamp: 'The Grand Lantern hangs dark and heavy. Its wick is damp — a flame would only hiss and die. I need something dry first.',
  lanternReady: 'The wick is dry now, pale and waiting. My tinderbox could wake it.',
  stallIdle: 'Bram’s paper stall: lanterns in every colour, and a glass jar where the fireflies sleep. I should ask Bram before I take anything.',
  jarHint: 'The firefly jar glows soft green on the counter. Bram said I may take it.',
  bramWaiting: 'Bram sips his tea, watching me over his spectacles. He knows something I don’t — yet.',
};

export const ENDING_LINE = 'Lanterns rise over the market like slow stars. Somewhere below, the drums begin. Pip smiles: the midnight festival is hers.';

// The dialogue shown when the game opens.
export const OPENING_LINE = {
  speaker: 'Pip',
  text: 'Midnight is coming, and the Grand Lantern still sleeps. Bram will know what to do — he always does.',
};

// What the objective banner says in each phase.
export const OBJECTIVES = {
  start: 'Goal: wake the Grand Lantern before midnight',
  talked: 'Goal: fetch the firefly jar from the paper stall',
  jar: 'Goal: hold the fireflies to the Grand Lantern',
  dry: 'Goal: strike the tinderbox on the dry wick',
  lit: 'The festival has begun!',
};
