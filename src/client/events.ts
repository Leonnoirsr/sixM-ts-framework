import { Fn } from "../core/fn";
import {
  ClientToServerEvents,
  ServerToClientEvents,
} from "../shared/events";
import { TuplePayload } from "../shared/payload";

export function onNet<Name extends keyof ServerToClientEvents>(
  name: Name,
  handler: Fn<TuplePayload<ServerToClientEvents[Name]>>,
): void {
  net.on(name as string, handler as Fn<unknown[]>);
}

export function emitNet<Name extends keyof ClientToServerEvents>(
  name: Name,
  ...args: TuplePayload<ClientToServerEvents[Name]>
): void {
  net.emit(name as string, ...(args as unknown[]));
}
