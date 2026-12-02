/**
 * Downloads every photo in src/data/images.ts from Unsplash into public/images
 * as optimised WebP (max 2000px wide), so the site can serve images from its
 * own domain. Then set NEXT_PUBLIC_SELF_HOST_IMAGES=true.
 *
 *   npm run images:download
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = await readFile(join(root, "src/data/images.ts"), "utf8");
const entries = [...source.matchAll(/"(photo-[\w-]+)",\s*"(https:\/\/unsplash\.com\/photos\/[^"]+)",\s*"([^"]+)"/g)].map(
  ([, id, page, file]) => ({ id, page, file: file.replace(/\.jpg$/, ".webp") }),
);

const outDir = join(root, "public/images");
await mkdir(outDir, { recursive: true });

let ok = 0;
for (const e of entries) {
  const url = `https://images.unsplash.com/${e.id}?w=2000&q=78&fm=webp&fit=max`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(join(outDir, e.file), buf);
    console.log(`✓ ${e.file}  ${(buf.length / 1024).toFixed(0)} KB   (${e.page})`);
    ok++;
  } catch (err) {
    console.error(`✗ ${e.file}: ${err.message}`);
  }
}
console.log(`\n${ok}/${entries.length} images saved to public/images`);
if (ok === entries.length) console.log("Now set NEXT_PUBLIC_SELF_HOST_IMAGES=true and rebuild.");
else process.exitCode = 1;
