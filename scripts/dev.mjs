import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { spawn } from "node:child_process";

const require = createRequire(import.meta.url);
const flags = process.argv.slice(2);
const managedPreview = flags.includes("--strictPort");
const mode = managedPreview && existsSync(".next/BUILD_ID") ? "start" : "dev";
const args = flags.filter((flag) => flag !== "--strictPort")
  .map((flag) => flag === "--host" ? "--hostname" : flag);
const child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), mode, ...args], { stdio: "inherit" });

for (const signal of ["SIGTERM", "SIGINT"]) process.on(signal, () => child.kill(signal));
child.on("exit", (code) => process.exit(code ?? 0));
