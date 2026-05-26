export const CLIENT_SLUG =
  process.env.CLIENT_SLUG?.trim() || "dr-anand-hypnosis";

export const APP_ENV = process.env.APP_ENV?.trim() || "production";

export function cloudinaryFolder(context = "landing-page") {
  return `${APP_ENV}/${CLIENT_SLUG}/${context}`;
}

export function cloudinaryTags(assetKey: string, context = "landing-page") {
  return [
    `client:${CLIENT_SLUG}`,
    `env:${APP_ENV}`,
    `type:${context}`,
    `asset:${assetKey}`,
  ];
}
