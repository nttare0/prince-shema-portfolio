"use client";
import React, { useState } from "react";
import { Star, ExternalLink, Github, Lock } from "lucide-react";
import { Reveal } from "@/components/ScrollFX";

export type Project = {
  /** Display name as shown on Vercel */
  title: string;
  /** Production URL — the public alias of the Vercel deployment */
  link: string;
  /** GitHub repository name under github.com/nttare0, or null when private */
  repo: string | null;
  /** "live" → live Vercel deployment; "github" → GitHub repository card */
  preview: "live" | "github";
  /** True when the live app sends X-Frame-Options: DENY / CSP frame-ancestors 'none' */
  frameBlocked?: boolean;
  /** Branded Open Graph / preview card URL from the deployed site */
  thumbnail?: string;
  /** Concise summary of what the project does */
  description?: string;
  lang: string | null;
  stars: number;
  updated: string;
};

const LANG_COLOR: Record<string, string> = {
  TypeScript: "#3178c6",
  Kotlin: "#A97BFF",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  CSS: "#563d7c",
  Go: "#00ADD8",
};

function ProjectPreviewMedia({ project }: { project: Project }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.preview === "live" && !project.frameBlocked) {
    return (
      <iframe
        src={project.link}
        title={`${project.title} — live preview`}
        loading="lazy"
        sandbox="allow-scripts allow-same-origin"
        className="absolute inset-0 w-full h-full border-0 pointer-events-none scale-[1.02]"
      />
    );
  }

  const imageSrc = !imgFailed
    ? project.thumbnail ??
      (project.repo
        ? `https://opengraph.githubassets.com/1/nttare0/${project.repo}`
        : undefined)
    : project.repo
      ? `https://opengraph.githubassets.com/1/nttare0/${project.repo}`
      : undefined;

  if (imageSrc) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imageSrc}
        alt={`${project.title} preview`}
        loading="lazy"
        onError={() => {
          if (!imgFailed) setImgFailed(true);
        }}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    );
  }

  let hostname = project.link;
  try {
    hostname = new URL(project.link).hostname;
  } catch {
    // keep raw link
  }

  return (
    <div className="absolute inset-0 flex flex-col justify-between p-5 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black">
      <div className="text-[11px] font-mono text-neutral-500 truncate pt-7">
        {hostname}
      </div>
      <div>
        <div className="text-white font-semibold text-base tracking-tight">
          {project.title}
        </div>
        {project.description && (
          <p className="text-neutral-400 text-xs line-clamp-2 mt-1">
            {project.description}
          </p>
        )}
      </div>
    </div>
  );
}

export const HeroParallax = ({ projects }: { projects: Project[] }) => {
  const liveCount = projects.filter((p) => p.preview === "live").length;

  return (
    <div className="antialiased relative flex flex-col py-16 lg:py-24 max-w-[90%] lg:max-w-6xl mx-auto w-full">
      <header className="text-center lg:text-start py-10 lg:px-1 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div>
          <h1 className="text-4xl md:text-7xl font-bold text-white">
            Things I&apos;ve<br />shipped
          </h1>
          <p className="max-w-2xl text-base md:text-xl mt-6 text-neutral-200">
            Real, live previews of my Vercel production deployments —{" "}
            {liveCount} apps straight from the source.
          </p>
        </div>
        <div className="shrink-0 lg:pb-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-400/30 bg-green-400/10 px-4 py-2 font-mono text-[11px] tracking-widest uppercase text-green-400">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            {liveCount} live on Vercel
          </span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.09} y={48}>
            <article className="group h-full rounded-2xl overflow-hidden border border-white/10 bg-neutral-950 flex flex-col transition-all duration-300 hover:border-green-400/40 hover:-translate-y-1.5 hover:shadow-[0_25px_60px_-20px_rgba(63,185,80,0.25)]">
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${p.title}`}
                className="relative block aspect-[16/10] overflow-hidden bg-neutral-900 border-b border-white/10"
              >
                <ProjectPreviewMedia project={p} />
                <span
                  className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] tracking-widest uppercase backdrop-blur-md border ${
                    p.preview === "live"
                      ? "bg-black/60 text-green-400 border-green-400/30"
                      : "bg-black/60 text-sky-400 border-sky-400/30"
                  }`}
                >
                  {p.preview === "live" && (
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  )}
                  {p.preview === "live" ? "Live" : "Repo"}
                </span>
              </a>

              <div className="p-4 flex flex-col gap-1.5 flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-white font-bold text-lg tracking-tight truncate">
                    {p.title}
                  </h3>
                  {p.repo ? (
                    <span className="flex items-center gap-1 text-yellow-400 text-xs font-mono shrink-0">
                      <Star size={12} strokeWidth={2} /> {p.stars}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-neutral-500 text-[11px] font-mono shrink-0">
                      <Lock size={11} strokeWidth={2} /> private
                    </span>
                  )}
                </div>
                {p.description && (
                  <p className="text-neutral-400 text-xs leading-relaxed line-clamp-2">
                    {p.description}
                  </p>
                )}
                <p className="text-neutral-500 text-[11px] font-mono flex items-center gap-2 pt-0.5">
                  {p.lang ? (
                    <>
                      <span
                        className="inline-block w-2.5 h-2.5 rounded-full"
                        style={{ background: LANG_COLOR[p.lang] ?? "#8b949e" }}
                      />
                      {p.lang}
                    </>
                  ) : (
                    "no language detected"
                  )}
                  <span>·</span> updated {p.updated}
                </p>
                <div className="mt-auto pt-3 flex items-center justify-between">
                  {p.repo ? (
                    <a
                      href={`https://github.com/nttare0/${p.repo}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] text-neutral-400 hover:text-white font-mono flex items-center gap-1.5 transition-colors"
                    >
                      <Github size={12} /> code
                    </a>
                  ) : (
                    <span className="text-[11px] text-neutral-600 font-mono flex items-center gap-1.5">
                      <Lock size={12} /> private repo
                    </span>
                  )}
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-green-400 hover:text-green-300 font-mono flex items-center gap-1.5 transition-colors"
                  >
                    visit <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
};
