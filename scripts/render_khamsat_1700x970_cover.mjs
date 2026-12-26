import puppeteer from "puppeteer-core";
import path from "path";
import fs from "fs";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const executablePath = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;

const readyDir = path.resolve("mobile/ready-for-khamsat");
const mobileDir = path.resolve("mobile");
const portfolioDir = path.resolve("public/portfolio/mobile");

[readyDir, mobileDir, portfolioDir].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

function get1700CoverHtml() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>Khamsat 1700x970 Cover</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@700;800;900&display=swap');

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      width: 1700px;
      height: 970px;
      overflow: hidden;
      background: #060911;
      font-family: 'Cairo', sans-serif;
      color: #ffffff;
      position: relative;
      display: flex;
      flex-direction: column;
      user-select: none;
    }

    /* Ambient Lighting & High-Tech Grid */
    .bg-grid {
      position: absolute;
      inset: 0;
      background-image: 
        linear-gradient(to right, rgba(56, 189, 248, 0.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(56, 189, 248, 0.05) 1px, transparent 1px);
      background-size: 46px 46px;
      mask-image: radial-gradient(ellipse 90% 70% at 50% 50%, #000 70%, transparent 100%);
      z-index: 1;
    }

    .ambient-glow-1 {
      position: absolute;
      top: -100px;
      right: 18%;
      width: 800px;
      height: 800px;
      background: radial-gradient(circle, rgba(14, 165, 233, 0.25) 0%, transparent 70%);
      filter: blur(95px);
      pointer-events: none;
      z-index: 1;
    }

    .ambient-glow-2 {
      position: absolute;
      bottom: -100px;
      left: 12%;
      width: 800px;
      height: 800px;
      background: radial-gradient(circle, rgba(16, 185, 129, 0.22) 0%, transparent 70%);
      filter: blur(95px);
      pointer-events: none;
      z-index: 1;
    }

    .cover-wrap {
      position: relative;
      z-index: 10;
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 45px 70px 25px;
      text-align: center;
    }

    .cover-kicker {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid rgba(52, 211, 153, 0.45);
      padding: 8px 24px;
      border-radius: 999px;
      font-size: 16px;
      font-weight: 800;
      color: #34d399;
      margin-bottom: 12px;
      box-shadow: 0 4px 20px rgba(16, 185, 129, 0.2);
    }

    .cover-headline {
      font-size: 56px;
      font-weight: 900;
      color: #ffffff;
      letter-spacing: -0.5px;
      line-height: 1.2;
    }

    .cover-headline span {
      background: linear-gradient(135deg, #38bdf8 0%, #34d399 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .cover-sub {
      font-size: 20px;
      font-weight: 700;
      color: #94a3b8;
      margin-top: 8px;
    }

    /* 3D Dual Phones Showcase */
    .dual-phones {
      position: relative;
      width: 1020px;
      height: 680px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 25px;
      perspective: 1200px;
    }

    .mockup-device {
      position: relative;
      width: 410px;
      height: 840px;
      background: #0b1120;
      border-radius: 54px;
      border: 5px solid #334155;
      box-shadow: 
        0 40px 95px -15px rgba(0, 0, 0, 0.95),
        0 0 65px -10px rgba(14, 165, 233, 0.32),
        inset 0 0 0 2px rgba(255, 255, 255, 0.2);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      flex-shrink: 0;
    }

    .phone-1 {
      position: absolute;
      left: 125px;
      transform: rotateY(16deg) rotateX(4deg) translateY(25px) scale(0.95);
      z-index: 5;
    }

    .phone-2 {
      position: absolute;
      right: 125px;
      transform: rotateY(-16deg) rotateX(4deg) translateY(25px) scale(0.95);
      z-index: 5;
    }

    .mockup-status-bar {
      height: 38px;
      padding: 0 28px;
      background: #090e1a;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
      font-weight: 800;
      color: #f1f5f9;
      direction: ltr;
      flex-shrink: 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }

    .mockup-camera {
      width: 13px;
      height: 13px;
      border-radius: 50%;
      background: #000;
      border: 2px solid #475569;
    }

    .mockup-screen {
      flex: 1;
      background: #0d1527;
      padding: 22px 22px 14px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      overflow: hidden;
      position: relative;
    }

    .mockup-bottom-bar {
      height: 26px;
      background: #090e1a;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .home-indicator {
      width: 125px;
      height: 5px;
      background: #94a3b8;
      border-radius: 999px;
    }

    /* In-App UI Components (No logo, No client data, Crystal Clear) */
    .app-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 12px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    }

    .app-title {
      font-size: 22px;
      font-weight: 900;
      color: #ffffff;
      letter-spacing: -0.3px;
    }

    .app-badge-active {
      font-size: 12px;
      font-weight: 800;
      background: rgba(16, 185, 129, 0.22);
      color: #34d399;
      border: 1px solid rgba(52, 211, 153, 0.45);
      padding: 5px 12px;
      border-radius: 999px;
    }

    .app-stats-row {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }

    .app-stat-box {
      background: #131d35;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 14px;
      padding: 12px 10px;
      text-align: center;
      box-shadow: 0 4px 15px rgba(0,0,0,0.3);
    }

    .app-stat-val {
      font-size: 22px;
      font-weight: 900;
      color: #38bdf8;
      line-height: 1.1;
    }

    .app-stat-lbl {
      font-size: 12px;
      font-weight: 700;
      color: #cbd5e1;
      margin-top: 5px;
    }

    .app-card {
      background: #131d35;
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 16px;
      padding: 15px 16px;
      display: flex;
      flex-direction: column;
      gap: 7px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.35);
    }

    .app-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .app-card-title {
      font-size: 15.5px;
      font-weight: 800;
      color: #ffffff;
    }

    .app-card-pill {
      font-size: 11px;
      font-weight: 800;
      padding: 4px 10px;
      border-radius: 7px;
    }
    .pill-green { background: rgba(16, 185, 129, 0.25); color: #34d399; border: 1px solid rgba(52, 211, 153, 0.4); }
    .pill-cyan { background: rgba(14, 165, 233, 0.25); color: #38bdf8; border: 1px solid rgba(56, 189, 248, 0.4); }
    .pill-yellow { background: rgba(245, 158, 11, 0.25); color: #fbbf24; border: 1px solid rgba(251, 191, 36, 0.4); }

    .app-card-desc {
      font-size: 13px;
      color: #cbd5e1;
      line-height: 1.45;
    }

    .app-bottom-nav {
      margin-top: auto;
      background: #0b1120;
      border-radius: 16px;
      padding: 12px 16px;
      display: flex;
      justify-content: space-around;
      border: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: 0 4px 20px rgba(0,0,0,0.4);
    }

    .nav-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      font-weight: 800;
      color: #64748b;
    }
    .nav-item.active {
      color: #38bdf8;
    }

    /* Floating Badges */
    .floating-pill {
      position: absolute;
      z-index: 20;
      background: rgba(15, 23, 42, 0.95);
      border: 1px solid rgba(56, 189, 248, 0.4);
      backdrop-filter: blur(16px);
      padding: 14px 28px;
      border-radius: 999px;
      box-shadow: 0 15px 35px rgba(0,0,0,0.8);
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 16px;
      font-weight: 800;
      color: #f1f5f9;
    }
    .pill-left { left: 45px; top: 120px; }
    .pill-right { right: 45px; bottom: 80px; border-color: rgba(52, 211, 153, 0.45); }
  </style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="ambient-glow-1"></div>
  <div class="ambient-glow-2"></div>

  <div class="cover-wrap">
    <div class="cover-kicker">⚡ تطبيق أندرويد احترافي متكامل</div>
    <h1 class="cover-headline">تحويل وبرمجة <span>تطبيق Android احترافي</span></h1>
    <p class="cover-sub">تصميم عصري سريع • متوافق 100% مع جميع الهواتف • جاهز للنشر</p>

    <div class="dual-phones">
      <!-- Phone 1: Dashboard -->
      <div class="mockup-device phone-1">
        <div class="mockup-status-bar"><span>09:41</span><div class="mockup-camera"></div><span>5G 100%</span></div>
        <div class="mockup-screen">
          <div class="app-topbar"><span class="app-title">لوحة التحكم</span><span class="app-badge-active">مباشر • متصل</span></div>
          <div class="app-stats-row">
            <div class="app-stat-box"><div class="app-stat-val">18</div><div class="app-stat-lbl">أوامر نشطة</div></div>
            <div class="app-stat-box"><div class="app-stat-val">12</div><div class="app-stat-lbl">في الصيانة</div></div>
            <div class="app-stat-box"><div class="app-stat-val">99%</div><div class="app-stat-lbl">دقة الأداء</div></div>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">طلب صيانة شاملة #1024</span><span class="app-card-pill pill-cyan">قيد التنفيذ</span></div>
            <p class="app-card-desc">فحص المحرك والفرامل وضبط البرمجة</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">فحص دوري معتمد #1023</span><span class="app-card-pill pill-green">مكتمل</span></div>
            <p class="app-card-desc">تقرير فحص 30 نقطة مع توثيق الكاميرا</p>
          </div>
          <div class="app-bottom-nav">
            <div class="nav-item active"><span>الرئيسية</span></div>
            <div class="nav-item"><span>الأوامر</span></div>
            <div class="nav-item"><span>الفحص</span></div>
            <div class="nav-item"><span>المخزون</span></div>
          </div>
        </div>
        <div class="mockup-bottom-bar"><div class="home-indicator"></div></div>
      </div>

      <!-- Phone 2: Work Orders -->
      <div class="mockup-device phone-2">
        <div class="mockup-status-bar"><span>09:41</span><div class="mockup-camera"></div><span>5G 100%</span></div>
        <div class="mockup-screen">
          <div class="app-topbar"><span class="app-title">أوامر العمل الميدانية</span><span class="app-badge-active">تحديث فوري</span></div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">أمر تشغيل #1049</span><span class="app-card-pill pill-yellow">عاجل</span></div>
            <p class="app-card-desc">استبدال طقم الفرامل وفحص الزيوت</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">صيانة دورية #1048</span><span class="app-card-pill pill-cyan">قيد العمل</span></div>
            <p class="app-card-desc">فحص إلكتروني للحساسات وضبط البرمجة</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">صيانة المحرك #1047</span><span class="app-card-pill pill-green">تم الاعتماد</span></div>
            <p class="app-card-desc">اكتمال كافة مراحل الفحص وتركيب القطع</p>
          </div>
          <div class="app-bottom-nav">
            <div class="nav-item"><span>الرئيسية</span></div>
            <div class="nav-item active"><span>الأوامر</span></div>
            <div class="nav-item"><span>الفحص</span></div>
            <div class="nav-item"><span>المخزون</span></div>
          </div>
        </div>
        <div class="mockup-bottom-bar"><div class="home-indicator"></div></div>
      </div>

      <div class="floating-pill pill-left">
        <span style="color: #38bdf8;">✓</span> تطبيق سريع وخفيف بدون أخطاء
      </div>
      <div class="floating-pill pill-right">
        <span style="color: #34d399;">📦</span> ملفات APK و AAB جاهزة للرفع
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

async function renderCover1700() {
  console.log("Rendering Cover at exact 1700x970...");
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1700, height: 970, deviceScaleFactor: 1 });
  await page.setContent(get1700CoverHtml(), { waitUntil: "networkidle0" });
  await new Promise(r => setTimeout(r, 800));

  // Save to ready-for-khamsat
  const pJpg = path.join(readyDir, "00-cover-1700x970.jpg");
  const pPng = path.join(readyDir, "00-cover-1700x970.png");
  await page.screenshot({ path: pJpg, type: "jpeg", quality: 95 });
  await page.screenshot({ path: pPng, type: "png" });

  // Save aliases directly in ready-for-khamsat
  fs.copyFileSync(pJpg, path.join(readyDir, "cover-1700x970.jpg"));
  fs.copyFileSync(pPng, path.join(readyDir, "cover-1700x970.png"));

  // Also copy to mobile and public/portfolio/mobile
  fs.copyFileSync(pJpg, path.join(mobileDir, "00-cover-1700x970.jpg"));
  fs.copyFileSync(pPng, path.join(mobileDir, "00-cover-1700x970.png"));
  fs.copyFileSync(pJpg, path.join(portfolioDir, "00-cover-1700x970.jpg"));
  fs.copyFileSync(pPng, path.join(portfolioDir, "00-cover-1700x970.png"));

  await browser.close();
  console.log("Cover 1700x970 generated successfully!");
}

renderCover1700().catch(console.error);

