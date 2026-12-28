import { command }           from "@server/command";
import { createGunsService } from "./guns.service";
import { ResourceModule }    from "@core/module";

export function createGunsModule(): ResourceModule {
  return {
    name: "guns",
    start() {
      const gunsService = createGunsService();
      command("givegun", {
        help: "Create A Weapon for a player",
        run(ctx) {
          const gun = gunsService.createGun("GIRARDI_ES9", ctx.source);

          if (!gun) {
            ctx.reply("Unknown gun model.");
            return;
          }

          ctx.reply(
            `${gun.name} | ${gun.serial} | scratched: ${gun.scratched} | holder: ${gun.holder}`,
          );
          give_weapon(ctx.source, "pistol");
        },
      });
      command("scratch", {
        help: "Scratch the serial number of a weapon",
        run(ctx) {
          if (ctx.source <= 0) {
            ctx.reply("This command can only be used in game.");
            return;
          }

          const hash = player(ctx.source)?.weapon;

          if (!hash) {
            ctx.reply("There is no serial number to remove from this weapon.");
            return;
          }

          const foundGun = gunsService.scratchSerial(ctx.source, hash);

          if (!foundGun) {
            ctx.reply("There is no serial number to remove from this weapon.");
            return;
          }

          ctx.reply("Serial # removed");
        },
      });
      command("hash", {
        help: "Show the weapon hash in hand",
        run(ctx) {
          if (ctx.source <= 0) {
            ctx.reply("This command can only be used in game.");
            return;
          }

          const hash = player(ctx.source)?.weapon;
          ctx.reply(hash ?? "No weapon hash.");
        },
      });
    },
  };
}
