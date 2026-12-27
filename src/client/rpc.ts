import { asArray } from "../core/array";
import { cancel } from "../core/time";
import { TuplePayload } from "../shared/payload";
import { ClientRequests } from "../shared/requests";
import { RPC_TIMEOUT_MS, RpcEvents } from "../shared/rpc";

interface PendingRequest {
  resolve(this: void, value: unknown): void;
  reject(this: void, error: Error): void;
  timerId: number;
}

const pending = new Map<number, PendingRequest>();
let nextRequestId = 1;
let listening = false;

function listenForResponses(): void {
  if (listening) {
    return;
  }

  listening = true;

  net.on(RpcEvents.response, (id: number, ok: boolean, payload: unknown) => {
    const entry = pending.get(id);
    if (!entry) {
      return;
    }

    pending.delete(id);
    cancel(entry.timerId);

    if (ok) {
      entry.resolve(payload);
      return;
    }

    entry.reject(new Error(String(payload ?? "Request failed")));
  });
}

export function request<Name extends keyof ClientRequests>(
  name: Name,
  ...args: TuplePayload<ClientRequests[Name]["args"]>
): Promise<ClientRequests[Name]["result"]> {
  listenForResponses();

  return new Promise((
    resolve: (this: void, value: ClientRequests[Name]["result"]) => void,
    reject: (this: void, error: Error) => void,
  ) => {
    const id = nextRequestId;
    nextRequestId += 1;

    const timerId = set_timeout(RPC_TIMEOUT_MS, () => {
      pending.delete(id);
      reject(new Error(`Request "${String(name)}" timed out`));
    });

    pending.set(id, {
      resolve: (value) => {
        resolve(value as ClientRequests[Name]["result"]);
      },
      reject,
      timerId,
    });

    net.emit(RpcEvents.request, id, name, asArray(args));
  });
}
