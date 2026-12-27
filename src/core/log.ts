function write(level: string, scope: string, message: string, extra?: unknown): void {
  if (extra === undefined) {
    print(`[${level}] ${scope}: ${message}`);
    return;
  }

  print(`[${level}] ${scope}: ${message}`, extra);
}

export const log = {
  info(this: void, scope: string, message: string, extra?: unknown): void {
    write("info", scope, message, extra);
  },
  warn(this: void, scope: string, message: string, extra?: unknown): void {
    write("warn", scope, message, extra);
  },
  error(this: void, scope: string, message: string, extra?: unknown): void {
    write("error", scope, message, extra);
  },
};
