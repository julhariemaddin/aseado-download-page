import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { getInstallerSizeLabel } from "./scripts/installerSize.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const INSTALLER_FILE = "/ASEADO_1.0.0_x64-setup.exe";
const publicDir = path.resolve(__dirname, "public");
const installerSize = getInstallerSizeLabel(publicDir, INSTALLER_FILE);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    __INSTALLER_SIZE__: JSON.stringify(installerSize),
  },
});
