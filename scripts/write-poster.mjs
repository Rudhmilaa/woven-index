import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const compilerOptions = {
  module: ts.ModuleKind.ESNext,
  target: ts.ScriptTarget.ES2022,
};

function transpile(source) {
  const result = ts.transpileModule(source, { compilerOptions });
  return result.outputText;
}

const loomJs = transpile(readFileSync(join(root, "content/loom.ts"), "utf8"));
const posterSource = readFileSync(join(root, "lib/poster.ts"), "utf8").replaceAll(
  'from "@/content/loom"',
  'from "./loom.mjs"',
);
const posterJs = transpile(posterSource);

const dir = mkdtempSync(join(tmpdir(), "woven-poster-"));
writeFileSync(join(dir, "loom.mjs"), loomJs);
writeFileSync(join(dir, "poster.mjs"), posterJs);

const mod = await import(pathToFileURL(join(dir, "poster.mjs")).href);
const svg = mod.buildPosterSvg();
const destination = join(root, "public/media/hero/poster.svg");
writeFileSync(destination, svg);
console.log(`Wrote ${destination}`);
