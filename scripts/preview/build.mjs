// Bundles the preview with a CanvasKit stand-in for Skia, and runs it:
//   npm run preview -- [output folder] [fighter fighter stage]...
//   npm run preview -- moves [output folder] [fighter stage phase]...
//   npm run preview -- giants [output folder] [fighter rival stage]...
//   npm run preview -- titans [output folder] [titan] [fighter] [act]
//   npm run preview -- twins [output folder] [fighter stage wild]...
import { build } from 'esbuild';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'open-clash-preview-'));
const args = process.argv.slice(2);
const script = ['moves', 'twins', 'giants', 'titans'].includes(args[0]) ? args.shift() : 'match';
const outfile = join(dir, 'preview.cjs');
try {
  await build({
    entryPoints: [`scripts/preview/${script}.ts`],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    alias: { '@shopify/react-native-skia': './scripts/preview/skia-shim.ts' },
    outfile,
    logLevel: 'warning',
  });
  const r = spawnSync(process.execPath, ['scripts/preview/run.cjs', outfile, ...args], { stdio: 'inherit' });
  process.exitCode = r.status ?? 1;
} finally {
  rmSync(dir, { recursive: true, force: true });
}
