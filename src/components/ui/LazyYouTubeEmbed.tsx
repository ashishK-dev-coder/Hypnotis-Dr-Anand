"use client";

import { useState } from "react";

function getYouTubeThumbnail(embedUrl: string) {
  const videoId = embedUrl.split("/embed/")[1]?.split("?")[0];
  return videoId ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg` : "";
}

function getYouTubeThumbnailFallback(embedUrl: string) {
  const videoId = embedUrl.split("/embed/")[1]?.split("?")[0];
  return videoId ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` : "";
}

/** Classic YouTube-style play control (red rounded rect + white triangle). */
function YouTubePlayButton({ large = false }: { large?: boolean }) {
  return (
    <span
      aria-hidden
      className={`relative flex items-center justify-center rounded-xl bg-[#ff0000] shadow-lg shadow-black/40 transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#e60000] ${
        large ? "h-[4.5rem] w-[6.25rem]" : "h-[3.25rem] w-[4.5rem]"
      }`}
    >
      <span
        className={`ml-1 block h-0 w-0 border-y-transparent border-l-white ${
          large ? "border-y-[14px] border-l-[24px]" : "border-y-[10px] border-l-[18px]"
        }`}
      />
    </span>
  );
}

export function LazyYouTubeEmbed({
  className = "",
  embedUrl,
  title,
  showTitleOverlay = true,
  size = "card",
}: {
  className?: string;
  embedUrl: string;
  title: string;
  showTitleOverlay?: boolean;
  /** `hero` = main teaser (larger play + title). `card` = testimonial grid. */
  size?: "hero" | "card";
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [thumbSrc, setThumbSrc] = useState(() => getYouTubeThumbnail(embedUrl));
  const autoplayUrl = `${embedUrl}${embedUrl.includes("?") ? "&" : "?"}autoplay=1&rel=0`;
  const isHero = size === "hero";
  const displayTitle = title?.trim();

  return (
    <div className={`relative w-full overflow-hidden bg-slate-900 ${className}`}>
      {isLoaded ? (
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
          referrerPolicy="strict-origin-when-cross-origin"
          src={autoplayUrl}
          title={displayTitle || "Video"}
        />
      ) : (
        <button
          aria-label={displayTitle ? `Play video: ${displayTitle}` : "Play video"}
          className="group absolute inset-0 z-0 block w-full text-left"
          onClick={() => setIsLoaded(true)}
          type="button"
        >
          {thumbSrc ? (
            <img
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              onError={() => setThumbSrc(getYouTubeThumbnailFallback(embedUrl))}
              src={thumbSrc}
            />
          ) : (
            <span className="absolute inset-0 bg-slate-800" />
          )}

          <span className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/30" />

          <span className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
            <YouTubePlayButton large={isHero} />
          </span>

          {showTitleOverlay && displayTitle ? (
            <span className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/70 to-transparent px-4 pb-4 pt-16 text-left sm:px-5 sm:pb-5">
              <span
                className={`block font-bold leading-snug text-white ${
                  isHero ? "line-clamp-2 text-base sm:text-lg" : "line-clamp-2 text-sm sm:text-base"
                }`}
              >
                {displayTitle}
              </span>
            </span>
          ) : null}
        </button>
      )}
    </div>
  );
}
