import { ArrowRight } from "lucide-react";
import type { BookingContent, FinalCtaContent } from "@/types/landing";

export function FinalCtaSection({
  data,
  booking,
}: {
  data: FinalCtaContent;
  booking: BookingContent;
}) {
  return (
    <section className="bg-slate-950 px-5 py-16 text-white sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-300">{data.eyebrow}</p>
        <h2 className="text-3xl font-black sm:text-5xl lg:text-6xl">{data.heading}</h2>
        <p className="mx-auto mt-6 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">{data.body}</p>
        <a
          className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-4 text-center text-base font-black text-slate-950 sm:w-auto"
          href={data.buttonHref}
        >
          {data.buttonText}, Pay {booking.reserveAmount} to Reserve
          <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
