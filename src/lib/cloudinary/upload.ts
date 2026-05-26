import { cloudinaryFolder, cloudinaryTags } from "@/config/site";
import { getCloudinary, hasCloudinaryCredentials } from "@/lib/cloudinary/client";

export type UploadResult = {
  publicId: string;
  secureUrl: string;
};

/**
 * Upload a client asset to: {env}/{client_slug}/landing-page/{assetKey}
 * Tags: client:, env:, type:, asset:
 */
export async function uploadClientAsset(
  file: File,
  assetKey: string,
  context = "landing-page",
): Promise<UploadResult> {
  if (!hasCloudinaryCredentials()) {
    throw new Error("Cloudinary environment variables are not configured.");
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Only image uploads are allowed.");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image must be smaller than 5MB.");
  }

  const folder = cloudinaryFolder(context);
  const bytes = Buffer.from(await file.arrayBuffer());
  const dataUri = `data:${file.type};base64,${bytes.toString("base64")}`;

  const result = await getCloudinary().uploader.upload(dataUri, {
    folder,
    public_id: assetKey,
    tags: cloudinaryTags(assetKey, context),
    overwrite: true,
    resource_type: "image",
  });

  return {
    publicId: result.public_id,
    secureUrl: result.secure_url,
  };
}
