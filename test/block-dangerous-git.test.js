import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const HOOK = fileURLToPath(
  new URL("../.claude/hooks/block-dangerous-git.mjs", import.meta.url),
);

/** @param {string} input raw stdin for the hook */
function runHook(input) {
  return spawnSync(process.execPath, [HOOK], { input, encoding: "utf8" });
}

/** @param {string} command */
function runCommand(command) {
  return runHook(JSON.stringify({ tool_input: { command } }));
}

const BLOCKED = [
  "git push origin x",
  "git -C . push",
  "git --git-dir x push",
  "git reset --hard",
  "git clean -fd",
  "git branch -D x",
  "git checkout .",
  "git restore .",
];

const ALLOWED = ["git status", "git log --oneline", 'git commit -m "x"'];

for (const command of BLOCKED) {
  test(`blocks: ${command}`, () => {
    assert.equal(runCommand(command).status, 2);
  });
}

test("blocks invalid JSON (fail closed)", () => {
  assert.equal(runHook("not json").status, 2);
});

for (const command of ALLOWED) {
  test(`allows: ${command}`, () => {
    assert.equal(runCommand(command).status, 0);
  });
}
