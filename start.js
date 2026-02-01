const { execSync } = require('child_process');
const app = require('./index');

async function start() {
  try {
    console.log('🔄 Running database migrations...');
    execSync('npx prisma migrate deploy', { stdio: 'inherit' });
    console.log('✅ Database migrations complete');
  } catch (error) {
    console.error('❌ Migration failed:', error.message);
    console.log('⚠️  Attempting to start without migration...');
  }
}

start();
