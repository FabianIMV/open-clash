// ============================================================================
// The drawings of one realm of the titans, to judge them without the game:
//   npx tsx scripts/preview/titan-art.ts <realm> <out.png> [zoom] [what]
// `what`: `titan` (every piece), `pose` (the pieces put together, as when it runs),
// `land` (the layers one over another, with the props on the ground), `props`,
// `climb` (its skin with ledges and cores). Without it, `pose`.
// ============================================================================

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { encodePng } from '../png';
import { hex, PixelCanvas, type RGBA } from '../../src/game/sprites/pixels';
import { painted, type Drawing, type Limb, type RealmArt } from '../../src/game/titans/art/kit';

const [realm, file, z = '2', what = 'pose'] = process.argv.slice(2);
const BG = hex('#3a4468');

async function main(): Promise<void> {
  const mod = (await import(join(process.cwd(), `src/game/titans/art/${realm}.ts`))) as Record<string, RealmArt>;
  const art = Object.values(mod).find((v) => v && typeof v === 'object' && 'titan' in v) as RealmArt;
  const { titan: T, land } = art;
  const spent: string[] = [];
  const shot = (d: Drawing, n = 0) => {
    const t = performance.now();
    const pc = painted(d, Math.min(n, d.frames - 1));
    const ms = performance.now() - t;
    if (ms > 12) spent.push(`${d.w}x${d.h}: ${ms.toFixed(0)} ms`);
    return pc;
  };
  const save = (pc: PixelCanvas, zoom: number) => {
    const out = new PixelCanvas(pc.w * zoom, pc.h * zoom);
    for (let y = 0; y < out.h; y++) for (let x = 0; x < out.w; x++) out.set(x, y, pc.get(Math.floor(x / zoom), Math.floor(y / zoom)));
    writeFileSync(file, encodePng(out.w, out.h, out.data));
  };
  const fill = (pc: PixelCanvas, c: RGBA) => pc.rect(0, 0, pc.w, pc.h, c);
  const put = (to: PixelCanvas, d: PixelCanvas, x: number, y: number, k = 1, shade = 1) => {
    for (let yy = 0; yy < d.h * k; yy++) for (let xx = 0; xx < d.w * k; xx++) {
      const c = d.get(Math.floor(xx / k), Math.floor(yy / k));
      if (c[3]) to.set(Math.round(x) + xx, Math.round(y) + yy, shade === 1 ? c : [c[0] * shade, c[1] * shade, c[2] * shade, c[3]]);
    }
  };

  if (what === 'titan' || what === 'props') {
    const list: Array<[string, Drawing]> =
      what === 'titan'
        ? Object.entries(T)
        : Object.entries(land).filter((e): e is [string, Drawing] => typeof e[1] === 'object' && 'paint' in (e[1] as object) && !['sky', 'far', 'mid', 'ground'].includes(e[0]));
    const rows = list.map(([, d]) => Array.from({ length: d.frames }, (_, n) => shot(d, n)));
    const w = Math.max(...rows.map((r) => r.reduce((s, p) => s + p.w + 6, 6)));
    const pc = new PixelCanvas(w, rows.reduce((s, r) => s + r[0].h + 6, 6));
    fill(pc, BG);
    let y = 6;
    for (const r of rows) {
      let x = 6;
      for (const p of r) {
        put(pc, p, x, y);
        x += p.w + 6;
      }
      y += r[0].h + 6;
    }
    for (const [name, d] of list) {
      // Nothing may be cut by the edge of its canvas, except what repeats
      if (['hide', 'ledge', 'beam', 'plat', 'weak'].includes(name)) continue;
      for (let n = 0; n < d.frames; n++) {
        const p = painted(d, n);
        const stands = what === 'props' || name === 'hand';
        const cut = [0, 1].map((s) => Array.from({ length: p.h }, (_, yy) => p.alpha(s ? p.w - 1 : 0, yy) > 0).filter(Boolean).length);
        const top = Array.from({ length: p.w }, (_, x) => p.alpha(x, 0) > 0).filter(Boolean).length;
        const low = stands ? 0 : Array.from({ length: p.w }, (_, x) => p.alpha(x, p.h - 1) > 0).filter(Boolean).length;
        if (Math.max(...cut, top, low) > 6) console.log(`${name} ${n} touches its edge: left ${cut[0]}, right ${cut[1]}, top ${top}, bottom ${low}`);
      }
    }
    save(pc, Number(z));
  } else if (what === 'pose') {
    // As the game puts it together, when it runs behind somebody
    const pc = new PixelCanvas(420, 260);
    fill(pc, BG);
    const floor = 236;
    pc.rect(0, floor, pc.w, 24, hex('#20263f'));
    const poses: Array<[number, number, number]> = [[0, 2, 0]];
    for (const [head] of poses) {
      const sx = 168;
      const sy = 118;
      const arm = (x: number, y: number, hx: number, hand: number, shade: number) => {
        const [U, F, H] = [T.upper, T.fore, T.hand];
        const turned = (d: Limb, n: number, px: number, py: number, deg: number) => {
          const p = shot(d, n);
          const [c, s] = [Math.cos(deg), Math.sin(deg)];
          for (let yy = -200; yy < 200; yy++) for (let xx = -200; xx < 200; xx++) {
            const u = Math.floor(xx * c + yy * s + d.pivot[0]);
            const v = Math.floor(-xx * s + yy * c + d.pivot[1]);
            const k = p.get(u, v);
            if (k[3]) pc.set(Math.round(px + xx), Math.round(py + yy), shade === 1 ? k : [k[0] * shade, k[1] * shade, k[2] * shade, 255]);
          }
          const [tx, ty] = [d.tip[0] - d.pivot[0], d.tip[1] - d.pivot[1]];
          return [px + tx * c - ty * s, py + tx * s + ty * c];
        };
        const hy = floor - (H.h - H.pivot[1]);
        const l1 = Math.hypot(U.tip[0] - U.pivot[0], U.tip[1] - U.pivot[1]);
        const l2 = Math.hypot(F.tip[0] - F.pivot[0], F.tip[1] - F.pivot[1]);
        const d = Math.min(Math.hypot(hx - x, hy - y), l1 + l2 - 1);
        const base = Math.atan2(hy - y, hx - x);
        const a1 = base + Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
        const [ex, ey] = turned(U, 0, x, y, a1 - Math.PI / 2);
        const [wx, wy] = turned(F, 0, ex, ey, Math.atan2(hy - ey, hx - ex) - Math.PI / 2);
        put(pc, shot(H, hand), wx - H.pivot[0], wy - H.pivot[1], 1, shade);
      };
      arm(sx + 26, sy - 6, sx + 96, 2, 0.6);
      const body = shot(T.body);
      const [bx, by] = [sx - T.body.pivot[0], sy - T.body.pivot[1]];
      put(pc, body, bx, by);
      put(pc, shot(T.head, head), bx + T.body.tip[0] - T.head.pivot[0], by + T.body.tip[1] - T.head.pivot[1]);
      arm(sx, sy, sx + 40, 0, 1);
      // Somebody to compare with: a fighter
      pc.rect(sx + 190, floor - 28, 10, 28, hex('#ffd83d'));
    }
    save(pc, Number(z));
  } else if (what === 'land') {
    const pc = new PixelCanvas(620, 290);
    fill(pc, hex(land.top));
    const [sky, far, mid, ground] = [shot(land.sky), shot(land.far), shot(land.mid), shot(land.ground)];
    const floor = 220;
    for (let x = 0; x < pc.w; x += sky.w) put(pc, sky, x, floor - sky.h);
    for (let x = -120; x < pc.w; x += far.w) put(pc, far, x, floor - far.h);
    for (let x = -300; x < pc.w; x += mid.w) put(pc, mid, x, floor - mid.h + 2);
    const stand = (d: Drawing, x: number, n = 0, up = 0) => put(pc, shot(d, n), x, floor - d.h - up);
    [0, 1, 2, 3].forEach((n) => stand(land.deco, 20 + n * 90, n));
    for (let x = 0; x < 380; x++) for (let y = 0; y < ground.h; y++) pc.set(x, floor + y, ground.get(x % ground.w, y));
    for (let x = 440; x < pc.w; x++) for (let y = 0; y < ground.h; y++) pc.set(x, floor + y, ground.get(x % ground.w, y));
    for (let y = floor; y < pc.h; y++) for (let x = 0; x < pc.w; x++) if (y >= floor + ground.h) pc.set(x, y, hex(land.bottom));
    stand(land.rock, 80);
    stand(land.wall, 150);
    for (let i = 0; i < 4; i++) put(pc, shot(land.beam), 200 + i * 24, floor - 60);
    for (let i = 0; i < 4; i++) put(pc, shot(land.plat), 380 + i * 24 - 50, floor - 90);
    for (let i = 0; i < 3; i++) put(pc, shot(land.weak), 380 + i * 24 - 5, floor - 40);
    stand(land.critter, 320);
    stand(land.spring, 350);
    stand(land.beacon, 450, 1);
    stand(land.trap, 505);
    save(pc, Number(z));
  } else {
    const pc = new PixelCanvas(300, 380);
    fill(pc, BG);
    const [hide, ledge] = [shot(T.hide), shot(T.ledge)];
    for (let y = 0; y < pc.h; y++) for (let x = 40; x < 260; x++) pc.set(x, y, hide.get(x % hide.w, y % hide.h));
    [[50, 330, 3], [140, 280, 2], [60, 220, 2], [150, 160, 2], [70, 100, 3]].forEach(([x, y, n]) => {
      for (let i = 0; i < n; i++) put(pc, ledge, x + i * ledge.w, y - 4);
    });
    put(pc, shot(T.core, 1), 170, 160 - T.core.h);
    put(pc, shot(T.core, 2), 80, 100 - T.core.h);
    put(pc, shot(T.core, 3), 70, 220 - T.core.h);
    save(pc, Number(z));
  }
  const all = [...Object.values(T), ...Object.values(land).filter((v): v is Drawing => typeof v === 'object' && 'paint' in (v as object))] as Drawing[];
  const t = performance.now();
  for (const d of all) for (let n = 0; n < d.frames; n++) painted(d, n);
  console.log(`Everything: ${(performance.now() - t).toFixed(0)} ms${spent.length ? `; slow: ${spent.join(', ')}` : ''}`);
}
void main();
