# TimKerja — Website

Marketing site for **TimKerja**, an Android app for team task management and collaboration. Built with React 19, Vite, Tailwind CSS v4, and React Router.

The site is fully bilingual (Indonesian / English) and includes four pages:

| Route      | Page     |
| ---------- | -------- |
| `/`        | Beranda  |
| `/fitur`   | Fitur    |
| `/panduan` | Panduan  |
| `/tentang` | Tentang  |

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## Before publishing

### 1. Set the APK download link

Open `src/config.js` and replace the placeholder file id:

```js
export const DOWNLOAD_URL =
  "https://drive.google.com/file/d/REPLACE_WITH_APK_FILE_ID/view?usp=sharing";
```

Use the id from the Google Drive share link of `app-release.apk`. Make sure the
file is shared with **Anyone with the link**. For a direct download, you can use
`https://drive.google.com/uc?export=download&id=FILE_ID` instead.

Also update `CONTACT_EMAIL` there if the support address changes.

### 2. Add real app screenshots

Upload the real screenshots into `src/assets/frames/`. Files are detected
automatically by `src/data/frames.js`, so you do **not** need to edit any code.
Until an image exists, the site keeps showing the built-in HTML mock as a
fallback.

| File                  | Where it appears                                                     |
| --------------------- | -------------------------------------------------------------------- |
| `beranda/frame-1.png` | Beranda hero — right phone (board)                                   |
| `beranda/frame-2.png` | Beranda hero — left phone (app home)                                 |
| `beranda/frame-3.png` | Beranda “Berawal dari satu masalah sederhana” — phone in the blob    |
| `beranda/frame-4.png` | Beranda bottom CTA — phone in “Siap membuat kerja tim lebih rapi?”   |
| `fitur/frame-1.png`   | Fitur — board section                                                |
| `fitur/frame-2.png`   | Fitur — task detail / collaboration section                          |
| `fitur/frame-3.png`   | Fitur — chat & polling section                                       |
| `fitur/frame-4.png`   | Fitur — app home section                                             |

`beranda/frame-4.png` is also used automatically for the CTA phone on
**Panduan**, so both pages always show the same image.

Rules:

- Use lowercase names exactly as above: `frame-1.png`, `frame-2.png`, etc.
- Supported extensions: **PNG, JPG/JPEG, WebP, AVIF**.
- Recommended ratio: **9 : 19.3** (for example 1080 × 2316 px).
- Upload only the screen content, without a phone frame/background.
- The 4 non-phone feature panels (validation, notification, report, settings)
  still use HTML mocks and do not need screenshots.

Details and tips are also in `src/assets/frames/README.md`.

### 3. Replace the logo (optional)

`src/components/Logo.jsx` contains the SVG recreation of the TimKerja mark. To
use the official artwork, replace the `<svg>` in `LogoMark` with an `<img>` that
points to a file in `public/`.

### 4. Edit copy

All page copy is in `src/data/content.js`, with an `id` and an `en` block. Screen
copy for the in-app mockups lives at the top of `PhoneScreens.jsx` and
`MockPanels.jsx`.

The selected language is stored in `localStorage` under `timkerja-lang`.

## Deployment

The site uses client-side routing, so the host must rewrite unknown paths to
`index.html` (SPA fallback). On Netlify add a `_redirects` file:

```text
/*  /index.html  200
```

On Vercel, `vercel.json`:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

On Nginx: `try_files $uri $uri/ /index.html;`.

## Visual QA script (optional)

`scripts/preview.mjs` captures desktop and mobile screenshots of all pages using
Playwright with the installed Microsoft Edge. Start the dev server first, then:

```bash
node scripts/preview.mjs
```

Screenshots are written to `shots/` (ignored by git). This is a development
helper only and is not part of the production build.
