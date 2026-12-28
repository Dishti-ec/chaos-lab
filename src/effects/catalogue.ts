import type { Effect, EffectContext } from './types.js';
import { randomBetween, randomChoice, randomHsl, sleep, flashClass, scrambleText } from './utils.js';
import { burstParticles } from './particles.js';

// ─── Effect implementations ─────────────────────────────────────────────────

function colorStorm(ctx: EffectContext): void {
  ctx.updateLabel('CHROMATIC OVERLOAD');
  let steps = 0;
  const max = 30;
  const interval = setInterval(() => {
    document.documentElement.style.setProperty(
      '--bg',
      randomHsl([0, 360], 70, 8),
    );
    document.documentElement.style.setProperty(
      '--accent',
      randomHsl([0, 360], 100, 60),
    );
    steps++;
    if (steps >= max) {
      clearInterval(interval);
      document.documentElement.style.removeProperty('--bg');
      document.documentElement.style.removeProperty('--accent');
      ctx.resetLabel();
    }
  }, 60);
}

function screenShake(ctx: EffectContext): void {
  ctx.updateLabel('SEISMIC EVENT');
  flashClass(ctx.container, 'shake', 800);
  setTimeout(() => ctx.resetLabel(), 900);
}

function particleExplosion(ctx: EffectContext): void {
  ctx.updateLabel('DETONATION');
  const rect = ctx.button.getBoundingClientRect();
  burstParticles(
    ctx.canvas,
    rect.left + rect.width / 2,
    rect.top + rect.height / 2,
    80,
  );
  setTimeout(() => ctx.resetLabel(), 1200);
}

function buttonEscape(ctx: EffectContext): void {
  ctx.updateLabel('RUN.');
  const btn = ctx.button;
  const moves = 8;
  let count = 0;
  const pad = 100;

  function flee(): void {
    if (count >= moves) {
      btn.style.transform = '';
      btn.style.transition = '';
      ctx.resetLabel();
      return;
    }
    const maxX = window.innerWidth - btn.offsetWidth - pad;
    const maxY = window.innerHeight - btn.offsetHeight - pad;
    const x = randomBetween(-maxX / 2, maxX / 2);
    const y = randomBetween(-maxY / 2, maxY / 2);
    btn.style.transition = 'transform 0.15s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    btn.style.transform = `translate(${x}px, ${y}px)`;
    count++;
    setTimeout(flee, 180);
  }

  flee();
}

async function textScramble(ctx: EffectContext): Promise<void> {
  const messages = [
    'REALITY.EXE HAS CRASHED',
    'NULL POINTER EXCEPTION',
    'ENTROPY MAXIMISED',
    'DIVIDE BY ZERO',
    'STACK OVERFLOW',
    'UNDEFINED BEHAVIOUR',
    'OUT OF BOUNDS',
    'KERNEL PANIC',
  ];
  await scrambleText(ctx.button, randomChoice(messages), 700);
  await sleep(800);
  await scrambleText(ctx.button, 'CHAOS', 500);
}

function gravityFlip(ctx: EffectContext): void {
  ctx.updateLabel('GRAVITATIONAL ANOMALY');
  flashClass(ctx.container, 'flip', 1200);
  setTimeout(() => ctx.resetLabel(), 1300);
}

function matrixRain(ctx: EffectContext): void {
  ctx.updateLabel('ENTERING THE MATRIX');
  const canvas = ctx.canvas;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = 'block';
  canvas.style.opacity = '0.85';

  const c = canvas.getContext('2d')!;
  const cols = Math.floor(canvas.width / 16);
  const drops: number[] = Array(cols).fill(1);
  const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01';
  let frame = 0;
  const maxFrames = 120;

  function draw(): void {
    c.fillStyle = 'rgba(10, 10, 15, 0.08)';
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.fillStyle = '#00ff41';
    c.font = '14px Space Mono, monospace';

    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      c.fillText(text, i * 16, drops[i] * 16);
      if (drops[i] * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }

    frame++;
    if (frame < maxFrames) {
      requestAnimationFrame(draw);
    } else {
      c.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.display = 'none';
      canvas.style.opacity = '1';
      ctx.resetLabel();
    }
  }

  requestAnimationFrame(draw);
}

function dimensionWarp(ctx: EffectContext): void {
  ctx.updateLabel('WARPING SPACETIME');
  const btn = ctx.button;
  let scale = 1;
  let dir = 1;
  let steps = 0;
  const max = 20;
  const id = setInterval(() => {
    scale += dir * 0.08;
    if (scale > 1.6 || scale < 0.5) dir *= -1;
    btn.style.transform = `scale(${scale}) rotate(${scale * 20}deg)`;
    steps++;
    if (steps >= max) {
      clearInterval(id);
      btn.style.transform = '';
      ctx.resetLabel();
    }
  }, 60);
}

function pixelDissolve(ctx: EffectContext): void {
  ctx.updateLabel('DISSOLVING REALITY');
  flashClass(ctx.container, 'dissolve', 1000);
  setTimeout(() => ctx.resetLabel(), 1100);
}

function typewriterMessage(ctx: EffectContext): void {
  const lines = [
    'You pressed it.',
    'Bold choice.',
    'Nothing will ever be the same.',
    'The universe acknowledged this.',
    'Somewhere a butterfly screamed.',
    'The button felt that.',
    'Chaos: acknowledged.',
    'You have been chosen.',
  ];
  const msg = randomChoice(lines);
  ctx.addToLog(msg);
  ctx.updateLabel('MESSAGE INCOMING');
  setTimeout(() => ctx.resetLabel(), 1500);
}

