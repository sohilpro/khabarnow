export const tagsSeed = [
  { slug: "ai", title: "هوش مصنوعی" },
  { slug: "market", title: "بازار" },
  { slug: "football", title: "فوتبال" },
  { slug: "wrestling", title: "کشتی" },
  { slug: "athletics", title: "دو و میدانی" },
  { slug: "startup", title: "استارتاپ" },
  { slug: "cinema", title: "سینما و نمایش" },
  { slug: "music", title: "موسیقی" },
  { slug: "nutrition", title: "تغذیه" },
  { slug: "wellness", title: "سلامت عمومی" },
  { slug: "climate", title: "محیط‌زیست" },
  { slug: "education", title: "آموزش" },
  { slug: "energy", title: "انرژی" },
  { slug: "governance", title: "حکمرانی" },
  { slug: "transport", title: "حمل‌ونقل" },
  { slug: "security", title: "امنیت" },
  { slug: "space", title: "فضا" },
];

export const authorsSeed = [
  { slug: "maryam-rezaei", name: "مریم رضایی", bio: "خبرنگار حوزه اقتصادی و سیاسی" },
  { slug: "amir-hosseini", name: "امیر حسینی", bio: "دبیر بخش فناوری و استارتاپ" },
  { slug: "negar-ahmadi", name: "نگار احمدی", bio: "گزارشگر فرهنگ، هنر و سلامت" },
  { slug: "kian-mohammadi", name: "کیان محمدی", bio: "خبرنگار ورزشی و بین‌الملل" },
];

export const categoryMeta: Record<string, { hue: number; description: string }> = {
  politics: { hue: 255, description: "تازه‌ترین اخبار سیاست داخلی و حکمرانی" },
  economy: { hue: 150, description: "بازار، بانک، صنعت و کسب‌وکار" },
  sports: { hue: 20, description: "اخبار ورزشی و نتایج مسابقات" },
  tech: { hue: 200, description: "فناوری، هوش مصنوعی و استارتاپ" },
  culture: { hue: 320, description: "سینما، موسیقی، کتاب و هنر" },
  health: { hue: 170, description: "سلامت، تغذیه و پیشگیری" },
  world: { hue: 40, description: "رویدادهای مهم جهان" },
};

type Seed = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  tags: string[];
};

