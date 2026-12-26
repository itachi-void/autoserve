import puppeteer from "puppeteer-core";
import path from "path";
import fs from "fs";

const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const EDGE_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const executablePath = fs.existsSync(CHROME_PATH) ? CHROME_PATH : EDGE_PATH;

const outputDir = path.resolve("mobile");
const outputDirPortfolio = path.resolve("public/portfolio/mobile");

[outputDir, outputDirPortfolio].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

function getBaseCss() {
  return `
    @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@500;600;700;800;900&family=Plus+Jakarta+Sans:wght@700;800;900&display=swap');

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      width: 1600px;
      height: 940px;
      overflow: hidden;
      background: #060911;
      font-family: 'Cairo', sans-serif;
      color: #ffffff;
      position: relative;
      display: flex;
      flex-direction: column;
      user-select: none;
    }

    /* Background Cyber Grid & Soft Glows */
    .bg-grid {
      position: absolute;
      inset: 0;
      background-image: 
        linear-gradient(to right, rgba(56, 189, 248, 0.05) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(56, 189, 248, 0.05) 1px, transparent 1px);
      background-size: 44px 44px;
      mask-image: radial-gradient(ellipse 90% 70% at 50% 50%, #000 70%, transparent 100%);
      z-index: 1;
    }

    .ambient-glow-1 {
      position: absolute;
      top: -80px;
      right: 18%;
      width: 750px;
      height: 750px;
      background: radial-gradient(circle, rgba(14, 165, 233, 0.24) 0%, transparent 70%);
      filter: blur(90px);
      pointer-events: none;
      z-index: 1;
    }

    .ambient-glow-2 {
      position: absolute;
      bottom: -80px;
      left: 12%;
      width: 750px;
      height: 750px;
      background: radial-gradient(circle, rgba(16, 185, 129, 0.20) 0%, transparent 70%);
      filter: blur(90px);
      pointer-events: none;
      z-index: 1;
    }

    /* Smartphone Mockup CSS (Crisp Bezel, Ultra HD, High Contrast) */
    .mockup-device {
      position: relative;
      width: 400px;
      height: 820px;
      background: #0b1120;
      border-radius: 52px;
      border: 5px solid #334155;
      box-shadow: 
        0 40px 90px -15px rgba(0, 0, 0, 0.95),
        0 0 60px -10px rgba(14, 165, 233, 0.3),
        inset 0 0 0 2px rgba(255, 255, 255, 0.2);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      flex-shrink: 0;
    }

    .mockup-status-bar {
      height: 36px;
      padding: 0 26px;
      background: #090e1a;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 13.5px;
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
      padding: 20px 20px 14px;
      display: flex;
      flex-direction: column;
      gap: 15px;
      overflow: hidden;
      position: relative;
    }

    .mockup-bottom-bar {
      height: 24px;
      background: #090e1a;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .home-indicator {
      width: 120px;
      height: 4.5px;
      background: #94a3b8;
      border-radius: 999px;
    }

    /* In-App Mobile UI Components (Very Bright, Bold, Zero Blur) */
    .app-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 12px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
    }

    .app-title {
      font-size: 21px;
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
      padding: 14px 16px;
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
      font-size: 15px;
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
      font-size: 12.5px;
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

    /* Showcase Layout (Side by Side: Text & Mockup) */
    .showcase-container {
      position: relative;
      z-index: 10;
      flex: 1;
      display: grid;
      grid-template-columns: 1.15fr 0.85fr;
      align-items: center;
      padding: 30px 100px 30px 80px;
      gap: 60px;
    }

    .showcase-text-col {
      display: flex;
      flex-direction: column;
      gap: 24px;
    }

    .kicker-tag {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      align-self: flex-start;
      background: rgba(14, 165, 233, 0.14);
      border: 1px solid rgba(56, 189, 248, 0.4);
      padding: 8px 20px;
      border-radius: 999px;
      font-size: 16px;
      font-weight: 800;
      color: #38bdf8;
    }

    .showcase-title {
      font-size: 48px;
      font-weight: 900;
      line-height: 1.25;
      color: #ffffff;
      letter-spacing: -0.5px;
    }

    .showcase-title span {
      background: linear-gradient(135deg, #38bdf8 0%, #34d399 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .feature-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-top: 6px;
    }

    .feature-item {
      background: rgba(15, 23, 42, 0.9);
      border: 1px solid rgba(255, 255, 255, 0.14);
      backdrop-filter: blur(14px);
      border-radius: 18px;
      padding: 16px 22px;
      display: flex;
      align-items: center;
      gap: 18px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    }

    .feature-icon-badge {
      width: 48px;
      height: 48px;
      border-radius: 14px;
      background: linear-gradient(135deg, #0284c7, #38bdf8);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 22px;
      flex-shrink: 0;
      box-shadow: 0 6px 20px rgba(2, 132, 199, 0.4);
    }

    .feature-icon-badge.green {
      background: linear-gradient(135deg, #10b981, #059669);
      box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
    }

    .feature-text strong {
      display: block;
      font-size: 17px;
      font-weight: 800;
      color: #ffffff;
    }

    .feature-text span {
      display: block;
      font-size: 13.5px;
      color: #94a3b8;
      margin-top: 3px;
    }

    .showcase-phone-col {
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }
  `;
}

