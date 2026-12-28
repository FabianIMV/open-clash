#!/usr/bin/env node
// ============================================================================
// Compiles the Rust fighting engine (rust/clash-engine) to pure JavaScript for
// Expo Go: cargo (wasm32-unknown-unknown) -> wasm-opt -> wasm2js -> ES module.
// Usage: npm run engine:build
// ============================================================================

import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const crate = join(root, 'rust', 'clash-engine');
const outDir = join(root, 'src', 'engine', 'generated');
const binaryen = join(root, 'node_modules', 'binaryen', 'bin');
const work = join(tmpdir(), `clash-engine-js-${process.pid}`);
mkdirSync(work, { recursive: true });
mkdirSync(outDir, { recursive: true });

function run(cmd, args, opts = {}) {
  console.log(`$ ${cmd} ${args.join(' ')}`);
  execFileSync(cmd, args, { stdio: 'inherit', ...opts });
}

run('cargo', ['build', '--release', '--target', 'wasm32-unknown-unknown'], {
  cwd: crate,
  env: { ...process.env, CARGO_PROFILE_RELEASE_OPT_LEVEL: process.env.ENGINE_OPT_LEVEL ?? 's' },
});
const wasm = join(crate, 'target', 'wasm32-unknown-unknown', 'release', 'clash_engine.wasm');
const lowered = join(work, 'lowered.wasm');
const js = join(work, 'engine.js');

run(process.execPath, [
  join(binaryen, 'wasm-opt'),
  wasm,
  '--enable-bulk-memory',
  '--enable-sign-ext',
  '--enable-nontrapping-float-to-int',
  '--enable-mutable-globals',
  '--enable-multivalue',
  '--enable-reference-types',
  '--llvm-memory-copy-fill-lowering',
  '--signext-lowering',
  '--llvm-nontrapping-fptoint-lowering',
  '--alignment-lowering',
  process.env.WASM_OPT_LEVEL ?? '-O3',
  '-o',
  lowered,
]);
run(process.execPath, [join(binaryen, 'wasm2js'), lowered, process.env.WASM2JS_LEVEL ?? '-O3', '-o', js]);

let src = readFileSync(js, 'utf8');
const importLine = "import * as env from 'env';";
src = src.replace(importLine, 'var env = { setTempRet0: function () {} };');
if (/^import /m.test(src)) throw new Error('wasm2js output has unexpected imports');

const header = `/* eslint-disable */
// @ts-nocheck
// ============================================================================
// GENERATED FILE — do not edit by hand.
// Open Clash Rust engine (rust/clash-engine) compiled to JS with wasm32 +
// wasm2js for Expo Go (Hermes). Regenerate with: npm run engine:build
// ============================================================================
`;
writeFileSync(join(outDir, 'clashEngine.js'), header + src);
rmSync(work, { recursive: true, force: true });
const kb = Math.round(Buffer.byteLength(src) / 1024);
console.log(`✔ src/engine/generated/clashEngine.js (${kb} KB)`);
