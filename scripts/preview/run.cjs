// Loads CanvasKit and the pixel font, then runs the preview bundle.
const path = require('node:path');
const fs = require('node:fs');
const { createRequire } = require('node:module');
const req = createRequire(path.join(process.cwd(), 'package.json'));
const CanvasKitInit = req('canvaskit-wasm/bin/full/canvaskit');
(async () => {
  const dir = path.dirname(req.resolve('canvaskit-wasm/bin/full/canvaskit'));
  globalThis.CanvasKit = await CanvasKitInit({ locateFile: (f) => path.join(dir, f) });
  const fontPath = req.resolve('@expo-google-fonts/press-start-2p/400Regular/PressStart2P_400Regular.ttf');
  globalThis.__FONT__ = new Uint8Array(fs.readFileSync(fontPath));
  require(path.resolve(process.argv[2]));
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
