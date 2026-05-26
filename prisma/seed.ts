import { PrismaClient } from "@prisma/client";
import { defaultContent, defaultLayout } from "../src/content/landing.defaults";

const CLIENT_SLUG = process.env.CLIENT_SLUG?.trim() || "dr-anand-hypnosis";

const prisma = new PrismaClient();

async function main() {
  const client = await prisma.client.upsert({
    where: { slug: CLIENT_SLUG },
    create: {
      slug: CLIENT_SLUG,
      name: "Dr. Anand Kharat — Hypnosis Workshop",
    },
    update: {
      name: "Dr. Anand Kharat — Hypnosis Workshop",
    },
  });

  const landingPage = await prisma.landingPage.upsert({
    where: {
      clientId_slug: { clientId: client.id, slug: "main" },
    },
    create: {
      clientId: client.id,
      slug: "main",
      content: defaultContent,
    },
    update: {
      content: defaultContent,
    },
  });

  for (const section of defaultLayout) {
    await prisma.pageLayoutSection.upsert({
      where: { id: section.id },
      create: {
        id: section.id,
        landingPageId: landingPage.id,
        sectionType: section.sectionType,
        sortOrder: section.sortOrder,
        isVisible: section.isVisible,
      },
      update: {
        sortOrder: section.sortOrder,
        isVisible: section.isVisible,
        sectionType: section.sectionType,
      },
    });
  }

  console.log(`Seeded client "${CLIENT_SLUG}" and landing page "main".`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
