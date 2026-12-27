/**
 * Add NUI panels here. The key is the panel name passed to openNui().
 *
 * jobs: { title: string };
 */
export interface NuiPanels {
  preview: Record<string, never>;
}

/**
 * Add NUI callbacks here. The key is the name passed to fetchNui() and onNui().
 *
 * save: { payload: { job: string }; result: { ok: boolean } };
 */
export interface NuiCallbacks {
  close: {
    payload: Record<string, never>;
    result: { ok: boolean };
  };
}

export type NuiPanelName = keyof NuiPanels;
export type NuiCallbackName = keyof NuiCallbacks;
