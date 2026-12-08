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

### 2. Replace the mock app screens with real screenshots

The phone mockups are currently built in HTML/CSS so they stay sharp at any
size and follow the language toggle:

- `src/components/PhoneScreens.jsx` — Home, Board, Task Detail, Chat
- `src/components/MockPanels.jsx` — validation, notification, report, settings panels

To use real screenshots, put the images in `public/screens/` and swap the screen
content inside a `DeviceFrame`. For example:

```jsx
<DeviceFrame>
  <img
    src="/screens/task-detail.png"
    alt="Task detail screen"
    className="h-full w-full object-cover"
  />
</DeviceFrame>
```

Recommended image ratio is **9:19.3** (e.g. 1080 × 2316). Use a light
screenshot without its own status bar if possible, because the device frame
draws its own status bar only for the HTML mockups.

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
