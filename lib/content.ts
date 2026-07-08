import { cache } from "react";
import { list, put } from "@vercel/blob";
import { defaultContent, type SiteContent } from "./defaultContent";

const CONTENT_PATHNAME = "content/site-content.json";

/**
 * Reads the saved content JSON from Vercel Blob, falling back to the
 * bundled defaults until the admin panel saves for the first time.
 * Wrapped in React's cache() so multiple calls in one request dedupe.
 */
export const getContent = cache(async (): Promise<SiteContent> => {
  try {
    const { blobs } = await list({ prefix: CONTENT_PATHNAME, limit: 1 });
    const blob = blobs.find((b) => b.pathname === CONTENT_PATHNAME);
    if (!blob) return defaultContent;

    const res = await fetch(blob.url, { cache: "no-store" });
    if (!res.ok) return defaultContent;

    const saved = (await res.json()) as Partial<SiteContent>;
    return { ...defaultContent, ...saved };
  } catch {
    return defaultContent;
  }
});

export async function saveContent(content: SiteContent) {
  await put(CONTENT_PATHNAME, JSON.stringify(content, null, 2), {
    access: "public",
    contentType: "application/json",
    allowOverwrite: true,
  });
}
