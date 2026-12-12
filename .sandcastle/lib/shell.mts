import { execFile } from "node:child_process";

export interface RunOptions {
  cwd?: string;
  input?: string;
  /** Resolve with the result instead of throwing on a non-zero exit. */
  allowFailure?: boolean;
}

export interface RunResult {
  stdout: string;
  stderr: string;
  code: number;
}

/** Run a host command (gh, git) without a shell. Throws on a non-zero exit unless allowFailure. */
export function sh(cmd: string, args: string[], opts: RunOptions = {}): Promise<RunResult> {
  return new Promise((resolve, reject) => {
    const child = execFile(
      cmd,
      args,
      { cwd: opts.cwd, maxBuffer: 64 * 1024 * 1024 },
      (error, stdout, stderr) => {
        const code = error ? (typeof error.code === "number" ? error.code : 1) : 0;
        const result = { stdout: String(stdout), stderr: String(stderr), code };
        if (code !== 0 && !opts.allowFailure) {
          reject(new Error(`${cmd} ${args.join(" ")} failed (${code}): ${result.stderr || result.stdout}`));
        } else {
          resolve(result);
        }
      },
    );
    if (opts.input !== undefined) {
      child.stdin?.end(opts.input);
    }
  });
}

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function log(scope: string, message: string): void {
  const time = new Date().toISOString().slice(11, 19);
  console.log(`[${time}] ${scope.padEnd(10)} ${message}`);
}
