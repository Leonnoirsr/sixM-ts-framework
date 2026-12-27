import { useEffect } from "react";
import {
  NuiCallbackName,
  NuiCallbacks,
} from "@shared/nui";

const FETCH_TIMEOUT_MS = 5000;

function isBrowserPreview(): boolean {
  return import.meta.env.DEV;
}

async function mockNui<Name extends NuiCallbackName>(
  eventName: Name,
  _data?: NuiCallbacks[Name]["payload"],
): Promise<NuiCallbacks[Name]["result"]> {
  if (eventName === "close") {
    return { ok: true } as NuiCallbacks[Name]["result"];
  }

  return { ok: true } as NuiCallbacks[Name]["result"];
}

export function useNuiEvent<T = unknown>(
  action: string,
  handler: (data: T) => void,
): void {
  useEffect(() => {
    const listener = (event: MessageEvent) => {
      const payload = event.data ?? {};
      if (payload.action === action) {
        handler(payload as T);
      }
    };

    window.addEventListener("message", listener);
    return () => window.removeEventListener("message", listener);
  }, [action, handler]);
}

export async function fetchNui<Name extends NuiCallbackName>(
  eventName: Name,
  data?: NuiCallbacks[Name]["payload"],
): Promise<NuiCallbacks[Name]["result"]> {
  if (isBrowserPreview()) {
    return mockNui(eventName, data);
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  try {
    const response = await fetch(`/${eventName}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data ?? {}),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`NUI callback "${eventName}" failed (${response.status})`);
    }

    return (await response.json()) as NuiCallbacks[Name]["result"];
  } finally {
    window.clearTimeout(timeout);
  }
}
