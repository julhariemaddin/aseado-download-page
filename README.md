# Aseado, Download Page

A React (Vite) download page for Aseado. Windows is live; Linux and Android are
shown as "coming soon".

## Before you deploy

1. **Host the installer.** At ~150MB it's too large for git or a Vercel
   deployment. Upload `ASEADO_1.0.0_x64-setup.exe` to GitHub Releases
   instead:
   - On your repo, go to **Releases → Draft a new release**
   - Tag it (e.g. `v1.0.0`), attach the `.exe` as a release asset, publish
   - Copy the asset's download URL, it looks like:
     `https://github.com/yourname/aseado/releases/download/v1.0.0/ASEADO_1.0.0_x64-setup.exe`
   - Paste that into `RELEASE.file` in `src/App.jsx`

   `RELEASE.size` is set by hand in the same object since there's no local
   file to measure once it's hosted externally. Update it to match the
   real size shown on the GitHub release page.

   (If you ever move the file back into `public/` instead, the size
   updates itself automatically at build time, see `vite.config.js` and
   `scripts/installerSize.mjs`. No code change needed either way.)
2. **Update the release info** in `src/App.jsx` (`RELEASE` object at the top):
   `version`, `size`, and `updated` for each new build.
3. When Linux/Android builds ship, open `src/App.jsx` and change that
   platform's `status` from `"soon"` to `"available"`, then add its
   `file` path the same way.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Outputs to `dist/`.

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Or connect the repo at vercel.com and import it. Vercel auto-detects Vite
(`Build Command: vite build`, `Output Directory: dist`).
