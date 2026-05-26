import { IndianRupee, MessageCircle } from "lucide-react";
import { BookingForm } from "@/components/ui/BookingForm";
import type { BookingContent } from "@/types/landing";

export function BookingSection({ data }: { data: BookingContent }) {
  const priceDisplay = data.priceValue.replace(/^Rs\.?\s*/i, "");

  return (
    <section className="bg-slate-100 px-5 py-16 sm:px-6 sm:py-24 lg:px-8" id="pricing">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            {data.eyebrow}
          </p>
          <h2 className="text-3xl font-black text-slate-950 sm:text-4xl lg:text-5xl">{data.heading}</h2>
          <p className="mt-4 text-base text-slate-600 sm:text-xl">{data.subheading}</p>
        </div>

        <div className="rounded-[1.5rem] border-2 border-amber-400 bg-white p-5 shadow-2xl shadow-slate-900/15 sm:p-8">
          <p className="text-lg text-slate-500">{data.priceLabel}</p>
          <div className="mt-2 flex items-center text-4xl font-black text-slate-950 sm:text-5xl">
            <IndianRupee className="h-8 w-8" />
            {priceDisplay}
          </div>
          <p className="mt-3 font-bold text-slate-600">
            {data.reservePrefix} {data.reserveAmount}
          </p>

          <BookingForm cta={data.primaryCta} />

          <a
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-4 font-black text-slate-950"
            href={data.whatsappUrl}
          >
            {data.whatsappButtonText}
            <MessageCircle className="h-5 w-5" />
          </a>

          <p className="mt-4 rounded-2xl bg-emerald-50 p-4 font-bold text-emerald-800">
            {data.guaranteeText}
          </p>
        </div>
      </div>
    </section>
  );
}
