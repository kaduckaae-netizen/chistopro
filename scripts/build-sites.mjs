import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";

const run = (command, args) => {
  const result = spawnSync(command, args, { stdio: "inherit", shell: process.platform === "win32" });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
};

run("opennextjs-cloudflare", ["build"]);
await rm("dist", { recursive: true, force: true });
await mkdir("dist/server", { recursive: true });
await cp(".open-next/assets", "dist/client", { recursive: true });
run("wrangler", ["deploy", "--dry-run", "--outdir", "dist/server"]);
await cp("dist/server/worker.js", "dist/server/index.js");
await rm("dist/server/worker.js");
await rm("dist/server/worker.js.map", { force: true });

const workerConfig = JSON.parse(await readFile("wrangler.jsonc", "utf8"));
workerConfig.main = "./index.js";
workerConfig.assets.directory = "../client";
await writeFile("dist/server/wrangler.json", JSON.stringify(workerConfig, null, 2) + "\n");