// 0. COVER TEMPLATE (No logos, No client personal data, Minimal text, 2 high-contrast phones)
function getCoverTemplate() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>Cover</title>
  <style>
    ${getBaseCss()}

    .cover-wrap {
      position: relative;
      z-index: 10;
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 35px 60px 20px;
      text-align: center;
    }

    .cover-kicker {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid rgba(52, 211, 153, 0.4);
      padding: 7px 22px;
      border-radius: 999px;
      font-size: 15px;
      font-weight: 800;
      color: #34d399;
      margin-bottom: 10px;
    }

    .cover-headline {
      font-size: 50px;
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
      font-size: 18px;
      font-weight: 700;
      color: #94a3b8;
      margin-top: 6px;
    }

    .dual-phones {
      position: relative;
      width: 960px;
      height: 650px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 25px;
      perspective: 1200px;
    }

    .phone-1 {
      position: absolute;
      left: 120px;
      transform: rotateY(16deg) rotateX(4deg) translateY(30px) scale(0.95);
      z-index: 5;
    }

    .phone-2 {
      position: absolute;
      right: 120px;
      transform: rotateY(-16deg) rotateX(4deg) translateY(30px) scale(0.95);
      z-index: 5;
    }

    .floating-pill {
      position: absolute;
      z-index: 20;
      background: rgba(15, 23, 42, 0.95);
      border: 1px solid rgba(56, 189, 248, 0.4);
      backdrop-filter: blur(16px);
      padding: 12px 24px;
      border-radius: 999px;
      box-shadow: 0 15px 35px rgba(0,0,0,0.8);
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 15px;
      font-weight: 800;
      color: #f1f5f9;
    }
    .pill-left { left: 40px; top: 120px; }
    .pill-right { right: 40px; bottom: 80px; border-color: rgba(52, 211, 153, 0.4); }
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

