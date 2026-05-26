# Cloudinary multi-client guide

## Folder path

```text
production/dr-anand-hypnosis/landing-page/trainer-photo
```

Built by `cloudinaryFolder()` in `src/config/site.ts`.

## Upload (server)

```ts
import { uploadClientAsset } from "@/lib/cloudinary/upload";

const { publicId } = await uploadClientAsset(file, "trainer-photo");
// Save publicId to media_assets.asset_key = "trainer-photo"
```

## Render (front-end)

```ts
import { buildCloudinaryUrl } from "@/lib/cloudinary/url";

const url = buildCloudinaryUrl(publicId, { width: 800 });
```

## Database rule

**Store `public_id` only** in `media_assets.public_id`. Never store `secure_url` as the source of truth.

## Migrating local images

1. Upload each file with `uploadClientAsset(file, "gallery-workshop-1")`.
2. Insert row in `media_assets` with matching `asset_key`.
3. Optional: set `imagePublicId` on gallery items inside `landing_pages.content` JSON.

The loader in `resolve-images.ts` merges `media_assets` into section image URLs on each request.
