import { defineConfig } from "drizzle-kit";
import dotenv from "dotenv";

// Load .env.local BEFORE accessing process.env.DATABASE_URL
// This ensures drizzle-kit works when run directly (npx drizzle-kit push)
dotenv.config({ path: ".env.local" });

/**
 * IMPORTANT: Use .ts config (not .json) so process.env is properly resolved.
 *
 * PREVIOUS BUG (silent exit/hang):
 * The old `drizzle.config.json` used `"url": "${DATABASE_URL}"` as a literal string.
 * JSON does NOT support environment variable interpolation — `${DATABASE_URL}` was
 * passed verbatim to the pg driver, causing it to hang indefinitely while trying
 * to connect to a database literally named "${DATABASE_URL}".
 *
 * This .ts config reads process.env.DATABASE_URL at runtime, which works correctly.
 * We also explicitly load dotenv here so the config works even when run directly
 * without the package.json wrapper scripts.
 *
 * NOTE: Neon pooler URLs (with -pooler) can cause drizzle-kit to hang during
 * schema introspection. This config automatically uses the non-pooler URL for
 * drizzle-kit operations while keeping the pooler URL for the app runtime.
 *
 * NOTE 2: Added sslmode=verify-full to prevent pg driver warnings and potential
 * connection hangs with newer pg versions.
 */
const rawUrl = process.env.DATABASE_URL!;
// Neon pooler URLs end with "-pooler" before the domain — remove it for drizzle-kit
let dbUrl = rawUrl.includes("-pooler") ? rawUrl.replace("-pooler", "") : rawUrl;
// Ensure sslmode=verify-full for reliable connections (pg v9+ compatibility)
if (!dbUrl.includes("sslmode=")) {
  const separator = dbUrl.includes("?") ? "&" : "?";
  dbUrl = `${dbUrl}${separator}sslmode=verify-full`;
} else if (dbUrl.includes("sslmode=require")) {
  dbUrl = dbUrl.replace("sslmode=require", "sslmode=verify-full");
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  dbCredentials: {
    url: dbUrl,
  },
  // Optional: verbose output helps debug connection issues
  verbose: true,
  // Optional: strict mode asks for confirmation on destructive changes
  strict: true,
});