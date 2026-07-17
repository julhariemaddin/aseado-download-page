import fs from "node:fs";
import path from "node:path";

/**
 * Reads the real size of the installer straight from the public/ folder
 * at build/dev-start time, so RELEASE.size in App.jsx is always accurate
 * instead of a manually-typed guess.
 */
export function getInstallerSizeLabel(publicDir, filename) {
  try {
    const filePath = path.resolve(publicDir, filename.replace(/^\//, ""));
    const { size } = fs.statSync(filePath);
    const mb = size / (1024 * 1024);
    if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
    return `${mb.toFixed(1)} MB`;
  } catch {
    return null;
  }
}
