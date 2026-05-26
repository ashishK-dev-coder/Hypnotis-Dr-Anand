/**
 * Build optimized delivery URLs from Cloudinary public_id (never store full URLs in DB).
 */
export function buildCloudinaryUrl(
  publicId: string,
  options?: { width?: number; height?: number; crop?: string },
) {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  if (!cloudName) return null;

  const transforms = ["f_auto", "q_auto"];
  if (options?.width) transforms.push(`w_${options.width}`);
  if (options?.height) transforms.push(`h_${options.height}`);
  if (options?.crop) transforms.push(`c_${options.crop}`);

  const segment = transforms.join(",");
  const encodedId = publicId.split("/").map(encodeURIComponent).join("/");

  return `https://res.cloudinary.com/${cloudName}/image/upload/${segment}/${encodedId}`;
}

export function hasCloudinary() {
  return Boolean(process.env.CLOUDINARY_CLOUD_NAME);
}
