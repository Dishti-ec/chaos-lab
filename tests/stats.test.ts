import { describe, it, expect, beforeEach } from 'vitest';
import { loadStats, incrementPress } from '../src/ui/stats.js';

// jsdom provides localStorage via vitest's jsdom environment

describe('loadStats', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns zero counts when no stored data exists', () => {
    const stats = loadStats();
    expect(stats.pressCount).toBe(0);
    expect(stats.effectCounts).toEqual({});
  });

  it('restores persisted press count', () => {
    localStorage.setItem(
      'chaos-lab:stats',
      JSON.stringify({ pressCount: 42, effectCounts: { 'shake': 10 } }),
    );
    const stats = loadStats();
    expect(stats.pressCount).toBe(42);
    expect(stats.effectCounts['shake']).toBe(10);
  });

  it('handles corrupt storage gracefully', () => {
    localStorage.setItem('chaos-lab:stats', '{corrupt json}}');
    const stats = loadStats();
    expect(stats.pressCount).toBe(0);
  });
});

describe('incrementPress', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('increments pressCount by 1', () => {
    const initial = loadStats();
    const updated = incrementPress(initial, 'shake');
    expect(updated.pressCount).toBe(1);
  });

  it('accumulates press count across multiple calls', () => {
    let stats = loadStats();
    stats = incrementPress(stats, 'shake');
    stats = incrementPress(stats, 'shake');
    stats = incrementPress(stats, 'invert');
    expect(stats.pressCount).toBe(3);
  });

  it('tracks individual effect counts', () => {
    let stats = loadStats();
    stats = incrementPress(stats, 'shake');
    stats = incrementPress(stats, 'shake');
    stats = incrementPress(stats, 'invert');
    expect(stats.effectCounts['shake']).toBe(2);
    expect(stats.effectCounts['invert']).toBe(1);
  });

  it('does not mutate the original stats object', () => {
    const stats = loadStats();
    incrementPress(stats, 'shake');
    expect(stats.pressCount).toBe(0);
  });

  it('persists to localStorage', () => {
    const stats = loadStats();
    incrementPress(stats, 'shake');
    const reloaded = loadStats();
    expect(reloaded.pressCount).toBe(1);
  });
});
