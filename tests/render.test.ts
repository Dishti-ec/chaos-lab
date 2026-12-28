import { describe, it, expect } from 'vitest';
import { buildAppHTML, updateCounter, setStatus } from '../src/ui/render.js';

describe('buildAppHTML', () => {
  it('returns a non-empty string', () => {
    const html = buildAppHTML();
    expect(typeof html).toBe('string');
    expect(html.length).toBeGreaterThan(0);
  });

  it('contains the chaos button element', () => {
    const html = buildAppHTML();
    expect(html).toContain('id="chaos-btn"');
  });

  it('contains the canvas element', () => {
    const html = buildAppHTML();
    expect(html).toContain('id="chaos-canvas"');
  });

  it('contains the counter element', () => {
    const html = buildAppHTML();
    expect(html).toContain('id="chaos-count"');
  });

  it('contains the log element', () => {
    const html = buildAppHTML();
    expect(html).toContain('id="chaos-log"');
  });
});

describe('updateCounter', () => {
  it('sets element text to the formatted number', () => {
    const el = document.createElement('div');
    updateCounter(el, 1234);
    expect(el.textContent).toBe('1,234');
  });

  it('handles zero', () => {
    const el = document.createElement('div');
    updateCounter(el, 0);
    expect(el.textContent).toBe('0');
  });
});

describe('setStatus', () => {
  it('sets textContent to the status string', () => {
    const el = document.createElement('div');
    setStatus(el, 'ACTIVE');
    expect(el.textContent).toBe('ACTIVE');
  });

  it('sets data-status attribute', () => {
    const el = document.createElement('div');
    setStatus(el, 'RECOVERING');
    expect(el.dataset['status']).toBe('RECOVERING');
  });
});
