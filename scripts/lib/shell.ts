import { execFileSync, type ExecFileSyncOptions } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { delimiter, join } from "node:path";

export function run(command: string, args: string[], options: ExecFileSyncOptions = {}): string {
  // On Windows, execFileSync does not execute shebang scripts (used by test shims in PATH).
  if (process.platform === "win32" && !/[\\/]/.test(command)) {
    const resolved = findShebangCommand(command, (options.env?.PATH ?? process.env.PATH) || "");
    if (resolved) {
      return execFileSync(process.execPath, [resolved, ...args], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "inherit"],
        ...options,
      })
        .toString()
        .trim();
    }
  }
  return execFileSync(command, args, {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "inherit"],
    ...options,
  })
    .toString()
    .trim();
}

function findShebangCommand(command: string, pathEnv: string): string | null {
  for (const dir of pathEnv.split(delimiter).filter(Boolean)) {
    if (existsSync(join(dir, `${command}.exe`)) || existsSync(join(dir, `${command}.com`))) {
      return null;
    }
    const candidate = join(dir, command);
    if (existsSync(candidate)) {
      const firstLine = readFileSync(candidate, "utf8").split(/\r?\n/, 1)[0];
      if (firstLine.startsWith("#!")) return candidate;
    }
  }
  return null;
}

export function gh(args: string[], options: ExecFileSyncOptions = {}): string {
  return run("gh", args, options);
}

export function ghJson<T>(args: string[]): T {
  return JSON.parse(gh(args)) as T;
}

export function git(args: string[], options: ExecFileSyncOptions = {}): string {
  return run("git", args, options);
}
