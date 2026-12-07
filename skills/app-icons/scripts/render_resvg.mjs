#!/usr/bin/env node
// Renders an SVG to PNGs with resvg, the renderer the studio's assets build uses, so blurs and
// masks look as they will in the shipped icon (cairosvg drops both).
// Usage: node render_resvg.mjs <in.svg> <out-dir> [--sizes 1024,128,32,16] [--bg "#ffffff"]
// Writes <out-dir>/<name>-<size>[-<bg>].png. Needs the assets repo's node_modules
// (set NIDUS_ASSETS if it isn't at ~/Work/personal/niduslabs/assets).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const assets = process.env.NIDUS_ASSETS ?? path.join(os.homedir(), 'Work/personal/niduslabs/assets');
const { Resvg } = createRequire(path.join(assets, 'package.json'))('@resvg/resvg-js');

const args = process.argv.slice(2);
const flag = (name, fallback) => {
  const i = args.indexOf(name);
  return i === -1 ? fallback : args.splice(i, 2)[1];
};
const sizes = flag('--sizes', '1024,128,32,16').split(',').map(Number);
const bg = flag('--bg', undefined);
const [input, outDir] = args;
if (!input || !outDir) {
  console.error('usage: node render_resvg.mjs <in.svg> <out-dir> [--sizes 1024,128,32,16] [--bg "#ffffff"]');
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
const svg = fs.readFileSync(input, 'utf8');
const name = path.basename(input, '.svg');
const suffix = bg ? `-${bg.replace('#', '')}` : '';
for (const size of sizes) {
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: size }, background: bg }).render().asPng();
  const out = path.join(outDir, `${name}-${size}${suffix}.png`);
  fs.writeFileSync(out, png);
  console.log(`wrote ${out}`);
}
