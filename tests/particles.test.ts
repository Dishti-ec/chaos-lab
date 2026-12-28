import { describe, it, expect } from 'vitest';
import { createParticle, tickParticle } from '../src/effects/particles.js';

describe('createParticle', () => {
  it('creates a particle at the given position', () => {
    const p = createParticle(100, 200);
    expect(p.x).toBe(100);
    expect(p.y).toBe(200);
  });

  it('starts with life=0', () => {
    const p = createParticle(0, 0);
    expect(p.life).toBe(0);
  });

  it('starts with alpha=1', () => {
    const p = createParticle(0, 0);
    expect(p.alpha).toBe(1);
  });

  it('has a positive radius', () => {
    const p = createParticle(0, 0);
    expect(p.radius).toBeGreaterThan(0);
  });

  it('has a positive maxLife', () => {
    const p = createParticle(0, 0);
    expect(p.maxLife).toBeGreaterThan(0);
  });

  it('produces a valid HSL colour string', () => {
    const p = createParticle(0, 0);
    expect(p.color).toMatch(/^hsl\(/);
  });
});

describe('tickParticle', () => {
  it('advances life by 1 per tick', () => {
    const p = createParticle(0, 0);
    tickParticle(p);
    expect(p.life).toBe(1);
  });

  it('reduces alpha as life increases', () => {
    const p = createParticle(0, 0);
    // Force a short life for predictable results
    p.maxLife = 10;
    tickParticle(p);
    expect(p.alpha).toBeLessThan(1);
  });

  it('applies gravity (vy increases each tick)', () => {
    const p = createParticle(0, 0);
    const initialVy = p.vy;
    tickParticle(p);
    expect(p.vy).toBeGreaterThan(initialVy);
  });

  it('moves position each tick', () => {
    const p = createParticle(50, 50);
    p.vx = 5;
    p.vy = 0;
    tickParticle(p);
    expect(p.x).not.toBe(50);
  });
});
