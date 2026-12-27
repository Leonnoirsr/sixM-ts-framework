import { useEffect, useState } from "react";
import { NuiPanelName } from "@shared/nui";
import { fetchNui, useNuiEvent } from "./nui";

export function useNuiVisible(panel: NuiPanelName): {
  visible: boolean;
  close: () => Promise<void>;
} {
  const [visible, setVisible] = useState(import.meta.env.DEV);

  useNuiEvent<{ panel?: string }>("open", (payload) => {
    if (!payload.panel || payload.panel === panel) {
      setVisible(true);
    }
  });

  useNuiEvent("close", () => {
    setVisible(false);
  });

  async function close(): Promise<void> {
    setVisible(false);
    await fetchNui("close");
  }

  useEffect(() => {
    if (!visible) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        void close();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  return { visible, close };
}
