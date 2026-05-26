import type { FooterContent } from "@/types/landing";

export function SiteFooter({ data }: { data: FooterContent }) {
  return (
    <footer className="bg-slate-900 px-5 py-10 text-slate-300 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 text-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-black text-white">{data.brandLine}</p>
            <p className="mt-2">{data.contactLine}</p>
          </div>
          <p className="max-w-xl text-slate-400 md:text-right">{data.legalLine}</p>
        </div>

        {data.disclaimer ? (
          <p className="mt-8 border-t border-slate-700/80 pt-6 text-center text-xs leading-relaxed text-slate-500">
            {data.disclaimer}
          </p>
        ) : null}
      </div>
    </footer>
  );
}
