import { Fn } from "../core/fn";

export interface ClientCommandContext {
  source: number;
  args: string[];
  raw: string;
  reply: Fn<[text: string]>;
}

export interface ClientCommandOptions {
  help?: string;
  usage?: string;
  run: Fn<[ctx: ClientCommandContext]>;
}

export function command(name: string, options: ClientCommandOptions): void {
  register_command(
    name,
    (source, args, raw) => {
      options.run({
        source,
        args,
        raw,
        reply(text: string) {
          ui.notify(text);
        },
      });
    },
    {
      help: options.help,
      usage: options.usage,
    },
  );
}
