# COMPAC Tools

A lightweight, responsive, browser-first utility website. The current version uses Vite and vanilla JavaScript. It does not require a backend or database.

## Included tools

- Word Counter
- Case Converter
- JSON Formatter / Minifier
- Base64 Encoder / Decoder
- URL Encoder / Decoder
- Image Compressor
- Image Resizer
- CSV to JSON
- GST Calculator (inclusive and exclusive)
- EMI Calculator
- HEX / RGB / HSL Color Converter
- Text Cleaner

Dashboard features:
- Search and category filtering
- Favorites saved in browser local storage
- Recent tools saved in browser local storage
- Light / dark mode
- Responsive layout
- Keyboard shortcut: Ctrl/⌘ + K

## Run locally

Install Node.js (LTS), then:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build for public hosting

```bash
npm run build
```

Upload the contents of the generated `dist/` folder to any static hosting provider, such as Netlify, Cloudflare Pages, Vercel, GitHub Pages, or an Apache/Nginx web server.

For Netlify / Cloudflare Pages:
- Build command: `npm run build`
- Publish directory: `dist`

For Vercel:
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`

## Privacy architecture

All included document/text/image calculations run client-side in the visitor's browser. There is no API endpoint, file upload handler, database, or server-side document processing in this starter.

The page loads Google Fonts from Google Fonts. If you want zero third-party network requests, remove the Google Fonts `<link>` tags from `index.html` and use system fonts in `style.css`.

## Important production checklist

1. Replace the sample contact address in `index.html`.
2. Add your actual domain, privacy policy, terms and contact details.
3. Test tools on current Chrome, Edge, Firefox and Safari.
4. Add automated tests and file-size / dimension limits for image tools.
5. Add PDF tools using a browser-side library such as `pdf-lib` / PDF.js, and spreadsheet tools using SheetJS, after deciding exact features.
6. Consider a Content Security Policy and security headers at the hosting layer.
7. Do not add analytics or advertising scripts without updating the privacy notice and obtaining any required consent.

## Project structure

```text
compac-tools/
  index.html
  package.json
  README.md
  src/
    main.js
    style.css
```