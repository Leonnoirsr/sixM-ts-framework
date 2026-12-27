export function localPlayer(): { id: number; name: string } | null {
  return me();
}

export function notify(text: string, ms?: number): void {
  ui.notify(text, ms);
}
