import puppeteer from "puppeteer-core";
import path from "path";
import fs from "fs";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const executablePath = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;

const cleanedDir = path.resolve("mobile/cleaned-screens");
const readyDir = path.resolve("mobile/ready-for-khamsat");
const ready1700Dir = path.resolve("mobile/ready-for-khamsat/1700x970");
const ready800Dir = path.resolve("mobile/ready-for-khamsat/800x470");
const mobileDir = path.resolve("mobile");

[readyDir, ready1700Dir, ready800Dir, mobileDir].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

function getBase64Image(filename) {
  const filePath = path.join(cleanedDir, filename);
  if (!fs.existsSync(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }
  const data = fs.readFileSync(filePath);
  return `data:image/jpeg;base64,${data.toString("base64")}`;
}

// 1. Cover HTML: Pure 3D multi-phone composition without any title, price, or description
function getCoverHtml(imgCenter, imgLeft, imgRight) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Khamsat 3D Cover</title>
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      width: 1700px;
      height: 970px;
      overflow: hidden;
      background: radial-gradient(circle at 50% 45%, #0d1b2e 0%, #060913 70%, #03050a 100%);
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      user-select: none;
    }

    /* Ambient studio lighting */
    .glow-cyan {
      position: absolute;
      width: 900px;
      height: 600px;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -55%);
      background: radial-gradient(circle, rgba(14, 165, 233, 0.22) 0%, rgba(59, 130, 246, 0.12) 40%, transparent 70%);
      filter: blur(60px);
      pointer-events: none;
    }

    .glow-purple {
      position: absolute;
      width: 600px;
      height: 400px;
      top: 30%;
      right: 15%;
      background: radial-gradient(circle, rgba(139, 92, 246, 0.18) 0%, transparent 70%);
      filter: blur(70px);
      pointer-events: none;
    }

    .glow-indigo {
      position: absolute;
      width: 600px;
      height: 400px;
      top: 30%;
      left: 15%;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.18) 0%, transparent 70%);
      filter: blur(70px);
      pointer-events: none;
    }

    /* Studio Floor & Horizon */
    .studio-floor {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 280px;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.6) 0%, rgba(6, 9, 19, 0) 100%);
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      pointer-events: none;
    }

    .studio-floor-grid {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 280px;
      background-image: 
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
      background-size: 60px 60px;
      transform: perspective(600px) rotateX(60deg);
      transform-origin: bottom center;
      opacity: 0.6;
      mask-image: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
      -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
      pointer-events: none;
    }

    /* Perspective Container */
    .stage {
      position: relative;
      width: 1620px;
      height: 920px;
      perspective: 1600px;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10;
    }

    /* Phone Mockup Frame */
    .phone {
      position: absolute;
      width: 420px;
      height: 860px;
      background: #0b0f19;
      border-radius: 56px;
      border: 4.5px solid #334155;
      box-shadow: 
        0 0 0 2px rgba(255, 255, 255, 0.22),
        0 40px 90px -15px rgba(0, 0, 0, 0.95),
        0 18px 40px -5px rgba(0, 0, 0, 0.85);
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    /* Notch / Camera */
    .punch-hole {
      position: absolute;
      top: 15px;
      left: 50%;
      transform: translateX(-50%);
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #020617;
      border: 2px solid #1e293b;
      box-shadow: inset 0 0 4px rgba(0, 0, 0, 0.9);
      z-index: 30;
    }

    .speaker {
      position: absolute;
      top: 8px;
      left: 50%;
      transform: translateX(-50%);
      width: 65px;
      height: 4px;
      border-radius: 4px;
      background: #1e293b;
      z-index: 30;
    }

    /* Screen display */
    .screen {
      position: absolute;
      inset: 4px;
      border-radius: 50px;
      overflow: hidden;
      background: #000;
    }

    .screen img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top center;
      display: block;
    }

    /* Premium glass reflection */
    .screen::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 50px;
      background: linear-gradient(
        135deg,
        rgba(255, 255, 255, 0.16) 0%,
        rgba(255, 255, 255, 0.05) 30%,
        rgba(255, 255, 255, 0) 55%
      );
      pointer-events: none;
      z-index: 20;
    }

    /* Center phone */
    .phone-center {
      transform: translateY(-8px) scale(1.02);
      z-index: 25;
      box-shadow: 
        0 0 0 2.5px rgba(255, 255, 255, 0.28),
        0 50px 105px -15px rgba(0, 0, 0, 0.98),
        0 0 75px -10px rgba(14, 165, 233, 0.4);
    }

    /* Left phone (angled in 3D) */
    .phone-left {
      left: 70px;
      transform: rotateY(20deg) rotateX(3deg) translateY(18px) scale(0.95);
      z-index: 15;
      box-shadow: 
        0 0 0 1.5px rgba(255, 255, 255, 0.16),
        -30px 40px 85px -10px rgba(0, 0, 0, 0.92),
        0 0 55px -15px rgba(99, 102, 241, 0.35);
    }

    /* Right phone (angled in 3D) */
    .phone-right {
      right: 70px;
      transform: rotateY(-20deg) rotateX(3deg) translateY(18px) scale(0.95);
      z-index: 15;
      box-shadow: 
        0 0 0 1.5px rgba(255, 255, 255, 0.16),
        30px 40px 85px -10px rgba(0, 0, 0, 0.92),
        0 0 55px -15px rgba(139, 92, 246, 0.35);
    }

    /* Floor Reflections */
    .floor-reflection {
      position: absolute;
      bottom: -60px;
      width: 400px;
      height: 120px;
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(0, 0, 0, 0.75) 0%, transparent 70%);
      pointer-events: none;
    }
    .ref-center {
      left: 50%;
      transform: translateX(-50%);
    }
    .ref-left {
      left: 170px;
    }
    .ref-right {
      right: 170px;
    }
  </style>
