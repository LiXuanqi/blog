import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { yamlProvider } from "@resume-sdk/core/providers";
import config from "../../resume.config.mjs";

const requirePdf = createRequire(import.meta.resolve("@resume-sdk/cli/pdf"));
const { chromium } = requirePdf("playwright");
const base = process.env.RESUME_TEST_URL || "http://127.0.0.1:3140";
const { resume: source } = await yamlProvider.load(
  await readFile(config.source, "utf8"),
);
const collections = {
  education: source.education,
  work: source.work,
  projects: source.projects,
};
const bullets = config.options.sections.flatMap((section) =>
  (collections[section] || []).flatMap((item) => item.highlights ?? []),
);
const plain = (text) =>
  text
    .replace(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/g, "$1")
    .replace(/(?<!\\)\*{1,2}/g, "")
    .replace(/\\([\\`*_\[\]])/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
const output = process.env.RESUME_TEST_SCREENSHOTS;
if (output) await mkdir(output, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 1000 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const legacy = await page.request.get(`${base}/resume-online`, {
    maxRedirects: 0,
  });
  assert.equal(legacy.status(), 308);
  assert.equal(legacy.headers().location, "/resume");
  const response = await page.goto(`${base}/resume`);
  assert.equal(response.status(), 200);
  await page
    .getByRole("heading", { name: source.basics.name, exact: true })
    .waitFor();
  const paper = page.locator("[data-resume-sdk]");
  assert.equal(await paper.isVisible(), false);
  const selected = page.getByRole("heading", { name: "Selected work" });
  await selected.waitFor();
  for (const job of source.work) {
    assert(
      await page.getByText(job.position, { exact: true }).first().isVisible(),
    );
  }
  const view = page.getByRole("link", { name: "View PDF" });
  assert.equal(await view.getAttribute("href"), "/resume.pdf");
  assert.equal(await view.getAttribute("download"), null);
  const examples = page.locator("details");
  assert((await examples.count()) >= 2);
  await examples.first().locator("summary").click();
  assert(await examples.first().locator("code").isVisible());
  if (output)
    await page.screenshot({ path: resolve(output, "web.png"), fullPage: true });
  await page.setViewportSize({ width: 375, height: 812 });
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  if (output)
    await page.screenshot({
      path: resolve(output, "web-mobile.png"),
      fullPage: true,
    });
  await page.emulateMedia({ media: "print" });
  assert(await paper.isVisible());
  assert(!(await selected.isVisible()));
  await page.emulateMedia({ media: "screen" });
  await page.setViewportSize({ width: 1280, height: 1000 });
  await page.getByRole("link", { name: "Print", exact: true }).click();
  await page.waitForURL("**/resume/print");
  await paper.waitFor();
  assert.equal(
    await page
      .getByRole("link", { name: "Web", exact: true })
      .getAttribute("href"),
    "/resume",
  );
  assert.deepEqual(
    (await page.locator("[data-resume-sdk] li").allTextContents()).map(plain),
    bullets.map(plain),
  );
  await page.getByRole("link", { name: "Back to Home" }).waitFor();
  await page.getByRole("link", { name: "Read my blog" }).waitFor();
  const download = page.getByRole("link", { name: "Download PDF" });
  assert.equal(await download.getAttribute("href"), "/resume.pdf");
  const pendingDownload = page.waitForEvent("download");
  await download.click();
  const downloaded = await pendingDownload;
  assert.equal(await downloaded.failure(), null);
  assert.deepEqual(
    await readFile(await downloaded.path()),
    await readFile("public/resume.pdf"),
  );
  const pdf = await page.request.get(`${base}/resume.pdf`);
  assert.equal(pdf.status(), 200);
  assert.match(pdf.headers()["content-type"], /application\/pdf/);
  assert.deepEqual(await pdf.body(), await readFile("public/resume.pdf"));
  assert.equal((await pdf.body()).subarray(0, 5).toString(), "%PDF-");
  if (output)
    await page.screenshot({
      path: resolve(output, "desktop.png"),
      fullPage: true,
    });
  await page.setViewportSize({ width: 390, height: 844 });
  assert(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  const dates = page.locator(".blog-entry-heading .blog-date");
  assert((await dates.count()) > 0, "Expected dated résumé entries");
  assert(
    await dates.evaluateAll((elements) =>
      elements.every((date) => {
        const title = date.closest(".blog-entry-heading").querySelector("h3");
        return (
          date.getBoundingClientRect().top >=
          title.getBoundingClientRect().bottom
        );
      }),
    ),
    "Mobile dates should sit below the job title",
  );
  if (output)
    await page.screenshot({
      path: resolve(output, "mobile.png"),
      fullPage: true,
    });
  await page.emulateMedia({ media: "print" });
  assert.equal(await download.isVisible(), false);
  assert.equal(
    await page.getByRole("link", { name: "Back to Home" }).isVisible(),
    false,
  );
  assert.equal(
    await page.getByRole("link", { name: "Read my blog" }).isVisible(),
    false,
  );
  assert.deepEqual(errors, []);
  console.log(
    `Verified /resume and /resume/print, ${bullets.length} source bullets, PDF download bytes, mobile width, and print controls using installed Playwright.`,
  );
} finally {
  await browser.close();
}
