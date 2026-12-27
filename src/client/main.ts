import { boot } from "@core/boot";
import { command } from "@client/command";
import { setupNui } from "@client/nui";

boot([]);
setupNui();

command("ping", {
  help: "Check that the TypeScript resource is running",
  run(ctx) {
    ctx.reply("Pong");
  },
});
