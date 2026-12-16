#!/usr/bin/env node
// PreToolUse hook (matcher: Bash). Blocks destructive git commands.
// Reads the hook JSON from stdin; exit 2 + stderr message = blocked.
// Fails closed: unparsable input or a missing command is blocked too.

// "git" plus any global options (-C <path>, -c k=v, --git-dir <path>,
// --work-tree <path>, --namespace <path>, --no-pager, ...) before the subcommand.
const GIT = String.raw`\bgit(?:\s+(?:-[Cc]\s+\S+|--(?:git-dir|work-tree|namespace)\s+\S+|--[\w-]+(?:=\S+)?))*\s+`;

const RULES = [
  ["git push", new RegExp(GIT + String.raw`push\b`)],
  ["git reset --hard", new RegExp(GIT + String.raw`reset\b[^;&|]*--hard\b`)],
  [
    "git clean -f",
    new RegExp(GIT + String.raw`clean\b[^;&|]*(?:\s-\w*f\w*|\s--force\b)`),
  ],
  ["git branch -D", new RegExp(GIT + String.raw`branch\b[^;&|]*\s-D\b`)],
  [
    "git checkout .",
    new RegExp(GIT + String.raw`checkout\s+\.(?:\s|$|;|&|\|)`),
  ],
  ["git restore .", new RegExp(GIT + String.raw`restore\s+\.(?:\s|$|;|&|\|)`)],
];

function block(reason) {
  console.error(
    `BLOCKED: ${reason}. The user must run this command themselves.`,
  );
  process.exit(2);
}

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

let command;
try {
  command = JSON.parse(raw)?.tool_input?.command;
} catch {
  block("hook input is not valid JSON (fail closed)");
}

if (typeof command !== "string" || command.trim() === "") {
  block("no command found in tool_input (fail closed)");
}

for (const [name, pattern] of RULES) {
  if (pattern.test(command)) {
    block(`'${name}' is not allowed in this repo (matched: ${command})`);
  }
}

process.exit(0);
