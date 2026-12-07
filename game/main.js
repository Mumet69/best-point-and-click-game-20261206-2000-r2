// main.js — boots the game: wires the canvas loop, the hotspots, the inventory strip,
// the dialogue box, the cursor that says what answers back, and the keyboard.

// Icons for the inventory strip: small inline pictures, drawn here, loaded from nowhere.
import { renderScene } from './scene.js';
import { OBJECTIVES } from './story.js';
import {
  HOTSPOTS,
  clickHotspot,
  cursorFor,
  newGameState,
} from './puzzles.js';

const ITEM_ICONS = {
  tinderbox:
    '<svg viewBox="0 0 40 40"><rect x="6" y="16" width="28" height="16" rx="3" fill="#c9973f" stroke="#7a5a1a" stroke-width="2"/><rect x="10" y="10" width="20" height="8" rx="2" fill="#e8b64c" stroke="#7a5a1a" stroke-width="2"/><path d="M28 8 L34 2" stroke="#f5e9c8" stroke-width="2.5" stroke-linecap="round"/><circle cx="35" cy="3" r="2.5" fill="#ffd98a"/></svg>',
  crane:
    '<svg viewBox="0 0 40 40"><path d="M20 6 L30 20 L20 34 L10 20 Z" fill="#e8e4f5" stroke="#9a8fc0" stroke-width="1.5"/><path d="M20 6 L26 14 L20 20 L14 14 Z" fill="#c94f43"/><path d="M20 20 L34 28 L20 26 Z" fill="#f2e3c2" stroke="#9a8fc0" stroke-width="1.5"/><circle cx="18" cy="12" r="1.4" fill="#241a12"/></svg>',
  fireflies:
    '<svg viewBox="0 0 40 40"><rect x="10" y="8" width="20" height="28" rx="6" fill="#bfe3f2" opacity="0.85" stroke="#5a7a8a" stroke-width="2"/><rect x="8" y="4" width="24" height="6" rx="2" fill="#8a6d3b"/><circle cx="17" cy="18" r="3" fill="#d8ff9a"/><circle cx="24" cy="26" r="2.5" fill="#eaffb0"/><circle cx="21" cy="14" r="2" fill="#c8f58a"/></svg>',
};

const state = newGameState();

const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');
const dialogueSpeaker = document.querySelector('#dialogue .speaker');
const dialogueLine = document.querySelector('#dialogue .line');
const inventoryEl = document.getElementById('inventory');
const cursorLabel = document.getElementById('cursor-label');
const objectiveEl = document.getElementById('objective');
const hotspotsEl = document.getElementById('hotspots');

function renderDialogue() {
  dialogueSpeaker.textContent = state.speaker;
  dialogueLine.textContent = state.line;
  objectiveEl.textContent = OBJECTIVES[state.phase];
}

function renderInventory() {
  inventoryEl.querySelectorAll('.inv-item').forEach((el) => el.remove());
  for (const item of state.inventory) {
    const btn = document.createElement('button');
    btn.className = 'inv-item' + (state.selectedItem === item.id ? ' selected' : '');
    btn.dataset.item = item.id;
    btn.setAttribute('aria-pressed', state.selectedItem === item.id ? 'true' : 'false');
    btn.innerHTML = `${ITEM_ICONS[item.kind] || ''}<span class="name">${item.name}</span>`;
    btn.addEventListener('click', () => {
      state.selectedItem = state.selectedItem === item.id ? null : item.id;
      renderInventory();
    });
    inventoryEl.appendChild(btn);
  }
}

function refresh() {
  renderDialogue();
  renderInventory();
}

function buildHotspots() {
  for (const spot of HOTSPOTS) {
    const btn = document.createElement('button');
    btn.className = 'hotspot';
    btn.dataset.hotspot = spot.id;
    btn.style.left = `${spot.x}px`;
    btn.style.top = `${spot.y}px`;
    btn.innerHTML = `<span class="dot"></span>${spot.label}`;
    btn.addEventListener('click', () => {
      clickHotspot(state, spot.id);
      refresh();
    });
    btn.addEventListener('mouseenter', () => {
      cursorLabel.textContent = cursorFor(state, spot.id);
      cursorLabel.style.display = 'block';
    });
    btn.addEventListener('mouseleave', () => {
      cursorLabel.style.display = 'none';
    });
    hotspotsEl.appendChild(btn);
  }
}

document.addEventListener('mousemove', (event) => {
  cursorLabel.style.left = `${event.clientX}px`;
  cursorLabel.style.top = `${event.clientY}px`;
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    state.selectedItem = null;
    renderInventory();
  }
  const n = Number.parseInt(event.key, 10);
  if (n >= 1 && n <= state.inventory.length) {
    const item = state.inventory[n - 1];
    state.selectedItem = state.selectedItem === item.id ? null : item.id;
    renderInventory();
  }
});

function frame(t) {
  renderScene(ctx, state, t);
  requestAnimationFrame(frame);
}

buildHotspots();
refresh();
requestAnimationFrame(frame);