// 1. DASHBOARD SHOWCASE
function getDashboardTemplate() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>Dashboard</title>
  <style>${getBaseCss()}</style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="ambient-glow-1"></div>
  <div class="ambient-glow-2"></div>

  <div class="showcase-container">
    <div class="showcase-text-col">
      <div class="kicker-tag">📊 لوحة القيادة والعمليات</div>
      <h2 class="showcase-title">لوحة تحكم ذكية<br><span>سريعة وسهلة الاستخدام</span></h2>
      <div class="feature-list">
        <div class="feature-item">
          <div class="feature-icon-badge">⚡</div>
          <div class="feature-text">
            <strong>مؤشرات الأداء اللحظية (KPIs)</strong>
            <span>متابعة إجمالي الطلبات النشطة والعمليات بنظرة واحدة وسريعة.</span>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-badge green">📱</div>
          <div class="feature-text">
            <strong>شريط تنقل سفلي مريح للجوال</strong>
            <span>تصميم مخصص للتحكم السريع بإبهام اليد والتنقل بسلاسة تامة.</span>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-badge">🔔</div>
          <div class="feature-text">
            <strong>تحديث فوري وتنبيهات مباشرة</strong>
            <span>تنبيهات فورية بمراحل الصيانة وتتبع العمل لحظة بلحظة.</span>
          </div>
        </div>
      </div>
    </div>

    <div class="showcase-phone-col">
      <div class="mockup-device">
        <div class="mockup-status-bar"><span>09:41</span><div class="mockup-camera"></div><span>5G 100%</span></div>
        <div class="mockup-screen">
          <div class="app-topbar"><span class="app-title">لوحة التحكم</span><span class="app-badge-active">مباشر • متصل</span></div>
          <div class="app-stats-row">
            <div class="app-stat-box"><div class="app-stat-val">24</div><div class="app-stat-lbl">الطلبات</div></div>
            <div class="app-stat-box"><div class="app-stat-val">16</div><div class="app-stat-lbl">في الصيانة</div></div>
            <div class="app-stat-box"><div class="app-stat-val">100%</div><div class="app-stat-lbl">الكفاءة</div></div>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">صيانة دورية شاملة #108</span><span class="app-card-pill pill-cyan">قيد التنفيذ</span></div>
            <p class="app-card-desc">فحص المحرك والفرامل وتبديل الزيت والفلتر</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">فحص تشخيصي معتمد #107</span><span class="app-card-pill pill-green">مكتمل</span></div>
            <p class="app-card-desc">فحص إلكتروني للحساسات وضبط الكمبيوتر</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">طلب صيانة عاجل #106</span><span class="app-card-pill pill-yellow">بانتظار قطع</span></div>
            <p class="app-card-desc">استبدال طقم مساعدات ونظام التوجيه</p>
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
    </div>
  </div>
</body>
</html>
  `;
}

// 2. WORK ORDERS SHOWCASE
function getWorkOrdersTemplate() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>Work Orders</title>
  <style>${getBaseCss()}</style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="ambient-glow-1"></div>
  <div class="ambient-glow-2"></div>

  <div class="showcase-container">
    <div class="showcase-text-col">
      <div class="kicker-tag">🛠️ مسار التشغيل والصيانة</div>
      <h2 class="showcase-title">إدارة أوامر العمل<br><span>وتوزيع المهام الميدانية</span></h2>
      <div class="feature-list">
        <div class="feature-item">
          <div class="feature-icon-badge">📋</div>
          <div class="feature-text">
            <strong>بطاقات عمل تفاعلية واضحة</strong>
            <span>عرض تفاصيل الصيانة والقطع والخدمات المطلوبة بدقة عالية.</span>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-badge green">⏱️</div>
          <div class="feature-text">
            <strong>تحديث حالات الصيانة بنقرة واحدة</strong>
            <span>تتبع مراحل العمل (انتظار، قيد التنفيذ، مكتمل) لحظة بلحظة.</span>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-badge">👷</div>
          <div class="feature-text">
            <strong>واجهة سهلة ومريحة للفنيين</strong>
            <span>تجربة استخدام مصممة لزيادة إنتاجية طاقم العمل وسرعة الإنجاز.</span>
          </div>
        </div>
      </div>
    </div>

    <div class="showcase-phone-col">
      <div class="mockup-device">
        <div class="mockup-status-bar"><span>09:41</span><div class="mockup-camera"></div><span>5G 100%</span></div>
        <div class="mockup-screen">
          <div class="app-topbar"><span class="app-title">أوامر الصيانة</span><span class="app-badge-active">24 أمر عمل</span></div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">أمر صيانة #1052</span><span class="app-card-pill pill-cyan">قيد التنفيذ</span></div>
            <p class="app-card-desc">فحص الفرامل الأمامية واستبدال الفحمات</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">أمر صيانة #1051</span><span class="app-card-pill pill-yellow">عاجل</span></div>
            <p class="app-card-desc">فحص نظام التبريد وتبديل طلمبة الماء</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">أمر صيانة #1050</span><span class="app-card-pill pill-green">مكتمل</span></div>
            <p class="app-card-desc">تغيير الزيوت والفلاتر وفحص البطارية</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">أمر صيانة #1049</span><span class="app-card-pill pill-green">معتمد</span></div>
            <p class="app-card-desc">فحص المحرك وبرمجة الحساسات الإلكترونية</p>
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
    </div>
  </div>
</body>
</html>
  `;
}

