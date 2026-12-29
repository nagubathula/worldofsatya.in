// node render-tiles.mjs [names...]: the home page's 4:3 covers, written to public/home/work.
import { execFile } from "node:child_process";
import { mkdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import sharp from "sharp";
const run = promisify(execFile), dir = path.dirname(fileURLToPath(import.meta.url));
const names = process.argv.slice(2), all = ["openweave", "contentflow", "billjot", "notbad", "toothpaste"];
const to = path.join(dir, "../../public/home/work"), out = path.join(dir, "out");
mkdirSync(to, { recursive: true }); mkdirSync(out, { recursive: true });
await Promise.all((names.length ? names : all).map(async (n) => {
  const png = path.join(out, `tile-${n}.png`);
  // Each Chrome needs its own profile to run beside the others.
  await run("C:/Program Files/Google/Chrome/Application/chrome.exe", ["--headless=new", `--user-data-dir=${path.join(os.tmpdir(), `tile-${n}`)}`, "--hide-scrollbars", "--allow-file-access-from-files", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--virtual-time-budget=8000", "--force-device-scale-factor=2", "--window-size=1200,900", `--screenshot=${png}`, `${pathToFileURL(path.join(dir, "tiles.html")).href}?name=${n}`], { timeout: 240000 });
  const i = await sharp(png).resize({ width: 1600 }).webp({ quality: 86 }).toFile(path.join(to, `${n}.webp`));
  console.log(n, i.width, i.height, i.size);
}));
