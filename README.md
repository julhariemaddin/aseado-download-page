# Aseado, Download Page

A React (Vite) download page for Aseado. Windows is live; Linux and Android are
shown as "coming soon".

## Before you deploy

1. **Add the installer.** Drop your `.exe` into `public/` named
   `ASEADO_1.0.0_x64-setup.exe` (matches `RELEASE.file` in `src/App.jsx`).
   If your filename changes, update `RELEASE.file` to match.

   The displayed file size is read straight from the real file at build
   time (see `vite.config.js` and `scripts/installerSize.mjs`), so it
   always matches what you're actually shipping. You never type it in by
   hand. If the file isn't in `public/` yet, the page shows "Add installer
   to /public" instead of a made-up number.

   Note: this file is ~150MB and will be included in your git repo and
   Vercel deployment as-is. If you outgrow Vercel's size limits or want
   faster builds, host it externally (GitHub Releases, Cloudflare R2, S3)
   and point `RELEASE.file` at that URL instead, no other code changes
   needed.
2. **Update the release info** in `src/App.jsx` (`RELEASE` object at the top):
   `version` and `updated` for each new build.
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
