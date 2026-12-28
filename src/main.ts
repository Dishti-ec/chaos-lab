import './style.css';
import { buildAppHTML, updateCounter, setStatus } from './ui/render.js';
import { initLog, addLogEntry } from './ui/log.js';
import { loadStats, incrementPress } from './ui/stats.js';
import { maybeStackEffects } from './effects/catalogue.js';
import type { EffectContext } from './effects/types.js';

// ─── Bootstrap ───────────────────────────────────────────────────────────────

const appEl = document.getElementById('app');
if (!appEl) throw new Error('No #app element found');

appEl.innerHTML = buildAppHTML();

// ─── DOM refs ────────────────────────────────────────────────────────────────

const btn = document.getElementById('chaos-btn') as HTMLButtonElement;
const canvas = document.getElementById('chaos-canvas') as HTMLCanvasElement;
const container = document.querySelector('.chaos-layout') as HTMLElement;
const countEl = document.getElementById('chaos-count') as HTMLElement;
const statusEl = document.getElementById('chaos-status') as HTMLElement;
const logEl = document.getElementById('chaos-log') as HTMLElement;
const hintEl = document.getElementById('chaos-hint') as HTMLElement;

initLog(logEl);

// ─── State ───────────────────────────────────────────────────────────────────

let stats = loadStats();
let isBusy = false;
const DEFAULT_LABEL = 'CHAOS';

updateCounter(countEl, stats.pressCount);

// ─── Effect context ──────────────────────────────────────────────────────────

function buildContext(): EffectContext {
  return {
    button: btn,
    container,
    canvas,
    updateLabel: (text: string): void => { btn.textContent = text; },
    resetLabel: (): void => { btn.textContent = DEFAULT_LABEL; },
    addToLog: (message: string): void => {
      addLogEntry(message, 'system');
    },
  };
}

// ─── Button handler ──────────────────────────────────────────────────────────

async function triggerChaos(): Promise<void> {
  if (isBusy) return;
  isBusy = true;

  const chosenEffects = maybeStackEffects();
  const ctx = buildContext();

  setStatus(statusEl, 'ACTIVE');
  hintEl.classList.add('hint--hidden');

  // Update stats for primary effect
  stats = incrementPress(stats, chosenEffects[0].id);
  updateCounter(countEl, stats.pressCount);

  // Log the event
  const effectNames = chosenEffects.map((e) => e.name).join(' + ');
  addLogEntry(chosenEffects[0].description, effectNames);

  // Execute all chosen effects in parallel
  await Promise.allSettled(chosenEffects.map((e) => e.execute(ctx)));

  // Brief recovery period to prevent button spam
  setStatus(statusEl, 'RECOVERING');
  await new Promise<void>((resolve) => setTimeout(resolve, 400));

  btn.textContent = DEFAULT_LABEL;
  setStatus(statusEl, 'DORMANT');
  isBusy = false;
}

btn.addEventListener('click', () => void triggerChaos());

// Keyboard shortcut: Space or Enter while focused
btn.addEventListener('keydown', (e: KeyboardEvent) => {
  if (e.key === ' ' || e.key === 'Enter') {
    e.preventDefault();
    void triggerChaos();
  }
});

// ─── Ambient animation ───────────────────────────────────────────────────────

let hue = 0;
function ambientTick(): void {
  hue = (hue + 0.3) % 360;
  document.documentElement.style.setProperty('--ring-hue', String(Math.round(hue)));
  requestAnimationFrame(ambientTick);
}
requestAnimationFrame(ambientTick);
