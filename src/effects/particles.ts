import type { Particle } from './types.js';
import { randomBetween, randomHsl } from './utils.js';

export function createParticle(x: number, y: number): Particle {
  const angle = randomBetween(0, Math.PI * 2);
  const speed = randomBetween(2, 10);
  return {
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: randomBetween(3, 8),
    color: randomHsl(),
    alpha: 1,
    life: 0,
    maxLife: randomBetween(40, 90),
  };
}

export function tickParticle(p: Particle): void {
  p.x += p.vx;
  p.y += p.vy;
  p.vy += 0.3; // gravity
  p.vx *= 0.98;
  p.life++;
  p.alpha = 1 - p.life / p.maxLife;
  p.radius *= 0.99;
}

export function drawParticle(ctx: CanvasRenderingContext2D, p: Particle): void {
  ctx.save();
  ctx.globalAlpha = Math.max(0, p.alpha);
  ctx.fillStyle = p.color;
  ctx.shadowColor = p.color;
  ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.arc(p.x, p.y, Math.max(0, p.radius), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function burstParticles(
  canvas: HTMLCanvasElement,
  x: number,
  y: number,
  count = 60,
): void {
  const rawCtx = canvas.getContext('2d');
  if (!rawCtx) return;
  const ctx: CanvasRenderingContext2D = rawCtx;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = 'block';

  const particles: Particle[] = Array.from({ length: count }, () =>
    createParticle(x, y),
  );

  function frame(): void {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      tickParticle(p);
      drawParticle(ctx, p);
    }
    const alive = particles.filter((p) => p.life < p.maxLife);
    if (alive.length === 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.display = 'none';
      return;
    }
    particles.length = 0;
    particles.push(...alive);
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}
