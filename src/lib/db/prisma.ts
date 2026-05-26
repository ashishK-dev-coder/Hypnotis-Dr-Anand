import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined };

/** True only when DATABASE_URL is set to a real connection string (not .env.example placeholders). */
export function hasDatabase() {
  return isValidDatabaseUrl(process.env.DATABASE_URL);
}

export function isValidDatabaseUrl(url?: string | null): boolean {
  const value = url?.trim();
  if (!value) return false;

  const lower = value.toLowerCase();

  const placeholders = ["@host:", "user:password@", "://user:", "@localhost:3306/database_name"];
  if (placeholders.some((p) => lower.includes(p))) return false;
  if (lower.includes("@host:3306")) return false;

  try {
    const parsed = new URL(value.replace(/^mysql:\/\//, "http://"));
    const host = parsed.hostname;
    if (!host || host === "host") return false;
    return parsed.pathname.length > 1;
  } catch {
    return false;
  }
}

/** Lazy client — only created when DATABASE_URL is valid (safe for Vercel demo without MySQL). */
export function getPrisma(): PrismaClient {
  if (!hasDatabase()) {
    throw new Error("DATABASE_URL is not configured");
  }

  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient();
  }

  return globalForPrisma.prisma;
}
