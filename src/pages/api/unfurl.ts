import type { NextApiRequest, NextApiResponse } from "next";
import { projects } from "@/data";

type UnfurlResponse = {
  url: string;
  hostname: string;
  siteName: string | null;
  title: string | null;
  description: string | null;
  image: string | null;
  icon: string | null;
};

const ALLOWED_URLS = new Set(projects.map((p) => p.link));

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#x2014;|&mdash;/gi, "—")
    .replace(/&#x2013;|&ndash;/gi, "–")
    .trim();
}

function extractMeta(html: string, keys: string[]): string | null {
  for (const key of keys) {
    const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const patterns = [
      new RegExp(
        `<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']+)["'][^>]*>`,
        "i"
      ),
      new RegExp(
        `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${escaped}["'][^>]*>`,
        "i"
      ),
    ];
    for (const re of patterns) {
      const m = html.match(re);
      if (m?.[1]) return decodeEntities(m[1]);
    }
  }
  return null;
}

function extractTitle(html: string): string | null {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m?.[1] ? decodeEntities(m[1].replace(/\s+/g, " ")) : null;
}

function extractIcon(html: string): string | null {
  const patterns = [
    /<link[^>]+rel=["'](?:apple-touch-icon|shortcut icon|icon)["'][^>]+href=["']([^"']+)["'][^>]*>/i,
    /<link[^>]+href=["']([^"']+)["'][^>]+rel=["'](?:apple-touch-icon|shortcut icon|icon)["'][^>]*>/i,
  ];
  for (const re of patterns) {
    const m = html.match(re);
    if (m?.[1]) return m[1].trim();
  }
  return null;
}

function resolveUrl(candidate: string | null, base: string): string | null {
  if (!candidate) return null;
  if (candidate.startsWith("%")) return null;
  try {
    return new URL(candidate, base).href;
  } catch {
    return null;
  }
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<UnfurlResponse | { error: string }>
) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const rawUrl = typeof req.query.url === "string" ? req.query.url.trim() : "";
  if (!ALLOWED_URLS.has(rawUrl)) {
    return res.status(400).json({ error: "Unsupported project URL" });
  }

  const fallback = projects.find((p) => p.link === rawUrl);
  const hostname = new URL(rawUrl).hostname;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const upstream = await fetch(rawUrl, {
      headers: {
        "User-Agent": "TelegramBot (like TwitterBot)",
        Accept: "text/html,application/xhtml+xml",
      },
      redirect: "follow",
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!upstream.ok) {
      throw new Error(`Upstream HTTP ${upstream.status}`);
    }

    const html = (await upstream.text()).slice(0, 120_000);
    const finalBase = upstream.url || rawUrl;

    const ogTitle =
      extractMeta(html, ["og:title", "twitter:title"]) ??
      extractTitle(html) ??
      fallback?.ogTitle ??
      fallback?.title ??
      null;

    const ogDescription =
      extractMeta(html, ["og:description", "twitter:description", "description"]) ??
      fallback?.description ??
      null;

    const ogSiteName =
      extractMeta(html, ["og:site_name"]) ?? fallback?.ogSiteName ?? null;

    const rawImage = extractMeta(html, ["og:image", "twitter:image"]);
    // Keep same-origin /og-previews/* overrides when cross-origin CORP blocks <img>
    const resolvedImage =
      fallback?.ogImage?.startsWith("/")
        ? fallback.ogImage
        : resolveUrl(rawImage, finalBase) ?? fallback?.ogImage ?? null;

    const resolvedIcon =
      resolveUrl(extractIcon(html), finalBase) ?? fallback?.ogIcon ?? null;

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400"
    );
    return res.status(200).json({
      url: rawUrl,
      hostname,
      siteName: ogSiteName,
      title: ogTitle,
      description: ogDescription,
      image: resolvedImage,
      icon: resolvedIcon,
    });
  } catch {
    res.setHeader("Cache-Control", "public, s-maxage=300");
    return res.status(200).json({
      url: rawUrl,
      hostname,
      siteName: fallback?.ogSiteName ?? null,
      title: fallback?.ogTitle ?? fallback?.title ?? null,
      description: fallback?.description ?? null,
      image: fallback?.ogImage ?? null,
      icon: fallback?.ogIcon ?? null,
    });
  }
}
