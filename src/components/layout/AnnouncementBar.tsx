import { ArrowRight, Sparkles } from "lucide-react";
import type { AnnouncementBarContent } from "@/types/landing";

export function AnnouncementBar({ data }: { data: AnnouncementBarContent }) {
  return (
    <div className="sticky top-0 z-50 overflow-hidden border-b border-amber-500/30 bg-amber-400 py-2 text-xs font-black tracking-wide text-slate-950 shadow-lg shadow-amber-900/10 sm:py-3 sm:text-sm">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] whitespace-nowrap hover:[animation-play-state:paused]">
        {[0, 1].map((i) => (
          <a
            className="mx-4 inline-flex items-center gap-2 underline-offset-4 transition-colors hover:text-white hover:underline sm:mx-8 sm:gap-3"
            href={data.ctaHref}
            key={i}
          >
            <Sparkles className="h-4 w-4 flex-shrink-0" />
            <span>{data.text}</span>
            <span className="inline-flex items-center gap-1">
              {data.ctaText}
              <ArrowRight className="h-4 w-4" />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
