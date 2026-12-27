import { useEffect } from "react";

export function useNuiEvent<T = any>(action: string, handler: (data: T) => void) {
  useEffect(() => {
    const listener = (event: MessageEvent) => {
      const { action: eventAction, data } = event.data ?? {};
      if (eventAction === action) handler(data);
    };
    window.addEventListener("message", listener);
    return () => window.removeEventListener("message", listener);
  }, [action, handler]);
}

export async function fetchNui<T = any>(eventName: string, data?: any): Promise<T> {
  const resourceName = (window as any).GetParentResourceName?.() ?? "sixm-ts-framework";
  const resp = await fetch(`https://${resourceName}/${eventName}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data ?? {}),
  });
  return resp.json();
}
