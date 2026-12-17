// Everything that changes when the CV changes lives here.

export const siteUrl = "https://richardtandean.my.id";

/** Change this whenever the content changes. Search engines read it too. */
export const updatedOn = "2026-12-17";

export const lastUpdated = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(updatedOn));

export const profile = {
  name: "Richard Tandean",
  jobTitle: "AI Automation Engineer",
  /** For search results and link previews. Keep it under 155 characters. */
  summary:
    "AI automation engineer and full-stack developer in Tangerang, Indonesia. I build AI video pipelines, chatbots and the software around them.",
  headline: "I build AI automation and the software around it.",
  intro:
    "I’m an AI automation engineer and full-stack developer in Tangerang, Indonesia. Over the past two years I’ve shipped production systems for media, retail, HR and government teams.",
  email: "richard123tandean@gmail.com",
  cv: "/file/CV_Richard%20Tandean.pdf",
};

const github = { label: "GitHub", href: "https://github.com/RichardTandean" };
const linkedin = { label: "LinkedIn", href: "https://linkedin.com/in/richardtandean" };

/** Shown next to the CV on the first screen. */
export const heroLinks = [github, linkedin];

export const links = [
  { label: "WhatsApp", href: "https://wa.me/6282372736367" },
  linkedin,
  github,
  { label: "Instagram", href: "https://instagram.com/richardtandean_" },
];

/** Public profiles that belong to the same person. */
export const sameAs = links.filter((link) => link.label !== "WhatsApp").map((link) => link.href);

export type Project = {
  title: string;
  result: string;
  /** Shown while the row is closed, so it has to say who it was for and what I did. */
  role: string;
  description: string;
  challenge: string;
  facts: string[];
  stack: string;
  images?: { src: string; alt: string }[];
  link?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    title: "AI video pipeline",
    result: "Over 4,000 YouTube Shorts for 10 channels, at about $0.20 a video.",
    role: "AI & Full-Stack Developer at Lejel Home Shopping",
    description:
      "A rendering engine composites the scenes, syncs narration with word-level subtitles and renders each video. A job queue works through 40 to 70 of them a day, with a monitoring dashboard that sends alerts.",
    challenge:
      "The hard part was failure. Each render depends on several AI services, so a failed job can pick up where it stopped: it keeps the narration, transcript and scenes that are already done and only makes what’s missing.",
    facts: [
      "About 5 million views",
      "92% success rate",
      "8 to 15 minutes a video, fully automated, instead of 20 to 30 minutes of manual editing",
      "Matches the output of three full-time editors",
    ],
    stack: "n8n, Crawl4AI, DeepSeek, ElevenLabs, Whisper, NestJS, FFmpeg, BullMQ, Redis",
  },
  {
    title: "AI content platform",
    result: "Turns one product photo into images, videos and captions, then publishes them.",
    role: "Freelance engineer for an affiliate marketer",
    description:
      "Content is created from a Telegram bot or a web dashboard, then published or scheduled to TikTok and Facebook.",
    challenge:
      "The hard part was cost. Every generation is paid for, so if the server restarts halfway, the workers pick up the same task instead of buying a new one.",
    facts: [],
    stack: "TypeScript, Fastify, Next.js, PostgreSQL, pg-boss, Cloudflare R2, Docker",
    link: {
      label: "Read the code on GitHub",
      href: "https://github.com/RichardTandean/AI-Affiliate-Platform",
    },
  },
  {
    title: "Government chatbot",
    result: "Cut reply times on WhatsApp and Instagram from hours to seconds.",
    role: "Freelance AI automation engineer for UPT JPD Kota Yogyakarta",
    description:
      "An AI assistant that answers public questions for the city’s education guarantee office.",
    challenge:
      "The hard part was knowing when to step aside. People can ask for a staff member, and that handoff expires after 10 minutes so no conversation is left hanging. Rate limits stop spam, and group chats and broadcasts are ignored.",
    facts: [],
    stack: "n8n, DeepSeek, WAHA, Redis, PostgreSQL",
    link: {
      label: "See the office on Instagram",
      href: "https://www.instagram.com/uptjpdjogja/",
    },
  },
  {
    title: "Point of sale app",
    result: "One system for four franchise outlets that keeps working offline.",
    role: "Full-Stack Developer at PT Maro Anugrah Jaya, for Bowbo Dimsum",
    description:
      "Cashiers take orders in the app, and the owner follows every outlet from one dashboard.",
    challenge:
      "The hard part was the connection. Sales can’t stop when the internet does, so transactions are saved on the device and sync on their own once it returns.",
    facts: ["More than 30 transactions a day"],
    stack: "Expo React Native, Express, Docker, Proxmox, Cloudflare Tunnel",
  },
  {
    title: "MySalak",
    result: "Field sensors and pest prediction for salak farmers in Sleman.",
    role: "Full-Stack & IoT Developer with IEEE EPICS and Universitas Gadjah Mada",
    description:
      "Sensors track temperature, humidity, light and rainfall, and machine learning predicts fruit fly outbreaks. I helped build the devices, installed them on site and worked on the web app, including its notifications.",
    challenge:
      "The hard part was the location. Connectivity is limited on the plantations, so the sensors send their readings over LoRa radio.",
    facts: ["7 sensors across 3 plantation locations"],
    stack: "React, Node.js, MySQL, Firebase, ESP32, LoRa",
    images: [
      {
        src: "/images/mysalak-field.webp",
        alt: "Three people beside an installed sensor at a salak plantation",
      },
      {
        src: "/images/mysalak-build.webp",
        alt: "Two team members wiring and programming a sensor at a desk",
      },
    ],
    link: { label: "Visit mysalak.com", href: "https://mysalak.com" },
  },
];

