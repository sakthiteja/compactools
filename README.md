# COMPAC Tools — PDF-first preview
124 catalog entries (107 from prior preview and 17 PDF utilities). Existing teal/copper dashboard, PDF tools first. This is a test release, not a verified production release.

## Deployment
Upload all files and src folder to GitHub, preferably a test branch/repository first. Build: npm install && npm run build. Cloudflare deploy: npx wrangler deploy --assets=./dist --name compactools --compatibility-date 2026-12-01 (use a different name for testing). No DNS changes. Dependencies are bundled at build time; PDF processing is local in the browser. No upload API.

## Limitations
Raster compression may increase size and removes searchable text, links and forms. PDF editing can invalidate digital signatures; copied pages may lose document-level features. No password protection/unlocking, OCR, Office conversion or secure redaction. Text creation and watermark use standard Latin fonts. PDF rendering and ZIP creation use browser memory; 100 MB per-file limit is not a guarantee of successful processing. Tax arithmetic uses user-supplied rates, not statutory engines. Prior preview tools are retained but not exhaustively tested.

## Test before public release
Build in Cloudflare; test each PDF operation with non-confidential sample files, compare page counts/order and visual output, check downloads and mobile UI, test offline after assets load and inspect network for document uploads. Syntax and page-range smoke tests passed locally; dependency installation and browser tests were unavailable in the authoring environment.