export const articlesSeed: Seed[] = [
  // سیاسی
  { slug: "city-transport-plan", category: "politics", title: "طرح جدید توسعه حمل‌ونقل عمومی در دستور کار شورای شهر", excerpt: "اعضای شورا در نشست امروز جزئیات طرح توسعه خطوط اتوبوس و مترو را بررسی کردند.", tags: ["transport", "governance"] },
  { slug: "parliament-budget-review", category: "politics", title: "بررسی کلیات لایحه بودجه در کمیسیون تلفیق", excerpt: "نمایندگان درباره اولویت‌های هزینه‌ای و منابع درآمدی سال آینده گفت‌وگو کردند.", tags: ["governance", "market"] },
  { slug: "local-election-turnout", category: "politics", title: "گزارش مشارکت در انتخابات میان‌دوره‌ای شوراهای محلی", excerpt: "مسئولان اجرایی از روند برگزاری انتخابات و استقبال شهروندان خبر دادند.", tags: ["governance", "education"] },
  { slug: "water-management-meeting", category: "politics", title: "نشست ملی مدیریت منابع آب با حضور کارشناسان", excerpt: "کارشناسان بر لزوم اصلاح الگوی مصرف و نوسازی شبکه‌های توزیع تأکید کردند.", tags: ["climate", "governance"] },
  { slug: "digital-government-services", category: "politics", title: "گسترش خدمات دولت الکترونیک در ادارات استان‌ها", excerpt: "با راه‌اندازی درگاه یکپارچه، بخش بزرگی از خدمات اداری بدون مراجعه حضوری ارائه می‌شود.", tags: ["governance", "startup"] },
  // اقتصادی
  { slug: "inflation-monthly-decline", category: "economy", title: "نرخ تورم ماهانه کاهش یافت", excerpt: "آخرین گزارش مراکز آماری از افت نرخ تورم در گروه‌های مصرفی اصلی حکایت دارد.", tags: ["market", "governance"] },
  { slug: "stock-market-weekly", category: "economy", title: "بازار سهام هفته را با رشد شاخص کل به پایان رساند", excerpt: "حجم معاملات در پایان هفته نسبت به هفته گذشته افزایش داشت.", tags: ["market", "startup"] },
  { slug: "small-business-loans", category: "economy", title: "تسهیلات جدید برای کسب‌وکارهای کوچک و خانگی", excerpt: "شرایط دریافت وام و مراحل ثبت‌نام در طرح حمایتی تشریح شد.", tags: ["startup", "market"] },
  { slug: "export-growth-report", category: "economy", title: "رشد صادرات غیرنفتی در شش ماه گذشته", excerpt: "گزارش گمرک از افزایش صادرات کالاهای صنعتی و کشاورزی خبر می‌دهد.", tags: ["market", "energy"] },
  { slug: "housing-market-outlook", category: "economy", title: "چشم‌انداز بازار مسکن؛ کارشناسان چه می‌گویند؟", excerpt: "تحلیلگران از عوامل مؤثر بر قیمت و تقاضا در ماه‌های پیش‌رو سخن گفتند.", tags: ["market", "governance"] },
  // ورزشی
  { slug: "national-team-qualify", category: "sports", title: "تیم ملی با پیروزی قاطع به مرحله بعد صعود کرد", excerpt: "شاگردان سرمربی در دیداری پرگل حریف خود را شکست دادند و جواز صعود گرفتند.", tags: ["football"] },
  { slug: "league-derby-preview", category: "sports", title: "پیش‌نمایش دربی؛ ترکیب احتمالی دو تیم", excerpt: "دو تیم پرطرفدار لیگ در هفته آینده برابر هم قرار می‌گیرند و حساسیت بازی بالاست.", tags: ["football"] },
  { slug: "wrestling-team-camp", category: "sports", title: "اردوی تدارکاتی تیم ملی کشتی آغاز شد", excerpt: "ملی‌پوشان برای حضور در مسابقات پیش‌رو تمرینات خود را شروع کردند.", tags: ["wrestling"] },
  { slug: "marathon-city-run", category: "sports", title: "همایش دوی همگانی با حضور هزاران شهروند برگزار شد", excerpt: "شرکت‌کنندگان در مسیری چندکیلومتری از میان خیابان‌های اصلی شهر دویدند.", tags: ["athletics", "nutrition"] },
  { slug: "youth-sports-academy", category: "sports", title: "افتتاح آکادمی ورزشی نوجوانان با امکانات نوین", excerpt: "در این مجموعه رشته‌های مختلف زیر نظر مربیان مجرب آموزش داده می‌شود.", tags: ["education", "athletics"] },
  // فناوری
  { slug: "ai-chip-breakthrough", category: "tech", title: "رونمایی از نسل تازه تراشه‌های پردازش هوش مصنوعی", excerpt: "تراشه جدید با مصرف انرژی کمتر، سرعت پردازش مدل‌های بزرگ را افزایش می‌دهد.", tags: ["ai"] },
  { slug: "open-source-persian-llm", category: "tech", title: "مدل زبانی متن‌باز فارسی با دقت بهتر منتشر شد", excerpt: "توسعه‌دهندگان از انتشار نسخه تازه مدل برای پردازش زبان فارسی خبر دادند.", tags: ["ai", "startup"] },
  { slug: "startup-ecosystem-report", category: "tech", title: "گزارش وضعیت اکوسیستم استارتاپی؛ سرمایه‌گذاری‌ها رشد کرد", excerpt: "تعداد استارتاپ‌های فعال و حجم سرمایه جذب‌شده نسبت به سال قبل افزایش یافته است.", tags: ["startup", "market"] },
  { slug: "account-security-tips", category: "tech", title: "توصیه‌های امنیتی برای حفاظت از حساب‌های کاربری", excerpt: "کارشناسان با چند اقدام ساده، امنیت حساب‌های آنلاین را چند برابر می‌دانند.", tags: ["security"] },
  { slug: "smart-grid-pilot", category: "tech", title: "طرح آزمایشی شبکه برق هوشمند در یک شهر اجرا می‌شود", excerpt: "در این پایلوت، مصرف برق خانگی به‌صورت لحظه‌ای پایش و مدیریت خواهد شد.", tags: ["energy", "ai"] },
  // فرهنگ و هنر
  { slug: "film-festival-winners", category: "culture", title: "جشنواره فیلم با معرفی برگزیدگان به کار خود پایان داد", excerpt: "در مراسم اختتامیه، برگزیدگان بخش‌های مختلف معرفی و تقدیر شدند.", tags: ["cinema"] },
  { slug: "book-fair-visitors", category: "culture", title: "نمایشگاه کتاب میزبان صدها هزار بازدیدکننده بود", excerpt: "ناشران از استقبال خوب مخاطبان و افزایش فروش کتاب‌های کودک و نوجوان گفتند.", tags: ["education"] },
  { slug: "traditional-music-concert", category: "culture", title: "کنسرت موسیقی سنتی با استقبال علاقه‌مندان برگزار شد", excerpt: "اجرای گروه در تالار اصلی با حضور جمع کثیری از دوستداران موسیقی همراه بود.", tags: ["music"] },
  { slug: "museum-night-event", category: "culture", title: "شب موزه‌ها؛ بازدید رایگان از گنجینه‌های تاریخی", excerpt: "موزه‌های شهر امشب تا دیروقت به روی بازدیدکنندگان باز است.", tags: ["education"] },
  { slug: "theater-season-opening", category: "culture", title: "فصل تازه تئاتر با چند نمایش جدید آغاز می‌شود", excerpt: "گروه‌های نمایشی برنامه اجراهای پاییزی خود را اعلام کردند.", tags: ["cinema"] },
  // سلامت
  { slug: "winter-health-guidelines", category: "health", title: "توصیه‌های تازه وزارت بهداشت برای فصل سرما", excerpt: "رعایت چند نکته ساده می‌تواند خطر ابتلا به بیماری‌های فصلی را کاهش دهد.", tags: ["wellness"] },
  { slug: "healthy-breakfast-habits", category: "health", title: "عادت‌های صبحانه سالم از نگاه متخصصان تغذیه", excerpt: "یک صبحانه متعادل، انرژی و تمرکز روزانه را بهبود می‌دهد.", tags: ["nutrition"] },
  { slug: "sleep-quality-study", category: "health", title: "پژوهش جدید درباره اهمیت خواب کافی در بهره‌وری روزانه", excerpt: "بررسی‌ها نشان می‌دهد کیفیت خواب بر تمرکز و خلق‌وخو اثر مستقیم دارد.", tags: ["wellness"] },
  { slug: "school-health-screening", category: "health", title: "غربالگری سلامت دانش‌آموزان در مدارس آغاز شد", excerpt: "در این طرح بینایی، شنوایی و وضعیت رشد دانش‌آموزان بررسی می‌شود.", tags: ["education", "wellness"] },
  { slug: "digital-health-apps", category: "health", title: "اپلیکیشن‌های سلامت؛ فرصت‌ها و ملاحظات", excerpt: "کارشناسان درباره استفاده درست از ابزارهای دیجیتال پایش سلامت توصیه کردند.", tags: ["ai", "wellness"] },
  // جهان
  { slug: "climate-summit-outcomes", category: "world", title: "نتایج نشست جهانی اقلیم؛ تعهدهای تازه کشورها", excerpt: "نمایندگان کشورها درباره کاهش انتشار گازهای گلخانه‌ای به توافق‌های جدیدی رسیدند.", tags: ["climate"] },
  { slug: "global-energy-prices", category: "world", title: "روند قیمت جهانی انرژی در هفته‌ای که گذشت", excerpt: "بازارهای جهانی انرژی هفته را با نوسان محدود پشت سر گذاشتند.", tags: ["energy", "market"] },
  { slug: "space-mission-launch", category: "world", title: "پرتاب موفق ماموریت علمی جدید به مدار زمین", excerpt: "این ماموریت برای پایش تغییرات جوی و مطالعه اقلیم طراحی شده است.", tags: ["space", "climate"] },
  { slug: "continental-football-draw", category: "world", title: "قرعه‌کشی مسابقات قاره‌ای فوتبال انجام شد", excerpt: "گروه‌بندی تیم‌ها مشخص شد و برنامه دیدارها اعلام می‌شود.", tags: ["football"] },
  { slug: "global-education-index", category: "world", title: "گزارش جدید سازمان‌های بین‌المللی از شاخص‌های آموزش", excerpt: "گزارش تازه تصویری از وضعیت دسترسی به آموزش در کشورهای مختلف ارائه می‌دهد.", tags: ["education", "governance"] },
];