</head>
<body>
  <div class="glow-cyan"></div>
  <div class="glow-purple"></div>
  <div class="glow-indigo"></div>

  <div class="studio-floor"></div>
  <div class="studio-floor-grid"></div>

  <div class="stage">
    <!-- Left Phone: Work Orders -->
    <div class="phone phone-left">
      <div class="speaker"></div>
      <div class="punch-hole"></div>
      <div class="screen"><img src="${imgLeft}" alt="Work Orders"></div>
    </div>
    <div class="floor-reflection ref-left"></div>

    <!-- Right Phone: Spare Parts Inventory -->
    <div class="phone phone-right">
      <div class="speaker"></div>
      <div class="punch-hole"></div>
      <div class="screen"><img src="${imgRight}" alt="Inventory"></div>
    </div>
    <div class="floor-reflection ref-right"></div>

    <!-- Center Phone: Main Dashboard -->
    <div class="phone phone-center">
      <div class="speaker"></div>
      <div class="punch-hole"></div>
      <div class="screen"><img src="${imgCenter}" alt="Dashboard"></div>
    </div>
    <div class="floor-reflection ref-center"></div>
  </div>
</body>
</html>`;
}

// 2. Single Phone Gallery Mockup (High Resolution, clean, NO text overlays)
function getGalleryMockupHtml(imgSrc, glowColor = "rgba(14, 165, 233, 0.28)") {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Khamsat Showcase Mockup</title>
  <style>
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      width: 1700px;
      height: 970px;
      overflow: hidden;
      background: radial-gradient(circle at 50% 48%, #0d1a2d 0%, #060913 70%, #020408 100%);
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      user-select: none;
    }

    /* Ambient Glow */
    .ambient-glow {
      position: absolute;
      width: 800px;
      height: 700px;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: radial-gradient(circle, ${glowColor} 0%, transparent 65%);
      filter: blur(60px);
      pointer-events: none;
    }

    /* Studio Floor & Horizon */
    .studio-floor {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 260px;
      background: linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, rgba(6, 9, 19, 0) 100%);
      border-top: 1px solid rgba(255, 255, 255, 0.04);
      pointer-events: none;
    }

    .studio-grid {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 260px;
      background-image: 
        linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
      background-size: 50px 50px;
      transform: perspective(600px) rotateX(60deg);
      transform-origin: bottom center;
      opacity: 0.5;
      mask-image: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
      -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
      pointer-events: none;
    }

    /* Phone Container */
    .mockup-container {
      position: relative;
      z-index: 10;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .phone {
      position: relative;
      width: 420px;
      height: 860px;
      background: #0b0f19;
      border-radius: 56px;
      border: 4.5px solid #334155;
      box-shadow: 
        0 0 0 2px rgba(255, 255, 255, 0.22),
        0 40px 90px -15px rgba(0, 0, 0, 0.95),
        0 0 65px -10px ${glowColor};
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .speaker {
      position: absolute;
      top: 8px;
      left: 50%;
      transform: translateX(-50%);
      width: 65px;
      height: 4px;
      border-radius: 4px;
      background: #1e293b;
      z-index: 30;
    }

    .punch-hole {
      position: absolute;
      top: 15px;
      left: 50%;
      transform: translateX(-50%);
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #020617;
      border: 2px solid #1e293b;
      box-shadow: inset 0 0 4px rgba(0, 0, 0, 0.9);
      z-index: 30;
    }

    .screen {
      position: absolute;
      inset: 4px;
      border-radius: 50px;
      overflow: hidden;
      background: #000;
    }

    .screen img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top center;
      display: block;
    }

    /* Premium glass reflection */
    .screen::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 50px;
      background: linear-gradient(
        135deg,
        rgba(255, 255, 255, 0.16) 0%,
        rgba(255, 255, 255, 0.05) 30%,
        rgba(255, 255, 255, 0) 55%
      );
      pointer-events: none;
      z-index: 20;
    }

    /* Floor shadow under phone */
    .floor-shadow {
      width: 380px;
      height: 60px;
      border-radius: 50%;
      background: radial-gradient(ellipse, rgba(0, 0, 0, 0.85) 0%, transparent 70%);
      margin-top: -25px;
      filter: blur(8px);
      z-index: 5;
    }
  </style>
</head>
<body>
  <div class="ambient-glow"></div>
  <div class="studio-floor"></div>
  <div class="studio-grid"></div>

  <div class="mockup-container">
    <div class="phone">
      <div class="speaker"></div>
      <div class="punch-hole"></div>
      <div class="screen"><img src="${imgSrc}" alt="Screen Preview"></div>
    </div>
    <div class="floor-shadow"></div>
  </div>
</body>
</html>`;
}

