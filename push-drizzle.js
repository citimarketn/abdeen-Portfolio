const { execSync } = require('child_process');
const fs = require('fs');

// Read the connection string from .env.example
const envExample = fs.readFileSync('.env.example', 'utf-8');
const match = envExample.match(/DATABASE_URL="([^"]+)"/);
if (!match) {
  console.error('DATABASE_URL not found in .env.example');
  process.exit(1);
}

const databaseUrl = match[1];

// Write to a temporary .env file
fs.writeFileSync('.env', `DATABASE_URL="${databaseUrl}"\n`);

try {
  // Run drizzle-kit push
  execSync('npx drizzle-kit push', {
    stdio: 'inherit',
    env: { ...process.env, DATABASE_URL: databaseUrl }
  });
  console.log('\n✅ drizzle-kit push completed successfully');
} catch (error) {
  console.error('\n❌ drizzle-kit push failed');
  process.exit(1);
} finally {
  // Clean up .env file
  if (fs.existsSync('.env')) {
    fs.unlinkSync('.env');
  }
}