export const studio = {
  title: "Superfreak Studio",
  lead: "I also founded a lighting brand.",
  description:
    "Superfreak Studio makes 3D-printed lamps to order in Tangerang. I run it part-time, from quotes and bulk orders to the custom storefront I’m building with Next.js, NestJS and Supabase.",
  image: {
    src: "/images/lamp-640.webp",
    unlit: "/images/lamp-off.webp",
    alt: "A ridged 3D-printed pendant lamp glowing orange from inside",
  },
};

export const experience = [
  {
    period: "Nov 2025 – Nov 2026",
    role: "AI Automation Engineer",
    company: "Freelance",
    summary:
      "The Yogyakarta chatbot and the AI content platform, delivered with a full code handover.",
  },
  {
    period: "Jul 2025 – May 2026",
    role: "AI & Full-Stack Developer",
    company: "Lejel Home Shopping",
    summary:
      "The video pipeline, and a remote-work platform shipped in two weeks for 11 people in Korea and Indonesia.",
  },
  {
    period: "May 2025 – Present",
    role: "Founder, part-time",
    company: "Superfreak Studio",
    summary: "A made-to-order lighting brand, including bulk orders from three businesses.",
  },
  {
    period: "Dec 2024 – May 2025",
    role: "Full-Stack Developer",
    company: "PT Maro Anugrah Jaya",
    summary:
      "The point of sale, and MIRA, a CRM delivered in three months that replaced Google Sheets for more than 10 users.",
  },
  {
    period: "May 2024 – Oct 2024",
    role: "Frontend Developer Intern",
    company: "Agile Technica",
    summary:
      "The multiple-timesheet feature for TemanHR, an HR app with over 200 users, and the partner-farming module for BirdTec.",
  },
];

export const about = {
  education:
    "I studied Computer Engineering at Universitas Multimedia Nusantara, graduating in 2025 with a GPA of 3.54. On the Student Executive Board I supervised five student units.",
  languages: "I speak Indonesian natively and English at an upper-intermediate level.",
  skills: [
    { name: "AI and automation", items: "LLM integration, RAG, prompt engineering, n8n, Claude, ChatGPT, DeepSeek, OpenRouter, Crawl4AI, Whisper, ElevenLabs" },
    { name: "Web and mobile", items: "TypeScript, React, Next.js, React Native, Expo" },
    { name: "Backend and data", items: "Node.js, NestJS, Express, PostgreSQL, Redis, BullMQ" },
    { name: "Infrastructure", items: "Docker, Linux, Proxmox, Cloudflare, FFmpeg" },
  ],
};
