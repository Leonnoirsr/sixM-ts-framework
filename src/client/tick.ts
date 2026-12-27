import { Fn } from "../core/fn";

export function onTick(handler: Fn): void {
  on("tick", handler);
}
