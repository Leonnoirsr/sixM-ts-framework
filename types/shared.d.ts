/** @noSelfInFile */

/**
 * APIs available on both the client and server VMs.
 * Add new shared declarations here as you need them.
 */

declare const resource: string;
declare const SERVER: boolean | undefined;
declare const CLIENT: boolean | undefined;

declare function print(...args: unknown[]): void;
declare function now(): number;
declare function on(
  name: string,
  handler: (this: void, ...args: any[]) => void,
): void;
declare function emit(name: string, ...args: any[]): void;

declare function register_command(
  name: string,
  handler: (this: void, source: number, args: string[], raw: string) => void,
  opts?: {
    help?: string;
    restricted?: boolean;
    usage?: string;
    details?: string[];
    complete?: string[][] | string[];
  },
): void;
declare function execute(line: string): void;
declare function commands(): any[];

declare function set_timeout(ms: number, fn: (this: void) => void): number;
declare function set_interval(ms: number, fn: (this: void) => void): number;
declare function clear_timer(id: number): void;

/** @noSelf */
declare namespace files {
  function read(path: string): string | null;
}

/** @noSelf */
declare namespace json {
  function encode(value: unknown): string;
  function decode(text: string): any;
}

/** @noSelf */
declare namespace store {
  function get(key: string): any;
  function set(key: string, value: any): void;
}
