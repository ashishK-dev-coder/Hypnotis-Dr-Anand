import { CheckCircle2, ImageIcon, Sparkles } from "lucide-react";
import type { FeatureContent } from "@/types/landing";

const FEATURE_IMAGE = "/images/workshop-experience/workshop-experience.jpg";

export function FeatureSection({ data }: { data: FeatureContent }) {
  const imageSrc = data.imageUrl || FEATURE_IMAGE;
  return (
    <section className="bg-white px-5 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-[1.75rem] border border-amber-100 bg-gradient-to-br from-amber-50 via-white to-sky-50 p-5 shadow-2xl shadow-amber-900/10 sm:rounded-[2.5rem] sm:p-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-amber-700">
            <Sparkles className="h-4 w-4" />
            {data.eyebrow}
          </p>
          <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {data.heading}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-700 sm:text-lg sm:leading-8">
            {data.description}
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {data.bullets.map((item) => (
              <div
                className="flex items-start gap-3 rounded-2xl border border-amber-100 bg-white/80 p-4 shadow-sm"
                key={item}
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                <span className="text-sm font-bold leading-6 text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl rounded-[1.75rem] border border-white/70 bg-slate-950 p-3 shadow-2xl shadow-slate-900/20">
          <div className="relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden rounded-[1.35rem] bg-slate-900 text-center text-white">
            {imageSrc ? (
              <img
                alt={data.heading}
                className="h-full w-full object-cover"
                loading="lazy"
                src={imageSrc}
              />
            ) : (
              <>
                <ImageIcon className="mb-4 h-14 w-14 text-amber-300" />
                <p className="text-sm font-black uppercase tracking-[0.22em] text-amber-200">
                  Featured image
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
