import type { LandingPageContent, PageLayoutSection } from "@/types/landing";
import { applyYoutubeUrls } from "@/content/youtube-videos";

export const defaultLayout: PageLayoutSection[] = [
  { id: "hero", sectionType: "hero", sortOrder: 10, isVisible: true },
  { id: "trainer", sectionType: "trainer", sortOrder: 20, isVisible: true },
  { id: "feature", sectionType: "feature", sortOrder: 30, isVisible: true },
  { id: "trust", sectionType: "trust", sortOrder: 40, isVisible: true },
  { id: "video", sectionType: "video", sortOrder: 50, isVisible: true },
  { id: "testimonials", sectionType: "testimonials", sortOrder: 60, isVisible: true },
  { id: "outcomes", sectionType: "outcomes", sortOrder: 70, isVisible: true },
  { id: "curriculum", sectionType: "curriculum", sortOrder: 80, isVisible: true },
  { id: "inclusions", sectionType: "inclusions", sortOrder: 90, isVisible: true },
  { id: "booking", sectionType: "booking", sortOrder: 100, isVisible: true },
  { id: "gallery", sectionType: "gallery", sortOrder: 110, isVisible: true },
  { id: "faq", sectionType: "faq", sortOrder: 120, isVisible: true },
  { id: "final-cta", sectionType: "final-cta", sortOrder: 130, isVisible: true },
];

