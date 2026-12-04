#!/usr/bin/env node
import { copyFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "dist", "pages");
const index = path.join(out, "index.html");

if (!existsSync(index)) throw new Error("Missing Pages build output: dist/pages/index.html");

// Stop GitHub Pages from running Jekyll, which would drop paths starting with "_".
writeFileSync(path.join(out, ".nojekyll"), "");

// The tour keeps its state in ?chapter=N, so every entry point resolves to the
// same document. A 404 copy covers hand-typed paths without client routing.
copyFileSync(index, path.join(out, "404.html"));

console.log("Prepared Pages build: dist/pages/index.html, 404.html, .nojekyll");
