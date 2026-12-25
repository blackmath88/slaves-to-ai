// post_tool gate for Vibe (see .vibe/hooks.toml).
// After edits under src/ or tests/, run typecheck + tests and report failure
// back to the agent via exit code 2.
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";

let event = {};
try {
  event = JSON.parse(readFileSync(0, "utf8"));
} catch {
  process.exit(0);
}

const filePath = String(event.tool_input?.file_path ?? "");
if (!/^(src|tests)\//.test(filePath)) process.exit(0);

try {
  execSync("npm run typecheck", { stdio: "pipe" });
  execSync("npm test", { stdio: "pipe" });
  console.log("[hook typecheck-and-test-src] typecheck + tests passed after edit to " + filePath);
  process.exit(0);
} catch (err) {
  const out = String(err.stdout ?? "") + String(err.stderr ?? "");
  console.error("[hook typecheck-and-test-src] FAILED after edit to " + filePath + ":\n" + out.slice(-4000));
  process.exit(2);
}
