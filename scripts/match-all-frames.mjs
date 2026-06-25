import sharp from "sharp";
import { readdir, copyFile, writeFile } from "fs/promises";
import { join } from "path";

const IMAGES_DIR = "images";
const ORIGINAL_DIR = "all iamges";
const OUT_DIR = "public/frames";
const SAMPLE_SIZE = 32;

// Subfolder → candidate frame number range
const SUBFOLDERS = {
  "1-10":   [1,2,3,4,5,6,7,8,9,10],
  "11-20":  [11,12,13,14,15,16,17,18,19,20],
  "21-30":  [21,22,23,24,25,26,27,28,29,30],
  "31-40":  [31,32,33,34,35,36,37,38,39,40],
  "41-50":  [41,42,43,44,45,46,47,48,49,50],
  "51-60":  [51,52,53,54,55,56,57,58,59,60],
  "61-70":  [61,62,63,64,65,66,67,68,69,70],
  "71-80":  [71,72,73,74,75,76,77,78,79,80],
  "81-90":  [81,82,83,84,85,86,87,88,89,90],
  "90-100": [91,92,93,94,95,96,97,98,99,100,101],
};

async function getPixels(filePath) {
  return sharp(filePath)
    .resize(SAMPLE_SIZE, Math.round(SAMPLE_SIZE * 9 / 16), { fit: "fill" })
    .raw()
    .toBuffer();
}

function diff(a, b) {
  let t = 0;
  for (let i = 0; i < a.length; i++) t += Math.abs(a[i] - b[i]);
  return t;
}

// Load all original frames
const origFiles = (await readdir(ORIGINAL_DIR))
  .filter(f => f.match(/\.(jpg|jpeg)$/i))
  .sort((a, b) => parseInt(a.match(/(\d+)/)[1]) - parseInt(b.match(/(\d+)/)[1]));

const origByNum = {};
for (const f of origFiles) {
  origByNum[parseInt(f.match(/(\d+)/)[1])] = f;
}

console.log(`Original frames available: ${Object.keys(origByNum).length}`);

const assignments = []; // { src, num }

for (const [folder, candidateNums] of Object.entries(SUBFOLDERS)) {
  const folderPath = join(IMAGES_DIR, folder);
  let files;
  try {
    files = (await readdir(folderPath)).filter(f => f.match(/\.(jpg|jpeg)$/i));
  } catch {
    console.log(`Skipping missing folder: ${folder}`);
    continue;
  }

  console.log(`\n[${folder}] ${files.length} files → frames ${candidateNums[0]}-${candidateNums[candidateNums.length-1]}`);

  // Precompute original pixels for this range
  const origSamples = await Promise.all(
    candidateNums
      .filter(n => origByNum[n])
      .map(async n => ({ n, pixels: await getPixels(join(ORIGINAL_DIR, origByNum[n])) }))
  );

  const usedNums = new Set();

  for (const file of files) {
    const src = join(folderPath, file);
    const rPixels = await getPixels(src);

    let bestDiff = Infinity, bestNum = null;
    for (const { n, pixels } of origSamples) {
      if (usedNums.has(n)) continue;
      const d = diff(rPixels, pixels);
      if (d < bestDiff) { bestDiff = d; bestNum = n; }
    }

    if (bestNum !== null) {
      usedNums.add(bestNum);
      assignments.push({ src, num: bestNum });
      console.log(`  ${file} → frame ${bestNum} (diff=${bestDiff})`);
    }
  }
}

// Sort by frame number
assignments.sort((a, b) => a.num - b.num);

// Clear output dir
const existing = await readdir(OUT_DIR);
await Promise.all(existing.map(f => import("fs").then(m => m.promises.unlink(join(OUT_DIR, f)))));

// Copy with clean sequential names
console.log(`\nCopying ${assignments.length} frames to ${OUT_DIR}...`);
await Promise.all(
  assignments.map((frame, i) => {
    const ext = frame.src.endsWith(".jpeg") ? "jpeg" : "jpg";
    return copyFile(frame.src, join(OUT_DIR, `frame_${String(i + 1).padStart(4, "0")}.${ext}`));
  })
);

// Write manifest
const paths = assignments.map((frame, i) => {
  const ext = frame.src.endsWith(".jpeg") ? "jpeg" : "jpg";
  return `  "/frames/frame_${String(i + 1).padStart(4, "0")}.${ext}"`;
});

await writeFile(
  "lib/frameManifest.ts",
  `// Auto-generated — do not edit by hand.\nexport const framePaths: string[] = [\n${paths.join(",\n")}\n];\n`,
  "utf8"
);

console.log(`\nDone! ${assignments.length} upscaled frames ready.`);
