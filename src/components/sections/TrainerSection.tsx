import { Award, GraduationCap, Newspaper, Users } from "lucide-react";
import type { TrainerContent } from "@/types/landing";

export function TrainerSection({ data }: { data: TrainerContent }) {
  return (
    <section className="bg-white px-5 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div className="rounded-[1.5rem] border border-slate-200 bg-slate-100 p-4 sm:rounded-[2rem] sm:p-8">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white shadow-inner sm:rounded-3xl">
            {data.photoUrl ? (
              <img
                alt={data.trainerName}
                className="h-full w-full object-cover"
                loading="lazy"
                src={data.photoUrl}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center text-slate-500">
                <Users className="mb-4 h-16 w-16 text-amber-500" />
                <p className="font-black">Professional Photo</p>
              </div>
            )}
          </div>
        </div>

        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-600">{data.eyebrow}</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {data.heading}
          </h2>
          <p className="mt-6 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{data.bio}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <GraduationCap className="mb-3 h-7 w-7 text-amber-500" />
              <p className="font-black">{data.credentialOne}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <Award className="mb-3 h-7 w-7 text-amber-500" />
              <p className="font-black">{data.credentialTwo}</p>
            </div>
          </div>
          <div className="mt-6 rounded-3xl border border-amber-200 bg-amber-50 p-5">
            <p className="flex items-start gap-3 font-bold text-amber-900">
              <Newspaper className="mt-1 h-5 w-5 flex-shrink-0" />
              {data.featureNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
