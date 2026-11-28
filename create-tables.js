const { Pool } = require('pg');

const databaseUrl = "postgresql://neondb_owner:npg_kyOSKoZ6A7PG@ep-tiny-night-bhddvxbz-pooler.c-10.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

const pool = new Pool({
  connectionString: databaseUrl,
  max: 1,
  connectionTimeoutMillis: 30000,
  idleTimeoutMillis: 30000,
});

const schema = `
-- Settings table
CREATE TABLE IF NOT EXISTS "settings" (
    "id" SERIAL PRIMARY KEY,
    "key" TEXT NOT NULL UNIQUE,
    "value" TEXT NOT NULL DEFAULT ''
);

-- Skills table
CREATE TABLE IF NOT EXISTS "skills" (
    "id" SERIAL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "level" INTEGER NOT NULL DEFAULT 90,
    "icon" TEXT NOT NULL DEFAULT 'star',
    "description" TEXT NOT NULL DEFAULT '',
    "sort_order" INTEGER NOT NULL DEFAULT 0
);

-- Services table
CREATE TABLE IF NOT EXISTS "services" (
    "id" SERIAL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "image_url" TEXT NOT NULL DEFAULT '',
    "icon" TEXT NOT NULL DEFAULT 'sparkles',
    "sort_order" INTEGER NOT NULL DEFAULT 0
);

-- Partners table
CREATE TABLE IF NOT EXISTS "partners" (
    "id" SERIAL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "logo_url" TEXT NOT NULL DEFAULT '',
    "website" TEXT NOT NULL DEFAULT '',
    "facebook" TEXT NOT NULL DEFAULT '',
    "instagram" TEXT NOT NULL DEFAULT '',
    "sort_order" INTEGER NOT NULL DEFAULT 0
);

-- Gallery Items table
CREATE TABLE IF NOT EXISTS "gallery_items" (
    "id" SERIAL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL DEFAULT '',
    "url" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'image',
    "category" TEXT NOT NULL DEFAULT 'أعمال',
    "sort_order" INTEGER NOT NULL DEFAULT 0
);

-- Social Links table
CREATE TABLE IF NOT EXISTS "social_links" (
    "id" SERIAL PRIMARY KEY,
    "platform" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "url" TEXT NOT NULL DEFAULT '#',
    "sort_order" INTEGER NOT NULL DEFAULT 0
);

-- Custom Sections table
CREATE TABLE IF NOT EXISTS "custom_sections" (
    "id" SERIAL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "subtitle" TEXT NOT NULL DEFAULT '',
    "content" TEXT NOT NULL DEFAULT '',
    "image_url" TEXT NOT NULL DEFAULT '',
    "layout" TEXT NOT NULL DEFAULT 'text',
    "visible" BOOLEAN NOT NULL DEFAULT TRUE,
    "sort_order" INTEGER NOT NULL DEFAULT 0
);

-- Messages table
CREATE TABLE IF NOT EXISTS "messages" (
    "id" SERIAL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "subject" TEXT NOT NULL DEFAULT '',
    "message" TEXT NOT NULL,
    "read" BOOLEAN NOT NULL DEFAULT FALSE,
    "created_at" TIMESTAMP DEFAULT NOW()
);

-- NextAuth: Users table
CREATE TABLE IF NOT EXISTS "users" (
    "id" VARCHAR(255) NOT NULL PRIMARY KEY,
    "name" TEXT,
    "email" VARCHAR(255) NOT NULL UNIQUE,
    "email_verified" TIMESTAMP,
    "image" TEXT
);

-- NextAuth: Accounts table
CREATE TABLE IF NOT EXISTS "accounts" (
    "user_id" VARCHAR(255) NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
    "type" VARCHAR(255) NOT NULL,
    "provider" VARCHAR(255) NOT NULL,
    "provider_account_id" VARCHAR(255) NOT NULL,
    "refresh_token" TEXT,
    "access_token" TEXT,
    "expires_at" INTEGER,
    "token_type" VARCHAR(255),
    "scope" TEXT,
    "id_token" TEXT,
    "session_state" TEXT,
    PRIMARY KEY ("provider", "provider_account_id")
);

-- NextAuth: Sessions table
CREATE TABLE IF NOT EXISTS "sessions" (
    "session_token" VARCHAR(255) NOT NULL PRIMARY KEY,
    "user_id" VARCHAR(255) NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
    "expires" TIMESTAMP NOT NULL
);

-- NextAuth: Verification Tokens table
CREATE TABLE IF NOT EXISTS "verification_tokens" (
    "identifier" VARCHAR(255) NOT NULL,
    "token" VARCHAR(255) NOT NULL UNIQUE,
    "expires" TIMESTAMP NOT NULL
);

-- NextAuth: Authenticators table
CREATE TABLE IF NOT EXISTS "authenticators" (
    "credential_id" VARCHAR(255) NOT NULL UNIQUE,
    "user_id" VARCHAR(255) NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
    "provider_account_id" VARCHAR(255) NOT NULL,
    "credential_public_key" TEXT NOT NULL,
    "counter" INTEGER NOT NULL,
    "credential_device_type" VARCHAR(255) NOT NULL,
    "credential_backed_up" BOOLEAN NOT NULL,
    "transports" VARCHAR(255)
);
`;

async function createTables() {
  console.log('Creating tables in Neon database...');
  try {
    const client = await pool.connect();
    console.log('✅ Connected successfully!');

    await client.query(schema);
    console.log('✅ All tables created successfully!');

    // Verify tables
    const tables = await client.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    console.log('\nCreated tables:');
    tables.rows.forEach(row => console.log('  -', row.table_name));

    client.release();
    await pool.end();
  } catch (error) {
    console.error('❌ Failed to create tables:', error.message);
    process.exit(1);
  }
}

createTables();