export type ShotKind = "browser" | "phone" | "strip";

export type Shot = {
  /** What the screenshot should show. Used as alt text and as the placeholder label. */
  label: string;
  kind: ShotKind;
  /** Path under /public, for example "/shots/vylenne/storefront.webp". Leave empty to show a placeholder. */
  src?: string;
};

export type Access = "open-source" | "private" | "company";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  period?: string;
  context?: string;
  access: Access;
  status?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  links: { label: string; href: string }[];
  shots: Shot[];
  /** Optional line shown above the screenshots. */
  shotsNote?: string;
  /** Two colours used to tint the placeholder frames. */
  tint: [string, string];
};

export const featured: Project[] = [
  {
    slug: "vylenne",
    name: "Vylenne",
    tagline: "Full-stack e-commerce platform",
    period: "Jul 2026 – Present",
    access: "private",
    summary:
      "A complete e-commerce product: a Next.js storefront, a 35-screen React admin dashboard and the NestJS and PostgreSQL REST API that both of them use.",
    highlights: [
      "Built the REST API shared by the storefront and the admin app with NestJS and PostgreSQL.",
      "Built the Next.js storefront with full right-to-left support: shop, product pages, cart, checkout, orders, favourites and user profiles.",
      "Built a 35-screen admin dashboard in React and Ant Design: sales charts, order and inventory management, a rich-text page editor, a VAT report, staff roles and permissions, and screens to review AI-generated product review summaries before they are published.",
      "Improved performance and SEO with server-side rendering, optimised images, a dynamic sitemap, metadata and bundle analysis.",
      "Added Moyasar card payments at checkout with Cloudflare Turnstile bot protection, TanStack Query for server data and caching, and Zustand for client state.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand", "Ant Design", "NestJS", "PostgreSQL"],
    links: [{ label: "vylenne.com", href: "https://vylenne.com" }],
    shots: [
      { label: "Storefront home page", kind: "browser", src: "/shots/vylenne/home.webp" },
      { label: "Product page", kind: "browser", src: "/shots/vylenne/product.webp" },
      { label: "Shop with filters", kind: "browser", src: "/shots/vylenne/shop.webp" },
      { label: "Home on a phone", kind: "phone", src: "/shots/vylenne/mobile-home.webp" },
      { label: "Product page on a phone", kind: "phone", src: "/shots/vylenne/mobile-product.webp" },
      { label: "Admin dashboard", kind: "browser", src: "/shots/vylenne/admin-dashboard.webp" },
      { label: "Admin: editing a product with the rich-text editor", kind: "browser", src: "/shots/vylenne/admin-product.webp" },
      { label: "Admin: creating a buy X get Y coupon", kind: "browser", src: "/shots/vylenne/admin-coupon.webp" },
    ],
    tint: ["#1d3b33", "#d7f36b"],
  },
  {
    slug: "react-drm-for-touchbar",
    name: "react-drm-for-touchbar",
    tagline: "A React renderer for the MacBook Touch Bar on Linux",
    access: "open-source",
    summary:
      "A React renderer that draws straight to Linux DRM/KMS displays with libdrm and Cairo, and a control center that replaces the Touch Bar interface on T1 and T2 MacBooks running Linux.",
    highlights: [
      "Rendering pipeline: React → react-drm renderer → Cairo → in-memory framebuffer, sent to DRM/KMS on the real Touch Bar, or over a WebSocket to a browser canvas during development.",
      "Native layer in C++ through Node.js N-API, with multitouch input and keyboard injection.",
      "Control center with function keys, media, volume and brightness controls, CPU, memory, temperature, network and battery info, audio visualisation, a focus timer and small games.",
      "Panels that follow the focused window, with their own controls for the browser, Konsole, Dolphin, Gwenview and VS Code.",
      "Custom layers built from widgets in a config GUI, and automatic detach and re-attach across suspend and resume.",
      "Later evolved into a modular Rust architecture with reusable UI and rendering components and a browser-based preview.",
    ],
    stack: ["React", "TypeScript", "C++", "Node.js N-API", "Rust", "Dioxus", "Cairo", "Linux DRM/KMS"],
    links: [
      { label: "Source on GitHub", href: "https://github.com/dev-muhammad-adel/react-drm-for-touchbar" },
      { label: "Reddit post on r/linux_on_mac", href: "https://www.reddit.com/r/linux_on_mac/s/vqXouRcCxe" },
    ],
    shotsNote: "Real frames from the same Cairo renderer that draws the physical Touch Bar.",
    shots: [
      { label: "Home with media playing", kind: "strip", src: "/shots/react-drm-for-touchbar/home-media-playing.png" },
      { label: "Media tools expanded", kind: "strip", src: "/shots/react-drm-for-touchbar/media-tools-expanded.png" },
      { label: "System bar with live values", kind: "strip", src: "/shots/react-drm-for-touchbar/systembar.png" },
      { label: "Browser panel, following the focused window", kind: "strip", src: "/shots/react-drm-for-touchbar/browser-panel.png" },
      { label: "VS Code panel", kind: "strip", src: "/shots/react-drm-for-touchbar/vscode-panel.png" },
      { label: "App launcher", kind: "strip", src: "/shots/react-drm-for-touchbar/launcher.png" },
    ],
    tint: ["#141517", "#ff9f1c"],
  },
  {
    slug: "yalla-match",
    name: "Yalla Match",
    tagline: "Pickup games and pitch booking for football, padel, basketball and table tennis",
    status: "In development",
    access: "private",
    summary:
      "A React Native app, backed by a NestJS API with Redis, that turns \"who's playing tonight?\" into a full match: players join a group in their city or start their own, and everyone sees the pitch, the time and their share of the cost up front.",
    highlights: [
      "Three ways in: join a public group in your city, create your own group, or invite friends with a private link.",
      "Each group has a leader who accepts join requests or turns on instant join, plus a waitlist that opens when the group is full. Members can vote to remove someone.",
      "One shared match plan with the pitch, the time and an estimate of each player's share of the pitch price.",
      "A chat for every group, with the app's own sticker set.",
      "Pitch owners list their venues and prices for players in their city, and manage times, prices and photos from a dashboard.",
      "Booking and payment are in progress.",
    ],
    stack: ["React Native", "NestJS", "Redis"],
    links: [{ label: "yallamatch.party", href: "https://yallamatch.party" }],
    shots: [
      { label: "Landing page", kind: "browser", src: "/shots/yalla-match/landing-home.webp" },
      { label: "Landing page: group chat", kind: "browser", src: "/shots/yalla-match/landing-chat.webp" },
      { label: "Landing page on a phone", kind: "phone", src: "/shots/yalla-match/landing-mobile.webp" },
      { label: "Home: sports, pitches and nearby groups", kind: "phone", src: "/shots/yalla-match/app-home.webp" },
      { label: "Match: lineup, share per player, join requests and waitlist", kind: "phone", src: "/shots/yalla-match/app-match.webp" },
      { label: "Group chat with Yalla Match stickers", kind: "phone", src: "/shots/yalla-match/app-chat.webp" },
      { label: "Welcome and phone sign-in", kind: "phone", src: "/shots/yalla-match/app-login.webp" },
    ],
    tint: ["#0c4a2f", "#7be0a0"],
  },
  {
    slug: "hellocare",
    name: "HelloCare",
    tagline: "Home healthcare platform",
    access: "company",
    summary:
      "The frontend of a full web ecosystem that connects patients with doctors, nurses and medical services at home, in Arabic and English.",
    highlights: [
      "Patient website for booking home visits, urgent care and video consultations.",
      "Provider portal for doctors and nurses to manage orders, earnings and payouts.",
      "Operations admin panel covering the full order lifecycle, provider approvals, finances and reports.",
      "Real-time updates over WebSocket and map-based features.",
      "Responsive, cross-browser bilingual (RTL) interfaces on a secure REST API with role-based access control.",
    ],
    stack: ["React", "TypeScript", "WebSocket", "Maps", "REST API", "RTL / i18n"],
    links: [],
    shots: [],
    tint: ["#0f3d5c", "#7fd1ff"],
  },
  {
    slug: "slook-ai",
    name: "Slook AI",
    tagline: "AI-powered marketing platform",
    period: "2025 – Present",
    context: "At Satr",
    access: "company",
    summary: "Frontend workflows for an AI marketing platform, from client data to AI-generated content.",
    highlights: [
      "Built frontend workflows for client data management and marketing profile creation.",
      "Built interfaces for brand-tone generation and AI-powered content creation, integrated with backend APIs.",
    ],
    stack: ["React", "Next.js", "TypeScript"],
    links: [],
    shots: [
      { label: "Dashboard", kind: "browser", src: "/shots/slook-ai/dashboard.webp" },
      { label: "Brand analysis path with AI agents", kind: "browser", src: "/shots/slook-ai/brand-path.webp" },
    ],
    tint: ["#2b1f4a", "#c9b6ff"],
  },
];

