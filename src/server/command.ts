import { Fn } from "../core/fn";

export interface ServerCommandContext {
  source: number;
  args: string[];
  raw: string;
  reply: Fn<[text: string]>;
}

export interface ServerCommandOptions {
  help?: string;
  restricted?: boolean;
  usage?: string;
  run: Fn<[ctx: ServerCommandContext]>;
}

export function command(name: string, options: ServerCommandOptions): void {
  register_command(
    name,
    (source, args, raw) => {
      options.run({
        source,
        args,
        raw,
        reply(text: string) {
          if (source > 0) {
            notice(source, text);
            return;
          }

          print(text);
        },
      });
    },
    {
      help: options.help,
      restricted: options.restricted,
      usage: options.usage,
    },
  );
}
