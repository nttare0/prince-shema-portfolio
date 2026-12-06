"use client";
import React, { useEffect, useState } from "react";
import { Star, ExternalLink, Github, Lock, Globe } from "lucide-react";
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
  /** Open Graph / link-preview headline declared by the site */
  ogTitle?: string;
  /** Site name declared in og:site_name */
  ogSiteName?: string;
  /** Open Graph image URL (1200x630 summary_large_image card) */
  ogImage?: string;
  /** Site favicon / app icon URL */
  ogIcon?: string;
  /** Open Graph / meta description from the site */
  description?: string;
  lang: string | null;
  stars: number;
  updated: string;
};

type UnfurlData = {
  title: string | null;
  siteName: string | null;
  description: string | null;
  image: string | null;
  icon: string | null;
};

const LANG_COLOR: Record<string, string> = {
  TypeScript: "#3178c6",
  Kotlin: "#A97BFF",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  CSS: "#563d7c",
  Go: "#00ADD8",
};

function getHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}

function ProjectUrlPreviewCard({ project }: { project: Project }) {
  const [unfurled, setUnfurled] = useState<UnfurlData | null>(null);
  const [imgError, setImgError] = useState(false);
  const [iconError, setIconError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`/api/unfurl?url=${encodeURIComponent(project.link)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data: UnfurlData | null) => {
        if (active && data) {
          setUnfurled(data);
        }
      })
      .catch(() => {
        // Keep static verified OG metadata
      });
    return () => {
      active = false;
    };
  }, [project.link]);

  const hostname = getHostname(project.link);
  const resolvedTitle = unfurled?.title || project.ogTitle || project.title;
  const resolvedSiteName =
    unfurled?.siteName || project.ogSiteName || project.title;
  const resolvedDescription = unfurled?.description || project.description;
  const resolvedIcon = unfurled?.icon || project.ogIcon;

  const candidateImage =
    unfurled?.image ||
    project.ogImage ||
    (project.repo
      ? `https://opengraph.githubassets.com/1/nttare0/${project.repo}`
      : undefined);

  const showImage = Boolean(candidateImage) && !imgError;

  return (
    <article className="group h-full rounded-2xl overflow-hidden border border-white/10 bg-neutral-950 flex flex-col transition-all duration-300 hover:border-green-400/40 hover:-translate-y-1.5 hover:shadow-[0_25px_60px_-20px_rgba(63,185,80,0.25)]">
      {/* URL message link-preview card */}
      <a
        href={project.link}
        target="_blank"
        rel="noreferrer"
        aria-label={`Open ${project.title}`}
        className="block border-b border-white/10 bg-neutral-900/60"
      >
        <div className="relative aspect-[1.91/1] overflow-hidden bg-neutral-900">
          {showImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={candidateImage}
              alt={`${resolvedTitle} link preview`}
              loading="lazy"
              onError={() => setImgError(true)}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col justify-between p-5 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black">
              <div className="flex items-center justify-end">
                <span className="text-[11px] font-mono text-neutral-500 truncate max-w-[70%]">
                  {hostname}
                </span>
              </div>
              <div className="flex items-center gap-3.5 my-auto pt-3">
                {resolvedIcon && !iconError ? (
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-neutral-900 border border-white/10 p-1.5 flex items-center justify-center shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={resolvedIcon}
                      alt=""
                      loading="lazy"
                      onError={() => setIconError(true)}
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-white/10 flex items-center justify-center shrink-0 text-neutral-400">
                    <Globe size={22} />
                  </div>
                )}
                <div className="min-w-0">
                  <div className="text-white font-semibold text-base leading-snug line-clamp-2">
                    {resolvedTitle || resolvedSiteName}
                  </div>
                  <div className="text-neutral-500 text-xs font-mono truncate mt-0.5">
                    {hostname}
                  </div>
                </div>
              </div>
              <div className="h-1 w-12 rounded-full bg-green-400/40" />
            </div>
          )}

          <span
            className={`absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] tracking-widest uppercase backdrop-blur-md border ${
              project.preview === "live"
                ? "bg-black/65 text-green-400 border-green-400/30"
                : "bg-black/65 text-sky-400 border-sky-400/30"
            }`}
          >
            {project.preview === "live" && (
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            )}
            {project.preview === "live" ? "Live" : "Repo"}
          </span>
        </div>

        {/* Message unfurl strip (domain + OG title + OG description) */}
        <div className="px-4 py-3 bg-neutral-900/85 border-t border-white/5 flex flex-col gap-1 border-l-2 border-l-green-400/60">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-neutral-400 truncate">
            {resolvedIcon && !iconError ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={resolvedIcon}
                alt=""
                loading="lazy"
                onError={() => setIconError(true)}
                className="w-3.5 h-3.5 rounded-sm object-contain shrink-0 bg-white/10"
              />
            ) : (
              <Globe size={11} className="shrink-0 text-neutral-500" />
            )}
            <span className="truncate">{hostname}</span>
          </div>
          <div className="text-sm font-semibold text-neutral-100 leading-snug line-clamp-1 group-hover:text-green-300 transition-colors">
            {resolvedTitle}
          </div>
          {resolvedDescription && (
            <p className="text-neutral-400 text-xs leading-relaxed line-clamp-2">
              {resolvedDescription}
            </p>
          )}
        </div>
      </a>

      {/* Repo / stats footer */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-white font-bold text-base tracking-tight truncate font-mono">
            {project.title}
          </h3>
          {project.repo ? (
            <span className="flex items-center gap-1 text-yellow-400 text-xs font-mono shrink-0">
              <Star size={12} strokeWidth={2} /> {project.stars}
            </span>
          ) : (
            <span className="flex items-center gap-1 text-neutral-500 text-[11px] font-mono shrink-0">
              <Lock size={11} strokeWidth={2} /> private
            </span>
          )}
        </div>
        <p className="text-neutral-500 text-[11px] font-mono flex items-center gap-2">
          {project.lang ? (
            <>
              <span
                className="inline-block w-2.5 h-2.5 rounded-full"
                style={{ background: LANG_COLOR[project.lang] ?? "#8b949e" }}
              />
              {project.lang}
            </>
          ) : (
            "no language detected"
          )}
          <span>·</span> updated {project.updated}
        </p>
        <div className="mt-auto pt-2 flex items-center justify-between">
          {project.repo ? (
            <a
              href={`https://github.com/nttare0/${project.repo}`}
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
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="text-[11px] text-green-400 hover:text-green-300 font-mono flex items-center gap-1.5 transition-colors"
          >
            visit <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </article>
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
            URL link previews of my Vercel production deployments —{" "}
            {liveCount} live apps straight from the source.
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
            <ProjectUrlPreviewCard project={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
};
