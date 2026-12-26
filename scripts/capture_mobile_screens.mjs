import puppeteer from "puppeteer-core";
import path from "path";
import fs from "fs";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const executablePath = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;

const outputDir = path.resolve("public/portfolio/mobile-raw");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function captureMobile() {
  console.log("Launching browser for mobile captures...");
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    defaultViewport: {
      width: 412,
      height: 915, // Google Pixel / Modern Android Phone 20:9 ratio
      deviceScaleFactor: 2.5,
      isMobile: true,
      hasTouch: true,
    },
    args: ["--no-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();
  await page.setViewport({
    width: 412,
    height: 915,
    deviceScaleFactor: 2.5,
    isMobile: true,
    hasTouch: true,
  });

  console.log("Navigating to http://127.0.0.1:5174...");
  await page.goto("http://127.0.0.1:5174/", { waitUntil: "networkidle0", timeout: 25000 });
  await new Promise((r) => setTimeout(r, 1200));

  // 1. Capture Login Screen
  await page.screenshot({ path: path.join(outputDir, "00-login.png") });
  console.log("Captured 00-login.png");

  // Click demo account button
  await page.evaluate(() => {
    const accBtn = document.querySelector(".login-demo-accounts button");
    if (accBtn) accBtn.click();
  });
  await new Promise((r) => setTimeout(r, 400));

  // Click submit
  await page.evaluate(() => {
    const submitBtn = document.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.click();
  });

  console.log("Waiting for app cockpit to load...");
  await page.waitForSelector(".cockpit-shell", { timeout: 15000 });
  await new Promise((r) => setTimeout(r, 2000));

  // Helper to change page
  async function goTo(key, filename) {
    console.log(`Navigating to ${key}...`);
    await page.evaluate((k) => {
      localStorage.setItem("activePage", k);
      window.location.reload();
    }, key);
    await page.waitForSelector(".cockpit-shell", { timeout: 15000 });
    await new Promise((r) => setTimeout(r, 1800));
    const outPath = path.join(outputDir, filename);
    await page.screenshot({ path: outPath });
    console.log(`Saved ${filename}`);
  }

  await goTo("dashboard", "01-dashboard.png");
  await goTo("work-orders", "02-work-orders.png");
  await goTo("inspections", "03-inspections.png");
  await goTo("spare-parts", "04-spare-parts.png");
  await goTo("cars", "05-cars.png");

  await browser.close();
  console.log("All raw mobile screenshots captured successfully!");
}

captureMobile().catch(console.error);
