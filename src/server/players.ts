import { Fn } from "../core/fn";

export function getPlayer(id: number): ServerPlayer | null {
  return player(id);
}

export function getPlayers(): ServerPlayer[] {
  return players();
}

export function isAdmin(id: number): boolean {
  return is_admin(id);
}

export function onPlayerJoined(
  handler: Fn<[player: ServerPlayer]>,
): void {
  on("player_joined", handler);
}

export function onPlayerLeft(
  handler: Fn<[player: ServerPlayer, reason?: string]>,
): void {
  on("player_left", handler);
}
