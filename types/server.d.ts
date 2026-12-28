/** @noSelfInFile */

/**
 * Server-only SixM APIs. These run on the host.
 */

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

/** @noSelf */
declare namespace net {
  function on(
    name: string,
    handler: (this: void, source: number, ...args: any[]) => void,
  ): void;
  function emit(target: number, name: string, ...args: any[]): void;
  function time(): [number, boolean];
  function limit(name: string, count: number | null, ms: number): boolean;
}

declare function players(): ServerPlayer[];
declare function player(id: number): ServerPlayer | null;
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
  /**
   * Lowercase hex text of `bytes` random bytes (1 to 64, default 16, so 32
   * characters). Server only.
   */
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