// 3. INSPECTIONS SHOWCASE
function getInspectionsTemplate() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>Inspections</title>
  <style>${getBaseCss()}</style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="ambient-glow-1"></div>
  <div class="ambient-glow-2"></div>

  <div class="showcase-container">
    <div class="showcase-text-col">
      <div class="kicker-tag">🔍 الفحص التشخيصي المعتمد</div>
      <h2 class="showcase-title">فحص فني شامل<br><span>وتوثيق الصور بالكاميرا</span></h2>
      <div class="feature-list">
        <div class="feature-item">
          <div class="feature-icon-badge green">📸</div>
          <div class="feature-text">
            <strong>دعم الكاميرا والتصوير المباشر</strong>
            <span>التقاط صور الأعطال وهيكل السيارة وإرفاقها بالتقرير فورياً.</span>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-badge">📝</div>
          <div class="feature-text">
            <strong>قوائم فحص معتمدة 30 نقطة</strong>
            <span>فحص دوري، فحص ما قبل الشراء، وفحص المحرك والفرامل.</span>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-badge green">📤</div>
          <div class="feature-text">
            <strong>تصدير فوري لكارت الفحص</strong>
            <span>إصدار تقرير فحص رقمي متكامل ومشاركته بنقرة واحدة.</span>
          </div>
        </div>
      </div>
    </div>

    <div class="showcase-phone-col">
      <div class="mockup-device">
        <div class="mockup-status-bar"><span>09:41</span><div class="mockup-camera"></div><span>5G 100%</span></div>
        <div class="mockup-screen">
          <div class="app-topbar"><span class="app-title">تقرير الفحص الفني</span><span class="app-badge-active">معتمد</span></div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">فحص المحرك والزيوت</span><span class="app-card-pill pill-green">سليم 100%</span></div>
            <p class="app-card-desc">ضغط المحرك طبيعي ولا توجد أي تسريبات</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">فحص الفرامل ونظام ABS</span><span class="app-card-pill pill-yellow">يحتاج استبدال</span></div>
            <p class="app-card-desc">سماكة الفحمات 25% ويوصى بالتغيير الفوري</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">فحص البطارية والدينامو</span><span class="app-card-pill pill-green">سليم 100%</span></div>
            <p class="app-card-desc">جهد الشحن 14.2 فولت وحالة البطارية ممتازة</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">توثيق الكاميرا المباشر</span><span class="app-card-pill pill-cyan">4 صور</span></div>
            <p class="app-card-desc">تم توثيق حالة الهيكل والقطع المتآكلة بالصور</p>
          </div>
          <div class="app-bottom-nav">
            <div class="nav-item"><span>الرئيسية</span></div>
            <div class="nav-item"><span>الأوامر</span></div>
            <div class="nav-item active"><span>الفحص</span></div>
            <div class="nav-item"><span>المخزون</span></div>
          </div>
        </div>
        <div class="mockup-bottom-bar"><div class="home-indicator"></div></div>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

