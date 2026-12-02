"use client";

import type { ImageLoaderProps } from "next/image";

/**
 * Custom next/image loader.
 *  - Unsplash URLs are resized on the Unsplash (Imgix) CDN and delivered as
 *    WebP/AVIF automatically (auto=format).
 *  - Local /images/* files are served as-is (pre-optimised by the download script).
 */
export default function imageLoader({ src, width, quality }: ImageLoaderProps) {
  if (src.startsWith("https://images.unsplash.com/")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality ?? 72));
    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "max");
    return url.toString();
  }
  return src;
}
