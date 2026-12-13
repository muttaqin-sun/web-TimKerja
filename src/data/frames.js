// Real app screenshots live in src/assets/frames/<page>/frame-<n>.<ext>.
// The files are discovered automatically, so uploading a screenshot is enough —
// no code changes needed. Supported formats: png, jpg, jpeg, webp, avif.
const modules = import.meta.glob("../assets/frames/**/*.{png,jpg,jpeg,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default",
});

const images = Object.fromEntries(
  Object.entries(modules).map(([path, url]) => [
    path
      .replace(/^.*\/assets\/frames\//, "")
      .replace(/\.(png|jpe?g|webp|avif)$/i, "")
      .toLowerCase()
      .replace(/\s+/g, "-"),
    url,
  ]),
);

export function frameSrc(key) {
  return images[key];
}

// The CTA frame on Beranda is shared with Panduan on purpose.
const homeCta = frameSrc("beranda/frame-4");

export const FRAME_IMAGES = {
  home: {
    heroBoard: frameSrc("beranda/frame-1"),
    heroHome: frameSrc("beranda/frame-2"),
    aboutBoard: frameSrc("beranda/frame-3"),
    cta: homeCta,
  },
  features: {
    board: frameSrc("fitur/frame-1"),
    taskDetail: frameSrc("fitur/frame-2"),
    chat: frameSrc("fitur/frame-3"),
    home: frameSrc("fitur/frame-4"),
  },
  guide: {
    cta: homeCta,
  },
};
