import type { FaqContent } from "@/types/landing";

export function FaqSection({ data }: { data: FaqContent }) {
  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-600">{data.eyebrow}</p>
          <h2 className="text-3xl font-black text-slate-950 sm:text-4xl lg:text-5xl">{data.heading}</h2>
        </div>
        <div className="space-y-4">
          {data.items.map((item) => (
            <details
              className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              key={item.question}
            >
              <summary className="cursor-pointer list-none text-base font-black text-slate-950 sm:text-lg">
                {item.question}
              </summary>
              <p className="mt-4 leading-7 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
