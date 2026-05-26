import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { CLIENT_SLUG } from "@/config/site";
import { demoBookingSuccessMessage, isDemoMode } from "@/lib/config/deployment";
import { getPrisma } from "@/lib/db/prisma";

const schema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().min(7).max(30),
  seats: z.number().int().min(1).max(20),
  website: z.string().optional(),
  startedAt: z.number().optional(),
});

export async function POST(request: Request) {
  try {
    const payload = schema.parse(await request.json());

    if (payload.website) {
      return NextResponse.json({ message: demoBookingSuccessMessage });
    }

    if (payload.startedAt && Date.now() - payload.startedAt < 1200) {
      return NextResponse.json({ message: "Please try again." }, { status: 429 });
    }

    // Vercel demo: no database — still show success to the visitor
    if (isDemoMode()) {
      return NextResponse.json({ message: demoBookingSuccessMessage });
    }

    try {
      const prisma = getPrisma();
      const client = await prisma.client.findUnique({ where: { slug: CLIENT_SLUG } });

      if (!client) {
        return NextResponse.json({ message: demoBookingSuccessMessage });
      }

      const headerStore = await headers();
      await prisma.lead.create({
        data: {
          clientId: client.id,
          fullName: payload.fullName,
          email: payload.email,
          phone: payload.phone,
          seats: payload.seats,
          source: "landing-page",
          userAgent: headerStore.get("user-agent") || null,
        },
      });

      return NextResponse.json({
        message: "Booking request saved. We will contact you soon.",
      });
    } catch {
      // DB unreachable — don't expose errors to visitors
      return NextResponse.json({ message: demoBookingSuccessMessage });
    }
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : "Invalid booking details." },
      { status: 400 },
    );
  }
}

// Avoid static analysis errors when DATABASE_URL is missing on Vercel
export const dynamic = "force-dynamic";
