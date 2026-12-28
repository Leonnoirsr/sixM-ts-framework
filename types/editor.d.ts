/** @noSelfInFile */

/**
 * Editor-only declarations so the root tsconfig can open client and server
 * files together. Builds and `npm run typecheck` use the split configs.
 */

/** @noSelf */
declare namespace net {
  function on(
    name: string,
    handler: (this: void, ...args: any[]) => void,
  ): void;
  function emit(nameOrTarget: string | number, ...args: any[]): void;
  function time(): [number, boolean];
  function limit(name: string, count: number | null, ms: number): boolean;
}

interface ServerPlayer {
  id: number;
  name: string;
  key?: string;
  zone?: number;
  pos?: { x: number; y: number; z: number };
  heading?: number;
  ping?: number;
  weapon?: string;
}

declare function me(): { id: number; name: string } | null;
declare function players(): any[];
declare function player(id: number): any;

/** @noSelf */
declare namespace input {
  function pressed(key: string): boolean;
  function down(key: string): boolean;
  function has_key(key: string): boolean;
  function action_pressed(id: string): boolean;
  function action_pad_pressed(id: string): boolean;
  function pad_pressed(name: string): boolean;
  function capture(on: boolean): void;
  function text(on: boolean): void;
  function typed(): string;
  function hide_pad(name: string, on: boolean): void;
  function overlay_busy(): boolean;
  function action_key(id: string): string | null;
  function action_types_nothing(id: string, pad?: boolean): boolean;
}

/** @noSelf */
declare namespace ui {
  function notify(text: string, ms?: number): void;
  function show(surface: string, columns: any[], rows: any[]): boolean;
  function hide(surface: string): void;
  function game_notice(
    kind: string,
    title: string,
    line?: string,
    seconds?: number,
  ): boolean;
  function page(page?: string): boolean;
}

/** @noSelf */
declare namespace anim {
  function play(
    dict: string,
    clip: string,
    opts?: {
      prop?: { model: string; bone: number };
      duration?: number;
      mode?: "loop" | "once";
      cancel_on_move?: boolean;
    },
  ): boolean;
  function stop(blend?: number): boolean;
  function playing(): boolean;
}

/** @noSelf */
declare namespace teleport {
  function to(x: number, y: number, z: number, ground?: boolean): void;
  function busy(): boolean;
  function player(who: number): void;
  function sky_optional(may: boolean): void;
}
declare function waypoint(): { x: number; y: number; z: number } | null;

/** @noSelf */
declare namespace skin {
  function set(hex: string): void;
  function reset(): void;
  function current(): string | null;
}

/** @noSelf */
declare namespace health {
  function set(n: number): number | false;
  function revive(x?: number, y?: number, z?: number): boolean;
  function hold(on: boolean): boolean;
}

/** @noSelf */
declare namespace car {
  function repair(): [boolean, string?];
  function flip(): [boolean, string?];
  function health(): { body: number; parts: any } | null;
  function door(car: any, door: string, open: boolean): [boolean, string?];
  function doors(car?: any): Record<string, boolean> | null;
  function lights(opts?: any): boolean;
  function engine(on?: boolean): boolean;
}

declare function seat_put(
  car: any,
  seat?: number,
  seconds?: number,
): [boolean, string?];

/** @noSelf */
declare namespace phone {
  function available(): boolean;
  function app_add(
    name: string,
    words: string,
    icon?: string,
    screen?: string,
  ): void;
  function app_remove(name: string): boolean;
  function picture(name: string, base64png: string): void;
  function app_icon(name: string, key: string): void;
  function screen_texts(name: string, labels: Record<string, string>): void;
  function screen_rows(name: string, extra: any): void;
  function screen_list(name: string, rows: any[]): void;
  function screen_gallery(name: string, albums: any): void;
  function screen_picture(name: string, from: string, to?: string): void;
  function capture(id: string, on?: boolean): boolean;
  function hide(id: string, on?: boolean): boolean;
  function take(id: string, on?: boolean): boolean;
  function events(): any[];
}

/** @noSelf */
declare namespace map {
  function marks(list: any[] | null): boolean;
}

/** @noSelf */
declare namespace marker {
  function set(id: string, spot: any): boolean;
  function clear(id: string): boolean;
}

/** @noSelf */
declare namespace screen {
  function fade(to: number, ms: number): boolean;
}

/** @noSelf */
declare namespace ped {
  function ragdoll(ms: number, opts?: any): [boolean, string?];
}

