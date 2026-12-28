interface Stats {
  pressCount: number;
  effectCounts: Record<string, number>;
  sessionStart: Date;
}

const STORAGE_KEY = 'chaos-lab:stats';

export function loadStats(): Stats {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<Stats>;
      return {
        pressCount: parsed.pressCount ?? 0,
        effectCounts: parsed.effectCounts ?? {},
        sessionStart: new Date(),
      };
    }
  } catch {
    // ignore corrupt storage
  }
  return { pressCount: 0, effectCounts: {}, sessionStart: new Date() };
}

export function saveStats(stats: Stats): void {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        pressCount: stats.pressCount,
        effectCounts: stats.effectCounts,
      }),
    );
  } catch {
    // ignore storage errors (private browsing etc.)
  }
}

export function incrementPress(stats: Stats, effectId: string): Stats {
  const updated: Stats = {
    ...stats,
    pressCount: stats.pressCount + 1,
    effectCounts: {
      ...stats.effectCounts,
      [effectId]: (stats.effectCounts[effectId] ?? 0) + 1,
    },
  };
  saveStats(updated);
  return updated;
}
