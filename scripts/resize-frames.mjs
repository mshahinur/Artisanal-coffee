import sharp from "sharp";
import { readdir } from "fs/promises";
import { join } from "path";

const FRAMES_DIR = "public/frames";

const files = (await readdir(FRAMES_DIR)).filter(f => f.match(/\.(jpg|jpeg)$/i));
console.log(`Resizing ${files.length} frames to 1920px width...`);

await Promise.all(
  files.map(async (f) => {
    const p = join(FRAMES_DIR, f);
    const buf = await sharp(p)
      .resize(1920, null, { fit: "inside", withoutEnlargement: false })
      .jpeg({ quality: 88, mozjpeg: true })
      .toBuffer();
    await sharp(buf).toFile(p);
  })
);

console.log("Done.");
