#!/usr/bin/env node

import { cp, mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const stageRoot = path.resolve(repoRoot, "dist", "npm-package");
const expectedRelativePath = path.join("dist", "npm-package");
const actualRelativePath = path.relative(repoRoot, stageRoot);

if (actualRelativePath !== expectedRelativePath) {
  throw new Error("Refusing to build the npm package outside dist/npm-package.");
}

const sourcePackage = JSON.parse(await readFile(path.join(repoRoot, "package.json"), "utf8"));
const packageFiles = ["SKILL.md", "references", "examples", "cli/index.js"];
const includedMetadata = [
  "name",
  "version",
  "description",
  "license",
  "type",
  "engines",
  "bin",
  "repository",
  "homepage",
  "bugs",
  "keywords",
];
const stagedPackage = Object.fromEntries(
  includedMetadata
    .filter((key) => sourcePackage[key] !== undefined)
    .map((key) => [key, sourcePackage[key]]),
);
stagedPackage.files = packageFiles;

await rm(stageRoot, { recursive: true, force: true });
await mkdir(stageRoot, { recursive: true });
for (const relativePath of packageFiles) {
  const source = path.join(repoRoot, relativePath);
  const destination = path.join(stageRoot, relativePath);
  const sourceInfo = await stat(source);
  if (sourceInfo.isDirectory()) await cp(source, destination, { recursive: true });
  else {
    await mkdir(path.dirname(destination), { recursive: true });
    await cp(source, destination);
  }
}
await writeFile(path.join(stageRoot, "package.json"), `${JSON.stringify(stagedPackage, null, 2)}\n`, "utf8");
console.log(`Prepared npm-only payload at: ${stageRoot}`);
console.log("Payload: SKILL.md, references/, examples/, cli/index.js, package.json");
