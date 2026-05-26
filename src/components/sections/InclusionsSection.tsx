import { ShieldCheck } from "lucide-react";
import type { InclusionsContent } from "@/types/landing";

export function InclusionsSection({ data }: { data: InclusionsContent }) {
  return (
    <section className="bg-white px-5 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-600">{data.eyebrow}</p>
          <h2 className="text-3xl font-black text-slate-950 sm:text-4xl lg:text-5xl">{data.heading}</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => (
            <div
              className="flex items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-5"
              key={item}
            >
              <ShieldCheck className="h-6 w-6 flex-shrink-0 text-amber-500" />
              <span className="font-bold text-slate-800">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
