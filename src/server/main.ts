import { boot }             from "@core/boot";
import { log }              from "@core/log";
import { createGunsModule } from "../modules/guns/server/guns.module";

boot([
  createGunsModule()
]);

log.info("server", "ready");
