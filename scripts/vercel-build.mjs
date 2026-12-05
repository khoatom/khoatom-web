import { execSync } from "node:child_process";

const env = { ...process.env };

// Support Neon (DATABASE_URL / DATABASE_URL_UNPOOLED), Supabase & Vercel Postgres env var names
const pooledUrl =
  env.POSTGRES_PRISMA_URL?.trim() ||
  env.POSTGRES_URL?.trim() ||
  env.DATABASE_URL?.trim() ||
  "";

const directUrl =
  env.POSTGRES_URL_NON_POOLING?.trim() ||
  env.DATABASE_URL_UNPOOLED?.trim() ||
  env.POSTGRES_URL?.trim() ||
  env.DATABASE_URL?.trim() ||
  "";

if (pooledUrl && !env.POSTGRES_PRISMA_URL) {
  env.POSTGRES_PRISMA_URL = pooledUrl;
}
if (directUrl && !env.POSTGRES_URL_NON_POOLING) {
  env.POSTGRES_URL_NON_POOLING = directUrl;
}

function run(cmd) {
  console.log(`\n> ${cmd}`);
  execSync(cmd, { stdio: "inherit", env });
}

// 1. Always generate Prisma Client first
run("npx prisma generate");

// 2. If Postgres is configured, ensure schema tables exist and seed once when DB is empty
if (env.POSTGRES_PRISMA_URL) {
  console.log("\n[vercel-build] PostgreSQL detected — syncing schema (prisma db push)...");
  run("npx prisma db push --skip-generate");

  console.log("[vercel-build] Checking if initial seed is required...");
  run("npx tsx prisma/seed.ts");
} else {
  console.warn(
    "\n[vercel-build] WARNING: No PostgreSQL URL found (POSTGRES_PRISMA_URL / DATABASE_URL). Skipping db push & seed.",
  );
}

// 3. Build Next.js application
run("npx next build");
