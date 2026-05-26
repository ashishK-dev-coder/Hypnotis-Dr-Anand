export type SectionType =
  | "hero"
  | "trainer"
  | "feature"
  | "trust"
  | "video"
  | "testimonials"
  | "outcomes"
  | "curriculum"
  | "inclusions"
  | "booking"
  | "gallery"
  | "faq"
  | "final-cta";

export type PageLayoutSection = {
  id: string;
  sectionType: SectionType;
  sortOrder: number;
  isVisible: boolean;
};

export type HighlightItem = { label: string; value: string };

export type HeroContent = {
  eyebrow: string;
  mainHeading: string;
  subLine1: string;
  subLine2: string;
  subLine3: string;
  subheading: string;
  trustLine1: string;
  trustLine2: string;
  buttonText: string;
  buttonLink: string;
  lunchNote: string;
  highlights: HighlightItem[];
  backgroundImagePublicId?: string | null;
};

export type TrainerContent = {
  eyebrow: string;
  trainerName: string;
  heading: string;
  bio: string;
  photoUrl: string;
  photoPublicId?: string | null;
  credentialOne: string;
  credentialTwo: string;
  featureNote: string;
};

export type FeatureContent = {
  eyebrow: string;
  heading: string;
  description: string;
  bullets: string[];
  imageUrl?: string | null;
  imagePublicId?: string | null;
};

export type StatItem = { value: string; label: string };

export type TrustContent = {
  eyebrow: string;
  heading: string;
  stats: StatItem[];
};

export type VideoItem = {
  id: string;
  title: string;
  embedUrl: string;
  description: string;
};

export type PreviewVideoContent = {
  eyebrow: string;
  heading: string;
  body: string;
  embedUrl: string;
  embedTitle: string;
  btn1Text: string;
  btn1Href: string;
  btn2Text: string;
  btn2Href: string;
};

export type VideoTestimonialsContent = {
  eyebrow: string;
  heading: string;
  videos: VideoItem[];
};

export type OutcomeItem = { title: string; text: string };

export type OutcomesContent = {
  eyebrow: string;
  heading: string;
  items: OutcomeItem[];
};

export type CurriculumDay = {
  day: string;
  title: string;
  topics: string[];
};

export type CurriculumContent = {
  eyebrow: string;
  heading: string;
  days: CurriculumDay[];
};

export type InclusionsContent = {
  eyebrow: string;
  heading: string;
  items: string[];
};

export type GalleryItem = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imagePublicId?: string | null;
};

export type GalleryContent = {
  eyebrow: string;
  heading: string;
  items: GalleryItem[];
};

export type FaqItem = { question: string; answer: string };

export type FaqContent = {
  eyebrow: string;
  heading: string;
  items: FaqItem[];
};

export type BookingContent = {
  eyebrow: string;
  heading: string;
  subheading: string;
  priceLabel: string;
  priceValue: string;
  reservePrefix: string;
  reserveAmount: string;
  primaryCta: string;
  whatsappUrl: string;
  whatsappButtonText: string;
  guaranteeText: string;
};

export type FinalCtaContent = {
  eyebrow: string;
  heading: string;
  body: string;
  buttonText: string;
  buttonHref: string;
};

export type AnnouncementBarContent = {
  text: string;
  ctaText: string;
  ctaHref: string;
};

export type FooterContent = {
  brandLine: string;
  contactLine: string;
  legalLine: string;
  disclaimer: string;
};

export type LandingPageContent = {
  announcementBar: AnnouncementBarContent;
  footer: FooterContent;
  hero: HeroContent;
  trainer: TrainerContent;
  feature: FeatureContent;
  trust: TrustContent;
  previewVideo: PreviewVideoContent;
  videoTestimonials: VideoTestimonialsContent;
  outcomes: OutcomesContent;
  curriculum: CurriculumContent;
  inclusions: InclusionsContent;
  gallery: GalleryContent;
  faq: FaqContent;
  booking: BookingContent;
  finalCta: FinalCtaContent;
};

export type LandingPageData = {
  layout: PageLayoutSection[];
  content: LandingPageContent;
};
