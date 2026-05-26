import { Star } from "lucide-react";
import { LazyYouTubeEmbed } from "@/components/ui/LazyYouTubeEmbed";
import type { VideoTestimonialsContent } from "@/types/landing";

function FiveStarRating() {
  return (
    <div
      aria-label="5 out of 5 stars"
      className="mt-3 flex items-center gap-0.5"
      role="img"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star className="h-4 w-4 fill-amber-400 text-amber-400" key={i} />
      ))}
      <span className="ml-1.5 text-xs font-bold text-amber-700">5.0</span>
    </div>
  );
}

export function VideoSection({ data }: { data: VideoTestimonialsContent }) {
  return (
    <section
      className="bg-slate-50 px-5 py-16 sm:px-6 sm:py-24 lg:px-8"
      id="video-testimonials"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            {data.eyebrow}
          </p>
          <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {data.heading}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {data.videos.map((video) => (
            <div
              className="flex flex-col rounded-3xl border border-slate-200 bg-white p-3 shadow-sm"
              key={video.id}
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-[1.25rem]">
                <LazyYouTubeEmbed
                  className="h-full"
                  embedUrl={video.embedUrl}
                  showTitleOverlay={false}
                  size="card"
                  title={video.title}
                />
              </div>
              <FiveStarRating />
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">
                {video.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
