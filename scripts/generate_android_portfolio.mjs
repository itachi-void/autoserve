import puppeteer from "puppeteer-core";
import path from "path";
import fs from "fs";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const executablePath = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;

const outputDir = path.resolve("public/portfolio");
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

function toDataUri(relPath) {
  const abs = path.resolve(relPath);
  if (!fs.existsSync(abs)) return "";
  const buf = fs.readFileSync(abs);
  const ext = path.extname(abs).replace(".", "");
  const mime = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
  return `data:${mime};base64,${buf.toString("base64")}`;
}

const IMG_DASHBOARD = toDataUri("public/portfolio/mobile-raw/01-dashboard.png");
const IMG_WORK_ORDERS = toDataUri("public/portfolio/mobile-raw/02-work-orders.png");
const IMG_INSPECTIONS = toDataUri("public/portfolio/mobile-raw/03-inspections.png");
const IMG_SPARE_PARTS = toDataUri("public/portfolio/mobile-raw/04-spare-parts.png");
const IMG_CARS = toDataUri("public/portfolio/mobile-raw/05-cars.png");
const IMG_VEHICLE = toDataUri("public/images/studio-vehicle.webp");

// Android Bugdroid SVG Icon
const BUGDROID_SVG = `
<svg viewBox="0 0 24 24" fill="currentColor">
  <path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v7c0 .83.67 1.5 1.5 1.5S5 17.33 5 16.5v-7C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v7c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-7c0-.83-.67-1.5-1.5-1.5zm-4.97-4.84l1.3-1.3c.2-.2.2-.51 0-.71-.2-.2-.51-.2-.71 0l-1.48 1.48C13.68 2.23 12.87 2 12 2s-1.68.23-2.64.63L7.88 1.15c-.2-.2-.51-.2-.71 0-.2.2-.2.51 0 .71l1.3 1.3C6.73 4.22 5.5 5.96 5.5 8h13c0-2.04-1.23-3.78-2.97-4.84zM9 6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm6 0c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z"/>
</svg>
`;

