export function buildAppHTML(): string {
  return `
    <div class="chaos-layout">
      <header class="chaos-header">
        <div class="chaos-wordmark">
          <span class="wordmark-chaos">CHAOS</span><span class="wordmark-lab">LAB</span>
        </div>
        <div class="chaos-meta">
          <span class="chaos-version">v0.1.0</span>
          <span class="chaos-status" id="chaos-status">DORMANT</span>
        </div>
      </header>

      <main class="chaos-main">
        <div class="chaos-centre">
          <div class="chaos-ring" aria-hidden="true">
            <div class="chaos-ring__inner"></div>
          </div>
          <button
            id="chaos-btn"
            class="chaos-btn"
            aria-label="Trigger chaos"
            type="button"
          >
            CHAOS
          </button>
          <p class="chaos-hint" id="chaos-hint">press the button</p>
        </div>

        <div class="chaos-sidebar">
          <div class="chaos-counter-block">
            <div class="chaos-counter-label">TOTAL CHAOS</div>
            <div class="chaos-counter-value" id="chaos-count">0</div>
          </div>
          <div class="chaos-log-block">
            <div class="chaos-log-label">EVENT LOG</div>
            <div class="chaos-log" id="chaos-log" aria-live="polite" aria-label="Chaos event log"></div>
          </div>
        </div>
      </main>

      <footer class="chaos-footer">
        <span>Built in Chaos Lab &nbsp;·&nbsp; <a href="https://github.com/chaos-lab" target="_blank" rel="noopener noreferrer">GitHub</a></span>
      </footer>
    </div>

    <canvas id="chaos-canvas" class="chaos-canvas" aria-hidden="true"></canvas>
  `;
}

export function updateCounter(el: HTMLElement, count: number): void {
  el.textContent = count.toLocaleString();
}

export function setStatus(el: HTMLElement, status: 'DORMANT' | 'ACTIVE' | 'RECOVERING'): void {
  el.textContent = status;
  el.dataset['status'] = status;
}