async function run() {
  console.log("Loading base64 screens...");
  const imgDashboard = getBase64Image("screen_dashboard_dark.jpg");
  const imgWorkOrders = getBase64Image("photo_2_2026-10-31_18-42-37.jpg");
  const imgJourney = getBase64Image("photo_1_2026-10-31_18-42-37.jpg");
  const imgInspection = getBase64Image("photo_4_2026-10-31_18-42-37.jpg");
  const imgInventory = getBase64Image("photo_8_2026-10-31_18-42-37.jpg");
  const imgCars = getBase64Image("photo_5_2026-10-31_18-42-37.jpg");

  console.log("Launching headless browser at:", executablePath);
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu", "--allow-file-access-from-files"]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1700, height: 970, deviceScaleFactor: 1 });

  // 1. Render Cover Image (1700x970)
  console.log("Rendering 3D Multi-Device Cover (1700x970)...");
  const coverHtml = getCoverHtml(imgDashboard, imgWorkOrders, imgInventory);
  await page.setContent(coverHtml, { waitUntil: "domcontentloaded" });
  await new Promise(r => setTimeout(r, 400));

  const coverJpg1700 = path.join(ready1700Dir, "00-cover-1700x970.jpg");
  const coverPng1700 = path.join(ready1700Dir, "00-cover-1700x970.png");
  await page.screenshot({ path: coverJpg1700, type: "jpeg", quality: 92 });
  await page.screenshot({ path: coverPng1700, type: "png" });
  // Also copy to root mobile/ready-for-khamsat
  fs.copyFileSync(coverJpg1700, path.join(readyDir, "00-cover-1700x970.jpg"));
  fs.copyFileSync(coverPng1700, path.join(readyDir, "00-cover-1700x970.png"));
  fs.copyFileSync(coverJpg1700, path.join(mobileDir, "00-cover-1700x970.jpg"));
  fs.copyFileSync(coverPng1700, path.join(mobileDir, "00-cover-1700x970.png"));
  console.log("Cover rendered successfully!");

  // Gallery definitions
  const galleryItems = [
    {
      id: "01-dashboard",
      img: imgDashboard,
      glow: "rgba(14, 165, 233, 0.32)" // Cyan
    },
    {
      id: "02-work-orders",
      img: imgWorkOrders,
      glow: "rgba(245, 158, 11, 0.28)" // Amber
    },
    {
      id: "03-inspections",
      img: imgInspection,
      glow: "rgba(16, 185, 129, 0.28)" // Emerald
    },
    {
      id: "04-inventory",
      img: imgInventory,
      glow: "rgba(139, 92, 246, 0.3)" // Purple
    },
    {
      id: "05-journey",
      img: imgJourney,
      glow: "rgba(59, 130, 246, 0.3)" // Blue
    },
    {
      id: "06-vehicles",
      img: imgCars,
      glow: "rgba(236, 72, 153, 0.28)" // Pink
    }
  ];

  for (const item of galleryItems) {
    console.log(`Rendering Gallery Item: ${item.id} (1700x970)...`);
    const itemHtml = getGalleryMockupHtml(item.img, item.glow);
    await page.setContent(itemHtml, { waitUntil: "domcontentloaded" });
    await new Promise(r => setTimeout(r, 400));

    const jpgPath = path.join(ready1700Dir, `${item.id}-1700x970.jpg`);
    const pngPath = path.join(ready1700Dir, `${item.id}-1700x970.png`);
    await page.screenshot({ path: jpgPath, type: "jpeg", quality: 92 });
    await page.screenshot({ path: pngPath, type: "png" });

    // Also copy to mobile/
    fs.copyFileSync(jpgPath, path.join(mobileDir, `${item.id}-1700x970.jpg`));
    fs.copyFileSync(pngPath, path.join(mobileDir, `${item.id}-1700x970.png`));
    console.log(`Saved ${item.id}`);
  }

  await page.close();
  await browser.close();
  console.log("All 1700x970 renders completed successfully!");
}

run().catch(err => {
  console.error("Render failed:", err);
  process.exit(1);
});