/** @noSelf */
declare namespace text {
  function set(label: string, words: string): boolean;
  function clear(label: string): boolean;
  function get(label: string): string | null;
  function label(words: string): string;
  function hash(name: string): string | null;
}

/** @noSelf */
declare namespace voice {
  function wideband(): void;
  function settings(): void;
  function talking(id?: number): boolean;
  function mutes(): number[] | null;
  function mute(id: number, muted: boolean): boolean;
}

declare function IsNuiReady(): boolean;
declare function IsNuiFocused(): boolean;
declare function SendNUIMessage(data: Record<string, any>): [boolean, string?];
declare function SetNuiVisible(visible: boolean): boolean;
declare function SetNuiRect(
  left: number,
  top: number,
  width: number,
  height: number,
  pinned?: boolean,
): boolean;
declare function SetNuiPersistent(keep: boolean): boolean;
declare function SetNuiFocus(
  keyboard: boolean,
  cursor: boolean,
): [boolean, string?];
declare function SetNuiFocusKeepInput(keep: boolean): [boolean, string?];
declare function RegisterNUICallback(
  name: string,
  handler: (this: void, data: any, cb: (response: any) => void) => void,
): void;

declare function notice(id: number, text: string): void;
declare function give_weapon(
  id: number,
  name: string,
  opts?: { select?: boolean },
): void;
declare function kick(id: number, reason?: string): boolean;
declare function is_admin(id: number): boolean;
declare function set_zone(id: number, zone: number): boolean;
declare function set_zone_ambient(zone: number, on: boolean): void;

declare function spawn_car(
  id: number,
  model: string,
  opts?: {
    handoff?: boolean;
    at?: { x: number; y: number; z: number };
    heading?: number;
  },
): string | null;
declare function remove_object(obj: string): boolean;
declare function remove_held_car(id: number): boolean;
declare function set_car_looks(obj: string, looks: any): [boolean, string?];
declare function car_looks(obj: string): any;

/** @noSelf */
declare namespace world {
  function get(): {
    hour: number;
    minute: number;
    minute_ms: number;
    weather: string;
    cycle: any;
  };
  function set_time(hhmm: string): boolean;
  function set_minute_ms(ms: number): boolean;
  function set_traffic(density: number): boolean;
  function set_people(density: number): boolean;
  function set_weather(name: string, instant?: boolean): boolean;
}

/** @noSelf */
declare namespace voice_server {
  function set_mode(id: number, mode: number): number | null;
  function join(id: number, channel: string): boolean;
  function leave(id: number, channel: string): boolean;
}

type DbCallback<T> = (this: void, result: T | null, error?: string) => void;
type DbValues = unknown[] | Record<string, unknown>;

/** @noSelf */
declare namespace db {
  const dialect: "sqlite" | "postgres";
  const NULL: unknown;
  function run(sql: string, callback?: DbCallback<unknown>): void;
  function run(sql: string, values: DbValues, callback?: DbCallback<unknown>): void;
  function all<T = Record<string, unknown>>(
    sql: string,
    callback: DbCallback<T[]>,
  ): void;
  function all<T = Record<string, unknown>>(
    sql: string,
    values: DbValues,
    callback: DbCallback<T[]>,
  ): void;
  function one<T = Record<string, unknown>>(
    sql: string,
    callback: DbCallback<T>,
  ): void;
  function one<T = Record<string, unknown>>(
    sql: string,
    values: DbValues,
    callback: DbCallback<T>,
  ): void;
  function scalar<T = unknown>(sql: string, callback: DbCallback<T>): void;
  function scalar<T = unknown>(
    sql: string,
    values: DbValues,
    callback: DbCallback<T>,
  ): void;
  function insert(sql: string, callback?: DbCallback<number>): void;
  function insert(
    sql: string,
    values: DbValues,
    callback?: DbCallback<number>,
  ): void;
}

type HttpCallback = (
  this: void,
  status: number,
  body: string | null,
  headers: Record<string, string>,
  err?: string,
) => void;

/** @noSelf */
declare namespace random {
  function token(bytes?: number): string;
}

/** @noSelf */
declare namespace http {
  function request(url: string, callback: HttpCallback): void;
  function request(
    options: {
      url: string;
      method?: string;
      headers?: Record<string, string>;
      body?: string;
      redirect?: "same-origin" | "follow" | "manual";
    },
    callback: HttpCallback,
  ): void;
}
