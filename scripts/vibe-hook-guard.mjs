// pre_tool guard for Vibe (see .vibe/hooks.toml).
// Reads the hook event JSON on stdin (same field names as Claude Code hooks)
// and blocks shell commands that touch deployment, cloud or secrets.
// Exit code 2 blocks the tool call; the stderr text is fed back to the agent.
import { readFileSync } from "node:fs";

let event = {};
try {
  event = JSON.parse(readFileSync(0, "utf8"));
} catch {
  process.exit(0); // no parseable input: do not interfere
}

const input = event.tool_input ?? {};
const cmd = String(input.command ?? input.cmd ?? "");
const BLOCK =
  /(infra:deploy|\balchemy\b|\bwrangler\b|cloudflare\s+(deploy|pages)|ALLOW_EXPERIMENTAL_DEPLOY|gh\s+secret|terraform\s+(apply|plan)|kubectl\s+apply)/i;

if (BLOCK.test(cmd)) {
  console.error(
    "[hook block-deploy-cloud-secrets] Blocked command: " +
      cmd +
      "\nDeploying, enabling paid services or touching secrets requires explicit human approval (see AGENTS.md, Project Notes)."
  );
  process.exit(2);
}
process.exit(0);
