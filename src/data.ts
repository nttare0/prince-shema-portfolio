/**
 * nttare's portfolio data — sourced from the live Vercel deployments
 * (team_Y0O14nPSCyU1J2Z5gqKJdhUf) and public GitHub profile
 * (github.com/nttare0), verified on 2026-12-06.
 */
import zeolfLogo from "./assets/zeolf-icon.jpg";
import type { WorkExperience } from "./types";

export const projects = [
  {
    title: "vaultchat",
    link: "https://vaultchat-two.vercel.app",
    repo: null,
    preview: "live" as const,
    ogTitle: "VaultChat — Private Rooms, Direct Messages & Calls",
    ogSiteName: "VaultChat",
    ogImage: "https://vaultchat-two.vercel.app/og-image.png",
    ogIcon: "https://vaultchat-two.vercel.app/favicon.svg",
    description:
      "Private chat workspace with rooms, direct messages, calls, attachments, and live sidebar message previews.",
    lang: "TypeScript",
    stars: 0,
    updated: "Dec 4, 2026",
  },
  {
    title: "zeolf-road",
    link: "https://zeolf-road.vercel.app",
    repo: "zeolf-road-construction-landing-page",
    preview: "live" as const,
    ogTitle: "Zeolf | Advanced Materials, Roads & Housing, Rwanda",
    ogSiteName: "Zeolf",
    ogImage: "https://zeolf-road.vercel.app/images/og-zeolf.png",
    ogIcon: "https://zeolf-road.vercel.app/favicon-32.png",
    description:
      "Zeolf builds with advanced materials that connect communities: rural feeder roads and asphalt works, houses, sanitation and energy works in Kigali, Rwanda and East Africa.",
    lang: "TypeScript",
    stars: 0,
    updated: "Dec 3, 2026",
  },
  {
    title: "konet-vision-reality",
    link: "https://konet-vision-reality.vercel.app",
    repo: "konet-vision-reality",
    preview: "live" as const,
    ogTitle: "KONET - Vision to Reality | Technology Solutions Rwanda",
    ogSiteName: "KONET",
    ogIcon:
      "https://konet-vision-reality.vercel.app/lovable-uploads/1dfa864c-e1de-46b2-b464-be0f0ea2c80c.png",
    description:
      "Transform your vision into reality with KONET's cutting-edge technology solutions. Expert web development, mobile apps, and digital transformation services in Rwanda.",
    lang: "TypeScript",
    stars: 2,
    updated: "Dec 2, 2026",
  },
  {
    title: "load-bearing",
    link: "https://load-bearing-pi.vercel.app",
    repo: "Load-Bearing.",
    preview: "live" as const,
    ogTitle: "Load-Bearing — Find the assumptions your plan quietly depends on",
    ogSiteName: "Load-Bearing",
    ogImage: "https://load-bearing-pi.vercel.app/opengraph-image",
    ogIcon: "https://load-bearing-pi.vercel.app/icon.svg",
    description:
      "Paste a plan, idea, or argument. Load-Bearing pulls out the claims the whole thing rests on, ranks them by how much collapses if they are wrong, and shows the cheapest way to test each one.",
    lang: "TypeScript",
    stars: 1,
    updated: "Dec 2, 2026",
  },
  {
    title: "zeolf-platform",
    link: "https://zeolf.vercel.app",
    repo: "zeolf-",
    preview: "live" as const,
    ogTitle: "ZEOLF - Advanced R&D Solutions",
    ogSiteName: "ZEOLF",
    ogIcon: "https://zeolf.vercel.app/zeolf%20icon/zeolf%20icon.jpg",
    description:
      "Pioneering R&D solutions for tomorrow's innovations. Comprehensive research and development solutions across nanotechnology, healthcare, energy, manufacturing, aerospace, and agriculture.",
    lang: "TypeScript",
    stars: 1,
    updated: "Nov 30, 2026",
  },
  {
    title: "clothflow-web",
    link: "https://clothflow-web.vercel.app",
    repo: "clothing-db",
    preview: "live" as const,
    ogTitle: "ClothFlow — Clothing Store Management",
    ogSiteName: "ClothFlow",
    ogImage: "https://clothflow-web.vercel.app/og-image.jpg",
    description:
      "One store. Clear stock. Confident decisions. Catalogue, inventory, purchasing, POS, returns and reporting for a single clothing store.",
    lang: "TypeScript",
    stars: 0,
    updated: "Nov 29, 2026",
  },
  {
    title: "indexroom",
    link: "https://room434.vercel.app",
    repo: "all-my-creation",
    preview: "live" as const,
    ogTitle: "Indexroom — Project portfolio & personal creation index",
    ogSiteName: "Indexroom",
    ogImage: "/og-previews/indexroom.png",
    ogIcon: "https://room434.vercel.app/icon.svg",
    description:
      "Explore the public index of nttare's Vercel projects. Open a project's production site or save a personal copy in your private bookmark library.",
    lang: "JavaScript",
    stars: 1,
    updated: "Nov 25, 2026",
  },
  {
    title: "paper-style",
    link: "https://paper-style.vercel.app",
    repo: "paper-style",
    preview: "live" as const,
    ogTitle: "PaperStyle — Printable & Editable Paper Studio",
    ogSiteName: "PaperStyle",
    ogImage: "https://paper-style.vercel.app/og-preview.png",
    ogIcon: "https://paper-style.vercel.app/favicon.svg",
    description:
      "Free printable & editable paper studio with 77 lined, grid, Cornell, planner, music, and calligraphy templates. Export PDF, SVG, PNG, or DOCX.",
    lang: "TypeScript",
    stars: 1,
    updated: "Nov 19, 2026",
  },
  {
    title: "drop",
    link: "https://zepvi.vercel.app",
    repo: "123",
    preview: "live" as const,
    ogTitle: "Zepvi — Free live TV from around the world",
    ogSiteName: "Zepvi",
    ogImage: "https://zepvi.vercel.app/social-card.png",
    ogIcon: "https://zepvi.vercel.app/favicon.svg",
    description: "Live TV. Less noise. Your channels, worldwide.",
    lang: "TypeScript",
    stars: 2,
    updated: "Nov 18, 2026",
  },
  {
    title: "shool",
    link: "https://shool-dusky.vercel.app",
    repo: "shool",
    preview: "live" as const,
    ogTitle: "Student OS — a calmer way to run your school life",
    ogSiteName: "Student OS",
    ogImage: "https://shool-dusky.vercel.app/social-preview.jpg",
    ogIcon: "https://shool-dusky.vercel.app/favicon-32.png",
    description:
      "One calm workspace for tasks, notes, flashcards, focus sessions and sketching.",
    lang: "JavaScript",
    stars: 0,
    updated: "Nov 15, 2026",
  },
  {
    title: "stream12",
    link: "https://stream12-sand.vercel.app",
    repo: "stream12",
    preview: "live" as const,
    ogTitle: "Showtime — Stream Movies, TV Shows & Anime",
    ogSiteName: "Showtime",
    ogImage: "https://stream12-sand.vercel.app/opengraph.jpg",
    ogIcon: "https://stream12-sand.vercel.app/favicon.svg",
    description:
      "Showtime streaming catalog and media discovery web app for movies, series, and anime.",
    lang: "TypeScript",
    stars: 0,
    updated: "Nov 14, 2026",
  },
  {
    title: "screen-2-screen",
    link: "https://screen-2-screen.vercel.app",
    repo: "screen-2-screen",
    preview: "live" as const,
    ogTitle: "Screen 2 Screen",
    ogSiteName: "Screen 2 Screen",
    ogIcon: "https://screen-2-screen.vercel.app/favicon.svg",
    description:
      "A self-hosted shared browser workspace. Watch, browse, and work together in real time.",
    lang: "Go",
    stars: 0,
    updated: "Nov 13, 2026",
  },
  {
    title: "saving-404",
    link: "https://saving-404.vercel.app",
    repo: "saving-404",
    preview: "live" as const,
    ogTitle: "Saving 404 — Save on purpose",
    ogSiteName: "Saving 404",
    ogIcon: "https://saving-404.vercel.app/favicon.svg",
    description:
      "Saving 404 is a calm personal savings workspace. Set goals, automate deposits and keep spending inside a plan.",
    lang: "TypeScript",
    stars: 0,
    updated: "Nov 12, 2026",
  },
  {
    title: "linknest",
    link: "https://linknest-one-rosy.vercel.app",
    repo: "static-link",
    preview: "live" as const,
    ogTitle: "LinkNest",
    ogSiteName: "LinkNest",
    ogIcon: "https://linknest-one-rosy.vercel.app/icons/icon-512.png",
    description:
      "LinkNest lets you bundle links, notes, and files, then share them instantly with a QR code or small file.",
    lang: "TypeScript",
    stars: 0,
    updated: "Nov 9, 2026",
  },
  {
    title: "tiny-office",
    link: "https://tiny-office-smoky.vercel.app",
    repo: "tiny-office",
    preview: "live" as const,
    ogTitle: "tiny office: the link is the document",
    ogSiteName: "tiny office",
    ogImage: "https://tiny-office-smoky.vercel.app/og.png",
    ogIcon: "https://tiny-office-smoky.vercel.app/favicon.svg",
    description:
      "A tiny office suite where the link is the document. No accounts. Nothing is saved anywhere unless you choose to keep it on this device.",
    lang: "TypeScript",
    stars: 0,
    updated: "Nov 9, 2026",
  },
  {
    title: "document1",
    link: "https://github.com/nttare0/document1",
    repo: "document1",
    preview: "github" as const,
    ogTitle: "nttare0/document1",
    ogSiteName: "GitHub",
    ogImage: "https://opengraph.githubassets.com/1/nttare0/document1",
    description: "TypeScript repository by nttare0 on GitHub.",
    lang: "TypeScript",
    stars: 2,
    updated: "Oct 2026",
  },
  {
    title: "skill",
    link: "https://github.com/nttare0/skill",
    repo: "skill",
    preview: "github" as const,
    ogTitle: "nttare0/skill",
    ogSiteName: "GitHub",
    ogImage: "https://opengraph.githubassets.com/1/nttare0/skill",
    description:
      "A skill that rewrites text to avoid synthetic vocabulary and phrasing, making prose read naturally.",
    lang: "Python",
    stars: 2,
    updated: "Oct 2026",
  },
];

export const navitems = [
  {
    alt: "GitHub",
    link: "https://github.com/nttare0",
    icon: "/icons/github.svg",
  },
  {
    alt: "Portfolio",
    link: "https://nttare0.vercel.app",
    icon: "/icons/globe.svg",
  },
  {
    alt: "Email",
    link: "mailto:nttare0@gmail.com",
    icon: "/icons/mail.svg",
  },
];

export const workData: WorkExperience[] = [
  {
    logo: zeolfLogo,
    link: "https://zeolf.vercel.app",
    post: "Software Engineer",
    company: "Zeolf",
    responsabilites: [
      "Building the Zeolf platform & civil-materials web apps — zeolf-platform and zeolf-road live on Vercel, Zeolf.DB and zeolf- public on GitHub",
    ],
  },
];

export const technologies = [
  "TypeScript",
  "Kotlin",
  "JavaScript",
  "Python",
  "CSS",
  "C++",
  "Go",
];

// No community posts are published on GitHub — left intentionally empty.
export const communityData: {
  title: string;
  date: string;
  description: string;
  img: string;
}[] = [];

// No testimonials exist — left intentionally empty.
export const feedbacks: {
  feedback: string;
  name: string;
  post: string;
}[] = [];
