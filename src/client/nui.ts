import { Fn } from "../core/fn";
import {
  NuiCallbackName,
  NuiCallbacks,
  NuiPanelName,
  NuiPanels,
} from "../shared/nui";

let defaultsReady = false;

export function openNui<Name extends NuiPanelName>(
  panel: Name,
  data?: NuiPanels[Name],
): void {
  SetNuiFocusKeepInput(false);
  SetNuiFocus(true, true);
  SendNUIMessage({ action: "open", panel, ...(data ?? {}) });
}

export function closeNui(): void {
  SendNUIMessage({ action: "close" });
  SetNuiFocus(false, false);
}

export function sendNui(data: Record<string, unknown>): void {
  SendNUIMessage(data);
}

export function onNui<Name extends NuiCallbackName>(
  name: Name,
  handler: Fn<
    [
      data: NuiCallbacks[Name]["payload"],
      cb: Fn<[response: NuiCallbacks[Name]["result"]]>,
    ]
  >,
): void {
  RegisterNUICallback(name, handler);
}

export function setupNui(): void {
  if (defaultsReady) {
    return;
  }

  defaultsReady = true;

  onNui("close", (_data, cb) => {
    closeNui();
    cb({ ok: true });
  });
}
