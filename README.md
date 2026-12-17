# Own Your Stack — Campus

Static website. No build command or dependencies to install.

## Asset folders
- `asset 1/`: JavaScript and CSS files.
- `asset 2/`: images, textures, thumbnails, and SVG artwork.
Keep both folders at the repository root, with their exact names, including spaces. All local asset URLs have been updated. Upload both folders together with the other extracted files.

## GitHub Pages
1. Extract this ZIP. Upload its contents to the repository root (index.html, asset 1/, and asset 2/ must be siblings).
2. In Settings > Pages, choose Deploy from a branch, main, / (root), and Save.
3. Open the Pages URL once deployment completes.

## Vercel
Import the repository, select Other as the framework preset, leave the build command empty, and use the repository root as the site.

## Local preview
Run `python -m http.server 8000` in this folder and open http://localhost:8000.

The campus is the reconstructed version from the supplied site package. External CTA links and any externally hosted fonts require connectivity. Live deployment has not been tested.

## 3D campus
The campus above "Tear off every line" is a live 3D scene in `asset 1/campus-3d.js` (one self-contained script with Three.js
bundled in, so it also runs when index.html is opened straight from disk). Its source is `src/campus-3d.js` (with `src/screen-learn.webp`). After editing
the source, rebuild with:

    npm i three esbuild
    npx esbuild src/campus-3d.js --bundle --minify --format=iife --target=es2019 --loader:.webp=dataurl --outfile="asset 1/campus-3d.js"

Visitors with Data Saver on, or on a device too slow to animate it smoothly, get the rendered stills (`asset 1/campus-stills.js`).
Add `?world=0` to the URL to see the stills version.

## Phase 01 - Technical restoration
- Restored the missing Progress dashboard tile from the original workstation artwork, using the existing docking coordinates.
- Removed four obsolete, superseded workstation image URL declarations.
- Explicitly selected the existing section-script scroll engine instead of passing an invalid legacy runtime configuration. The active animation scripts, scroll timing, layout, copy, and CTA destination are unchanged.
- Removed the redundant tail stylesheet in the noscript block.
- Preview noindex policy retained. Browser testing and production deployment still required.
