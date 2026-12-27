import { log } from "./log";
import { ResourceModule } from "./module";

export function boot(modules: ResourceModule[]): void {
  for (const module of modules) {
    log.info("boot", `starting ${module.name}`);
    module.start();
  }

  on("resource_stopping", () => {
    for (let index = modules.length - 1; index >= 0; index -= 1) {
      modules[index].stop?.();
    }
  });
}
