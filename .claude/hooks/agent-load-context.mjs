#!/usr/bin/env node
// Read-only project load context for agents (AGT-477).
// Claude Code runs this at SessionStart (see .claude/settings.json); any tool can run
// `node .claude/hooks/agent-load-context.mjs` by hand.
// It prints this repo's entry from $CODE_ROOT/_registry/projects.yaml so the agent can
// write its PROJECT LOAD SUMMARY before any edit.
// Safety: reads only projects.yaml and `git` metadata. It never opens _registry/AGENTS.md,
// .env*, .dev.vars or any key file, hides lines that look like secrets, and always exits 0.
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { basename, join, resolve } from "node:path";
import process from "node:process";

const out = [];
const say = (line) => out.push(line);

function git(dir, args) {
  try {
    return execFileSync("git", ["-C", dir, ...args], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 5000,
    }).trim();
  } catch {
    return "";
  }
}

function findEntry(yaml, slug, folder) {
  const lines = yaml.split(/\r?\n/);
  const blocks = [];
  let current = null;
  for (const line of lines) {
    if (/^\s*- name:\s*\S/.test(line)) {
      current = [line];
      blocks.push(current);
    } else if (current) {
      if (/^\S/.test(line)) current = null;
      else current.push(line);
    }
  }
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (slug) {
    const re = new RegExp("repo:" + esc(slug) + "(?![\\w.-])", "i");
    const hit = blocks.find((b) => b.some((l) => re.test(l)));
    if (hit) return hit;
  }
  if (folder) {
    const re = new RegExp("^\\s+path:\\s*\\S*[\\\\/]" + esc(folder) + "(\\s|$)", "i");
    const hit = blocks.find((b) => b.some((l) => re.test(l)));
    if (hit) return hit;
  }
  return null;
}

try {
  const repoDir = resolve(process.env.CLAUDE_PROJECT_DIR || process.cwd());
  const top = git(repoDir, ["rev-parse", "--show-toplevel"]) || repoDir;
  const remote = git(top, ["remote", "get-url", "origin"]);
  const slug = (remote.match(/github\.com[:/](.+?)(?:\.git)?\/?$/i) || [])[1] || "";
  const branch = git(top, ["rev-parse", "--abbrev-ref", "HEAD"]);
  const codeRoot = process.env.CODE_ROOT || "";

  say("=== PROJECT LOAD CONTEXT (read-only) ===");
  say(`repo: ${slug || "unknown"} | local: ${top} | branch: ${branch || "unknown"}`);
  const registry = codeRoot ? join(codeRoot, "_registry", "projects.yaml") : "";
  if (!codeRoot) {
    say("CODE_ROOT is not set, so the _registry entry was not loaded. Read AGENTS.md and ask Neil for the registry entry.");
  } else if (!existsSync(registry)) {
    say(`No registry file at ${registry}. Read AGENTS.md and ask Neil for the registry entry.`);
  } else {
    const entry = findEntry(readFileSync(registry, "utf8"), slug, basename(top));
    if (!entry) {
      say(`No entry for ${slug || basename(top)} in ${registry}. Ask Neil; do not invent one.`);
    } else {
      while (entry.length > 1 && !entry[entry.length - 1].trim()) entry.pop();
      say(`_registry entry (${registry}):`);
      const secretish = /(api[_-]?key|secret|token|password|bearer|private[_-]?key)\s*[:=]/i;
      for (const line of entry) say(secretish.test(line) ? "    [line hidden: looks like a secret]" : line);
    }
  }
  say("");
  say("Before any edit, print a PROJECT LOAD SUMMARY: registry key, repo, local path, branch flow,");
  say("staging/prod, docs read (including the root CLAUDE.md / AGENTS.md), and the changelog standard.");
  say("Changelog: one file per change, docs/changelog/YYYY-MM-DD-<slug>.md, Date (ET); footers HH:MM ET.");
} catch (err) {
  say(`agent-load-context: skipped (${err && err.message ? err.message : "error"})`);
}
process.stdout.write(out.join("\n") + "\n");
process.exitCode = 0;
