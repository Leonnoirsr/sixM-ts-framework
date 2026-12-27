import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";

function listFiles(dir, dist) {
  const entries = readdirSync(dir);
  const files = [];

  for (const entry of entries) {
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) {
      files.push(...listFiles(fullPath, dist));
    } else {
      files.push(relative(dist, fullPath).replaceAll("\\", "/"));
    }
  }

  return files;
}

export function writeManifest(dist) {
  let filesList = "";

  try {
    const nuiFiles = listFiles(join(dist, "nui"), dist);
    filesList = nuiFiles.map((file) => `"${file}"`).join(", ");
  } catch {
    filesList = "";
  }

  writeFileSync(
    join(dist, "resource.toml"),
    `
description = "TypeScript SixM resource"
version = "0.3.0"

client_scripts = ["client.luau"]
server_scripts = ["server.luau"]

ui_page = "nui/index.html"
files = [${filesList}]
`.trim() + "\n",
  );
}
