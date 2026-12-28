export interface Effect {
  id: string;
  name: string;
  description: string;
  weight: number;
  execute: (ctx: EffectContext) => void | Promise<void>;
}

export interface EffectContext {
  button: HTMLButtonElement;
  container: HTMLElement;
  canvas: HTMLCanvasElement;
  updateLabel: (text: string) => void;
  resetLabel: () => void;
  addToLog: (message: string) => void;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}
