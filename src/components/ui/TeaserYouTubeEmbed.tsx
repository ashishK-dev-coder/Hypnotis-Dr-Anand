"use client";

import { useCallback, useEffect, useRef, useState } from "react";

function getVideoId(embedUrl: string) {
  const match = embedUrl.match(/embed\/([^?&/]+)/);
  return match?.[1] ?? "";
}

function getYouTubeThumbnail(embedUrl: string) {
  const videoId = getVideoId(embedUrl);
  return videoId ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg` : "";
}

function getYouTubeThumbnailFallback(embedUrl: string) {
  const videoId = getVideoId(embedUrl);
  return videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : "";
}

function getStartTime(embedUrl: string) {
  try {
    return new URL(embedUrl).searchParams.get("start");
  } catch {
    return null;
  }
}

/** Preload URL — player loads muted, paused, ready to play via API. */
function buildPreloadEmbedUrl(embedUrl: string) {
  const videoId = getVideoId(embedUrl);
  if (!videoId) return embedUrl;

  const params = new URLSearchParams({
    mute: "1",
    playsinline: "1",
    rel: "0",
    modestbranding: "1",
    controls: "1",
    enablejsapi: "1",
    loop: "1",
    playlist: videoId,
  });

  const start = getStartTime(embedUrl);
  if (start) params.set("start", start);

  if (typeof window !== "undefined") {
    params.set("origin", window.location.origin);
  }

  return `https://www.youtube.com/embed/${videoId}?${params.toString()}`;
}

function sendPlayerCommand(
  iframe: HTMLIFrameElement | null,
  func: "playVideo" | "pauseVideo" | "mute",
) {
  if (!iframe?.contentWindow) return;
  iframe.contentWindow.postMessage(
    JSON.stringify({ event: "command", func, args: [] }),
    "*",
  );
}

/** Preloads on page load; plays muted as soon as the block is near/in view. */
export function TeaserYouTubeEmbed({
  className = "",
  embedUrl,
  title,
}: {
  className?: string;
  embedUrl: string;
  title: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [showIframe, setShowIframe] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(() => getYouTubeThumbnail(embedUrl));
  const playAttemptedRef = useRef(false);

  const embedSrc = buildPreloadEmbedUrl(embedUrl);

  // Start loading YouTube player immediately (hidden behind poster).
  useEffect(() => {
    setShowIframe(true);
  }, []);

  const tryPlay = useCallback(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;
    sendPlayerCommand(iframe, "mute");
    sendPlayerCommand(iframe, "playVideo");
  }, []);

  const beginPlayback = useCallback(() => {
    if (playAttemptedRef.current) return;
    playAttemptedRef.current = true;
    setIsPlaying(true);
    tryPlay();
    // YouTube API may not be ready on first frame — retry briefly.
    const delays = [150, 400, 900, 1500];
    const timers = delays.map((ms) => window.setTimeout(tryPlay, ms));
    return () => timers.forEach(clearTimeout);
  }, [tryPlay]);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || !showIframe) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const shouldStart = () => {
      const rect = node.getBoundingClientRect();
      const viewportH = window.innerHeight;
      // Start when within ~1.2 screens below or already on screen
      return rect.top < viewportH * 1.35 && rect.bottom > -viewportH * 0.15;
    };

    if (shouldStart()) {
      beginPlayback();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          beginPlayback();
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "120% 0px 120% 0px" },
    );

    observer.observe(node);

    const onScroll = () => {
      if (shouldStart()) beginPlayback();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [showIframe, beginPlayback]);

  return (
    <div
      className={`relative w-full overflow-hidden bg-slate-900 ${className}`}
      ref={containerRef}
    >
      {showIframe ? (
        <iframe
          ref={iframeRef}
          allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-300 ${
            isPlaying ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
          }`}
          onLoad={() => {
            if (playAttemptedRef.current) tryPlay();
          }}
          referrerPolicy="strict-origin-when-cross-origin"
          src={embedSrc}
          title={title || "Workshop preview video"}
        />
      ) : null}

      {!isPlaying ? (
        <button
          aria-label={`Play video: ${title}`}
          className="absolute inset-0 z-20 block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
          onClick={() => beginPlayback()}
          type="button"
        >
          {thumbSrc ? (
            <img
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              loading="eager"
              onError={() => setThumbSrc(getYouTubeThumbnailFallback(embedUrl))}
              src={thumbSrc}
            />
          ) : (
            <span className="absolute inset-0 bg-slate-800" />
          )}
          <span className="absolute inset-0 bg-black/15" />
          <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="flex h-[4.5rem] w-[6.25rem] items-center justify-center rounded-xl bg-[#ff0000] shadow-lg shadow-black/40">
              <span className="ml-1 block h-0 w-0 border-y-[14px] border-l-[24px] border-y-transparent border-l-white" />
            </span>
          </span>
        </button>
      ) : null}
    </div>
  );
}
