import "dotenv/config";
import crypto from "node:crypto";
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaNeon } from "@prisma/adapter-neon";

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_SEED_PASSWORD;

if (!email || !password) {
  console.error(
    "Set ADMIN_EMAIL and ADMIN_SEED_PASSWORD in .env before running this script."
  );
  process.exit(1);
}

if (!process.env.DATABASE_URL) {
  console.error("DATABASE_URL is not set — add your Neon connection string to .env.");
  process.exit(1);
}

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const passwordHash = hashPassword(password);

await prisma.adminUser.upsert({
  where: { email },
  create: { email, passwordHash },
  update: { passwordHash },
});

console.log(`Admin user ready: ${email}`);
console.log(
  "Remove ADMIN_SEED_PASSWORD from .env now — it's no longer needed and shouldn't be kept around in plaintext."
);

await prisma.$disconnect();
