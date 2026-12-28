import { describe, it, expect, beforeEach } from 'vitest';
import { addLogEntry, getLogEntries, initLog } from '../src/ui/log.js';

describe('log module', () => {
  let container: HTMLElement;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    initLog(container);
    // Clear entries between tests by re-initialising with a fresh container
    while (container.firstChild) container.removeChild(container.firstChild);
  });

  it('adds a log entry to the DOM', () => {
    addLogEntry('Something happened', 'Test Effect');
    expect(container.children.length).toBe(1);
  });

  it('prepends entries so newest appears first', () => {
    addLogEntry('First event', 'Effect A');
    addLogEntry('Second event', 'Effect B');
    const first = container.firstElementChild;
    expect(first?.querySelector('.log-effect')?.textContent).toBe('Effect B');
  });

  it('renders the effect name', () => {
    addLogEntry('desc', 'My Effect');
    const effectEl = container.querySelector('.log-effect');
    expect(effectEl?.textContent).toBe('My Effect');
  });

  it('renders the message', () => {
    addLogEntry('Something exploded', 'Effect');
    const msgEl = container.querySelector('.log-msg');
    expect(msgEl?.textContent).toBe('Something exploded');
  });

  it('escapes HTML in user-facing strings', () => {
    addLogEntry('<script>alert(1)</script>', '<b>XSS</b>');
    const html = container.innerHTML;
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<b>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('getLogEntries returns stored entries', () => {
    addLogEntry('event one', 'E1');
    addLogEntry('event two', 'E2');
    const entries = getLogEntries();
    expect(entries.length).toBeGreaterThanOrEqual(2);
  });

  it('caps at 20 DOM entries', () => {
    for (let i = 0; i < 25; i++) {
      addLogEntry(`event ${i}`, 'Effect');
    }
    expect(container.children.length).toBeLessThanOrEqual(20);
  });
});
