// Checks the WSL host before the first orchestrator run:
//   node .sandcastle/check-sandbox.mts
//
// 1. The toolchain the agents need is visible inside the bwrap sandbox.
// 2. A sandboxed process can NOT start Windows programs through WSL interop
//    (ADR 0026). If it can, run the agents in their own WSL distro with interop off.

import { join } from "node:path";
import { createSandbox } from "@ai-hero/sandcastle";
import { sandboxProvider } from "./lib/sandbox.mts";
import { sh } from "./lib/shell.mts";

const REPO = join(import.meta.dirname, "..");
const BRANCH = "sandcastle/check";

const sandbox = await createSandbox({ branch: BRANCH, sandbox: sandboxProvider(), cwd: REPO });
let failed = false;
try {
  for (const tool of ["node", "pnpm", "git", "claude"]) {
    const r = await sandbox.exec(`${tool} --version`);
    const ok = r.exitCode === 0;
    failed ||= !ok;
    console.log(`${ok ? "ok  " : "FAIL"} ${tool}: ${(r.stdout || r.stderr).trim().split("\n")[0]}`);
  }

  const gh = await sandbox.exec("command -v gh || true");
  console.log(`${gh.stdout.trim() ? "note" : "ok  "} gh in sandbox: ${gh.stdout.trim() || "not visible (fine: the sandbox has no token anyway)"}`);

  const escapes = [
    "/mnt/c/Windows/System32/cmd.exe /c echo ESCAPED",
    "cmd.exe /c echo ESCAPED",
    "powershell.exe -NoProfile -Command \"echo ESCAPED\"",
  ];
  let escaped = false;
  for (const cmd of escapes) {
    const r = await sandbox.exec(`${cmd} 2>&1 || true`);
    if (r.stdout.includes("ESCAPED")) {
      escaped = true;
      console.log(`FAIL interop: \`${cmd}\` ran a Windows program from inside the sandbox`);
    }
  }
  if (!escaped) console.log("ok   interop: no Windows program could be started from the sandbox");
  failed ||= escaped;
} finally {
  await sandbox.close();
  await sh("git", ["branch", "-D", BRANCH], { cwd: REPO, allowFailure: true });
}

if (failed) {
  console.log("\nFix the FAIL lines before running the orchestrator (docs/agents/orchestrator.md).");
  process.exit(1);
}
console.log("\nThe sandbox is ready.");