function getCommonStyles() {
  return `
    @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=Plus+Jakarta+Sans:wght@600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      width: 1700px;
      height: 970px;
      overflow: hidden;
      background: #06080d;
      font-family: 'Cairo', sans-serif;
      color: #f1f5f9;
      position: relative;
      display: flex;
      flex-direction: column;
      user-select: none;
    }

    /* Ambient Lighting & Sci-Fi Background Grid */
    .bg-grid {
      position: absolute;
      inset: 0;
      background-image: 
        linear-gradient(to right, rgba(56, 189, 248, 0.035) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(56, 189, 248, 0.035) 1px, transparent 1px);
      background-size: 48px 48px;
      mask-image: radial-gradient(ellipse 90% 70% at 50% 50%, #000 65%, transparent 100%);
      z-index: 1;
    }

    .ambient-glow-green {
      position: absolute;
      top: -100px;
      left: 10%;
      width: 750px;
      height: 750px;
      background: radial-gradient(circle, rgba(16, 185, 129, 0.18) 0%, transparent 70%);
      filter: blur(95px);
      z-index: 1;
      pointer-events: none;
    }

    .ambient-glow-blue {
      position: absolute;
      bottom: -120px;
      right: 15%;
      width: 800px;
      height: 800px;
      background: radial-gradient(circle, rgba(14, 165, 233, 0.20) 0%, rgba(99, 102, 241, 0.12) 45%, transparent 75%);
      filter: blur(100px);
      z-index: 1;
      pointer-events: none;
    }

    /* Top Header Bar */
    header {
      position: relative;
      z-index: 30;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 34px 85px 12px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .brand-icon-android {
      width: 50px;
      height: 50px;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      border-radius: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 10px 25px rgba(16, 185, 129, 0.4), inset 0 1px 1px rgba(255,255,255,0.4);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: white;
    }

    .brand-icon-android svg {
      width: 28px;
      height: 28px;
    }

    .brand-info {
      display: flex;
      flex-direction: column;
    }

    .brand-name {
      font-family: 'Plus Jakarta Sans', sans-serif;
      font-size: 26px;
      font-weight: 900;
      letter-spacing: -0.5px;
      color: #ffffff;
      line-height: 1;
    }

    .brand-name span {
      background: linear-gradient(135deg, #34d399, #38bdf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .brand-sub {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 1.5px;
      color: #94a3b8;
      margin-top: 4px;
      text-transform: uppercase;
    }

    .badges-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .badge-pill {
      background: rgba(15, 23, 42, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(12px);
      padding: 7px 16px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 700;
      color: #cbd5e1;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    }

    .badge-pill.green {
      background: rgba(16, 185, 129, 0.12);
      border-color: rgba(52, 211, 153, 0.35);
      color: #34d399;
    }

    .dot-live {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10b981;
      box-shadow: 0 0 10px #10b981;
    }

    /* Smartphone Mockup 3D Styles */
    .phone-mockup {
      position: relative;
      width: 320px;
      height: 670px;
      background: #080c14;
      border-radius: 46px;
      border: 4px solid #1e293b;
      box-shadow: 
        0 30px 80px -15px rgba(0, 0, 0, 0.85),
        0 0 50px -10px rgba(16, 185, 129, 0.25),
        inset 0 0 0 2px rgba(255, 255, 255, 0.12),
        inset 0 0 10px rgba(0,0,0,0.8);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      flex-shrink: 0;
    }

    .phone-mockup.glow-cyan {
      box-shadow: 
        0 30px 80px -15px rgba(0, 0, 0, 0.85),
        0 0 50px -10px rgba(14, 165, 233, 0.3),
        inset 0 0 0 2px rgba(255, 255, 255, 0.12);
    }

    .phone-status-bar {
      height: 28px;
      padding: 0 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      font-weight: 700;
      color: #e2e8f0;
      background: #06080d;
      z-index: 10;
      direction: ltr;
    }

    .phone-camera-hole {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      background: #000;
      border: 1.5px solid #1e293b;
    }

    .phone-screen {
      flex: 1;
      position: relative;
      overflow: hidden;
      background: #080c14;
    }

    .phone-screen img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top center;
      display: block;
    }

    .phone-bottom-nav {
      height: 16px;
      background: #06080d;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .phone-home-pill {
      width: 90px;
      height: 4px;
      background: #64748b;
      border-radius: 999px;
    }

    /* Floating Glass HUD Cards */
    .glass-card {
      background: rgba(13, 20, 36, 0.88);
      border: 1px solid rgba(255, 255, 255, 0.12);
      backdrop-filter: blur(16px);
      border-radius: 18px;
      padding: 16px 22px;
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.65);
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .glass-card.green-border {
      border-color: rgba(52, 211, 153, 0.35);
    }

    .glass-card.blue-border {
      border-color: rgba(56, 189, 248, 0.35);
    }

    .glass-card-icon {
      width: 44px;
      height: 44px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      flex-shrink: 0;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    }

    .icon-emerald {
      background: linear-gradient(135deg, #10b981, #059669);
      color: white;
    }

    .icon-cyan {
      background: linear-gradient(135deg, #0284c7, #38bdf8);
      color: white;
    }

    .icon-indigo {
      background: linear-gradient(135deg, #6366f1, #818cf8);
      color: white;
    }

    .glass-card-text strong {
      display: block;
      font-size: 16px;
      font-weight: 800;
      color: #f8fafc;
      letter-spacing: -0.2px;
    }

    .glass-card-text span {
      display: block;
      font-size: 12px;
      color: #94a3b8;
      margin-top: 2px;
    }
  `;
}

