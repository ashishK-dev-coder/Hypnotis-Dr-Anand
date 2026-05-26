import { MapPin, Star, Trophy, Users } from "lucide-react";
import type { TrustContent } from "@/types/landing";

const STAT_ICONS = [Star, Users, Trophy, MapPin];

export function TrustSection({ data }: { data: TrustContent }) {
  return (
    <section className="bg-slate-950 px-5 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl text-center">
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-amber-300">
          <Star className="h-4 w-4 fill-amber-300" />
          {data.eyebrow}
        </p>
        <h2 className="text-3xl font-black sm:text-4xl">{data.heading}</h2>
        <div className="mt-12 grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-4">
          {data.stats.map((stat, i) => {
            const Icon = STAT_ICONS[i] ?? Star;
            return (
              <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6" key={stat.label}>
                <Icon className="mx-auto mb-4 h-7 w-7 text-amber-400" />
                <div className="text-3xl font-black text-amber-400 sm:text-4xl">{stat.value}</div>
                <div className="mt-2 text-sm text-slate-400">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
