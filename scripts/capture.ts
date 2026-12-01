/**
 * Gera capturas de página inteira (desktop e mobile) de um projeto entregue.
 * Uso: npm run capture -- <slug>
 */
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium, type Page } from "@playwright/test";
import sharp from "sharp";
import { getProject } from "../content/projects";

const VIEWPORTS = {
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1, maxWidth: 1440 },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, maxWidth: 780 },
} as const;

async function scrollToBottom(page: Page) {
  await page.evaluate(async () => {
    document.documentElement.style.setProperty("scroll-behavior", "auto", "important");
    const step = window.innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
}

/** Elementos fixos (header, botão flutuante) se repetiriam no meio da captura de página inteira. */
async function pinFixedElements(page: Page) {
  await page.evaluate(() => {
    for (const el of Array.from(document.querySelectorAll<HTMLElement>("body *"))) {
      const pos = getComputedStyle(el).position;
      if (pos === "fixed") {
        const r = el.getBoundingClientRect();
        el.style.setProperty("position", "absolute", "important");
        const anchoredBottom = r.bottom >= window.innerHeight - 2 && r.top > window.innerHeight / 2;
        const top = anchoredBottom ? document.documentElement.scrollHeight - r.height : r.top + window.scrollY;
        el.style.setProperty("top", `${top}px`, "important");
        el.style.setProperty("bottom", "auto", "important");
      }
    }
  });
}

async function main() {
  const slug = process.argv[2];
  const project = slug ? getProject(slug) : undefined;
  if (!project || !project.liveUrl) {
    console.error(`Projeto "${slug ?? ""}" não encontrado ou sem liveUrl`);
    process.exit(1);
  }

  const outDir = path.join(process.cwd(), "public", "projects", project.slug);
  await mkdir(outDir, { recursive: true });
  const browser = await chromium.launch();
  try {
    for (const [name, vp] of Object.entries(VIEWPORTS)) {
      const ctx = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        deviceScaleFactor: vp.deviceScaleFactor,
        isMobile: name === "mobile",
        hasTouch: name === "mobile",
        reducedMotion: "reduce",
      });
      const page = await ctx.newPage();
      await page.goto(project.liveUrl, { waitUntil: "networkidle", timeout: 60_000 });
      await scrollToBottom(page);
      await pinFixedElements(page);
      const png = await page.screenshot({ fullPage: true });
      const file = path.join(outDir, `${name}.webp`);
      const info = await sharp(png).resize({ width: vp.maxWidth, height: 16000, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toFile(file);
      console.log(`${name}: ${path.relative(process.cwd(), file)} ${info.width}x${info.height}`);
      await ctx.close();
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
