import { execSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { writeManifest } from "./scripts/manifest.mjs";

const root = resolve(process.cwd());
const dist = resolve(root, "dist");
const serverResource = resolve(
  root,
  "..",
  "sixm-server-p11",
  "resources",
  "sixm-ts-framework",
);

function run(cmd) {
  console.log(`> ${cmd}`);
  execSync(cmd, { stdio: "inherit", cwd: root });
}

console.log("Building...\n");

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

run("npx tstl -p tsconfig.client.json");
run("npx tstl -p tsconfig.server.json");
run("npx vite build --config vite.nui.config.ts");

writeManifest(dist);

mkdirSync(serverResource, { recursive: true });
cpSync(dist, serverResource, { recursive: true });

console.log("\nDone. Resource in ./dist");
console.log("Copied to", serverResource);
console.log("In the SixM server console: restart sixm-ts-framework");
