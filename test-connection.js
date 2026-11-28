const { Pool } = require('pg');

const databaseUrl = "postgresql://neondb_owner:npg_kyOSKoZ6A7PG@ep-tiny-night-bhddvxbz-pooler.c-10.eu-central-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require";

const pool = new Pool({
  connectionString: databaseUrl,
  max: 1,
  connectionTimeoutMillis: 10000,
  idleTimeoutMillis: 10000,
});

async function testConnection() {
  console.log('Testing connection to Neon...');
  try {
    const client = await pool.connect();
    console.log('✅ Connected successfully!');

    const result = await client.query('SELECT version()');
    console.log('PostgreSQL version:', result.rows[0].version);

    // Check existing tables
    const tables = await client.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);
    console.log('\nExisting tables:');
    tables.rows.forEach(row => console.log('  -', row.table_name));

    client.release();
    await pool.end();
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    process.exit(1);
  }
}

testConnection();