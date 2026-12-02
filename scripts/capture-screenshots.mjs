import { chromium } from "playwright";
import fs from "node:fs/promises";

const output = "docs/screenshots";
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const pageErrors = [];
page.on("pageerror", (error) => pageErrors.push(error.message));

const base = "http://127.0.0.1:3000";
await page.goto(base, { waitUntil: "networkidle", timeout: 120000 });
await page.waitForTimeout(1200);
await page.screenshot({ path: `${output}/01-portfolio-home.png`, fullPage: true });

const projectsSection = page.locator("#projects");
await projectsSection.scrollIntoViewIfNeeded();
await page.waitForTimeout(500);
await projectsSection.screenshot({ path: `${output}/02-featured-projects.png` });

await page.goto(`${base}/projects/project-phoenix`, { waitUntil: "networkidle", timeout: 120000 });
await page.waitForTimeout(700);
await page.screenshot({ path: `${output}/03-project-phoenix-details.png`, fullPage: true });

await page.goto(`${base}/#contact`, { waitUntil: "networkidle", timeout: 120000 });
const contactSection = page.locator("#contact");
await contactSection.scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await contactSection.screenshot({ path: `${output}/04-contact-section.png` });

await browser.close();
console.log(JSON.stringify({ screenshots: 4, pageErrors }));
