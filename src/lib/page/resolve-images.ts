import { buildCloudinaryUrl } from "@/lib/cloudinary/url";
import type { LandingPageContent } from "@/types/landing";

type AssetMap = Record<string, string>;

function urlFromPublicId(publicId: string | null | undefined, fallback: string) {
  if (!publicId) return fallback;
  return buildCloudinaryUrl(publicId) ?? fallback;
}

/** Apply media_assets public_ids onto content (trainer photo, gallery, feature image). */
export function resolveContentImages(
  content: LandingPageContent,
  assets: AssetMap,
): LandingPageContent {
  const trainerPhotoId =
    content.trainer.photoPublicId ?? assets["trainer-photo"] ?? null;

  return {
    ...content,
    trainer: {
      ...content.trainer,
      photoUrl: urlFromPublicId(trainerPhotoId, content.trainer.photoUrl),
    },
    feature: {
      ...content.feature,
      imageUrl: content.feature.imagePublicId
        ? urlFromPublicId(content.feature.imagePublicId, content.feature.imageUrl ?? "")
        : content.feature.imageUrl,
    },
    gallery: {
      ...content.gallery,
      items: content.gallery.items.map((item) => {
        const key = `gallery-${item.id}`;
        const publicId = item.imagePublicId ?? assets[key] ?? null;
        return {
          ...item,
          imageUrl: urlFromPublicId(publicId, item.imageUrl),
        };
      }),
    },
  };
}
