import "server-only";

import { CLIENT_SLUG } from "@/config/site";
import { defaultContent, defaultLayout } from "@/content/landing.defaults";
import { applyYoutubeUrls } from "@/content/youtube-videos";
import { getPrisma, hasDatabase } from "@/lib/db/prisma";
import { resolveContentImages } from "@/lib/page/resolve-images";
import type { LandingPageContent, LandingPageData, PageLayoutSection } from "@/types/landing";

function parseContent(raw: unknown): LandingPageContent {
  if (!raw || typeof raw !== "object") return defaultContent;
  const merged = { ...defaultContent, ...(raw as LandingPageContent) };
  return {
    ...merged,
    footer: { ...defaultContent.footer, ...merged.footer },
  };
}

const staticDemoData: LandingPageData = {
  layout: defaultLayout,
  content: defaultContent,
};

export async function getLandingPageData(): Promise<LandingPageData> {
  if (!hasDatabase()) {
    return staticDemoData;
  }

  try {
    const prisma = getPrisma();
    const client = await prisma.client.findUnique({
      where: { slug: CLIENT_SLUG },
      include: {
        landingPages: {
          where: { slug: "main" },
          include: {
            layoutSections: { orderBy: { sortOrder: "asc" } },
          },
        },
        mediaAssets: true,
      },
    });

    if (!client?.landingPages[0]) {
      return staticDemoData;
    }

    const page = client.landingPages[0];
    const assetMap = Object.fromEntries(
      client.mediaAssets.map((a) => [a.assetKey, a.publicId]),
    );

    const layout: PageLayoutSection[] =
      page.layoutSections.length > 0
        ? page.layoutSections.map((row) => ({
            id: row.id,
            sectionType: row.sectionType as PageLayoutSection["sectionType"],
            sortOrder: row.sortOrder,
            isVisible: row.isVisible,
          }))
        : defaultLayout;

    const content = applyYoutubeUrls(
      resolveContentImages(parseContent(page.content), assetMap),
    );

    return { layout, content };
  } catch {
    // Invalid/unreachable DATABASE_URL on Vercel — show static demo site, no crash
    return staticDemoData;
  }
}