// 4. INVENTORY SHOWCASE
function getInventoryTemplate() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>Inventory</title>
  <style>${getBaseCss()}</style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="ambient-glow-1"></div>
  <div class="ambient-glow-2"></div>

  <div class="showcase-container">
    <div class="showcase-text-col">
      <div class="kicker-tag">📦 المستودع وقطع الغيار</div>
      <h2 class="showcase-title">دليل قطع الغيار<br><span>جرد وبحث سريع بالباركود</span></h2>
      <div class="feature-list">
        <div class="feature-item">
          <div class="feature-icon-badge">🔍</div>
          <div class="feature-text">
            <strong>بحث فوري وتوافق القطع</strong>
            <span>البحث برقم القطعة (SKU)، نوع السيارة، أو الشركة المصنعة.</span>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-badge green">🏷️</div>
          <div class="feature-text">
            <strong>تنبيهات فورية بنواقص المخزون</strong>
            <span>إشعار تلقائي عند وصول رصيد القطعة لحد إعادة الطلب.</span>
          </div>
        </div>
        <div class="feature-item">
          <div class="feature-icon-badge">🚚</div>
          <div class="feature-text">
            <strong>تسجيل الشحنات واستلام الموردين</strong>
            <span>تأكيد استلام الطرود وإضافتها لأرصدة الرفوف في ثوانٍ.</span>
          </div>
        </div>
      </div>
    </div>

    <div class="showcase-phone-col">
      <div class="mockup-device">
        <div class="mockup-status-bar"><span>09:41</span><div class="mockup-camera"></div><span>5G 100%</span></div>
        <div class="mockup-screen">
          <div class="app-topbar"><span class="app-title">مستودع قطع الغيار</span><span class="app-badge-active">جرد مباشر</span></div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">فلتر زيت محرك أصلي</span><span class="app-card-pill pill-green">45 متوفر</span></div>
            <p class="app-card-desc">SKU: FL-902 • متوافق مع كافة المحركات</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">فحمات فرامل سيراميك</span><span class="app-card-pill pill-yellow">8 قطع فقط</span></div>
            <p class="app-card-desc">SKU: BR-411 • تنبيه وصول لحد الطلب</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">بواجي إشعال ليزر</span><span class="app-card-pill pill-green">60 متوفر</span></div>
            <p class="app-card-desc">SKU: SP-108 • طقم 4 قطع أصلي</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">سير محرك رئيسي</span><span class="app-card-pill pill-green">14 متوفر</span></div>
            <p class="app-card-desc">SKU: BT-305 • مقاوم للحرارة العالية</p>
          </div>
          <div class="app-bottom-nav">
            <div class="nav-item"><span>الرئيسية</span></div>
            <div class="nav-item"><span>الأوامر</span></div>
            <div class="nav-item"><span>الفحص</span></div>
            <div class="nav-item active"><span>المخزون</span></div>
          </div>
        </div>
        <div class="mockup-bottom-bar"><div class="home-indicator"></div></div>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

