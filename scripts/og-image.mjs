// Rasterises public/og-image.svg (1200x630) to public/og-image.png so social
// platforms get a PNG. SVG stays the editable source.
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const info = await sharp(join(root, "public", "og-image.svg"))
  .flatten({ background: "#0b1220" })
  .resize(1200, 630)
  .png({ compressionLevel: 9 })
  .toFile(join(root, "public", "og-image.png"));

console.log(`public/og-image.png written: ${info.width}x${info.height}, ${info.size} bytes`);
