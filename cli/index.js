#!/usr/bin/env node

import { copyFile, mkdir, readFile, readdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline/promises";

const skillName = "haxskill";
const packageRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const agents = {
  "claude-code": {
    label: "Claude Code",
    project: ".claude/skills",
    global: ".claude/skills",
  },
  codex: { label: "Codex", project: ".agents/skills", global: ".agents/skills" },
  cursor: { label: "Cursor", project: ".agents/skills", global: ".cursor/skills" },
  antigravity: {
    label: "Antigravity",
    project: ".agents/skills",
    global: ".gemini/config/skills",
  },
  "t3-code": { label: "T3 Code", project: ".agents/skills", global: ".agents/skills" },
  opencode: {
    label: "OpenCode",
    project: ".opencode/skills",
    global: ".config/opencode/skills",
  },
  zed: { label: "Zed", project: ".agents/skills", global: ".agents/skills" },
  windsurf: {
    label: "Windsurf",
    project: ".windsurf/skills",
    global: ".codeium/windsurf/skills",
  },
  cline: { label: "Cline", project: ".agents/skills", global: ".agents/skills" },
  "github-copilot": {
    label: "GitHub Copilot",
    project: ".github/skills",
    global: ".copilot/skills",
  },
};

const aliases = new Map([
  ["claude", "claude-code"],
  ["copilot", "github-copilot"],
  ["t3", "t3-code"],
]);

function help() {
  console.log(`Haxskill installer

Usage:
  haxskill install [options]
  haxskill agents
  haxskill --help

Options:
  -a, --agent <id[,id...]>  Target one or more agents; use "all" for every target
  -g, --global              Install for the current user
  -p, --project             Install in the current project (default)
      --dir <path>          Project root (only with --project)
      --dry-run             Show target paths without writing files
      --force               Replace conflicting Haxskill files
  -h, --help                Show this help

Agents:
${Object.entries(agents).map(([id, value]) => `  ${id.padEnd(16)} ${value.label}`).join("\n")}

Examples:
  haxskill install --agent codex --project
  haxskill install --agent claude-code,cursor --global
  haxskill install --agent all --project --dry-run`);
}

function parseArgs(args) {
  const options = { command: "install", agentValues: [], scope: "project", dryRun: false, force: false };
  let index = 0;
  if (args[0] && !args[0].startsWith("-")) options.command = args[index++];

  while (index < args.length) {
    const arg = args[index++];
    if (arg === "--help" || arg === "-h") options.command = "help";
    else if (arg === "--agent" || arg === "-a") {
      const value = args[index++];
      if (!value || value.startsWith("-")) throw new Error(`${arg} requires an agent ID.`);
      options.agentValues.push(value);
    } else if (arg === "--global" || arg === "-g") {
      if (options.scopeExplicit) throw new Error("Choose only one of --global and --project.");
      options.scope = "global";
      options.scopeExplicit = true;
    } else if (arg === "--project" || arg === "-p") {
      if (options.scopeExplicit) throw new Error("Choose only one of --global and --project.");
      options.scope = "project";
      options.scopeExplicit = true;
    } else if (arg === "--dir") {
      const value = args[index++];
      if (!value || value.startsWith("-")) throw new Error("--dir requires a path.");
      options.projectDir = path.resolve(value);
    } else if (arg === "--dry-run") options.dryRun = true;
    else if (arg === "--force") options.force = true;
    else throw new Error(`Unknown option: ${arg}`);
  }

  if (options.scope === "global" && options.projectDir) {
    throw new Error("--dir can only be used with project scope.");
  }
  return options;
}

function normalizeAgent(value) {
  const lower = value.trim().toLowerCase();
  return aliases.get(lower) ?? lower;
}

async function chooseAgents(options) {
  const requested = options.agentValues.flatMap((value) => value.split(",")).map(normalizeAgent);
  if (requested.includes("all")) {
    if (requested.length !== 1) throw new Error('Use "all" by itself, not alongside other agent IDs.');
    return Object.keys(agents);
  }
  if (requested.length) {
    const unknown = requested.filter((id) => !agents[id]);
    if (unknown.length) throw new Error(`Unknown agent ID: ${unknown.join(", ")}. Run "haxskill agents" to list supported IDs.`);
    return [...new Set(requested)];
  }
  if (!process.stdin.isTTY) {
    throw new Error('Choose an agent with --agent <id> (or --agent all) for non-interactive installs.');
  }

  const readline = createInterface({ input: process.stdin, output: process.stdout });
  try {
    if (!options.scopeExplicit) {
      const scope = (await readline.question("Install scope: project or global [project]: ")).trim().toLowerCase();
      if (scope && scope !== "project" && scope !== "global") {
        throw new Error('Scope must be "project" or "global".');
      }
      options.scope = scope || "project";
    }
    console.log("Choose agent IDs separated by commas, or enter all:");
    for (const [id, value] of Object.entries(agents)) console.log(`  ${id.padEnd(16)} ${value.label}`);
    const answer = (await readline.question("Agents [all]: ")).trim() || "all";
    const selected = answer.toLowerCase() === "all" ? ["all"] : answer.split(",");
    return await chooseAgents({ ...options, agentValues: selected });
  } finally {
    readline.close();
  }
}

async function collectFiles(directory, relative = "") {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const childRelative = path.join(relative, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(path.join(directory, entry.name), childRelative)));
    } else if (entry.isFile()) {
      files.push(childRelative);
    }
  }
  return files;
}

