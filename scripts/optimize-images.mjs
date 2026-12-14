import sharp from "sharp";
import fs from "fs";
import path from "path";

const inputDir = path.join(process.cwd(), "public/images");
const outputDir = path.join(inputDir, "optimized");
const sizes = [800, 1600];

fs.mkdirSync(outputDir, { recursive: true });

const files = fs
  .readdirSync(inputDir)
  .filter((f) => f.endsWith(".jpg") || f.endsWith(".jpeg") || f.endsWith(".png"));

(async () => {
  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const name = path.parse(file).name;
    const img = sharp(inputPath);
    const metadata = await img.metadata();
    for (const width of sizes) {
      if (metadata.width && width > metadata.width) continue;
      const out = path.join(outputDir, `${name}-${width}w.webp`);
      await img.clone().resize(width).webp({ quality: 80 }).toFile(out);
      console.log(`Created ${out}`);
    }
  }
  console.log("Image optimization complete.");
})();
