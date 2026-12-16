import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const apiPath = fileURLToPath(new URL("../server/index.js", import.meta.url));
const envPath = fileURLToPath(new URL("../.env", import.meta.url));
const vitePath = fileURLToPath(
  new URL("../node_modules/vite/bin/vite.js", import.meta.url)
);
const envArgs = existsSync(envPath) ? [`--env-file=${envPath}`] : [];

const processes = [
  spawn(
    process.execPath,
    ["--watch", ...envArgs, apiPath],
    { stdio: "inherit" }
  ),
  spawn(process.execPath, [vitePath, "--host", "0.0.0.0", "--strictPort"], {
    stdio: "inherit",
  }),
];

let stopping = false;

const stopProcesses = (signal, exitCode = 0) => {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;
  for (const child of processes) {
    if (child.exitCode === null && child.signalCode === null) {
      child.kill(signal);
    }
  }
};

for (const child of processes) {
  child.on("error", (error) => {
    console.error("Failed to start a development process:", error);
    stopProcesses("SIGTERM", 1);
  });
  child.on("exit", (code) => {
    if (!stopping) {
      stopProcesses("SIGTERM", code ?? 1);
    }
  });
}

process.on("SIGINT", () => stopProcesses("SIGINT"));
process.on("SIGTERM", () => stopProcesses("SIGTERM"));
