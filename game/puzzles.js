// puzzles.js — the game's brain: phases, hotspots, inventory, and what every click does.
// Puzzles are solved from the story, not by combining everything with everything:
// Bram's hint leads to the fireflies, the fireflies dry the wick, the tinderbox lights it.

import { BRAM_LINES, PIP_THOUGHTS, ENDING_LINE } from './story.js';

// The phases, in order. Nothing is skipped: each step needs the one before it.
export const PHASES = ['start', 'talked', 'jar', 'dry', 'lit'];

export function newGameState() {
  return {
    phase: 'start',
    jarTaken: false,
    // Pip starts with two objects: the brass tinderbox and a paper crane she folded.
    inventory: [
      { id: 'tinderbox', name: 'Brass Tinderbox', kind: 'tinderbox' },
      { id: 'crane', name: 'Paper Crane', kind: 'crane' },
    ],
    selectedItem: null,
    speaker: 'Pip',
    line: 'Midnight is coming, and the Grand Lantern still sleeps. Bram will know what to do — he always does.',
  };
}

// The three hotspots, where they sit on the 1280x800 stage, and what the cursor promises.
export const HOTSPOTS = [
  {
    id: 'lantern',
    label: 'Grand Lantern',
    x: 640,
    y: 300,
    cursor: 'Light the Grand Lantern',
  },
  {
    id: 'bram',
    label: 'Old Bram',
    x: 175,
    y: 512,
    cursor: 'Talk to Old Bram',
  },
  {
    id: 'stall',
    label: 'Paper Stall',
    x: 1115,
    y: 420,
    cursor: 'Look at the paper stall',
  },
];

function setLine(state, speaker, text) {
  state.speaker = speaker;
  state.line = text;
}

function addItem(state, item) {
  if (!state.inventory.some((it) => it.id === item.id)) state.inventory.push(item);
}

// Talk to Bram: he remembers the phase, and his hint moves the story forward.
export function talkToBram(state) {
  if (state.phase === 'start') {
    state.phase = 'talked';
    setLine(state, 'Old Bram', BRAM_LINES.talked);
  } else if (state.phase === 'talked') {
    setLine(state, 'Old Bram', BRAM_LINES.talked);
  } else if (state.phase === 'jar') {
    setLine(state, 'Old Bram', BRAM_LINES.jar);
  } else if (state.phase === 'dry') {
    setLine(state, 'Old Bram', BRAM_LINES.dry);
  } else {
    setLine(state, 'Old Bram', BRAM_LINES.lit);
  }
  return state;
}

// Take the firefly jar from the paper stall — only after Bram has pointed Pip at it.
export function takeFromStall(state) {
  if (state.phase === 'start') {
    setLine(state, 'Pip', PIP_THOUGHTS.stallIdle);
    return state;
  }
  if (state.phase === 'talked' || state.phase === 'jar') {
    if (!state.jarTaken) {
      state.jarTaken = true;
      addItem(state, { id: 'fireflies', name: 'Jar of Fireflies', kind: 'fireflies' });
      state.phase = 'jar';
      setLine(state, 'Pip', 'The fireflies hum inside the jar, warm as a held breath. Bram nods: “Gently now.”');
    } else {
      setLine(state, 'Pip', 'The stall’s lanterns glow in every colour. The fireflies are already with me.');
    }
    return state;
  }
  setLine(state, 'Pip', 'The stall’s lanterns glow in every colour. Nothing more I need here.');
  return state;
}

// Using an inventory item on a hotspot.
export function useItemOn(state, itemId, hotspotId) {
  if (hotspotId === 'lantern') {
    if (itemId === 'fireflies' && (state.phase === 'jar' || state.phase === 'talked')) {
      state.phase = 'dry';
      setLine(state, 'Pip', 'The fireflies swirl around the wick, and where they touch, the damp lifts like morning mist. The wick steams dry!');
      return state;
    }
    if (itemId === 'tinderbox' && state.phase === 'dry') {
      state.phase = 'lit';
      setLine(state, 'Old Bram', BRAM_LINES.lit);
      return state;
    }
    if (itemId === 'tinderbox') {
      setLine(state, 'Pip', PIP_THOUGHTS.lanternDamp);
      return state;
    }
    if (itemId === 'crane') {
      setLine(state, 'Pip', 'My paper crane flutters toward the lantern, then settles back in my hand. Not yet — the lantern needs a flame first, and my wish can wait.');
      return state;
    }
    setLine(state, 'Pip', PIP_THOUGHTS.lanternDamp);
    return state;
  }
  if (hotspotId === 'bram') {
    if (itemId === 'crane') {
      setLine(state, 'Old Bram', 'A crane, folded with care! Keep it, Pip — when the lantern wakes, send your wish up with it.');
      return state;
    }
    talkToBram(state);
    return state;
  }
  if (hotspotId === 'stall') {
    setLine(state, 'Pip', 'Lanterns in every colour, folded paper cranes, jars of sleeping fireflies. Bram’s stall has everything the festival needs.');
    return state;
  }
  return state;
}

// A plain click on a hotspot with nothing selected.
export function clickHotspot(state, hotspotId) {
  if (state.selectedItem) {
    const item = state.selectedItem;
    state.selectedItem = null;
    return useItemOn(state, item, hotspotId);
  }
  if (hotspotId === 'bram') return talkToBram(state);
  if (hotspotId === 'stall') return takeFromStall(state);
  if (hotspotId === 'lantern') {
    if (state.phase === 'lit') {
      setLine(state, 'Pip', ENDING_LINE);
    } else if (state.phase === 'dry') {
      setLine(state, 'Pip', PIP_THOUGHTS.lanternReady);
    } else if (state.phase === 'jar' || state.phase === 'talked') {
      setLine(state, 'Pip', 'The wick is still damp. The fireflies in my jar could dry it — I should hold the jar to the lantern.');
    } else {
      setLine(state, 'Pip', PIP_THOUGHTS.lanternDamp);
    }
    return state;
  }
  return state;
}

// The cursor's promise for a hotspot right now: what a click will do.
export function cursorFor(state, hotspotId) {
  if (state.selectedItem) {
    const item = state.inventory.find((it) => it.id === state.selectedItem);
    const name = item ? item.name : state.selectedItem;
    if (hotspotId === 'lantern') return `Use ${name} on the Grand Lantern`;
    if (hotspotId === 'bram') return `Show ${name} to Old Bram`;
    return `Use ${name} at the paper stall`;
  }
  const spot = HOTSPOTS.find((h) => h.id === hotspotId);
  return spot ? spot.cursor : '';
}
