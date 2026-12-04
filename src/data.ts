/**
 * nttare's portfolio data — sourced from the live Vercel deployments
 * (team_Y0O14nPSCyU1J2Z5gqKJdhUf) and public GitHub profile
 * (github.com/nttare0), verified on 2026-12-04.
 */
import zeolfLogo from "./assets/zeolf.png";
import type { WorkExperience } from "./types";

export const projects = [
  {
    title: "vaultchat",
    link: "https://vaultchat-two.vercel.app",
    repo: null,
    preview: "live" as const,
    thumbnail: "https://vaultchat-two.vercel.app/og-image.png",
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
    thumbnail: "https://zeolf-road.vercel.app/images/og-zeolf.png",
    description:
      "Zeolf civil engineering and advanced materials showcase for roads, housing, sanitation, and infrastructure in Rwanda.",
    lang: "TypeScript",
    stars: 0,
    updated: "Dec 3, 2026",
  },
  {
    title: "konet-vision-reality",
    link: "https://konet-vision-reality.vercel.app",
    repo: "konet-vision-reality",
    preview: "live" as const,
    description:
      "Technology solutions agency platform in Rwanda for web development, mobile apps, cloud services, and digital transformation.",
    lang: "TypeScript",
    stars: 2,
    updated: "Dec 2, 2026",
  },
  {
    title: "load-bearing",
    link: "https://load-bearing-pi.vercel.app",
    repo: "Load-Bearing.",
    preview: "live" as const,
    frameBlocked: true,
    thumbnail: "https://load-bearing-pi.vercel.app/opengraph-image",
    description:
      "Multi-pass AI analysis tool that extracts hidden assumptions from plans, scores impact × uncertainty, and designs fast disproof tests.",
    lang: "TypeScript",
    stars: 1,
    updated: "Dec 2, 2026",
  },
  {
    title: "zeolf-platform",
    link: "https://zeolf.vercel.app",
    repo: "zeolf-",
    preview: "live" as const,
    description:
      "Full-stack R&D platform showcasing ZEOLF capabilities across six industries with an integrated admin and resource center.",
    lang: "TypeScript",
    stars: 1,
    updated: "Nov 30, 2026",
  },
  {
    title: "clothflow-web",
    link: "https://clothflow-web.vercel.app",
    repo: "clothing-db",
    preview: "live" as const,
    frameBlocked: true,
    thumbnail: "https://clothflow-web.vercel.app/og-image.jpg",
    description:
      "Single-store clothing retail operations suite covering catalogue, inventory, purchasing, point of sale, returns, and reporting.",
    lang: "TypeScript",
    stars: 0,
    updated: "Nov 29, 2026",
  },
  {
    title: "indexroom",
    link: "https://room434.vercel.app",
    repo: "all-my-creation",
    preview: "live" as const,
    frameBlocked: true,
    thumbnail: "https://room434.vercel.app/share.png",
    description:
      "Private personal creation archive and index for saving, starring, and organizing links and projects.",
    lang: "JavaScript",
    stars: 1,
    updated: "Nov 25, 2026",
  },
  {
    title: "paper-style",
    link: "https://paper-style.vercel.app",
    repo: "paper-style",
    preview: "live" as const,
    frameBlocked: true,
    thumbnail: "https://paper-style.vercel.app/og-preview.png",
    description:
      "Printable and editable paper studio with 77 lined, grid, Cornell, planner, music, and calligraphy templates exporting to PDF, SVG, PNG, or DOCX.",
    lang: "TypeScript",
    stars: 1,
    updated: "Nov 19, 2026",
  },
  {
    title: "drop",
    link: "https://zepvi.vercel.app",
    repo: "123",
    preview: "live" as const,
    frameBlocked: true,
    thumbnail: "https://zepvi.vercel.app/social-card.png",
    description:
      "Zepvi live TV web player for browsing and watching worldwide channels with a clean, low-noise interface.",
    lang: "TypeScript",
    stars: 2,
    updated: "Nov 18, 2026",
  },
  {
    title: "shool",
    link: "https://shool-dusky.vercel.app",
    repo: "shool",
    preview: "live" as const,
    thumbnail: "https://shool-dusky.vercel.app/social-preview.jpg",
    description:
      "Student OS workspace combining tasks, notes, flashcards, focus timer, analytics charts, and whiteboard in one calm app.",
    lang: "JavaScript",
    stars: 0,
    updated: "Nov 15, 2026",
  },
  {
    title: "stream12",
    link: "https://stream12-sand.vercel.app",
    repo: "stream12",
    preview: "live" as const,
    thumbnail: "https://stream12-sand.vercel.app/opengraph.jpg",
    description:
      "Showtime streaming catalog and media discovery web app.",
    lang: "TypeScript",
    stars: 0,
    updated: "Nov 14, 2026",
  },
  {
    title: "screen-2-screen",
    link: "https://screen-2-screen.vercel.app",
    repo: "screen-2-screen",
    preview: "live" as const,
    description:
      "Self-hosted shared browser workspace built with Go, WebRTC, and React to watch, browse, and collaborate in real time.",
    lang: "Go",
    stars: 0,
    updated: "Nov 13, 2026",
  },
  {
    title: "saving-404",
    link: "https://saving-404.vercel.app",
    repo: "saving-404",
    preview: "live" as const,
    description:
      "Personal savings workspace for setting goals, tracking group circles and loans, and keeping spending inside a plan.",
    lang: "TypeScript",
    stars: 0,
    updated: "Nov 12, 2026",
  },
  {
    title: "linknest",
    link: "https://linknest-one-rosy.vercel.app",
    repo: "static-link",
    preview: "live" as const,
    description:
      "Offline-ready PWA to bundle links, notes, files, and playlists, then share them via QR code or compact backup file.",
    lang: "TypeScript",
    stars: 0,
    updated: "Nov 9, 2026",
  },
  {
    title: "tiny-office",
    link: "https://tiny-office-smoky.vercel.app",
    repo: "tiny-office",
    preview: "live" as const,
    thumbnail: "https://tiny-office-smoky.vercel.app/og.png",
    description:
      "Zero-account 10-app office suite (word processor, sheet, deck, draw, diagram, calendar, trip planner) where the URL holds the entire document.",
    lang: "TypeScript",
    stars: 0,
    updated: "Nov 9, 2026",
  },
  {
    title: "document1",
    link: "https://github.com/nttare0/document1",
    repo: "document1",
    preview: "github" as const,
    lang: "TypeScript",
    stars: 2,
    updated: "Oct 2026",
  },
  {
    title: "skill",
    link: "https://github.com/nttare0/skill",
    repo: "skill",
    preview: "github" as const,
    description:
      "Python skill that rewrites text to strip synthetic phrasing so prose reads naturally.",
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