// 5. APP SHOWCASE / MULTI-SCREEN (No overlap, perfectly balanced)
function getAppShowcaseTemplate() {
  return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <title>App Showcase</title>
  <style>
    ${getBaseCss()}

    .overview-wrap {
      position: relative;
      z-index: 10;
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 35px 60px 10px;
      text-align: center;
    }

    .overview-kicker {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(14, 165, 233, 0.15);
      border: 1px solid rgba(56, 189, 248, 0.4);
      padding: 7px 22px;
      border-radius: 999px;
      font-size: 15px;
      font-weight: 800;
      color: #38bdf8;
      margin-bottom: 12px;
    }

    .overview-headline {
      font-size: 46px;
      font-weight: 900;
      color: #fff;
      line-height: 1.2;
    }

    .overview-headline span {
      background: linear-gradient(135deg, #38bdf8 0%, #34d399 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .triple-phones {
      position: relative;
      width: 1100px;
      height: 640px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 30px;
      perspective: 1400px;
    }

    .t-phone-center {
      position: absolute;
      z-index: 15;
      transform: translateY(65px) scale(0.96);
    }

    .t-phone-left {
      position: absolute;
      left: 140px;
      z-index: 8;
      transform: rotateY(20deg) rotateX(4deg) translateY(90px) scale(0.86);
      opacity: 0.95;
    }

    .t-phone-right {
      position: absolute;
      right: 140px;
      z-index: 8;
      transform: rotateY(-20deg) rotateX(4deg) translateY(90px) scale(0.86);
      opacity: 0.95;
    }
  </style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="ambient-glow-1"></div>
  <div class="ambient-glow-2"></div>

  <div class="overview-wrap">
    <div class="overview-kicker">📱 تجربة مستخدم سريعة وسلسة</div>
    <h2 class="overview-headline">تطبيق أندرويد متكامل <span>بأعلى معايير الجودة</span></h2>

    <div class="triple-phones">
      <!-- Left: Spare Parts -->
      <div class="mockup-device t-phone-left">
        <div class="mockup-status-bar"><span>09:41</span><div class="mockup-camera"></div><span>5G 100%</span></div>
        <div class="mockup-screen">
          <div class="app-topbar"><span class="app-title">المستودع</span><span class="app-badge-active">جرد فوري</span></div>
          <div class="app-card"><div class="app-card-header"><span class="app-card-title">فلتر زيت أصلي</span><span class="app-card-pill pill-green">متوفر</span></div></div>
          <div class="app-card"><div class="app-card-header"><span class="app-card-title">فحمات فرامل</span><span class="app-card-pill pill-yellow">تنبيه طلب</span></div></div>
          <div class="app-card"><div class="app-card-header"><span class="app-card-title">بواجي ليزر</span><span class="app-card-pill pill-green">متوفر</span></div></div>
        </div>
        <div class="mockup-bottom-bar"><div class="home-indicator"></div></div>
      </div>

      <!-- Center: Dashboard -->
      <div class="mockup-device t-phone-center">
        <div class="mockup-status-bar"><span>09:41</span><div class="mockup-camera"></div><span>5G 100%</span></div>
        <div class="mockup-screen">
          <div class="app-topbar"><span class="app-title">لوحة التحكم</span><span class="app-badge-active">مباشر</span></div>
          <div class="app-stats-row">
            <div class="app-stat-box"><div class="app-stat-val">24</div><div class="app-stat-lbl">الطلبات</div></div>
            <div class="app-stat-box"><div class="app-stat-val">16</div><div class="app-stat-lbl">في الصيانة</div></div>
            <div class="app-stat-box"><div class="app-stat-val">100%</div><div class="app-stat-lbl">الكفاءة</div></div>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">طلب صيانة #1024</span><span class="app-card-pill pill-cyan">قيد العمل</span></div>
            <p class="app-card-desc">فحص المحرك والفرامل وضبط البرمجة</p>
          </div>
          <div class="app-card">
            <div class="app-card-header"><span class="app-card-title">فحص شامل #1023</span><span class="app-card-pill pill-green">مكتمل</span></div>
            <p class="app-card-desc">فحص 30 نقطة مع توثيق الكاميرا المباشر</p>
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

      <!-- Right: Work Orders -->
      <div class="mockup-device t-phone-right">
        <div class="mockup-status-bar"><span>09:41</span><div class="mockup-camera"></div><span>5G 100%</span></div>
        <div class="mockup-screen">
          <div class="app-topbar"><span class="app-title">أوامر الصيانة</span><span class="app-badge-active">ميداني</span></div>
          <div class="app-card"><div class="app-card-header"><span class="app-card-title">أمر عمل #1052</span><span class="app-card-pill pill-cyan">قيد التنفيذ</span></div></div>
          <div class="app-card"><div class="app-card-header"><span class="app-card-title">أمر عمل #1051</span><span class="app-card-pill pill-yellow">عاجل</span></div></div>
          <div class="app-card"><div class="app-card-header"><span class="app-card-title">أمر عمل #1050</span><span class="app-card-pill pill-green">مكتمل</span></div></div>
        </div>
        <div class="mockup-bottom-bar"><div class="home-indicator"></div></div>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

async function renderKhamsatMockups() {
  console.log("Launching Puppeteer for Khamsat mockup rendering...");
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu"],
  });

  const items = [
    { baseName: "android-cover", html: getCoverTemplate() },
    { baseName: "android-01-dashboard", html: getDashboardTemplate() },
    { baseName: "android-02-work-orders", html: getWorkOrdersTemplate() },
    { baseName: "android-03-inspections", html: getInspectionsTemplate() },
    { baseName: "android-04-inventory", html: getInventoryTemplate() },
    { baseName: "android-05-app-showcase", html: getAppShowcaseTemplate() },
  ];

  for (const item of items) {
    console.log(`Rendering ${item.baseName}...`);
    const page = await browser.newPage();
    
    // Render 1600x940 (2x Retina)
    await page.setViewport({ width: 1600, height: 940, deviceScaleFactor: 1 });
    await page.setContent(item.html, { waitUntil: "networkidle0" });
    await new Promise(r => setTimeout(r, 600));

    // Save 1600x940
    const p1600Png = path.join(outputDir, `${item.baseName}-1600x940.png`);
    const p1600Jpg = path.join(outputDir, `${item.baseName}-1600x940.jpg`);
    await page.screenshot({ path: p1600Png, type: "png" });
    await page.screenshot({ path: p1600Jpg, type: "jpeg", quality: 92 });

    await page.close();
  }

  await browser.close();
  console.log("1600x940 renders completed. Now downsampling to exact 800x470...");
}

renderKhamsatMockups().catch(console.error);