const baseDefaultContent: LandingPageContent = {
  announcementBar: {
    text: "EARLY BIRD OFFER ENDS SOON | 2-Day Certified Hypnosis Mastery Workshop | Lunch Included | Certificate Awarded",
    ctaText: "Book your seat now",
    ctaHref: "#pricing",
  },
  footer: {
    brandLine: "Dr. Anand Foundation, India | HealingLightHub.com",
    contactLine: "[Phone] | [Email] | [WhatsApp]",
    legalLine: "Copyright 2026 Anand Foundation. All rights reserved.",
    disclaimer:
      "This site is not a part of Facebook™ or Facebook™ Inc. FACEBOOK™ is a trademark of FACEBOOK™, Inc. This is a training programme. Results may vary based on individual effort and application.",
  },
  hero: {
    eyebrow: "Pune's most transformative hypnosis training, certified & hands-on",
    mainHeading: "Master the Art of Hypnosis in Just 2 Days.",
    subLine1: "Change Your Mind.",
    subLine2: "Change Your Clients.",
    subLine3: "Change Your Life.",
    subheading:
      "A breakthrough certified workshop for coaches, healers, therapists, and driven professionals ready to harness the extraordinary power of the subconscious mind.",
    trustLine1:
      "Trusted by 1,000+ trained professionals. Rated 4.9/5 by past participants.",
    trustLine2: "Led by Dr. Anand Kharat | India's Master of Masters in Hypnosis",
    buttonText: "Claim your early bird seat",
    buttonLink: "#pricing",
    lunchNote: "Lunch & Certificate Included. Seats strictly limited.",
    highlights: [
      { label: "Dates", value: "14-15 June 2026" },
      { label: "Venue", value: "Pune, Maharashtra" },
      { label: "Timing", value: "10:00 AM - 6:00 PM" },
      { label: "Language", value: "Hindi, Marathi & English" },
      { label: "Certificate", value: "Internationally Recognised" },
      { label: "Seats", value: "Strictly Limited" },
    ],
  },
  trainer: {
    eyebrow: "Trainer bio",
    trainerName: "Dr. Anand Kharat",
    heading: "Meet Your Trainer: Dr. Anand Kharat",
    bio: "Master of Masters in Hypnosis, 10+ years experience, and Founder of Healing Light Hub. Dr. Anand Kharat has trained professionals across India through practical, safe, and transformation-focused hypnosis education.",
    photoUrl: "/images/trainer/dr-anand-kharat.jpg",
    credentialOne: "Certified Clinical Hypnotherapist",
    credentialTwo: "Master NLP Practitioner",
    featureNote:
      "Featured in ANI News: 10 Change-Maker Indian Influential Personalities 2023.",
  },
  feature: {
    eyebrow: "Workshop experience",
    heading:
      "Learn Hypnosis Through Real Practice, Live Energy, and Guided Demonstrations",
    description:
      "This workshop is designed to make every participant feel the work, see the method, and understand how subconscious transformation happens in a safe, structured room.",
    bullets: [
      "Live demonstrations instead of theory-only teaching",
      "Hands-on practice with guided correction",
      "Ancient energy work blended with modern hypnosis methods",
      "Beginner-friendly flow in Hindi, Marathi, and English",
    ],
    imageUrl: "/images/workshop-experience/workshop-experience.jpg",
  },
  trust: {
    eyebrow: "Trust signals & social proof",
    heading: "Why Thousands Trust Dr. Anand Kharat",
    stats: [
      { value: "4.9 / 5", label: "Average Rating" },
      { value: "1,000+", label: "Professionals Trained" },
      { value: "10+ Years", label: "Clinical & Training Experience" },
      { value: "20+ Cities", label: "Pan-India Participant Reach" },
    ],
  },
  previewVideo: {
    eyebrow: "Video teaser",
    heading: "See What Happens in the Room, And Why It Changes Everything",
    body: "Watch Dr. Anand Kharat demonstrate a live hypnosis session and hear directly from past participants about the transformations they experienced in just 48 hours.",
    embedUrl: "", // set in src/content/youtube-videos.ts
    embedTitle: "See What Happens in the Room — Workshop Preview",
    btn1Text: "Watch testimonials",
    btn1Href: "#video-testimonials",
    btn2Text: "Reserve your seat",
    btn2Href: "#pricing",
  },
  videoTestimonials: {
    eyebrow: "",
    heading: "",
    videos: [],
  },
  outcomes: {
    eyebrow: "What you'll gain",
    heading: "Skills Most Practitioners Spend Years Trying to Acquire",
    items: [
      {
        title: "Instant Induction Techniques",
        text: "Learn practical induction methods you can practice inside the room.",
      },
      {
        title: "Stress, Anxiety & Fear Relief",
        text: "Work with subconscious patterns that keep reactions repeating.",
      },
      {
        title: "Break Habits at the Source",
        text: "Use hypnotic suggestion and structured protocols responsibly.",
      },
      {
        title: "Confidence & Performance",
        text: "Install focus, calm, and confidence for personal goals.",
      },
      {
        title: "Tools for Practitioners",
        text: "Add a powerful modality to coaching or healing work.",
      },
      {
        title: "Personal Transformation",
        text: "Experience self-hypnosis and subconscious change yourself.",
      },
    ],
  },
  curriculum: {
    eyebrow: "The curriculum",
    heading: "Two Days. Zero Fluff. Complete Mastery.",
    days: [
      {
        day: "Day 1",
        title: "Science & Skill",
        topics: ["Subconscious Science", "Inductions", "Deepening", "Self-Hypnosis"],
      },
      {
        day: "Day 2",
        title: "Advanced Application",
        topics: [
          "Group Hypnosis",
          "Post-Hypnotic Suggestions",
          "Classical Methods",
          "Supervised Practice",
        ],
      },
    ],
  },
  inclusions: {
    eyebrow: "Inclusions",
    heading: "Everything You Get When You Register",
    items: [
      "2 Days Live Training",
      "Certified Certificate",
      "Lifetime Community Access",
      "Bonus Resources & Scripts",
      "2 Days Lunch",
      "Workshop Manual",
    ],
  },
  gallery: {
    eyebrow: "Past Workshop Photo Gallery",
    heading: "See the Room, the Practice, and the Energy",
    items: [1, 2, 3, 4, 5, 6].map((n) => ({
      id: `workshop-${n}`,
      imageUrl: `/images/workshop/workshop-${n}.jpg`,
      title: `Workshop photo ${n}`,
      description: "Past workshop moment",
    })),
  },
  faq: {
    eyebrow: "FAQ",
    heading: "Questions Before You Book?",
    items: [
      {
        question: "Do I need prior experience?",
        answer: "No. The workshop is beginner-friendly and structured for first-time learners.",
      },
      {
        question: "Is hypnosis safe?",
        answer:
          "Yes. You will learn safe, ethical, and medically informed methods under supervision.",
      },
      {
        question: "Can I use this professionally?",
        answer:
          "Yes. Coaches, healers, therapists, and wellness professionals can use these tools responsibly.",
      },
      {
        question: "Which language will be used?",
        answer: "The workshop will be conducted in Hindi, Marathi, and English.",
      },
    ],
  },
  booking: {
    eyebrow: "Pricing, booking & guarantees",
    heading: "Your Investment in a Lifelong Skill",
    subheading: "Lock in your seat today before the price increases.",
    priceLabel: "Early Bird",
    priceValue: "Rs. 11,999",
    reservePrefix: "Reserve now with",
    reserveAmount: "Rs. 5,000",
    primaryCta: "Book My Seat Now",
    whatsappUrl: "https://wa.me/",
    whatsappButtonText: "WhatsApp Us to Book",
    guaranteeText: "100% risk-free guarantee after Day 1.",
  },
  finalCta: {
    eyebrow: "Final call to action",
    heading: "Don't Miss This. Seats Are Strictly Limited.",
    body: "You have been looking for a tool that works at a deeper level. This is that training.",
    buttonText: "Lock My Seat Now",
    buttonHref: "#pricing",
  },
};

/** Default copy with YouTube URLs from youtube-videos.ts */
export const defaultContent = applyYoutubeUrls(baseDefaultContent);
