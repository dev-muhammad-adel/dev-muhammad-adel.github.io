import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Reads the pixel size of a PNG or WebP in /public at build time, so each
 * screenshot reserves its box before it loads and the page doesn't jump.
 */
export function imageSize(src: string): { width?: number; height?: number } {
  try {
    const b = readFileSync(join(process.cwd(), "public", src));
    if (b.toString("ascii", 1, 4) === "PNG") {
      return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    }
    if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
      const kind = b.toString("ascii", 12, 16);
      if (kind === "VP8X") {
        return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
      }
      if (kind === "VP8 ") {
        return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
      }
      if (kind === "VP8L") {
        const bits = b.readUInt32LE(21);
        return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
      }
    }
  } catch {}
  return {};
}
