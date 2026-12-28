export interface LogEntry {
  id: number;
  message: string;
  timestamp: Date;
  effectName: string;
}

let logEntries: LogEntry[] = [];
let nextId = 1;
let logEl: HTMLElement | null = null;

export function initLog(container: HTMLElement): void {
  logEl = container;
}

export function addLogEntry(message: string, effectName: string): void {
  const entry: LogEntry = {
    id: nextId++,
    message,
    timestamp: new Date(),
    effectName,
  };
  logEntries = [entry, ...logEntries].slice(0, 20); // keep last 20

  if (!logEl) return;

  const item = document.createElement('div');
  item.className = 'log-entry log-entry--new';
  item.innerHTML = `
    <span class="log-time">${formatTime(entry.timestamp)}</span>
    <span class="log-effect">${escapeHtml(effectName)}</span>
    <span class="log-msg">${escapeHtml(message)}</span>
  `;

  logEl.prepend(item);
  setTimeout(() => item.classList.remove('log-entry--new'), 50);

  // Prune overflow
  while (logEl.children.length > 20) {
    logEl.lastElementChild?.remove();
  }
}

export function getLogEntries(): LogEntry[] {
  return [...logEntries];
}

function formatTime(d: Date): string {
  return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
