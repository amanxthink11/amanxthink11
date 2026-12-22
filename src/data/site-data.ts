export const SITE_URL = "https://www.amanxthink11.com";
/** Google Analytics measurement ID (public, it appears in the page). */
export const GA_ID = "G-8W6J7SDBQ9";

/** Bump when the site's content changes; feeds the sitemap and dateModified in structured data. */
export const SITE_UPDATED = "2026-12-23";
export const SITE_CREATED = "2026-10-31";

export type SocialIconName = "github" | "linkedin" | "x" | "instagram" | "facebook" | "youtube" | "threads" | "link";

export interface Social {
  label: string;
  handle: string;
  url: string;
  icon: SocialIconName;
}

export interface FeaturedProject {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  status: string;
  proof: string;
  primaryLink: { label: string; url: string };
  /** The product's own site, when the primary link goes to a store. */
  websiteUrl?: string;
  /** Open-source products only. */
  sourceUrl?: string;
  /** Plain-language answer used on the project page, in FAQ and in llms.txt. */
  summary: string;
  operatingSystem: string;
  applicationCategory: string;
  /** Licence URL, for open-source products. */
  license?: string;
  price: string;
  /** Real screenshot of the product. Projects without one get an illustration. */
  screenshot?: { src: string; width: number; height: number; displayUrl: string };
}

export interface SideProject {
  name: string;
  kind: string;
  description: string;
  /** Live store page or site, or the product's own /work page. Only live products are listed. */
  url: string;
  /** Install band shown on Google Play. */
  installs?: string;
}

export interface Milestone {
  year: string;
  title: string;
  body: string;
  links?: { label: string; url: string }[];
}

export interface Principle {
  title: string;
  body: string;
}

