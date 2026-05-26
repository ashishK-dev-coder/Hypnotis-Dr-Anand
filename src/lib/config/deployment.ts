import { hasDatabase } from "@/lib/db/prisma";

/** Vercel demo / preview — no MySQL required. Set DEMO_MODE=true on Vercel optionally. */
export function isDemoMode() {
  if (process.env.DEMO_MODE === "true") return true;
  return !hasDatabase();
}

export const demoBookingSuccessMessage =
  "Thank you! Your booking request was received. Our team will contact you shortly.";
