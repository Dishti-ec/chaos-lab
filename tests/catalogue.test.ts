import { describe, it, expect } from 'vitest';
import { effects, pickEffect, maybeStackEffects } from '../src/effects/catalogue.js';

describe('effects catalogue', () => {
  it('contains at least 10 effects', () => {
    expect(effects.length).toBeGreaterThanOrEqual(10);
  });

  it('every effect has required fields', () => {
    for (const effect of effects) {
      expect(typeof effect.id).toBe('string');
      expect(effect.id.length).toBeGreaterThan(0);
      expect(typeof effect.name).toBe('string');
      expect(typeof effect.description).toBe('string');
      expect(typeof effect.weight).toBe('number');
      expect(effect.weight).toBeGreaterThan(0);
      expect(typeof effect.execute).toBe('function');
    }
  });

  it('all effect IDs are unique', () => {
    const ids = effects.map((e) => e.id);
    const unique = new Set(ids);
    expect(unique.size).toBe(ids.length);
  });
});

describe('pickEffect', () => {
  it('returns an effect from the catalogue', () => {
    for (let i = 0; i < 100; i++) {
      const effect = pickEffect();
      expect(effects).toContainEqual(effect);
    }
  });

  it('distributes across effects over many picks', () => {
    const seen = new Set<string>();
    for (let i = 0; i < 2000; i++) {
      seen.add(pickEffect().id);
    }
    // With 2000 picks, we expect to have seen more than half the catalogue
    expect(seen.size).toBeGreaterThan(effects.length / 2);
  });
});

describe('maybeStackEffects', () => {
  it('returns at least one effect', () => {
    for (let i = 0; i < 100; i++) {
      const result = maybeStackEffects();
      expect(result.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('returns no more than 3 effects', () => {
    for (let i = 0; i < 100; i++) {
      const result = maybeStackEffects();
      expect(result.length).toBeLessThanOrEqual(3);
    }
  });

  it('all returned effects are valid catalogue effects', () => {
    for (let i = 0; i < 50; i++) {
      const result = maybeStackEffects();
      for (const effect of result) {
        expect(effects).toContainEqual(effect);
      }
    }
  });
});
