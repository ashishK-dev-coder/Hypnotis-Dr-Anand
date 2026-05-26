import { Brain, BriefcaseBusiness, HeartPulse, Leaf, Target, Zap } from "lucide-react";
import type { OutcomesContent } from "@/types/landing";

const ICONS = [Brain, HeartPulse, Zap, Target, BriefcaseBusiness, Leaf];

export function OutcomesSection({ data }: { data: OutcomesContent }) {
  return (
    <section className="bg-white px-5 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            {data.eyebrow}
          </p>
          <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {data.heading}
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, i) => {
            const Icon = ICONS[i] ?? Brain;
            return (
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7" key={item.title}>
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-slate-950">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-black text-slate-950">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
