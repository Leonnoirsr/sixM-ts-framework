import { asArray } from "../core/array";
import { log } from "../core/log";
import { TuplePayload } from "../shared/payload";
import { ClientRequests } from "../shared/requests";
import { RpcEvents } from "../shared/rpc";

type RequestHandler = (
  this: void,
  source: number,
  args: unknown[],
) => unknown;

const handlers = new Map<string, RequestHandler>();
let listening = false;

function reply(source: number, id: number, ok: boolean, payload: unknown): void {
  net.emit(source, RpcEvents.response, id, ok, payload);
}

function listenForRequests(): void {
  if (listening) {
    return;
  }

  listening = true;

  net.on(RpcEvents.request, (source: number, id: number, name: string, rawArgs: unknown) => {
    const handler = handlers.get(name);
    if (!handler) {
      reply(source, id, false, `No handler for "${name}"`);
      return;
    }

    Promise.resolve(handler(source, asArray(rawArgs)))
      .then((result) => {
        reply(source, id, true, result);
      })
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : String(error);
        log.error("rpc", message);
        reply(source, id, false, message);
      });
  });
}

export function handle<Name extends keyof ClientRequests>(
  name: Name,
  handler: (
    this: void,
    source: number,
    ...args: TuplePayload<ClientRequests[Name]["args"]>
  ) => ClientRequests[Name]["result"] | Promise<ClientRequests[Name]["result"]>,
): void {
  listenForRequests();

  handlers.set(name as string, (source, args) => {
    return handler(
      source,
      ...(args as TuplePayload<ClientRequests[Name]["args"]>),
    );
  });
}
