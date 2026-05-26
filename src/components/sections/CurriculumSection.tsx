import { BookOpen } from "lucide-react";
import type { CurriculumContent } from "@/types/landing";

export function CurriculumSection({ data }: { data: CurriculumContent }) {
  return (
    <section className="bg-slate-950 px-5 py-16 text-white sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-300">
            {data.eyebrow}
          </p>
          <h2 className="text-3xl font-black sm:text-4xl lg:text-5xl">{data.heading}</h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {data.days.map((d) => (
            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 sm:p-8" key={d.day}>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-amber-300">{d.day}</p>
              <h3 className="mt-3 text-2xl font-black sm:text-3xl">{d.title}</h3>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {d.topics.map((topic) => (
                  <div className="flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4" key={topic}>
                    <BookOpen className="h-5 w-5 flex-shrink-0 text-amber-400" />
                    <span className="font-semibold text-slate-200">{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