const paragraphs = [
  (c: string) => `به گزارش خبرنگار بخش ${c}، این موضوع طی روزهای اخیر مورد توجه کارشناسان و افکار عمومی قرار گرفته و پیگیری‌ها درباره آن ادامه دارد.`,
  () => `مسئولان مربوطه اعلام کرده‌اند که جزئیات بیشتر در روزهای آینده و پس از نهایی شدن بررسی‌ها منتشر خواهد شد.`,
  () => `بر اساس اطلاعات منتشرشده، روند کار در مقایسه با دوره مشابه سال گذشته تغییرات قابل‌توجهی داشته است.`,
  (c: string) => `کارشناسان حوزه ${c} معتقدند تداوم این روند به برنامه‌ریزی دقیق و همکاری نهادهای مختلف بستگی دارد.`,
  () => `برخی تحلیلگران نیز هشدار می‌دهند که باید اثرات کوتاه‌مدت و بلندمدت این تحولات را با هم سنجید.`,
  () => `در همین حال، شهروندان و فعالان این حوزه امیدوارند نتایج ملموس این تصمیم‌ها در آینده‌ای نزدیک دیده شود.`,
  () => `گفتنی است گزارش‌های تکمیلی درباره این خبر در همین صفحه به‌روزرسانی خواهد شد.`,
  () => `نظرسنجی‌های اولیه نشان می‌دهد بخش قابل‌توجهی از مخاطبان این تحولات را مثبت ارزیابی کرده‌اند.`,
];

export function buildContent(
  index: number,
  excerpt: string,
  categoryTitle: string,
): string {
  const pick = (k: number) => paragraphs[(index + k) % paragraphs.length](categoryTitle);
  return [
    `<p>${excerpt}</p>`,
    `<p>${pick(0)}</p>`,
    `<h2>جزئیات خبر</h2>`,
    `<p>${pick(1)}</p>`,
    `<p>${pick(2)}</p>`,
    `<h2>دیدگاه کارشناسان</h2>`,
    `<p>${pick(3)}</p>`,
    `<blockquote>${pick(4)}</blockquote>`,
    `<p>${pick(5)}</p>`,
    `<p>${pick(6)}</p>`,
  ].join("\n");
}