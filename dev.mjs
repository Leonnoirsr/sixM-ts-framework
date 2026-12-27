import { spawn } from "node:child_process";
import { cpSync, existsSync, mkdirSync, watch } from "node:fs";
import { resolve } from "node:path";
import { writeManifest } from "./scripts/manifest.mjs";

const root = resolve(process.cwd());
const dist = resolve(root, "dist");
const resourcesDir = process.env.SIXM_RESOURCES;

mkdirSync(dist, { recursive: true });

function runWatch(command, args) {
  const child = spawn(command, args, {
    cwd: root,
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  child.on("exit", (code) => {
    if (code && code !== 0) {
      process.exitCode = code;
    }
  });

  return child;
}

function syncResource() {
  if (!existsSync(resolve(dist, "nui"))) {
    return;
  }

  writeManifest(dist);

  if (!resourcesDir) {
    return;
  }

  const target = resolve(resourcesDir, "sixm-ts-framework");
  mkdirSync(target, { recursive: true });
  cpSync(dist, target, { recursive: true });
  console.log(`Synced resource to ${target}`);
}

console.log("Watching client, server, and NUI...\n");
console.log("Copy dist/ into your server resources folder, or set SIXM_RESOURCES.\n");

runWatch("npx", ["tstl", "-p", "tsconfig.client.json", "--watch"]);
runWatch("npx", ["tstl", "-p", "tsconfig.server.json", "--watch"]);
runWatch("npx", ["vite", "build", "--watch", "--config", "vite.nui.config.ts"]);

let syncTimer;
watch(dist, { recursive: true }, () => {
  clearTimeout(syncTimer);
  syncTimer = setTimeout(syncResource, 200);
});
