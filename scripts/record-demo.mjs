// Record a perfect run in Mixed mode.
// Type each model answer one character at a time so the recording
// shows the live preview updating as the formula takes shape.
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, "..", "recordings");
const URL = process.env.DEMO_URL || "http://localhost:5180/";
const VIEWPORT = { width: 820, height: 1180 };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: VIEWPORT,
  deviceScaleFactor: 2,
  recordVideo: { dir: OUT_DIR, size: VIEWPORT },
});
const page = await context.newPage();

await page.goto(URL, { waitUntil: "networkidle" });
await sleep(1200); // Show the title screen.

// Start Mixed mode using the third card.
await page.locator("div.grid > button").nth(2).click();
await sleep(800);

const QUESTIONS = 10;
for (let q = 0; q < QUESTIONS; q++) {
  // Read the original LaTeX from the KaTeX annotation element.
  const target = await page.locator("annotation").first().textContent();
  if (!target) break;

  // Type into the textarea one character at a time, firing input events for React.
  const handle = await page.locator("textarea").elementHandle();
  for (let i = 1; i <= target.length; i++) {
    const partial = target.slice(0, i);
    await page.evaluate(
      ({ el, value }) => {
        const setter = Object.getOwnPropertyDescriptor(
          window.HTMLTextAreaElement.prototype,
          "value",
        ).set;
        setter.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
      },
      { el: handle, value: partial },
    );
    // Type longer formulas faster to keep the demo moving.
    await sleep(target.length > 40 ? 18 : 32);
  }

  await sleep(350); // Show the completed answer.
  // Click the button to check the answer.
  await page.locator("button:has-text('判定')").click();
  await sleep(1100); // Wait for the correct-answer indicator and the next question.
}

// Show the results screen.
await page.waitForSelector("h1:has-text('リザルト')", { timeout: 5000 });
await sleep(1500);
// Scroll smoothly to the score breakdown.
await page.evaluate(() => window.scrollTo({ top: 400, behavior: "smooth" }));
await sleep(2000);

await context.close(); // Closing the context finalizes the video.
await browser.close();

const video = await page.video();
const videoPath = video ? await video.path() : null;
console.log("VIDEO_PATH=" + videoPath);
