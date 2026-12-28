#!/usr/bin/env node
// Render an HTML scene to a vertical video, frame by frame.
// Usage: node tools/render-reel.mjs <scene.html> <out.mp4> [--fps 30] [--cover <seconds>] [--sheet]
// The scene page defines window.DURATION (seconds) and window.render(t), which draws the frame at time t.
// Writes out.mp4 (H.264, 1080x1920), plus out-cover.png at --cover and out-sheet.png (1 frame per 0.5s) with --sheet.
import { mkdtempSync, rmSync, readdirSync } from 'node:fs';
import { join, resolve, dirname, basename, extname } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const opt = (name, fallback) => { const i = args.indexOf(name); return i === -1 ? fallback : args[i + 1]; };
const [scene, out] = args.filter((a, i) => !a.startsWith('--') && !['--fps', '--cover'].includes(args[i - 1]));
if (!scene || !out) { console.error('Usage: node tools/render-reel.mjs <scene.html> <out.mp4> [--fps 30] [--cover <s>] [--sheet]'); process.exit(1); }
const fps = Number(opt('--fps', 30));

let chromium;
try { ({ chromium } = await import('playwright')); } catch {
  const root = execFileSync('npm', ['root', '-g']).toString().trim();
  ({ chromium } = await import(pathToFileURL(join(root, 'playwright', 'index.mjs')).href));
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(resolve(scene)).href);
await page.evaluate(() => document.fonts.ready);
const duration = await page.evaluate(() => window.DURATION);
const frames = mkdtempSync(join(tmpdir(), 'reel-'));
const total = Math.round(duration * fps);
for (let f = 0; f < total; f++) {
  await page.evaluate((t) => window.render(t), f / fps);
  await page.screenshot({ path: join(frames, String(f).padStart(5, '0') + '.png') });
}
const stem = join(dirname(resolve(out)), basename(out, extname(out)));
const cover = opt('--cover', null);
if (cover !== null) {
  await page.evaluate((t) => window.render(t), Number(cover));
  await page.screenshot({ path: `${stem}-cover.png` });
}
await browser.close();

execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', join(frames, '%05d.png'),
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', resolve(out)]);
if (args.includes('--sheet')) {
  const every = Math.max(1, Math.round(fps / 2));
  const picked = readdirSync(frames).sort().filter((_, i) => i % every === 0).length;
  const cols = 6;
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-framerate', String(fps), '-i', join(frames, '%05d.png'),
    '-vf', `select='not(mod(n\\,${every}))',scale=270:-1,drawtext=text='%{pts\\:hms}':x=6:y=6:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6,tile=${cols}x${Math.ceil(picked / cols)}`,
    '-frames:v', '1', '-vsync', 'vfr', `${stem}-sheet.png`]);
}
rmSync(frames, { recursive: true, force: true });
console.log(`${out}: ${duration}s at ${fps} fps (${total} frames)`);
