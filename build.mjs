// Scans top-level folders, writes public/manifest.json + copies site/index.html.
import { readdirSync, statSync, mkdirSync, writeFileSync, copyFileSync } from "node:fs";
const IMG = /\.(png|jpe?g|webp|gif|avif)$/i;
const RAW = "https://raw.githubusercontent.com/gustoliveira12/wallpapers/main";
const folders = readdirSync(".", { withFileTypes: true })
  .filter((d) => d.isDirectory() && !/^(\.|node_modules$|site$|public$)/.test(d.name))
  .map((d) => ({
    name: d.name,
    files: readdirSync(d.name).filter((f) => IMG.test(f)).sort()
      .map((f) => ({ name: f, url: `${RAW}/${encodeURIComponent(d.name)}/${encodeURIComponent(f)}`, size: statSync(`${d.name}/${f}`).size })),
  }))
  .filter((f) => f.files.length);
mkdirSync("public", { recursive: true });
writeFileSync("public/manifest.json", JSON.stringify(folders));
copyFileSync("site/index.html", "public/index.html");
console.log(folders.map((f) => `${f.name}: ${f.files.length}`).join(", "));
