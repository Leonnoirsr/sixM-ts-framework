import { Fn } from "../core/fn";
import {
  ClientToServerEvents,
  ServerToClientEvents,
} from "../shared/events";
import { TuplePayload } from "../shared/payload";

type ServerHandler<Name extends keyof ClientToServerEvents> = Fn<
  [source: number, ...args: TuplePayload<ClientToServerEvents[Name]>]
>;

export function onNet<Name extends keyof ClientToServerEvents>(
  name: Name,
  handler: ServerHandler<Name>,
): void {
  net.on(name as string, handler as Fn<[source: number, ...args: unknown[]]>);
}

export function emitNet<Name extends keyof ServerToClientEvents>(
  target: number,
  name: Name,
  ...args: TuplePayload<ServerToClientEvents[Name]>
): void {
  net.emit(target, name as string, ...(args as unknown[]));
}

export function emitAll<Name extends keyof ServerToClientEvents>(
  name: Name,
  ...args: TuplePayload<ServerToClientEvents[Name]>
): void {
  net.emit(-1, name as string, ...(args as unknown[]));
}
