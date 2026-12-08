import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";

mkdirSync("shots", { recursive: true });

const routes = [
  { path: "/", name: "home" },
  { path: "/fitur", name: "features" },
  { path: "/panduan", name: "guide" },
  { path: "/tentang", name: "about" },
];

const browser = await chromium.launch({ channel: "msedge", headless: true });

const desktop = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "reduce",
  deviceScaleFactor: 1,
});

for (const route of routes) {
  const page = await desktop.newPage();
  await page.goto(`http://localhost:5173${route.path}`, { waitUntil: "load" });
  await page.waitForSelector("h1");
  await page.waitForTimeout(600);
  await page.screenshot({ path: `shots/${route.name}-desktop.png`, fullPage: true });
  await page.close();
}

const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  reducedMotion: "reduce",
  deviceScaleFactor: 1,
  isMobile: true,
  hasTouch: true,
});

for (const route of routes) {
  const page = await mobile.newPage();
  await page.goto(`http://localhost:5173${route.path}`, { waitUntil: "load" });
  await page.waitForSelector("h1");
  await page.waitForTimeout(600);
  await page.screenshot({ path: `shots/${route.name}-mobile.png`, fullPage: true });
  await page.close();
}

await browser.close();
console.log("done");