function destinationFor(agentId, scope, projectDir) {
  const relativeRoot = agents[agentId][scope];
  const base = scope === "global" ? os.homedir() : projectDir;
  return path.resolve(base, relativeRoot, skillName);
}

async function planWrites(destinations, files, force) {
  const writes = [];
  const conflicts = [];
  for (const destination of destinations) {
    for (const relative of files) {
      const sourcePath = path.join(packageRoot, relative);
      const targetPath = path.join(destination, relative);
      let current;
      try {
        current = await readFile(targetPath);
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
      }
      const incoming = await readFile(sourcePath);
      if (!current) writes.push({ sourcePath, targetPath, state: "new" });
      else if (current.equals(incoming)) writes.push({ sourcePath, targetPath, state: "unchanged" });
      else if (force) writes.push({ sourcePath, targetPath, state: "replace" });
      else conflicts.push(targetPath);
    }
  }
  return { writes, conflicts };
}

async function install(options) {
  const selected = await chooseAgents(options);
  const projectDir = options.projectDir ?? process.cwd();
  const destinations = [...new Set(selected.map((id) => destinationFor(id, options.scope, projectDir)))];
  const files = ["SKILL.md"];
  for (const folder of ["references", "examples"]) {
    files.push(...(await collectFiles(path.join(packageRoot, folder), folder)));
  }
  const { writes, conflicts } = await planWrites(destinations, files, options.force);

  if (conflicts.length) {
    console.error("Haxskill found existing files with different contents:");
    for (const item of conflicts) console.error(`  ${item}`);
    console.error("Review them, then rerun with --force to replace Haxskill files.");
    process.exitCode = 1;
    return;
  }

  console.log(`Installing Haxskill for ${selected.map((id) => agents[id].label).join(", ")} (${options.scope} scope):`);
  for (const destination of destinations) console.log(`  ${destination}`);
  for (const item of writes) console.log(`  ${item.state.padEnd(9)} ${item.targetPath}`);
  if (options.dryRun) {
    console.log("Dry run complete; no files were written.");
    return;
  }

  for (const item of writes) {
    await mkdir(path.dirname(item.targetPath), { recursive: true });
    await copyFile(item.sourcePath, item.targetPath);
  }
  console.log(`Installed Haxskill (${writes.filter((item) => item.state !== "unchanged").length} file(s) written).`);
}

function showAgents() {
  console.log("Supported agent IDs (project / user skill root):");
  for (const [id, value] of Object.entries(agents)) {
    console.log(`  ${id.padEnd(16)} ${value.project} / ~/${value.global}`);
  }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.command === "help") return help();
  if (options.command === "agents") return showAgents();
  if (options.command !== "install") throw new Error(`Unknown command: ${options.command}`);
  await install(options);
}

main().catch((error) => {
  console.error(`haxskill: ${error.message}`);
  process.exitCode = 1;
});
