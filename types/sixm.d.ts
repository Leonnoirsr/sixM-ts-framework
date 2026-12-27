/**
 * SixM Resource API Type Definitions
 * Based on docs.sixm.cc (late 2026).
 * Cover the currently documented surface. Extend as needed.
 */

// Networking
declare function net_emit(name: string, ...args: any[]): void;
declare function net_on(name: string, handler: (...args: any[]) => void): void;

// Players
declare function me(): { id: number; name: string } | null;
declare function players(): Array<{ id: number; name: string }>;
declare function player(id: number): any;

// Commands
declare function register_command(
  name: string,
  handler: (src?: number, ...args: string[]) => void,
  opts?: { restricted?: boolean }
): void;
declare function execute(line: string): void;
declare function commands(): any[];

// Input
declare const input: {
  pressed(key: string): boolean;
  down(key: string): boolean;
  has_key(key: string): boolean;
  action_pressed(id: string): boolean;
  action_pad_pressed(id: string): boolean;
  pad_pressed(name: string): boolean;
  capture(on: boolean): void;
  text(on: boolean): void;
  typed(): string;
  hide_pad(name: string, on: boolean): void;
  overlay_busy(): boolean;
  action_key(id: string): string | null;
  action_types_nothing(id: string, pad?: boolean): boolean;
};

// UI
declare const ui: {
  notify(text: string, ms?: number): void;
  show(surface: string, columns: any[], rows: any[]): boolean;
  hide(surface: string): void;
  game_notice(kind: string, title: string, line?: string, seconds?: number): boolean;
  page(page?: string): boolean;
};

// Animation
declare const anim: {
  play(
    dict: string,
    clip: string,
    opts?: {
      prop?: { model: string; bone: number };
      duration?: number;
      mode?: "loop" | "once";
      cancel_on_move?: boolean;
    }
  ): boolean;
  stop(blend?: number): boolean;
  playing(): boolean;
};

// Teleport
declare const teleport: {
  to(x: number, y: number, z: number, ground?: boolean): void;
  busy(): boolean;
  player(who: number): void;
  sky_optional(may: boolean): void;
};
declare function waypoint(): { x: number; y: number; z: number } | null;

// Skin
declare const skin: {
  set(hex: string): void;
  reset(): void;
  current(): string | null;
};

// Health
declare const health: {
  set(n: number): number | false;
  revive(x?: number, y?: number, z?: number): boolean;
  hold(on: boolean): boolean;
};

// Cars (client)
declare const car: {
  repair(): [boolean, string?];
  flip(): [boolean, string?];
  health(): { body: number; parts: any } | null;
  door(car: any, door: string, open: boolean): [boolean, string?];
  doors(car?: any): Record<string, boolean> | null;
  lights(opts?: any): boolean;
  engine(on?: boolean): boolean;
};

declare function seat_put(car: any, seat?: number, seconds?: number): [boolean, string?];

// Phone
declare const phone: {
  available(): boolean;
  app_add(name: string, words: string, icon?: string, screen?: string): void;
  app_remove(name: string): boolean;
  picture(name: string, base64png: string): void;
  app_icon(name: string, key: string): void;
  screen_texts(name: string, labels: Record<string, string>): void;
  screen_rows(name: string, extra: any): void;
  screen_list(name: string, rows: any[]): void;
  screen_gallery(name: string, albums: any): void;
  screen_picture(name: string, from: string, to?: string): void;
  capture(id: string, on?: boolean): boolean;
  hide(id: string, on?: boolean): boolean;
  take(id: string, on?: boolean): boolean;
  events(): any[];
};

// Markers
declare const map: { marks(list: any[] | null): boolean };
declare const marker: {
  set(id: string, spot: any): boolean;
  clear(id: string): boolean;
};

// Screen / Ped
declare const screen: { fade(to: number, ms: number): boolean };
declare const ped: { ragdoll(ms: number, opts?: any): [boolean, string?] };

// Text
declare const text: {
  set(label: string, words: string): boolean;
  clear(label: string): boolean;
  get(label: string): string | null;
  label(words: string): string;
  hash(name: string): string | null;
};

// Voice (client)
declare const voice: {
  wideband(): void;
  settings(): void;
  talking(id?: number): boolean;
  mutes(): number[] | null;
  mute(id: number, muted: boolean): boolean;
};

// NUI
declare function IsNuiReady(): boolean;
declare function IsNuiFocused(): boolean;
declare function SendNUIMessage(data: Record<string, any>): [boolean, string?];
declare function SetNuiVisible(visible: boolean): boolean;
declare function SetNuiRect(left: number, top: number, width: number, height: number, pinned?: boolean): boolean;
declare function SetNuiPersistent(keep: boolean): boolean;
declare function SetNuiFocus(keyboard: boolean, cursor: boolean): [boolean, string?];
declare function SetNuiFocusKeepInput(keep: boolean): [boolean, string?];
declare function RegisterNUICallback(name: string, handler: (data: any, cb: (response: any) => void) => void): void;

// Timers / Files
declare function set_timeout(fn: () => void, ms: number): void;
declare function set_interval(fn: () => void, ms: number): number;
declare function clear_interval(id: number): void;
declare function files_read(path: string): string | null;

// Server-side
declare function notice(id: number, text: string): void;
declare function kick(id: number, reason?: string): boolean;
declare function is_admin(id: number): boolean;
declare function set_zone(id: number, zone: number): boolean;
declare function set_zone_ambient(zone: number, on: boolean): void;

declare const store: {
  get(key: string): any;
  set(key: string, value: any): void;
};

declare function spawn_car(id: number, model: string, opts?: { handoff?: boolean; at?: { x: number; y: number; z: number }; heading?: number }): string | null;
declare function remove_object(obj: string): boolean;
declare function remove_held_car(id: number): boolean;
declare function set_car_looks(obj: string, looks: any): [boolean, string?];
declare function car_looks(obj: string): any;

declare const world: {
  get(): { hour: number; minute: number; minute_ms: number; weather: string; cycle: any };
  set_time(hhmm: string): boolean;
  set_minute_ms(ms: number): boolean;
  set_traffic(density: number): boolean;
  set_people(density: number): boolean;
  set_weather(name: string, instant?: boolean): boolean;
};

declare const voice_server: {
  set_mode(id: number, mode: number): number | null;
  join(id: number, channel: string): boolean;
  leave(id: number, channel: string): boolean;
};

export {};
