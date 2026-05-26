import type { LandingPageContent } from "@/types/landing";

/**
 * ============================================================
 *  VIDEOS & TESTIMONIAL TEXT — edit everything here
 * ============================================================
 *
 * YouTube link formats:
 *   • https://www.youtube.com/watch?v=VIDEO_ID
 *   • https://youtu.be/VIDEO_ID
 *   • https://www.youtube.com/embed/VIDEO_ID
 *   • VIDEO_ID only (e.g. fyoZPv8xpCo)
 *
 * After saving, refresh the site. Applies even when using MySQL.
 */

export const youtubeVideos = {
  /** Main video teaser (large autoplay section) */
  teaser: {
    url: "https://www.youtube.com/watch?v=fyoZPv8xpCo",
    /** Start at this second (0 = from beginning) */
    startSeconds: 56,
  },

  /** Testimonial section headings (optional — leave empty to keep defaults) */
  testimonialSection: {
    eyebrow: "Testimonial video",
    heading: "Real demonstrations, real experiences",
  },

  /**
   * Testimonial cards — order is card1 → card4 (left to right on desktop)
   * Edit url, title (thumbnail label), and description (text under stars)
   */
  testimonials: {
    card1: {
      id: "testimonial-experience-1",
      url: "https://www.youtube.com/watch?v=gLtVdNRhzpQ",
      title: "शानदार, ज्ञानवर्धक और आत्मविश्वास बढ़ाने वाला अनुभव",
      description:
        "मेरा अनुभव बहुत ही शानदार, ज्ञानवर्धक और आत्मविश्वास बढ़ाने वाला रहा। Dr. Anand Ji हर विषय को इतनी आसान और सरल भाषा में समझाते हैं कि सीखना बेहद सहज हो जाता है। वह हर सवाल का गहराई से जवाब देते हैं, जिससे कभी भी Confusion महसूस नहीं होता। ऐसा बिल्कुल नहीं लगता कि हम कुछ नया सीख रहे हैं, क्योंकि सीखते-सीखते ही Practically Hypnosis करना शुरू हो जाता है।",
    },
    card2: {
      id: "testimonial-training-2",
      url: "https://www.youtube.com/watch?v=rvpjs-h1ygw&t=65",
      title: "यह Training जीवन बदलने वाला अनुभव साबित हुई",
      description:
        "यह Training सच में जीवन बदलने वाला अनुभव साबित हुई। ऑनलाइन होने के बावजूद सीखाने का तरीका इतना आसान, गहरा और प्रभावशाली था कि मैं हर विषय को अच्छी तरह समझ पाया। आज मैं आत्मविश्वास के साथ स्वयं पर और दूसरों पर भी Hypnosis Techniques का सफल प्रयोग कर रहा हूं।",
    },
    card3: {
      id: "testimonial-workshop-3",
      url: "https://www.youtube.com/watch?v=HdiU4v_eesw",
      title: "इतरांवर संमोहनाचे प्रयोग करण्याचा प्रत्यक्ष अनुभव",
      description:
        "संमोहनाविषयी ज्या गोष्टी आजपर्यंत फक्त ऐकल्या होत्या, त्या या वर्कशॉपमध्ये प्रत्यक्ष अनुभवायला मिळाल्या। फक्त पाहायलाच नाही, तर स्वतः इतरांवर संमोहनाचे प्रयोग करण्याचा प्रत्यक्ष अनुभवही येथे मिळाला, ही माझ्यासाठी अत्यंत खास गोष्ट होती। डॉ. आनंद सरांनी अतिशय मोलाचे आणि सखोल ज्ञान दिले आहे। खरंतर त्यांनी दिलेल्या ज्ञानाच्या तुलनेत घेतली जाणारी फीस अत्यंत कमी आहे, असे मला मनापासून वाटते।",
    },
    card4: {
      id: "testimonial-guru-4",
      url: "https://www.youtube.com/watch?v=lbfeY5lAeP8&t=1",
      title: "वे वास्तव में एक उत्कृष्ट Hypnosis Guru और Mentor हैं",
      description:
        "मैंने लगभग 1 वर्ष पहले Dr. Anand Ji का सम्मोहन कोर्स सीखा था और तब से इस विद्या का उपयोग अनेक Patients पर करने का अवसर मिला। सम्मोहन तकनीकों के माध्यम से मुझे कई मामलों में सटीक और सकारात्मक परिणाम देखने को मिले। Dr. Anand Ji का सिखाने का तरीका बेहद अद्भुत है। उनकी बातों में अपनापन, सहजता और गहराई है। वे कठिन विषयों को भी बहुत सरल शब्दों में समझाते हैं और विद्यार्थियों से तुरंत जुड़ जाते हैं। वे वास्तव में एक उत्कृष्ट Hypnosis Guru और Mentor हैं।",
    },
  },
} as const;

// ——— Helpers (no need to edit below) ———

export function extractYouTubeVideoId(input: string): string | null {
  const value = input.trim();
  if (!value) return null;

  if (/^[\w-]{11}$/.test(value)) return value;

  try {
    const url = new URL(value);
    if (url.hostname.includes("youtu.be")) {
      return url.pathname.slice(1).split("/")[0] || null;
    }
    if (url.pathname.includes("/embed/")) {
      return url.pathname.split("/embed/")[1]?.split("/")[0] ?? null;
    }
    return url.searchParams.get("v");
  } catch {
    return null;
  }
}

export function toEmbedUrl(input: string, startSeconds?: number): string {
  const id = extractYouTubeVideoId(input);
  if (!id) return input;

  const params = new URLSearchParams();
  if (startSeconds && startSeconds > 0) {
    params.set("start", String(startSeconds));
  }
  const query = params.toString();
  return `https://www.youtube.com/embed/${id}${query ? `?${query}` : ""}`;
}

const TESTIMONIAL_CARD_KEYS = ["card1", "card2", "card3", "card4"] as const;

function buildTestimonialVideos() {
  return TESTIMONIAL_CARD_KEYS.map((key) => {
    const card = youtubeVideos.testimonials[key];
    return {
      id: card.id,
      title: card.title,
      description: card.description,
      embedUrl: toEmbedUrl(card.url),
    };
  });
}

/** Apply video URLs + testimonial text from this file onto page content. */
export function applyYoutubeUrls(content: LandingPageContent): LandingPageContent {
  const section = youtubeVideos.testimonialSection;

  return {
    ...content,
    previewVideo: {
      ...content.previewVideo,
      embedUrl: toEmbedUrl(youtubeVideos.teaser.url, youtubeVideos.teaser.startSeconds),
    },
    videoTestimonials: {
      ...content.videoTestimonials,
      eyebrow: section.eyebrow || content.videoTestimonials.eyebrow,
      heading: section.heading || content.videoTestimonials.heading,
      videos: buildTestimonialVideos(),
    },
  };
}