function colorInvert(ctx: EffectContext): void {
  ctx.updateLabel('INVERTED');
  flashClass(ctx.container, 'invert', 800);
  setTimeout(() => ctx.resetLabel(), 900);
}

function strobeLight(ctx: EffectContext): void {
  ctx.updateLabel('STROBE');
  let flashes = 0;
  const max = 10;
  const id = setInterval(() => {
    document.documentElement.style.setProperty(
      '--bg',
      flashes % 2 === 0 ? '#ffffff' : '#0a0a0f',
    );
    document.documentElement.style.setProperty(
      '--text',
      flashes % 2 === 0 ? '#0a0a0f' : '#e8e8f0',
    );
    flashes++;
    if (flashes >= max) {
      clearInterval(id);
      document.documentElement.style.removeProperty('--bg');
      document.documentElement.style.removeProperty('--text');
      ctx.resetLabel();
    }
  }, 80);
}

function sizeExplosion(ctx: EffectContext): void {
  ctx.updateLabel('SUPERSIZED');
  const btn = ctx.button;
  btn.style.transition = 'transform 0.3s ease-out';
  btn.style.transform = `scale(${randomBetween(1.5, 2.5)})`;
  setTimeout(() => {
    btn.style.transform = 'scale(1)';
    setTimeout(() => {
      btn.style.transition = '';
      ctx.resetLabel();
    }, 300);
  }, 600);
}

function counterIncrease(ctx: EffectContext): void {
  const countEl = document.getElementById('chaos-count');
  if (!countEl) return;
  flashClass(countEl, 'count-flash', 400);
  ctx.updateLabel('COUNTING CHAOS');
  setTimeout(() => ctx.resetLabel(), 600);
}

function nothing(_ctx: EffectContext): void {
  // Intentionally does nothing — the best chaos
}

// ─── Catalogue ───────────────────────────────────────────────────────────────

export const effects: Effect[] = [
  {
    id: 'color-storm',
    name: 'Chromatic Overload',
    description: 'Floods the screen with random colours.',
    weight: 10,
    execute: colorStorm,
  },
  {
    id: 'screen-shake',
    name: 'Seismic Event',
    description: 'Shakes the entire interface.',
    weight: 12,
    execute: screenShake,
  },
  {
    id: 'particle-explosion',
    name: 'Detonation',
    description: 'Explodes a burst of particles from the button.',
    weight: 15,
    execute: particleExplosion,
  },
  {
    id: 'button-escape',
    name: 'Button Escape',
    description: 'The button tries to flee.',
    weight: 10,
    execute: buttonEscape,
  },
  {
    id: 'text-scramble',
    name: 'Text Scramble',
    description: 'Scrambles the button label into error messages.',
    weight: 10,
    execute: textScramble,
  },
  {
    id: 'gravity-flip',
    name: 'Gravity Flip',
    description: 'Flips the entire interface upside down.',
    weight: 8,
    execute: gravityFlip,
  },
  {
    id: 'matrix-rain',
    name: 'Matrix Rain',
    description: 'Rains katakana characters across the screen.',
    weight: 8,
    execute: matrixRain,
  },
  {
    id: 'dimension-warp',
    name: 'Dimension Warp',
    description: 'Warps the button through scale and rotation.',
    weight: 10,
    execute: dimensionWarp,
  },
  {
    id: 'pixel-dissolve',
    name: 'Pixel Dissolve',
    description: 'Dissolves and reconstructs the interface.',
    weight: 8,
    execute: pixelDissolve,
  },
  {
    id: 'typewriter',
    name: 'Message Incoming',
    description: 'Delivers a cryptic message from the void.',
    weight: 12,
    execute: typewriterMessage,
  },
  {
    id: 'invert',
    name: 'Colour Invert',
    description: 'Inverts all colours instantly.',
    weight: 10,
    execute: colorInvert,
  },
  {
    id: 'strobe',
    name: 'Strobe Light',
    description: 'Briefly strobes the background.',
    weight: 6,
    execute: strobeLight,
  },
  {
    id: 'size-explosion',
    name: 'Supersized',
    description: 'Briefly enlarges the button.',
    weight: 10,
    execute: sizeExplosion,
  },
  {
    id: 'counter',
    name: 'Count Flash',
    description: 'Highlights the chaos counter.',
    weight: 8,
    execute: counterIncrease,
  },
  {
    id: 'nothing',
    name: 'Silence',
    description: 'Absolutely nothing happens. The cruelest chaos.',
    weight: 3,
    execute: nothing,
  },
];

export function pickEffect(): Effect {
  const totalWeight = effects.reduce((sum, e) => sum + e.weight, 0);
  let roll = Math.random() * totalWeight;
  for (const effect of effects) {
    roll -= effect.weight;
    if (roll <= 0) return effect;
  }
  return effects[effects.length - 1];
}

export function pickEffects(count: number): Effect[] {
  const picks: Effect[] = [];
  for (let i = 0; i < count; i++) picks.push(pickEffect());
  return picks;
}

/** Occasionally stack two effects simultaneously for extra chaos. */
export function maybeStackEffects(): Effect[] {
  const roll = Math.random();
  if (roll < 0.15) return [pickEffect(), pickEffect()]; // 15% chance of double chaos
  if (roll < 0.03) return [pickEffect(), pickEffect(), pickEffect()]; // 3% triple chaos
  return [pickEffect()];
}
