import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  randomBetween,
  randomInt,
  randomChoice,
  randomHsl,
  clamp,
  lerp,
  sleep,
  flashClass,
} from '../src/effects/utils.js';

describe('randomBetween', () => {
  it('returns a number within [min, max]', () => {
    for (let i = 0; i < 200; i++) {
      const val = randomBetween(5, 10);
      expect(val).toBeGreaterThanOrEqual(5);
      expect(val).toBeLessThanOrEqual(10);
    }
  });

  it('returns min when min equals max', () => {
    expect(randomBetween(7, 7)).toBe(7);
  });
});

describe('randomInt', () => {
  it('returns an integer', () => {
    for (let i = 0; i < 100; i++) {
      const val = randomInt(1, 10);
      expect(Number.isInteger(val)).toBe(true);
    }
  });

  it('returns values within inclusive [min, max]', () => {
    const seen = new Set<number>();
    for (let i = 0; i < 1000; i++) {
      seen.add(randomInt(1, 3));
    }
    expect(seen.has(1)).toBe(true);
    expect(seen.has(2)).toBe(true);
    expect(seen.has(3)).toBe(true);
    expect(seen.size).toBe(3);
  });
});

describe('randomChoice', () => {
  it('returns an element from the array', () => {
    const arr = ['a', 'b', 'c'];
    for (let i = 0; i < 50; i++) {
      expect(arr).toContain(randomChoice(arr));
    }
  });

  it('returns the only element from a singleton array', () => {
    expect(randomChoice([42])).toBe(42);
  });
});

describe('randomHsl', () => {
  it('returns a valid HSL string', () => {
    const hsl = randomHsl();
    expect(hsl).toMatch(/^hsl\(\d+(\.\d+)?, \d+%, \d+%\)$/);
  });

  it('respects the hue range', () => {
    for (let i = 0; i < 50; i++) {
      const hsl = randomHsl([200, 240]);
      const hue = parseFloat(hsl.replace('hsl(', ''));
      expect(hue).toBeGreaterThanOrEqual(200);
      expect(hue).toBeLessThanOrEqual(240);
    }
  });
});

describe('clamp', () => {
  it('clamps below min', () => expect(clamp(-5, 0, 10)).toBe(0));
  it('clamps above max', () => expect(clamp(15, 0, 10)).toBe(10));
  it('passes through values in range', () => expect(clamp(5, 0, 10)).toBe(5));
  it('handles min boundary', () => expect(clamp(0, 0, 10)).toBe(0));
  it('handles max boundary', () => expect(clamp(10, 0, 10)).toBe(10));
});

describe('lerp', () => {
  it('returns a at t=0', () => expect(lerp(0, 100, 0)).toBe(0));
  it('returns b at t=1', () => expect(lerp(0, 100, 1)).toBe(100));
  it('returns midpoint at t=0.5', () => expect(lerp(0, 100, 0.5)).toBe(50));
  it('works with negative values', () => expect(lerp(-10, 10, 0.5)).toBe(0));
});

describe('sleep', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('resolves after the specified delay', async () => {
    const promise = sleep(500);
    vi.advanceTimersByTime(500);
    await expect(promise).resolves.toBeUndefined();
  });
});

describe('flashClass', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('adds the class immediately', () => {
    const el = document.createElement('div');
    flashClass(el, 'test-class', 300);
    expect(el.classList.contains('test-class')).toBe(true);
  });

  it('removes the class after the duration', () => {
    const el = document.createElement('div');
    flashClass(el, 'test-class', 300);
    vi.advanceTimersByTime(300);
    expect(el.classList.contains('test-class')).toBe(false);
  });
});
