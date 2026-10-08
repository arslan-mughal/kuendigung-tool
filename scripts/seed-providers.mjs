// Usage:
//   1. cp scripts/data/providers.example.json scripts/data/providers.json
//   2. fill in verified data (see the checklist in README / schema.prisma)
//   3. npm run seed-providers
// Upserts by slug, so re-running updates existing rows and never duplicates.
import "dotenv/config";
import { existsSync, readFileSync } from "node:fs";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set — add your Neon connection string to .env.");
  process.exit(1);
}

const file = new URL("./data/providers.json", import.meta.url);
if (!existsSync(file)) {
  console.error(
    "scripts/data/providers.json not found. Copy providers.example.json to providers.json and fill it in."
  );
  process.exit(1);
}

const providers = JSON.parse(readFileSync(file, "utf8"));
const required = ["slug", "name", "category", "addressLine1", "postalCode", "city", "noticePeriod", "bgbClause"];
const problems = [];
const seen = new Set();

providers.forEach((p, i) => {
  const label = `#${i + 1} (${p.slug ?? "ohne slug"})`;
  for (const key of required) {
    if (typeof p[key] !== "string" || !p[key].trim()) problems.push(`${label}: "${key}" fehlt`);
    else if (/TODO|EXAMPLE/i.test(p[key])) problems.push(`${label}: "${key}" enthält noch einen Platzhalter`);
  }
  if (p.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug))
    problems.push(`${label}: slug nur Kleinbuchstaben, Ziffern und Bindestriche`);
  if (p.slug && seen.has(p.slug)) problems.push(`${label}: slug doppelt`);
  seen.add(p.slug);
  if (p.postalCode && !/^\d{5}$/.test(p.postalCode)) problems.push(`${label}: PLZ muss 5 Ziffern haben`);
  if (p.cancellationButtonUrl) {
    if (/TODO|EXAMPLE/i.test(p.cancellationButtonUrl) || !/^https:\/\//.test(p.cancellationButtonUrl))
      problems.push(`${label}: cancellationButtonUrl muss eine echte https-URL sein (oder weglassen)`);
  }
});

if (problems.length) {
  console.error("Abbruch — bitte korrigieren:\n" + problems.map((x) => " - " + x).join("\n"));
  process.exit(1);
}

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

for (const p of providers) {
  const data = {
    slug: p.slug.trim(),
    name: p.name.trim(),
    category: p.category.trim(),
    addressLine1: p.addressLine1.trim(),
    postalCode: p.postalCode.trim(),
    city: p.city.trim(),
    cancellationButtonUrl: p.cancellationButtonUrl?.trim() || null,
    noticePeriod: p.noticePeriod.trim(),
    bgbClause: p.bgbClause.trim(),
  };
  await prisma.provider.upsert({ where: { slug: data.slug }, create: data, update: data });
  console.log(`Seeded: ${data.slug}`);
}

await prisma.$disconnect();
console.log(`Done — ${providers.length} providers seeded.`);
