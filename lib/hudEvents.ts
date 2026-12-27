export const HUD_EVENTS = {
  toggleTerminal: 'yuebi:toggle-terminal',
} as const;

export function emitHud<T = unknown>(name: string, detail?: T) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(name, { detail }));
}
