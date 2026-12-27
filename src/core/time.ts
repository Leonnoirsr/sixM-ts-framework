import { Fn } from "./fn";

export function after(ms: number, handler: Fn): number {
  return set_timeout(ms, handler);
}

export function every(ms: number, handler: Fn): number {
  return set_interval(ms, handler);
}

export function cancel(timerId: number): void {
  clear_timer(timerId);
}
