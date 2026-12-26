# Faith Hill Holdings brand assets

Gold `#d6b56d` on matte forest green `#102b25`. The geometric FHH letterforms use paths rather than font glyphs so the mark is consistent across platforms.

- `fhh-monogram.svg`: editable vector master
- `social-preview.png`: 1200 × 630 Open Graph / Twitter image
- `../../app/icon.png`: 512 × 512 browser icon
- `../../app/apple-icon.png`: 180 × 180 Apple Touch icon
- `../../app/favicon.ico`: embedded 16, 32, and 48 pixel icons

Regenerate with `node scripts/generate-brand-assets.mjs` after `npm ci` (uses Next.js's installed Sharp dependency). Next.js file metadata conventions publish the browser and Apple icons; root layout metadata publishes the social image and brand copy.
