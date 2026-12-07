// scene.js — paints the night-market alley on the canvas, one clear job: the picture.
// Every picture in the game comes from here: sky, moon, rooftops, string lights, stalls,
// the Grand Lantern, Pip, Old Bram, fireflies, and the lanterns that rise when the festival begins.

function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const STARS = (() => {
  const rnd = seededRandom(20261206);
  const out = [];
  for (let i = 0; i < 130; i++) {
    out.push({ x: rnd() * 1280, y: rnd() * 420, r: 0.6 + rnd() * 1.6, tw: rnd() * 6.28 });
  }
  return out;
})();

const FIREFLIES = (() => {
  const rnd = seededRandom(77);
  const out = [];
  for (let i = 0; i < 14; i++) {
    out.push({ x: 980 + rnd() * 220, y: 430 + rnd() * 160, ph: rnd() * 6.28, sp: 0.4 + rnd() * 0.8 });
  }
  return out;
})();

function drawSky(ctx, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 800);
  sky.addColorStop(0, '#0a0d2b');
  sky.addColorStop(0.45, '#1b1745');
  sky.addColorStop(0.75, '#3a2350');
  sky.addColorStop(1, '#120e2e');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1280, 800);
  for (const s of STARS) {
    const a = 0.45 + 0.4 * Math.sin(t * 0.001 + s.tw);
    ctx.globalAlpha = a;
    ctx.fillStyle = '#fff6cf';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, 6.2832);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawMoon(ctx) {
  const g = ctx.createRadialGradient(1120, 110, 20, 1120, 110, 130);
  g.addColorStop(0, 'rgba(255, 244, 200, 0.9)');
  g.addColorStop(0.35, 'rgba(255, 236, 170, 0.35)');
  g.addColorStop(1, 'rgba(255, 236, 170, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(960, -20, 320, 280);
  ctx.fillStyle = '#ffedb0';
  ctx.beginPath();
  ctx.arc(1120, 110, 52, 0, 6.2832);
  ctx.fill();
  ctx.fillStyle = 'rgba(214, 178, 110, 0.55)';
  ctx.beginPath();
  ctx.arc(1102, 96, 9, 0, 6.2832);
  ctx.arc(1136, 126, 12, 0, 6.2832);
  ctx.arc(1112, 132, 6, 0, 6.2832);
  ctx.fill();
}

function drawRooftops(ctx) {
  ctx.fillStyle = '#141033';
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.lineTo(0, 400); ctx.lineTo(90, 360); ctx.lineTo(180, 400); ctx.lineTo(180, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#100c2c';
  ctx.beginPath();
  ctx.moveTo(1100, 470);
  ctx.lineTo(1100, 390); ctx.lineTo(1190, 350); ctx.lineTo(1280, 390); ctx.lineTo(1280, 470);
  ctx.closePath();
  ctx.fill();
  // Lit windows on the rooftops.
  ctx.fillStyle = '#ffd98a';
  ctx.fillRect(60, 408, 18, 22);
  ctx.fillRect(118, 412, 14, 18);
  ctx.fillRect(1150, 402, 16, 20);
  ctx.fillRect(1210, 410, 14, 18);
}

function drawStringLights(ctx, t) {
  const strands = [
    { x0: 60, y0: 150, x1: 640, y1: 120 },
    { x0: 640, y0: 120, x1: 1230, y1: 160 },
  ];
  for (const s of strands) {
    ctx.strokeStyle = 'rgba(60, 40, 20, 0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(s.x0, s.y0);
    ctx.quadraticCurveTo((s.x0 + s.x1) / 2, Math.max(s.y0, s.y1) + 55, s.x1, s.y1);
    ctx.stroke();
    const bulbs = ['#ff5a4e', '#ffb347', '#7ddc8a', '#6fb7ff', '#ff8fd1', '#ffe066'];
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      const x = s.x0 + (s.x1 - s.x0) * u;
      const y = (1 - u) * (1 - u) * s.y0 + 2 * (1 - u) * u * (Math.max(s.y0, s.y1) + 55) + u * u * s.y1;
      const glow = 0.55 + 0.35 * Math.sin(t * 0.002 + i * 1.7);
      ctx.globalAlpha = glow;
      ctx.fillStyle = bulbs[i % bulbs.length];
      ctx.beginPath();
      ctx.arc(x, y + 8, 7, 0, 6.2832);
      ctx.fill();
      ctx.globalAlpha = glow * 0.35;
      ctx.beginPath();
      ctx.arc(x, y + 8, 14, 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

function drawGround(ctx) {
  const g = ctx.createLinearGradient(0, 470, 0, 800);
  g.addColorStop(0, '#2c2140');
  g.addColorStop(1, '#171130');
  ctx.fillStyle = g;
  ctx.fillRect(0, 470, 1280, 330);
  // Cobblestones: staggered rows of soft rounded stones.
  ctx.fillStyle = 'rgba(255, 220, 150, 0.07)';
  for (let row = 0; row < 7; row++) {
    for (let col = -1; col < 16; col++) {
      const x = col * 86 + (row % 2) * 43;
      const y = 500 + row * 44;
      ctx.beginPath();
      ctx.ellipse(x, y, 38, 16, 0, 0, 6.2832);
      ctx.fill();
    }
  }
}

function drawTeaStall(ctx, t) {
  // Old Bram's tea stall, left side.
  ctx.fillStyle = '#3a2418';
  ctx.fillRect(70, 380, 210, 14);
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(82, 394, 12, 110);
  ctx.fillRect(256, 394, 12, 110);
  ctx.fillStyle = '#7a4a2a';
  ctx.fillRect(70, 470, 210, 34);
  // Striped awning.
  for (let i = 0; i < 7; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#c94f43' : '#f2e3c2';
    ctx.fillRect(66 + i * 32, 352, 32, 30);
  }
  // Teapot with rising steam.
  ctx.fillStyle = '#8a6fd0';
  ctx.beginPath();
  ctx.ellipse(150, 452, 26, 18, 0, 0, 6.2832);
  ctx.fill();
  ctx.fillRect(142, 428, 16, 10);
  ctx.strokeStyle = 'rgba(240, 235, 255, 0.6)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i < 3; i++) {
    const x = 138 + i * 12;
    const wob = Math.sin(t * 0.002 + i * 2) * 5;
    ctx.moveTo(x, 424);
    ctx.quadraticCurveTo(x + wob, 400, x - wob, 378);
  }
  ctx.stroke();
  // Cups and a small lantern on the counter.
  ctx.fillStyle = '#e8b64c';
  ctx.fillRect(210, 452, 22, 16);
  ctx.fillRect(238, 452, 22, 16);
  ctx.fillStyle = '#ff9d5c';
  ctx.beginPath();
  ctx.arc(120, 360, 12, 0, 6.2832);
  ctx.fill();
}

function drawPaperStall(ctx, t) {
  // The paper stall, right side: stacked lanterns and the firefly jar.
  ctx.fillStyle = '#2e1c33';
  ctx.fillRect(1010, 430, 210, 74);
  ctx.fillStyle = '#4a2c44';
  ctx.fillRect(1010, 430, 210, 10);
  const colors = ['#ff6b5e', '#ffb347', '#7ddc8a', '#6fb7ff', '#ff8fd1'];
  for (let i = 0; i < 5; i++) {
    const x = 1030 + i * 38;
    const sway = Math.sin(t * 0.0012 + i * 1.3) * 3;
    ctx.fillStyle = colors[i];
    ctx.beginPath();
    ctx.ellipse(x + sway, 408, 16, 20, 0, 0, 6.2832);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.fillRect(x + sway - 2, 392, 4, 32);
  }
  // Firefly jar on the counter (glows while the jar is still here).
  ctx.fillStyle = 'rgba(200, 230, 255, 0.5)';
  ctx.fillRect(1152, 396, 34, 36);
  ctx.fillStyle = '#8a6d3b';
  ctx.fillRect(1150, 390, 38, 8);
}

function drawGrandLantern(ctx, state, t) {
  // The Grand Lantern: the scene's focal point, centre stage on its wooden stand.
  const cx = 640;
  const lit = state.phase === 'lit';
  const drying = state.phase === 'dry';
  if (lit) {
    const g = ctx.createRadialGradient(cx, 330, 30, cx, 330, 260);
    g.addColorStop(0, 'rgba(255, 190, 90, 0.55)');
    g.addColorStop(1, 'rgba(255, 190, 90, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(cx - 260, 70, 520, 520);
  }
  ctx.fillStyle = '#4a2e1c';
  ctx.fillRect(cx - 90, 470, 180, 16);
  ctx.fillRect(cx - 70, 486, 12, 20);
  ctx.fillRect(cx + 58, 486, 12, 20);
  // Stand poles.
  ctx.fillRect(cx - 96, 300, 10, 172);
  ctx.fillRect(cx + 86, 300, 10, 172);
  // The paper body.
  const sway = Math.sin(t * 0.0009) * 4;
  const body = ctx.createLinearGradient(cx - 70, 210, cx + 70, 210);
  if (lit) {
    body.addColorStop(0, '#ffb347');
    body.addColorStop(0.5, '#ffe9a8');
    body.addColorStop(1, '#ff9d5c');
  } else if (drying) {
    body.addColorStop(0, '#c9a86a');
    body.addColorStop(0.5, '#e8d5a4');
    body.addColorStop(1, '#b98a4e');
  } else {
    body.addColorStop(0, '#8a7a5c');
    body.addColorStop(0.5, '#b8a888');
    body.addColorStop(1, '#7a6a4c');
  }
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.ellipse(cx + sway, 300, 78, 96, 0, 0, 6.2832);
  ctx.fill();
  ctx.strokeStyle = 'rgba(60, 40, 20, 0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(cx + sway, 300, 78, 96, 0, 0, 6.2832);
  ctx.stroke();
  // Ribs.
  ctx.strokeStyle = 'rgba(60, 40, 20, 0.45)';
  ctx.lineWidth = 2;
  for (const dy of [-60, -20, 20, 60]) {
    ctx.beginPath();
    ctx.ellipse(cx + sway, 300 + dy, 74 - Math.abs(dy) * 0.35, 10, 0, 0, 6.2832);
    ctx.stroke();
  }
  // Caps and hanging tassel.
  ctx.fillStyle = '#6b4a26';
  ctx.fillRect(cx + sway - 26, 196, 52, 14);
  ctx.fillRect(cx + sway - 26, 390, 52, 12);
  ctx.strokeStyle = '#c94f43';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx + sway, 402);
  ctx.quadraticCurveTo(cx + sway + Math.sin(t * 0.002) * 8, 430, cx + sway, 452);
  ctx.stroke();
  ctx.fillStyle = '#c94f43';
  ctx.beginPath();
  ctx.arc(cx + sway, 458, 7, 0, 6.2832);
  ctx.fill();
  if (lit) {
    ctx.fillStyle = 'rgba(255, 240, 180, 0.9)';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦', cx + sway, 306);
  }
}

function drawPip(ctx, t) {
  // Pip, the lantern-maker: round hat, red scarf, apron — readable by silhouette.
  const x = 470;
  const y = 520;
  const bob = Math.sin(t * 0.002) * 2;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x, y + 96, 42, 10, 0, 0, 6.2832);
  ctx.fill();
  // Apron dress.
  ctx.fillStyle = '#3f6fb5';
  ctx.beginPath();
  ctx.moveTo(x - 26, y + 20);
  ctx.lineTo(x + 26, y + 20);
  ctx.lineTo(x + 34, y + 92);
  ctx.lineTo(x - 34, y + 92);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2e3c2';
  ctx.beginPath();
  ctx.moveTo(x - 20, y + 24);
  ctx.lineTo(x + 20, y + 24);
  ctx.lineTo(x + 26, y + 88);
  ctx.lineTo(x - 26, y + 88);
  ctx.closePath();
  ctx.fill();
  // Arms.
  ctx.strokeStyle = '#e8b98a';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 22, y + 34);
  ctx.lineTo(x - 40, y + 58);
  ctx.moveTo(x + 22, y + 34);
  ctx.lineTo(x + 40, y + 56);
  ctx.stroke();
  // Head and round hat.
  ctx.fillStyle = '#f2c89a';
  ctx.beginPath();
  ctx.arc(x, y + bob, 20, 0, 6.2832);
  ctx.fill();
  ctx.fillStyle = '#7a4a2a';
  ctx.beginPath();
  ctx.arc(x, y - 8 + bob, 21, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(x - 26, y - 10 + bob, 52, 6);
  // Red scarf, fluttering.
  ctx.strokeStyle = '#c94f43';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x - 18, y + 18 + bob);
  ctx.quadraticCurveTo(x - 34, y + 26 + bob + Math.sin(t * 0.003) * 4, x - 44, y + 40 + bob);
  ctx.stroke();
  // Face: two eyes and a smile.
  ctx.fillStyle = '#241a12';
  ctx.beginPath();
  ctx.arc(x - 7, y - 2 + bob, 2.2, 0, 6.2832);
  ctx.arc(x + 7, y - 2 + bob, 2.2, 0, 6.2832);
  ctx.fill();
  ctx.strokeStyle = '#241a12';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y + 4 + bob, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
}

function drawBram(ctx, t) {
  // Old Bram, seated behind his tea stall: white beard, teal robe, warm and watchful.
  const x = 175;
  const y = 430;
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(x, y + 74, 46, 10, 0, 0, 6.2832);
  ctx.fill();
  ctx.fillStyle = '#2e6b6b';
  ctx.beginPath();
  ctx.moveTo(x - 30, y + 10);
  ctx.lineTo(x + 30, y + 10);
  ctx.lineTo(x + 38, y + 72);
  ctx.lineTo(x - 38, y + 72);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2e9d8';
  ctx.beginPath();
  ctx.arc(x, y - 6, 19, 0, 6.2832);
  ctx.fill();
  // White beard.
  ctx.fillStyle = '#f7f3ea';
  ctx.beginPath();
  ctx.moveTo(x - 14, y + 2);
  ctx.quadraticCurveTo(x, y + 34, x + 14, y + 2);
  ctx.quadraticCurveTo(x, y + 12, x - 14, y + 2);
  ctx.fill();
  // Spectacles and eyebrows.
  ctx.strokeStyle = '#241a12';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x - 7, y - 10, 5, 0, 6.2832);
  ctx.arc(x + 7, y - 10, 5, 0, 6.2832);
  ctx.moveTo(x - 2, y - 10);
  ctx.lineTo(x + 2, y - 10);
  ctx.stroke();
  // A steaming cup in his hand.
  ctx.fillStyle = '#e8b64c';
  ctx.fillRect(x + 26, y + 34, 14, 12);
  ctx.strokeStyle = 'rgba(240, 235, 255, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 33, y + 32);
  ctx.quadraticCurveTo(x + 33 + Math.sin(t * 0.002) * 3, y + 20, x + 33, y + 12);
  ctx.stroke();
}

function drawFireflies(ctx, state, t) {
  if (state.jarTaken) return;
  for (const f of FIREFLIES) {
    const x = f.x + Math.sin(t * 0.0006 * f.sp + f.ph) * 18;
    const y = f.y + Math.cos(t * 0.0008 * f.sp + f.ph) * 12;
    const a = 0.35 + 0.5 * Math.abs(Math.sin(t * 0.002 + f.ph));
    ctx.globalAlpha = a;
    ctx.fillStyle = '#d8ff9a';
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, 6.2832);
    ctx.fill();
    ctx.globalAlpha = a * 0.3;
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, 6.2832);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawRisingLanterns(ctx, state, t) {
  if (state.phase !== 'lit') return;
  const rnd = seededRandom(4242);
  for (let i = 0; i < 9; i++) {
    const u = ((t * 0.00004 * (1 + (i % 3) * 0.4) + rnd()) % 1);
    const x = 120 + rnd() * 1040 + Math.sin(t * 0.001 + i) * 12;
    const y = 620 - u * 560;
    const a = u < 0.1 ? u * 10 : u > 0.85 ? (1 - u) * 6.6 : 1;
    ctx.globalAlpha = Math.max(0, Math.min(1, a));
    ctx.fillStyle = ['#ff8a5c', '#ffb347', '#ff6b8a', '#ffd166'][i % 4];
    ctx.beginPath();
    ctx.ellipse(x, y, 16, 20, 0, 0, 6.2832);
    ctx.fill();
    ctx.globalAlpha = Math.max(0, Math.min(1, a)) * 0.4;
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, 6.2832);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Celebration text in the sky.
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('The festival begins!', 640, 120);
}

// The one entry point: paint the whole scene for a game state at time t (ms).
export function renderScene(ctx, state, t) {
  ctx.clearRect(0, 0, 1280, 800);
  drawSky(ctx, t);
  drawMoon(ctx);
  drawRooftops(ctx);
  drawStringLights(ctx, t);
  drawGround(ctx);
  drawTeaStall(ctx, t);
  drawPaperStall(ctx, t);
  drawGrandLantern(ctx, state, t);
  drawBram(ctx, t);
  drawPip(ctx, t);
  drawFireflies(ctx, state, t);
  drawRisingLanterns(ctx, state, t);
}
