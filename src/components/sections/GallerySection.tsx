import type { GalleryContent } from "@/types/landing";

export function GallerySection({ data }: { data: GalleryContent }) {
  return (
    <section className="bg-slate-50 px-5 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-amber-600">
            {data.eyebrow}
          </p>
          <h2 className="text-3xl font-black tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {data.heading}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.items.map((item) => (
            <div
              className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-3 shadow-sm"
              key={item.id}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.2rem] bg-slate-100">
                <img
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                  src={item.imageUrl}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
