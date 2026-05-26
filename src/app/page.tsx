import { MessageCircle } from "lucide-react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { getLandingPageData } from "@/lib/page/load-page";

export default async function HomePage() {
  const { layout, content } = await getLandingPageData();

  const visibleSections = layout
    .filter((s) => s.isVisible)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <main className="min-h-screen overflow-hidden break-words bg-slate-50 font-sans text-slate-950">
      <a
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-4 z-[60] inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-900/30 transition-all hover:-translate-y-1 hover:bg-emerald-400 sm:right-5 sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3 sm:font-black"
        href={content.booking.whatsappUrl}
        rel="noopener noreferrer"
        target="_blank"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      <AnnouncementBar data={content.announcementBar} />

      {visibleSections.map((section) => (
        <SectionRenderer
          content={content}
          key={section.id}
          sectionType={section.sectionType}
        />
      ))}

      <SiteFooter data={content.footer} />
    </main>
  );
}
