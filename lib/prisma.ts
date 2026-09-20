import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

// Uses the queryCompiler + driverAdapters preview feature (see schema.prisma)
// so no Rust engine binary is downloaded or shipped — good for serverless
// cold starts on Vercel regardless of environment.
//
// PRODUCTION SWITCH (Neon Postgres): once you move schema.prisma's
// datasource provider to "postgresql", swap this file's adapter to:
//
//   import { PrismaNeon } from "@prisma/adapter-neon";
//   const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL });
//
// (npm install @prisma/adapter-neon @neondatabase/serverless first). This is
// the standard modern Prisma+Neon+Vercel setup, not a workaround.

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createClient() {
  const adapter = new PrismaBetterSqlite3({
    url: process.env.DATABASE_URL ?? "file:./dev.db",
  });
  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
