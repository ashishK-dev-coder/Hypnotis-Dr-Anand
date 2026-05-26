import type { LandingPageContent, PageLayoutSection } from "@/types/landing";
import {
  BookingSection,
  CurriculumSection,
  FaqSection,
  FeatureSection,
  FinalCtaSection,
  GallerySection,
  HeroSection,
  InclusionsSection,
  OutcomesSection,
  PreviewVideoSection,
  TrainerSection,
  TrustSection,
  VideoSection,
} from "./index";

export function SectionRenderer({
  content,
  sectionType,
}: {
  content: LandingPageContent;
  sectionType: PageLayoutSection["sectionType"];
}) {
  switch (sectionType) {
    case "hero":
      return <HeroSection data={content.hero} />;
    case "trainer":
      return <TrainerSection data={content.trainer} />;
    case "feature":
      return <FeatureSection data={content.feature} />;
    case "trust":
      return <TrustSection data={content.trust} />;
    case "video":
      return <PreviewVideoSection data={content.previewVideo} />;
    case "testimonials":
      return <VideoSection data={content.videoTestimonials} />;
    case "outcomes":
      return <OutcomesSection data={content.outcomes} />;
    case "curriculum":
      return <CurriculumSection data={content.curriculum} />;
    case "inclusions":
      return <InclusionsSection data={content.inclusions} />;
    case "booking":
      return <BookingSection data={content.booking} />;
    case "gallery":
      return <GallerySection data={content.gallery} />;
    case "faq":
      return <FaqSection data={content.faq} />;
    case "final-cta":
      return <FinalCtaSection booking={content.booking} data={content.finalCta} />;
    default:
      return null;
  }
}
