import { execSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(process.cwd());
const dist = resolve(root, "dist");

function run(cmd) {
  console.log(`> ${cmd}`);
  execSync(cmd, { stdio: "inherit", cwd: root });
}

console.log("Building...\n");
run("npx tstl");
run("npx vite build --config vite.nui.config.ts");

mkdirSync(dist, { recursive: true });

writeFileSync(resolve(dist, "resource.toml"), `
name = "sixm-ts-framework"
version = "0.2.0"

client_scripts = ["client.luau"]
server_scripts = ["server.luau"]

ui_page = "nui/index.html"
files = ["nui/index.html", "nui/**/*"]
`.trim());

console.log("\nDone. Resource in ./dist");