// 1. Cover Template (Minimal text, maximum visual punch)
function getCoverHtml() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>AutoServe Android App Cover</title>
  <style>
    ${getCommonStyles()}

    .cover-main {
      position: relative;
      z-index: 20;
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding-top: 10px;
    }

    .headline-pill {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(52, 211, 153, 0.32);
      padding: 6px 20px;
      border-radius: 999px;
      font-size: 14px;
      font-weight: 800;
      color: #34d399;
      margin-bottom: 12px;
      box-shadow: 0 4px 20px rgba(16, 185, 129, 0.15);
    }

    .cover-title {
      font-size: 46px;
      font-weight: 900;
      color: #ffffff;
      letter-spacing: -0.8px;
      line-height: 1.2;
      text-align: center;
    }

    .cover-title span {
      background: linear-gradient(135deg, #34d399 0%, #38bdf8 50%, #818cf8 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    /* 3D Showcase Stage: 3 Angled Phones */
    .phones-stage {
      position: relative;
      margin-top: 25px;
      width: 1200px;
      height: 650px;
      display: flex;
      align-items: center;
      justify-content: center;
      perspective: 1400px;
    }

    .phone-center {
      position: absolute;
      z-index: 15;
      transform: translateY(20px) scale(1.03);
    }

    .phone-left {
      position: absolute;
      left: 170px;
      z-index: 10;
      transform: rotateY(22deg) rotateX(4deg) translateY(45px) scale(0.92);
      opacity: 0.95;
    }

    .phone-right {
      position: absolute;
      right: 170px;
      z-index: 10;
      transform: rotateY(-22deg) rotateX(4deg) translateY(45px) scale(0.92);
      opacity: 0.95;
    }

    .floating-badge-left {
      position: absolute;
      left: 30px;
      top: 140px;
      z-index: 25;
    }

    .floating-badge-right {
      position: absolute;
      right: 25px;
      bottom: 120px;
      z-index: 25;
    }

    .vehicle-accent {
      position: absolute;
      right: -20px;
      bottom: 0px;
      width: 440px;
      z-index: 22;
      pointer-events: none;
      filter: drop-shadow(0 20px 30px rgba(0,0,0,0.85));
    }
  </style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="ambient-glow-green"></div>
  <div class="ambient-glow-blue"></div>

  <header>
    <div class="brand">
      <div class="brand-icon-android">
        ${BUGDROID_SVG}
      </div>
      <div class="brand-info">
        <div class="brand-name">Auto<span>Serve</span> Android</div>
        <div class="brand-sub">Native Android App &amp; Workshop OS</div>
      </div>
    </div>

    <div class="badges-row">
      <div class="badge-pill green">
        <div class="dot-live"></div>
        <span>Google Play Ready (APK &amp; AAB)</span>
      </div>
      <div class="badge-pill">
        <span>Capacitor 8 • Android SDK 35</span>
      </div>
    </div>
  </header>

  <div class="cover-main">
    <div class="headline-pill">
      <span>⚡ تطبيق أندرويد متكامل لمراكز وورش صيانة السيارات</span>
    </div>
    <h1 class="cover-title">
      تطوير وتحويل النظام إلى <span>تطبيق Android احترافي</span>
    </h1>

    <div class="phones-stage">
      <!-- Left: Work Orders -->
      <div class="phone-mockup phone-left glow-cyan">
        <div class="phone-status-bar">
          <span>09:41</span>
          <div class="phone-camera-hole"></div>
          <span>5G 100%</span>
        </div>
        <div class="phone-screen">
          <img src="${IMG_WORK_ORDERS}" alt="أوامر التشغيل">
        </div>
        <div class="phone-bottom-nav"><div class="phone-home-pill"></div></div>
      </div>

      <!-- Center: Main Dashboard -->
      <div class="phone-mockup phone-center">
        <div class="phone-status-bar">
          <span>09:41</span>
          <div class="phone-camera-hole"></div>
          <span>5G 100%</span>
        </div>
        <div class="phone-screen">
          <img src="${IMG_DASHBOARD}" alt="لوحة التحكم">
        </div>
        <div class="phone-bottom-nav"><div class="phone-home-pill"></div></div>
      </div>

      <!-- Right: Inspections -->
      <div class="phone-mockup phone-right glow-cyan">
        <div class="phone-status-bar">
          <span>09:41</span>
          <div class="phone-camera-hole"></div>
          <span>5G 100%</span>
        </div>
        <div class="phone-screen">
          <img src="${IMG_INSPECTIONS}" alt="الفحص الفني">
        </div>
        <div class="phone-bottom-nav"><div class="phone-home-pill"></div></div>
      </div>

      <!-- Floating HUD Badges -->
      <div class="floating-badge-left">
        <div class="glass-card green-border">
          <div class="glass-card-icon icon-emerald">✓</div>
          <div class="glass-card-text">
            <strong>تطبيق أندرويد سريع وخفيف</strong>
            <span>مزامنة فورية ودعم الكاميرا والإشعارات</span>
          </div>
        </div>
      </div>

      <div class="floating-badge-right">
        <div class="glass-card blue-border">
          <div class="glass-card-icon icon-cyan">📦</div>
          <div class="glass-card-text">
            <strong>تسليم حزمة النشر كاملة</strong>
            <span>ملف APK مباشر + حزمة AAB للمتجر</span>
          </div>
        </div>
      </div>

      <!-- Vehicle Accent -->
      <div class="vehicle-accent">
        <img src="${IMG_VEHICLE}" style="width: 100%;">
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

// 2. Showcase Image 1: Mobile Dashboard
function getShowcase1Html() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>01 - Mobile Dashboard</title>
  <style>
    ${getCommonStyles()}
    .content-grid {
      position: relative;
      z-index: 20;
      flex: 1;
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      align-items: center;
      padding: 10px 90px 40px;
      gap: 50px;
    }
    .text-column {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .kicker {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      align-self: flex-start;
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(52, 211, 153, 0.35);
      padding: 6px 16px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 800;
      color: #34d399;
    }
    h2 {
      font-size: 44px;
      font-weight: 900;
      line-height: 1.25;
      color: #fff;
    }
    h2 span {
      background: linear-gradient(135deg, #34d399, #38bdf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .cards-stack {
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin-top: 10px;
    }
    .phone-center-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .phone-mockup-lg {
      width: 360px;
      height: 750px;
      border-radius: 48px;
    }
  </style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="ambient-glow-green"></div>
  <div class="ambient-glow-blue"></div>

  <header>
    <div class="brand">
      <div class="brand-icon-android">${BUGDROID_SVG}</div>
      <div class="brand-info">
        <div class="brand-name">Auto<span>Serve</span> Mobile</div>
        <div class="brand-sub">شاشة 01 • لوحة التحكم والقيادة</div>
      </div>
    </div>
    <div class="badges-row">
      <div class="badge-pill green"><span>غرفة التحكم والعمليات</span></div>
    </div>
  </header>

  <div class="content-grid">
    <div class="text-column">
      <div class="kicker">📊 لوحة التحكم الذكية للأندرويد</div>
      <h2>متابعة فورية للورشة<br><span>في راحة يدك أينما كنت</span></h2>
      <div class="cards-stack">
        <div class="glass-card green-border">
          <div class="glass-card-icon icon-emerald">⚡</div>
          <div class="glass-card-text">
            <strong>مؤشرات الأداء اللحظية (Live KPIs)</strong>
            <span>الإيرادات اليومية، السيارات النشطة، وأوامر الانتظار بنظرة واحدة.</span>
          </div>
        </div>
        <div class="glass-card blue-border">
          <div class="glass-card-icon icon-cyan">📱</div>
          <div class="glass-card-text">
            <strong>شريط تنقل مريح وسريع (Bottom Navigation)</strong>
            <span>تنقل بإبهام اليد بين الأوامر والفحص والسيارات بكل سلاسة.</span>
          </div>
        </div>
        <div class="glass-card">
          <div class="glass-card-icon icon-indigo">🔔</div>
          <div class="glass-card-text">
            <strong>تنبيهات فورية بقطع الغيار</strong>
            <span>إشعارات ذكية عند وصول المخزون لحد إعادة الطلب.</span>
          </div>
        </div>
      </div>
    </div>

    <div class="phone-center-wrap">
      <div class="phone-mockup phone-mockup-lg glow-cyan">
        <div class="phone-status-bar">
          <span>09:41</span>
          <div class="phone-camera-hole"></div>
          <span>5G 100%</span>
        </div>
        <div class="phone-screen">
          <img src="${IMG_DASHBOARD}" alt="لوحة التحكم">
        </div>
        <div class="phone-bottom-nav"><div class="phone-home-pill"></div></div>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

// 3. Showcase Image 2: Mobile Work Orders
function getShowcase2Html() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>02 - Mobile Work Orders</title>
  <style>
    ${getCommonStyles()}
    .content-grid {
      position: relative;
      z-index: 20;
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1.1fr;
      align-items: center;
      padding: 10px 90px 40px;
      gap: 50px;
    }
    .phone-center-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .phone-mockup-lg {
      width: 360px;
      height: 750px;
      border-radius: 48px;
    }
    .text-column {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .kicker {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      align-self: flex-start;
      background: rgba(14, 165, 233, 0.12);
      border: 1px solid rgba(56, 189, 248, 0.35);
      padding: 6px 16px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 800;
      color: #38bdf8;
    }
    h2 {
      font-size: 44px;
      font-weight: 900;
      line-height: 1.25;
      color: #fff;
    }
    h2 span {
      background: linear-gradient(135deg, #38bdf8, #818cf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .cards-stack {
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin-top: 10px;
    }
  </style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="ambient-glow-green"></div>
  <div class="ambient-glow-blue"></div>

  <header>
    <div class="brand">
      <div class="brand-icon-android">${BUGDROID_SVG}</div>
      <div class="brand-info">
        <div class="brand-name">Auto<span>Serve</span> Mobile</div>
        <div class="brand-sub">شاشة 02 • أوامر التشغيل والصيانة</div>
      </div>
    </div>
    <div class="badges-row">
      <div class="badge-pill green"><span>متابعة الفنيين ميدانياً</span></div>
    </div>
  </header>

  <div class="content-grid">
    <div class="phone-center-wrap">
      <div class="phone-mockup phone-mockup-lg">
        <div class="phone-status-bar">
          <span>09:41</span>
          <div class="phone-camera-hole"></div>
          <span>5G 100%</span>
        </div>
        <div class="phone-screen">
          <img src="${IMG_WORK_ORDERS}" alt="أوامر التشغيل">
        </div>
        <div class="phone-bottom-nav"><div class="phone-home-pill"></div></div>
      </div>
    </div>

    <div class="text-column">
      <div class="kicker">🛠️ مسار التشغيل والورشة</div>
      <h2>إدارة أوامر العمل<br><span>وتوزيع المهام على الفنيين</span></h2>
      <div class="cards-stack">
        <div class="glass-card blue-border">
          <div class="glass-card-icon icon-cyan">📋</div>
          <div class="glass-card-text">
            <strong>بطاقات عمل تفاعلية لكل سيارة</strong>
            <span>عرض العميل، رقم اللوحة، والقطع والخدمات المطلوبة بدقة.</span>
          </div>
        </div>
        <div class="glass-card green-border">
          <div class="glass-card-icon icon-emerald">⏱️</div>
          <div class="glass-card-text">
            <strong>تحديث مباشر للحالات</strong>
            <span>تتبع مراحل (انتظار، قيد التنفيذ، بانتظار قطع، مكتمل) بنقرة واحدة.</span>
          </div>
        </div>
        <div class="glass-card">
          <div class="glass-card-icon icon-indigo">👷</div>
          <div class="glass-card-text">
            <strong>تطبيق مخصص لعمال وفنيي الصيانة</strong>
            <span>واجهة سهلة وواضحة تزيد إنتاجية الطاقم الميداني.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

// 4. Showcase Image 3: Mobile Inspections & Camera
function getShowcase3Html() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>03 - Mobile Inspections</title>
  <style>
    ${getCommonStyles()}
    .content-grid {
      position: relative;
      z-index: 20;
      flex: 1;
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      align-items: center;
      padding: 10px 90px 40px;
      gap: 50px;
    }
    .text-column {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .kicker {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      align-self: flex-start;
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(52, 211, 153, 0.35);
      padding: 6px 16px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 800;
      color: #34d399;
    }
    h2 {
      font-size: 44px;
      font-weight: 900;
      line-height: 1.25;
      color: #fff;
    }
    h2 span {
      background: linear-gradient(135deg, #34d399, #38bdf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .cards-stack {
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin-top: 10px;
    }
    .phone-center-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .phone-mockup-lg {
      width: 360px;
      height: 750px;
      border-radius: 48px;
    }
    .vehicle-overlay {
      position: absolute;
      bottom: -15px;
      right: -70px;
      width: 440px;
      z-index: 25;
      pointer-events: none;
      filter: drop-shadow(0 20px 25px rgba(0,0,0,0.85));
    }
  </style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="ambient-glow-green"></div>
  <div class="ambient-glow-blue"></div>

  <header>
    <div class="brand">
      <div class="brand-icon-android">${BUGDROID_SVG}</div>
      <div class="brand-info">
        <div class="brand-name">Auto<span>Serve</span> Mobile</div>
        <div class="brand-sub">شاشة 03 • الفحص الفني الذكي</div>
      </div>
    </div>
    <div class="badges-row">
      <div class="badge-pill green"><span>تقارير الفحص الرقمية</span></div>
    </div>
  </header>

  <div class="content-grid">
    <div class="text-column">
      <div class="kicker">🔍 فحص تشخيصي معتمد</div>
      <h2>فحص فني شامل للمركبات<br><span>وتوثيق الملاحظات فورياً</span></h2>
      <div class="cards-stack">
        <div class="glass-card green-border">
          <div class="glass-card-icon icon-emerald">📸</div>
          <div class="glass-card-text">
            <strong>دعم الكاميرا والتصوير المباشر</strong>
            <span>التقاط صور الأعطال وهيكل السيارة وإرفاقها بتقرير الفحص فوراً.</span>
          </div>
        </div>
        <div class="glass-card blue-border">
          <div class="glass-card-icon icon-cyan">📝</div>
          <div class="glass-card-text">
            <strong>قوالب فحص ثابتة ومخصصة</strong>
            <span>فحص دوري 30 نقطة، فحص ما قبل الشراء، وفحص المحرك وسوائل التبريد.</span>
          </div>
        </div>
        <div class="glass-card">
          <div class="glass-card-icon icon-indigo">📤</div>
          <div class="glass-card-text">
            <strong>إرسال فوري لتقرير العميل</strong>
            <span>توليد كارت فحص معتمد يرسل للعميل عبر WhatsApp أو Telegram.</span>
          </div>
        </div>
      </div>
    </div>

    <div class="phone-center-wrap">
      <div class="phone-mockup phone-mockup-lg glow-cyan">
        <div class="phone-status-bar">
          <span>09:41</span>
          <div class="phone-camera-hole"></div>
          <span>5G 100%</span>
        </div>
        <div class="phone-screen">
          <img src="${IMG_INSPECTIONS}" alt="الفحص الفني">
        </div>
        <div class="phone-bottom-nav"><div class="phone-home-pill"></div></div>
      </div>
      <div class="vehicle-overlay">
        <img src="${IMG_VEHICLE}" style="width: 100%;">
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

// 5. Showcase Image 4: Inventory & Spare Parts
function getShowcase4Html() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>04 - Mobile Spare Parts</title>
  <style>
    ${getCommonStyles()}
    .content-grid {
      position: relative;
      z-index: 20;
      flex: 1;
      display: grid;
      grid-template-columns: 1fr 1.1fr;
      align-items: center;
      padding: 10px 90px 40px;
      gap: 50px;
    }
    .phone-center-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .phone-mockup-lg {
      width: 360px;
      height: 750px;
      border-radius: 48px;
    }
    .text-column {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .kicker {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      align-self: flex-start;
      background: rgba(16, 185, 129, 0.12);
      border: 1px solid rgba(52, 211, 153, 0.35);
      padding: 6px 16px;
      border-radius: 999px;
      font-size: 13px;
      font-weight: 800;
      color: #34d399;
    }
    h2 {
      font-size: 44px;
      font-weight: 900;
      line-height: 1.25;
      color: #fff;
    }
    h2 span {
      background: linear-gradient(135deg, #34d399, #38bdf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .cards-stack {
      display: flex;
      flex-direction: column;
      gap: 14px;
      margin-top: 10px;
    }
  </style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="ambient-glow-green"></div>
  <div class="ambient-glow-blue"></div>

  <header>
    <div class="brand">
      <div class="brand-icon-android">${BUGDROID_SVG}</div>
      <div class="brand-info">
        <div class="brand-name">Auto<span>Serve</span> Mobile</div>
        <div class="brand-sub">شاشة 04 • المستودع وقطع الغيار</div>
      </div>
    </div>
    <div class="badges-row">
      <div class="badge-pill green"><span>إدارة المخزون والتوريد</span></div>
    </div>
  </header>

  <div class="content-grid">
    <div class="phone-center-wrap">
      <div class="phone-mockup phone-mockup-lg">
        <div class="phone-status-bar">
          <span>09:41</span>
          <div class="phone-camera-hole"></div>
          <span>5G 100%</span>
        </div>
        <div class="phone-screen">
          <img src="${IMG_SPARE_PARTS}" alt="قطع الغيار">
        </div>
        <div class="phone-bottom-nav"><div class="phone-home-pill"></div></div>
      </div>
    </div>

    <div class="text-column">
      <div class="kicker">📦 مستودع ذكي متصل</div>
      <h2>دليل قطع الغيار والمخزون<br><span>جرد وبحث سريع بالباركود</span></h2>
      <div class="cards-stack">
        <div class="glass-card green-border">
          <div class="glass-card-icon icon-emerald">🔍</div>
          <div class="glass-card-text">
            <strong>بحث فوري وتوافق القطع</strong>
            <span>البحث برقم القطعة (SKU)، نوع السيارة، أو الشركة المصنّعة.</span>
          </div>
        </div>
        <div class="glass-card blue-border">
          <div class="glass-card-icon icon-cyan">🏷️</div>
          <div class="glass-card-text">
            <strong>تسعير الأجور وهوامش الربح</strong>
            <span>تحديث أسعار الشراء والبيع والضريبة بمرونة وسرعة تامة.</span>
          </div>
        </div>
        <div class="glass-card">
          <div class="glass-card-icon icon-indigo">🚚</div>
          <div class="glass-card-text">
            <strong>أوامر الشراء واستلام الشحنات</strong>
            <span>تأكيد استلام الطرود وإضافتها لأرصدة الرفوف في المستودع فوراً.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

// 6. Showcase Image 5: Android Studio IDE & Build Workspace
function getShowcase5Html() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>05 - Android Studio Workspace</title>
  <style>
    ${getCommonStyles()}

    .studio-stage {
      position: relative;
      z-index: 20;
      flex: 1;
      display: grid;
      grid-template-columns: 1.35fr 0.85fr;
      align-items: center;
      padding: 10px 80px 35px;
      gap: 40px;
    }

    /* Android Studio Window Mockup */
    .studio-window {
      background: #1e1f22;
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 
        0 35px 80px -15px rgba(0, 0, 0, 0.85),
        0 0 50px -10px rgba(16, 185, 129, 0.25);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      height: 750px;
      font-family: 'JetBrains Mono', monospace;
      direction: ltr;
    }

    .studio-titlebar {
      height: 38px;
      background: #18191b;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 12px;
      color: #94a3b8;
    }

    .studio-dots {
      display: flex;
      gap: 7px;
    }
    .s-dot { width: 11px; height: 11px; border-radius: 50%; }
    .s-red { background: #ef4444; }
    .s-yellow { background: #f59e0b; }
    .s-green { background: #10b981; }

    .studio-body {
      flex: 1;
      display: grid;
      grid-template-columns: 240px 1fr;
      background: #1e1f22;
      overflow: hidden;
    }

    /* Left Project Tree */
    .studio-sidebar {
      background: #18191b;
      border-right: 1px solid rgba(255, 255, 255, 0.06);
      padding: 12px 10px;
      font-size: 11px;
      color: #cbd5e1;
      line-height: 2;
    }

    .tree-title {
      font-size: 11px;
      font-weight: 700;
      color: #38bdf8;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 8px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .tree-item {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 2px 6px;
      border-radius: 4px;
    }

    .tree-item.active {
      background: rgba(56, 189, 248, 0.15);
      color: #38bdf8;
      font-weight: 600;
    }

    /* Code Editor */
    .studio-editor {
      background: #1e1f22;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .editor-tabs {
      height: 34px;
      background: #18191b;
      display: flex;
      align-items: center;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      padding: 0 10px;
      gap: 6px;
    }

    .editor-tab {
      padding: 5px 14px;
      font-size: 11px;
      background: #1e1f22;
      color: #f8fafc;
      border-top: 2px solid #10b981;
      border-radius: 4px 4px 0 0;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .code-content {
      flex: 1;
      padding: 18px 20px;
      font-size: 12px;
      line-height: 1.7;
      color: #e2e8f0;
      overflow: hidden;
      background: #1e1f22;
    }

    .c-kw { color: #f43f5e; font-weight: 600; }
    .c-type { color: #38bdf8; }
    .c-func { color: #facc15; }
    .c-str { color: #34d399; }
    .c-comm { color: #64748b; font-style: italic; }

    /* Bottom Terminal */
    .studio-terminal {
      height: 120px;
      background: #141517;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      padding: 12px 18px;
      font-size: 11.5px;
      line-height: 1.6;
      color: #94a3b8;
    }

    .term-success {
      color: #34d399;
      font-weight: 700;
    }

    /* Right Preview Column */
    .right-column {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 18px;
    }
  </style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="ambient-glow-green"></div>
  <div class="ambient-glow-blue"></div>

  <header>
    <div class="brand">
      <div class="brand-icon-android">${BUGDROID_SVG}</div>
      <div class="brand-info">
        <div class="brand-name">Android <span>Studio</span> Workspace</div>
        <div class="brand-sub">مشروع أندرويد حقيقي • بنية معمارية أصلية</div>
      </div>
    </div>
    <div class="badges-row">
      <div class="badge-pill green">
        <div class="dot-live"></div>
        <span>Gradle Build Successful</span>
      </div>
      <div class="badge-pill"><span>Target SDK 35 (Android 15)</span></div>
    </div>
  </header>

  <div class="studio-stage">
    <!-- Android Studio IDE Window -->
    <div class="studio-window">
      <div class="studio-titlebar">
        <div class="studio-dots">
          <div class="s-dot s-red"></div>
          <div class="s-dot s-yellow"></div>
          <div class="s-dot s-green"></div>
        </div>
        <div>AutoServe — [D:\\Android Studio\\AutoServe] - MainActivity.java</div>
        <div style="font-size: 10px; color: #34d399;">● Android Emulator Running</div>
      </div>

      <div class="studio-body">
        <div class="studio-sidebar">
          <div class="tree-title">📁 Project (Android)</div>
          <div class="tree-item">▼ app</div>
          <div class="tree-item" style="padding-left: 14px;">▼ manifests</div>
          <div class="tree-item" style="padding-left: 24px;">📄 AndroidManifest.xml</div>
          <div class="tree-item" style="padding-left: 14px;">▼ java / sa.autoserve.app</div>
          <div class="tree-item active" style="padding-left: 24px;">☕ MainActivity.java</div>
          <div class="tree-item" style="padding-left: 14px;">▼ res / values</div>
          <div class="tree-item" style="padding-left: 24px;">🎨 colors.xml</div>
          <div class="tree-item" style="padding-left: 24px;">📐 strings.xml</div>
          <div class="tree-item">▼ Gradle Scripts</div>
          <div class="tree-item" style="padding-left: 14px;">🐘 build.gradle (Project)</div>
          <div class="tree-item" style="padding-left: 14px;">🐘 build.gradle (Module: app)</div>
        </div>

        <div class="studio-editor">
          <div class="editor-tabs">
            <div class="editor-tab">☕ MainActivity.java</div>
            <div style="color: #64748b; font-size: 11px; padding: 0 8px;">📄 capacitor.config.json</div>
          </div>

          <div class="code-content">
            <span class="c-kw">package</span> sa.autoserve.app;<br><br>
            <span class="c-kw">import</span> android.os.Bundle;<br>
            <span class="c-kw">import</span> com.getcapacitor.BridgeActivity;<br><br>
            <span class="c-comm">/** AutoServe Workshop OS — Native Android Shell */</span><br>
            <span class="c-kw">public class</span> <span class="c-type">MainActivity</span> <span class="c-kw">extends</span> <span class="c-type">BridgeActivity</span> {<br>
            &nbsp;&nbsp;@Override<br>
            &nbsp;&nbsp;<span class="c-kw">public void</span> <span class="c-func">onCreate</span>(Bundle savedInstanceState) {<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="c-kw">super</span>.<span class="c-func">onCreate</span>(savedInstanceState);<br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="c-comm">// Register high performance hardware acceleration</span><br>
            &nbsp;&nbsp;&nbsp;&nbsp;<span class="c-func">registerPlugin</span>(com.capacitorjs.plugins.camera.CameraPlugin.<span class="c-kw">class</span>);<br>
            &nbsp;&nbsp;}<br>
            }
          </div>

          <div class="studio-terminal">
            <span style="color: #38bdf8;">$ ./gradlew assembleRelease --stacktrace</span><br>
            > Task :app:compileReleaseJavaWithJavac UP-TO-DATE<br>
            > Task :app:packageReleaseBundle UP-TO-DATE<br>
            <span class="term-success">BUILD SUCCESSFUL in 1.48s (18 actionable tasks: 18 executed)</span><br>
            <span style="color: #94a3b8;">APK Location: app/build/outputs/apk/release/autoserve-release.apk</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Right Live Phone Preview -->
    <div class="right-column">
      <div class="phone-mockup" style="width: 320px; height: 670px;">
        <div class="phone-status-bar">
          <span>09:41</span>
          <div class="phone-camera-hole"></div>
          <span>5G 100%</span>
        </div>
        <div class="phone-screen">
          <img src="${IMG_DASHBOARD}" alt="التحكم على المحاكي">
        </div>
        <div class="phone-bottom-nav"><div class="phone-home-pill"></div></div>
      </div>

      <div class="glass-card green-border" style="width: 100%;">
        <div class="glass-card-icon icon-emerald">✓</div>
        <div class="glass-card-text">
          <strong>كود أصلي نظيف 100%</strong>
          <span>جاهز للاستيراد في Android Studio والتعديل الفوري.</span>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

async function renderAll() {
  console.log("Launching headless browser for portfolio rendering...");
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu", "--allow-file-access-from-files"],
  });

  const templates = [
    { name: "android-cover-1700x970.png", html: getCoverHtml() },
    { name: "android-01-dashboard.png", html: getShowcase1Html() },
    { name: "android-02-work-orders.png", html: getShowcase2Html() },
    { name: "android-03-inspections.png", html: getShowcase3Html() },
    { name: "android-04-inventory.png", html: getShowcase4Html() },
    { name: "android-05-studio-ide.png", html: getShowcase5Html() },
  ];

  for (const t of templates) {
    console.log(`Rendering ${t.name}...`);
    const page = await browser.newPage();
    await page.setViewport({
      width: 1700,
      height: 970,
      deviceScaleFactor: 1, // Exact 1700x970
    });

    await page.setContent(t.html, { waitUntil: "networkidle0" });
    await new Promise((r) => setTimeout(r, 1200));

    const outPath = path.join(outputDir, t.name);
    await page.screenshot({ path: outPath, type: "png" });

    // Also output JPEG version for easy Khamsat upload
    const jpgName = t.name.replace(".png", ".jpg");
    await page.screenshot({
      path: path.join(outputDir, jpgName),
      type: "jpeg",
      quality: 92,
    });

    console.log(`Saved ${t.name} and ${jpgName}`);
    await page.close();
  }

  await browser.close();
  console.log("All 5 showcase images + Cover generated successfully!");
}

renderAll().catch(console.error);