export const PROFILE = {
  name: "Aman Singh",
  fullName: "Aman Kumar Singh",
  role: "Co-founder & CEO, IND Tech Mark",
  location: "Patna, Bihar, India",
  timezone: "IST (UTC+5:30)",
  email: "contact@amanxthink11.com",
  avatar: "/aman.jpg",
  interests: ["Cricket", "Chess", "Reading"],
  description:
    "Aman Singh is a founder and software engineer from Patna, Bihar. Co-founder and CEO of IND Tech Mark, maker of Reply Monk, IND BillBook and QuickQR.",
};

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "journey", label: "Journey" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "principles", label: "Principles" },
  { id: "blog", label: "Blog" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

/** Aman's own profiles; these also feed `sameAs` in structured data. */
export const SOCIALS: Social[] = [
  { label: "YouTube", handle: "@AmanxThink11", url: "https://www.youtube.com/@AmanxThink11", icon: "youtube" },
  { label: "GitHub", handle: "amanxthink11", url: "https://github.com/amanxthink11", icon: "github" },
  { label: "LinkedIn", handle: "in/amanxthink11", url: "https://www.linkedin.com/in/amanxthink11", icon: "linkedin" },
  { label: "X", handle: "@amanxthink11", url: "https://x.com/amanxthink11", icon: "x" },
  { label: "Instagram", handle: "@amanxthink11", url: "https://www.instagram.com/amanxthink11", icon: "instagram" },
  { label: "Threads", handle: "@amanxthink11", url: "https://www.threads.net/@amanxthink11", icon: "threads" },
  { label: "Facebook", handle: "amanxthink11official", url: "https://www.facebook.com/amanxthink11official", icon: "facebook" },
];

/** Links in the contact section and the footer: the profiles, then the bio page. */
export const CONTACT_LINKS: Social[] = [
  ...SOCIALS,
  { label: "Bio page", handle: "bio.amanxthink11.com", url: "https://bio.amanxthink11.com", icon: "link" },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: "reply-monk",
    name: "Reply Monk",
    tagline: "Auto-replies for WhatsApp and five more apps.",
    description:
      "Save an answer once, and the phone sends it whenever a customer asks. It works with normal WhatsApp as well as WhatsApp Business, Instagram, Telegram, Messenger and Google Messages, always from the owner's own account.",
    highlights: [
      "Unlimited keyword replies and numbered menus on the free plan, worked out on the phone itself.",
      "Optional AI replies that answer from the owner's own notes, plus appointment booking through Google Calendar.",
      "Controls for hours, contacts and stop words, with a reply log that stays on the phone for 30 days.",
    ],
    stack: ["Kotlin", "Android"],
    status: "Live · Google Play",
    proof: "100+ installs · Android 8.0+",
    summary:
      "Reply Monk is an Android app that replies to customers automatically on WhatsApp, WhatsApp Business, Instagram, Telegram, Messenger and Google Messages. It was made by Aman Singh. Keyword replies and menus are free and run on the phone; AI replies are optional.",
    operatingSystem: "Android 8.0+",
    applicationCategory: "BusinessApplication",
    price: "Free plan; Pro is ₹699 a year in India",
    primaryLink: { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.replymonk" },
    websiteUrl: "https://replymonk.in",
    screenshot: { src: "/work/reply-monk.png", width: 2560, height: 1600, displayUrl: "replymonk.in" },
  },
  {
    slug: "ind-billbook",
    name: "IND BillBook",
    tagline: "Invoices, stock and customer dues on your phone.",
    description:
      "A billing app for shops, traders and freelancers who bill from the counter. It makes PDF invoices, tracks who owes what and shows daily sales, with no sign-up and no internet needed.",
    highlights: [
      "GST, VAT or sales tax worked out per item, with A4 PDFs and 58/80 mm receipt layouts.",
      "Customer accounts with part payments, statements and reminders shared on WhatsApp.",
      "Data stays on the phone: no account, and backups go only where the owner puts them.",
    ],
    stack: ["Flutter", "Dart"],
    status: "Live · Google Play",
    proof: "1K+ installs · Works offline",
    summary:
      "IND BillBook is an offline billing app for Android from IND Tech Mark, the company Aman Singh co-founded. Shops, traders and freelancers use it to make GST or VAT invoices, track stock and customer dues, and share PDF bills, without an account or an internet connection.",
    operatingSystem: "Android",
    applicationCategory: "FinanceApplication",
    price: "Free plan; Pro is ₹299 a year in India",
    primaryLink: { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.indtechmark.billbook" },
    websiteUrl: "https://indbillbook.inddev.in",
    screenshot: { src: "/work/ind-billbook.png", width: 2560, height: 1600, displayUrl: "indbillbook.inddev.in" },
  },
  {
    slug: "quickqr",
    name: "QuickQR",
    tagline: "Open-source QR infrastructure for Indian businesses.",
    description:
      "Twelve QR generators — UPI payments, WhatsApp chat, Google reviews, menus, Wi-Fi, vCards and more — with styling, printable stand frames and a readability check before every download. Self-hostable, with dynamic links and analytics for teams that need them.",
    highlights: [
      "Static codes are generated in the browser, so payment and contact details never leave the device.",
      "Dynamic short links can be re-pointed without reprinting, with scan analytics that never store raw IPs.",
      "Multi-tenant organisations, Argon2id password hashing and a rate-limited developer API.",
    ],
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS"],
    status: "Live",
    proof: "MIT · 305 tests · CI",
    summary:
      "QuickQR is an open-source QR code platform for Indian businesses, built by Aman Singh. It has twelve generators, including UPI payment, WhatsApp, Google review, menu, Wi-Fi and vCard codes, and creates static codes in the browser so payment details never leave the device.",
    operatingSystem: "Web browser",
    applicationCategory: "BusinessApplication",
    license: "https://opensource.org/licenses/MIT",
    price: "Free and open source (MIT)",
    primaryLink: { label: "Visit QuickQR", url: "https://quickqr.amanxthink11.com" },
    sourceUrl: "https://github.com/amanxthink11/quickqr",
    screenshot: { src: "/work/quickqr.png", width: 2560, height: 1600, displayUrl: "quickqr.amanxthink11.com" },
  },
  {
    slug: "billzo",
    name: "Billzo",
    tagline: "Offline-first billing and accounting for small businesses.",
    description:
      "Desktop billing that keeps working when the internet doesn't. GST invoices, purchases, expenses, inventory and a double-entry ledger with Trial Balance, P&L and Balance Sheet built in.",
    highlights: [
      "GST tax invoices with UPI QR codes, printed on A4 or 58/80 mm thermal paper.",
      "Recurring invoices, receivable/payable aging and stock valuation — all computed locally.",
      "Money is stored as integer paise, and every backup is integrity-checked before restore.",
    ],
    stack: ["Flutter", "Dart", "SQLite", "Riverpod"],
    status: "v1.0.1 · Windows",
    proof: "MIT · 315 tests · 0 analyzer issues",
    summary:
      "Billzo is a free, open-source billing and accounting app for small businesses in India, built by Aman Singh. It works fully offline on Windows and covers GST invoices with UPI QR codes, purchases, expenses, inventory and a double-entry ledger with Trial Balance, P&L and Balance Sheet.",
    operatingSystem: "Windows",
    applicationCategory: "FinanceApplication",
    license: "https://opensource.org/licenses/MIT",
    price: "Free and open source (MIT)",
    primaryLink: { label: "Download for Windows", url: "https://github.com/amanxthink11/billzo/releases" },
    sourceUrl: "https://github.com/amanxthink11/billzo",
  },
];

// The home page's Work section. QuickQR and Billzo have small cards under "Also live" and keep their own /work pages.
export const HOME_PROJECTS = FEATURED_PROJECTS.filter((p) => ["reply-monk", "ind-billbook"].includes(p.slug));

// Live products only: check the link before adding one. Install bands read from Google Play on 23 December 2026.
export const SIDE_PROJECTS: SideProject[] = [
  {
    name: "QuickQR",
    kind: "Web app · Open source",
    description: "QR codes for UPI payments, WhatsApp chats, Google reviews and menus, ready to print.",
    url: "https://quickqr.amanxthink11.com",
  },
  {
    name: "Billzo",
    kind: "Windows · Open source",
    description: "Offline billing and accounting for small businesses, with GST invoices.",
    url: "/work/billzo",
  },
  {
    name: "Publicity Poster",
    kind: "Android & web",
    description: "Ready-made posters for festivals, businesses and campaigns, branded in a few taps.",
    url: "https://play.google.com/store/apps/details?id=com.publicity.poster",
    installs: "10K+",
  },
  {
    name: "ChatGrow",
    kind: "Web app",
    description: "A WhatsApp CRM for teams: shared inbox, broadcasts, automation and a sales pipeline.",
    url: "https://chatgrow.in",
  },
  {
    name: "WALink",
    kind: "Web app",
    description: "WhatsApp links, short URLs, QR codes and forms that show which poster brought the enquiry.",
    url: "https://walink.in",
  },
  {
    name: "PrintMonk",
    kind: "Windows & web · Open source",
    description: "One QR code at a print shop's counter: customers upload, the shop presses print, the file is deleted.",
    url: "https://qr-print-omega.vercel.app",
  },
  {
    name: "Aamantran",
    kind: "Invitation studio",
    description: "Wedding and celebration invitations as websites with RSVP, videos and printable cards.",
    url: "https://aamantran.cc",
  },
  {
    name: "Utsav Poster",
    kind: "Client build · Android & web",
    description: "A festival poster maker, designed and developed by IND Tech Mark.",
    url: "https://play.google.com/store/apps/details?id=com.ind.utsav",
    installs: "10K+",
  },
  {
    name: "Track Ledger",
    kind: "Android app",
    description: "A digital ledger and cashbook for credit, debit and customer balances.",
    url: "https://play.google.com/store/apps/details?id=com.track.ledger",
    installs: "1K+",
  },
  {
    name: "StumpTalk",
    kind: "Android & iOS",
    description: "Live cricket scores with ball-by-ball updates, match details and stats.",
    url: "https://play.google.com/store/apps/details?id=com.stumptalk",
    installs: "100+",
  },
  {
    name: "Forest Bubble Pop",
    kind: "Android game",
    description: "A free bubble shooter puzzle game.",
    url: "https://play.google.com/store/apps/details?id=com.indtechmark.forestbubblepop",
    installs: "100+",
  },
  {
    name: "MDR Calculator",
    kind: "Android app",
    description: "Shows small merchants exactly what card and digital payment fees cost them on each transaction.",
    url: "https://play.google.com/store/apps/details?id=com.indtechmark.mdrcalculator",
    installs: "50+",
  },
  {
    name: "Knight Clock",
    kind: "Android app",
    description: "A chess clock with tournament presets, increments and delays that works offline.",
    url: "https://play.google.com/store/apps/details?id=com.indtechmark.knightclock",
  },
  {
    name: "IND Analytics",
    kind: "Web app",
    description: "Privacy-focused website analytics, without cookies.",
    url: "https://indanalytics.in",
  },
];

export const MILESTONES: Milestone[] = [
  {
    year: "2020",
    title: "Think11 — the first bet",
    body:
      "My first company: a fantasy sports platform for cricket and football. Match days taught me what real load looks like — everyone arrives in the minutes before the toss, and payments, databases and support all get tested at once. Think11 is no longer an active platform, but most of what I know about shipping under pressure started there.",
    links: [
      { label: "2021 founder interview", url: "https://www.businesstalkz.com/2021/09/interview-with-aman-kumar-singh-ceo.html" },
      { label: "Think11 on LinkedIn", url: "https://www.linkedin.com/company/think11app" },
    ],
  },
  {
    year: "2021",
    title: "Building again",
    body:
      "After Think11 I wanted a company that could ship more than one product. We started taking on web, mobile and automation work for clients, and built our own Android utilities alongside it.",
  },
  {
    year: "2023",
    title: "IND Tech Mark, incorporated",
    body:
      "IND Tech Mark Private Limited was incorporated in Patna on 28 November 2023. Staying in Bihar is deliberate: good software doesn't need a Bengaluru address.",
    links: [
      { label: "indtechmark.com", url: "https://indtechmark.com" },
      { label: "IND Tech Mark on LinkedIn", url: "https://www.linkedin.com/company/indtechmark" },
    ],
  },
  {
    year: "2026",
    title: "Products for real shops",
    body:
      "QuickQR, Billzo and PrintMonk are open source. Reply Monk and IND BillBook are on Google Play. All five are for the shops, cafes and clinics around me: QR codes, printing, billing and customer replies.",
    links: [{ label: "github.com/amanxthink11", url: "https://github.com/amanxthink11" }],
  },
];

export const PRINCIPLES: Principle[] = [
  { title: "Build with purpose", body: "Start from a problem someone has today, not from a tool you want to try." },
  { title: "Learn by building", body: "You only understand a system after you've had to fix it in production." },
  { title: "Think long term", body: "Shortcuts in schemas, hiring and client work compound into fragile businesses." },
  { title: "Keep things simple", body: "The best software has the fewest moving parts that still do the whole job." },
  { title: "Ship something real", body: "An imperfect tool in users' hands beats a perfect plan in your head." },
];

export const NOW = [
  { label: "Reply Monk", detail: "AI replies, menus and appointment booking for busy shop owners." },
  { label: "IND BillBook", detail: "Offline invoices, stock and customer dues on Android." },
  { label: "QuickQR", detail: "Dynamic codes, scan analytics and the developer API." },
  { label: "IND Tech Mark", detail: "Web, mobile, AI and automation projects for clients." },
];

export type Neon = "red" | "lamp" | "green" | "cyan" | "yellow" | "pink";

/** Automated tests in QuickQR (305) and Billzo (315). */
export const TEST_COUNT = 620;

// Scoreboard counters. `from` is where the count-up starts (a year shouldn't count up from 0).
export const STATS: { value: number; from?: number; label: string; color: Neon }[] = [
  { value: 2020, from: 2000, label: "First company founded", color: "red" },
  { value: 3, label: "Open-source products", color: "lamp" },
  { value: TEST_COUNT, label: "Tests in QuickQR & Billzo", color: "green" },
  // Every Google Play app listed on this page except Utsav Poster, which is a client build.
  { value: 8, label: "Own Android apps on Google Play", color: "cyan" },
];

// Words on the caution-tape marquee under the hero.
export const TAPE_WORDS = ["Reply Monk", "IND BillBook", "QuickQR", "Billzo", "PrintMonk", "Offline-first", "UPI & GST", "Open source", "Flutter", "Next.js"];

export const TOOLKIT = ["TypeScript", "Next.js", "React", "Flutter", "Dart", "Kotlin", "PostgreSQL", "SQLite", "Prisma"];

// Draggable stickers on the skills board: the toolkit, what it's used for, and life off the keyboard.
export const SKILL_STICKERS = [
  ...TOOLKIT,
  "Tailwind CSS",
  "Git",
  "SaaS platforms",
  "Offline-first apps",
  "UPI & GST tooling",
  "Developer APIs",
  "AI-assisted workflows",
  "Open source",
  "Cricket",
  "Chess",
];

const summaryOf = (slug: string) => FEATURED_PROJECTS.find((p) => p.slug === slug)!.summary;

// Answer-first questions: shown on the page and mirrored in FAQPage structured data and llms.txt.
export const FAQ: { q: string; a: string }[] = [
  {
    q: "Who is Aman Singh?",
    a: "Aman Singh (Aman Kumar Singh, @amanxthink11) is a founder and software engineer from Patna, Bihar, India. He started the fantasy sports platform Think11 in 2020 and is co-founder and CEO of IND Tech Mark Private Limited, a software company incorporated in Patna on 28 November 2023.",
  },
  {
    q: "What is QuickQR?",
    a: summaryOf("quickqr") + " It is MIT-licensed and live at quickqr.amanxthink11.com.",
  },
  {
    q: "What is Reply Monk?",
    a: summaryOf("reply-monk") + " It is live on Google Play, with more at replymonk.in.",
  },
  {
    q: "What is IND BillBook?",
    a: summaryOf("ind-billbook") + " It is live on Google Play.",
  },
  {
    q: "What is Billzo?",
    a: summaryOf("billzo") + " Version 1.0.1 is available for Windows under the MIT licence.",
  },
  {
    q: "What does IND Tech Mark do?",
    a: "IND Tech Mark is a software company in Patna, Bihar, co-founded by Aman Singh, who is its CEO. It builds web, mobile, AI and automation software for clients, alongside its own apps such as IND BillBook, Reply Monk and Publicity Poster.",
  },
  {
    q: "Which technologies does Aman Singh work with?",
    a: `Mostly TypeScript, Next.js and React for the web, Flutter, Dart and Kotlin for Android and desktop, and PostgreSQL, SQLite and Prisma for data. QuickQR and Billzo together have ${TEST_COUNT} automated tests.`,
  },
  {
    q: "How can I hire Aman Singh or IND Tech Mark?",
    a: "Email contact@amanxthink11.com with a short description of the project, or message Aman on LinkedIn at linkedin.com/in/amanxthink11. IND Tech Mark takes on web, mobile and automation work for businesses.",
  },
];

// From the sign-off of Aman's GitHub profile README.
export const MOTTO = "Build with purpose. Keep it useful. Ship it.";

export const CLOSING_LINE ="The destination keeps changing. The desire to build doesn't.";
