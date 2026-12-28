export function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function randomInt(min: number, max: number): number {
  return Math.floor(randomBetween(min, max + 1));
}

export function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function randomHsl(
  hRange: [number, number] = [0, 360],
  s = 80,
  l = 55,
): string {
  return `hsl(${randomBetween(...hRange)}, ${s}%, ${l}%)`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Apply a CSS class temporarily, then remove it after `duration` ms. */
export function flashClass(
  el: HTMLElement,
  className: string,
  duration = 500,
): void {
  el.classList.add(className);
  setTimeout(() => el.classList.remove(className), duration);
}

/** Scramble text character by character then resolve to target. */
export async function scrambleText(
  el: HTMLElement,
  target: string,
  duration = 600,
): Promise<void> {
  const chars = '!@#$%^&*()_+-=[]{}|;:,.<>?/~`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const steps = 12;
  const stepMs = duration / steps;
  for (let i = 0; i < steps; i++) {
    el.textContent = target
      .split('')
      .map((ch) =>
        Math.random() > i / steps ? randomChoice(chars.split('')) : ch,
      )
      .join('');
    await sleep(stepMs);
  }
  el.textContent = target;
}
