import { ArrowRight, Play } from "lucide-react";
import { TeaserYouTubeEmbed } from "@/components/ui/TeaserYouTubeEmbed";
import type { PreviewVideoContent } from "@/types/landing";

export function PreviewVideoSection({ data }: { data: PreviewVideoContent }) {
  return (
    <section className="bg-white px-5 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-600">{data.eyebrow}</p>
        <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
          {data.heading}
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          {data.body}
        </p>

        <div className="relative mx-auto mt-10 aspect-video w-full max-w-4xl sm:mt-12">
          <TeaserYouTubeEmbed
            className="h-full rounded-[1.25rem] border border-slate-200 shadow-2xl shadow-slate-900/20 sm:rounded-[2rem]"
            embedUrl={data.embedUrl}
            title={data.embedTitle || data.heading}
          />
        </div>

        <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row">
          <a
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-4 font-black text-slate-950 transition-colors hover:bg-slate-100 sm:w-auto"
            href={data.btn1Href}
          >
            {data.btn1Text}
            <Play className="h-5 w-5 fill-current" />
          </a>
          <a
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-7 py-4 font-black text-white transition-colors hover:bg-slate-800 sm:w-auto"
            href={data.btn2Href}
          >
            {data.btn2Text}
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