export const openSource: Project[] = [
  {
    slug: "tiny-nest-core",
    name: "tiny-nest-core",
    tagline: "A small NestJS-style framework, built from scratch",
    access: "open-source",
    summary:
      "My own minimal take on how NestJS works inside, written from scratch to understand the framework I use every day, with a sample users module running on it.",
    highlights: [],
    stack: ["TypeScript", "Node.js"],
    links: [{ label: "Source on GitHub", href: "https://github.com/dev-muhammad-adel/tiny-nest-core" }],
    shots: [],
    tint: ["#3a0d14", "#ff6f59"],
  },
  {
    slug: "react-router-filebased",
    name: "react-router-filebased",
    tagline: "File-based routing for React Router v6",
    access: "open-source",
    summary:
      "A lightweight npm package that creates React Router v6 routes from your folder structure, with lazy loading built in.",
    highlights: [
      "Pages under src/pages become routes: index.tsx, [id].tsx for dynamic routes, layout.tsx, loading.tsx, 404.tsx and 500.tsx.",
      "One <FileBasedProvider /> sets it up.",
    ],
    stack: ["React", "React Router", "TypeScript", "npm"],
    links: [
      { label: "Source on GitHub", href: "https://github.com/dev-muhammad-adel/react-router-filebased" },
      { label: "npm", href: "https://www.npmjs.com/package/react-router-filebased" },
    ],
    shots: [],
    tint: ["#10302a", "#d7f36b"],
  },
];

export const more: { name: string; what: string; context: string; href?: string }[] = [
  { name: "ORB", what: "React Native recycling app connected to a plastic-waste collection device, with real-time updates over WebSocket and maps", context: "Apps Square" },
  { name: "Outlet Plus", what: "Production web application for an online pharmacy in Saudi Arabia, built with React and Next.js", context: "Apps Square", href: "https://outletplus.sa" },
  { name: "SECOP", what: "React Native app for a private community and marketplace", context: "Satr" },
  { name: "Dafea", what: "Cash-on-delivery transaction platform built with React and Next.js", context: "Satr" },
];
