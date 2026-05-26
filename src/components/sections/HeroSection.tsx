import { ArrowRight, Award, BadgeCheck, Clock, Languages, MapPin, Star, Users } from "lucide-react";
import type { HeroContent } from "@/types/landing";

const ICONS = {
  Dates: Clock,
  Venue: MapPin,
  Timing: Clock,
  Language: Languages,
  Certificate: Award,
  Seats: Users,
} as const;

export function HeroSection({ data }: { data: HeroContent }) {
  return (
    <section className="relative isolate px-5 py-16 text-center sm:px-6 sm:py-24 lg:px-8 lg:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(245,158,11,0.18),_transparent_32rem)]" />
      <div className="absolute left-1/2 top-28 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-300/25 blur-3xl" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 inline-flex max-w-full items-start gap-2 rounded-full border border-amber-200 bg-white/80 px-3 py-2 text-left text-xs font-bold uppercase tracking-[0.14em] text-amber-700 shadow-sm backdrop-blur sm:items-center sm:px-4 sm:text-sm">
          <BadgeCheck className="h-4 w-4 flex-shrink-0" />
          <span>{data.eyebrow}</span>
        </div>

        <h1 className="mx-auto max-w-6xl text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl md:text-6xl lg:text-7xl">
          {data.mainHeading}
          <span className="block pt-3 text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-slate-700">{data.subLine1} </span>
            <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
              {data.subLine2}{" "}
            </span>
            <span className="text-amber-600">{data.subLine3}</span>
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-4xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 lg:text-xl">
          {data.subheading}
        </p>

        <div className="mx-auto mt-6 flex max-w-4xl flex-col items-center justify-center gap-3 text-sm font-bold text-slate-600 md:flex-row md:gap-6">
          <span className="inline-flex items-center gap-2">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            {data.trustLine1}
          </span>
          <span className="hidden h-5 w-px bg-slate-300 md:block" />
          <span>{data.trustLine2}</span>
        </div>

        <a
          className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-slate-950 px-8 py-4 text-center text-lg font-bold leading-snug text-white shadow-xl shadow-slate-900/20 transition-all hover:-translate-y-0.5 hover:bg-slate-800 sm:w-auto"
          href={data.buttonLink}
        >
          {data.buttonText}
          <ArrowRight className="h-5 w-5" />
        </a>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 rounded-[1.5rem] border border-slate-200 bg-white/90 p-3 text-left shadow-2xl shadow-slate-900/10 backdrop-blur sm:grid-cols-2 lg:grid-cols-3">
          {data.highlights.map((h) => {
            const Icon = ICONS[h.label as keyof typeof ICONS] ?? Clock;
            return (
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5" key={h.label}>
                <Icon className="mb-4 h-6 w-6 text-amber-500" />
                <p className="text-sm font-medium text-slate-500">{h.label}</p>
                <p className="mt-1 font-bold text-slate-950">{h.value}</p>
              </div>
            );
          })}
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:col-span-2 lg:col-span-3">
            <p className="text-center text-sm font-black uppercase tracking-[0.2em] text-amber-700">
              {data.lunchNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
