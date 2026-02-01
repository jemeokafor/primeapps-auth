const bcrypt = require('bcryptjs');
const prisma = require('./src/config/prisma');

async function seed() {
  try {
    console.log('🌱 Seeding database...');

    // Check if admin exists
    const existingAdmin = await prisma.user.findUnique({
      where: { email: 'admin@primeapps.com' }
    });

    if (existingAdmin) {
      console.log('✅ Admin user already exists');
      return;
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash('Admin123!', 10);
    
    const admin = await prisma.user.create({
      data: {
        email: 'admin@primeapps.com',
        password: hashedPassword,
        role: 'ADMIN'
      }
    });

    console.log('✅ Admin user created:', admin.email);

    // Create operator user
    const operatorPassword = await bcrypt.hash('Operator123!', 10);
    
    const operator = await prisma.user.create({
      data: {
        email: 'operator@primeapps.com',
        password: operatorPassword,
        role: 'OPERATOR'
      }
    });

    console.log('✅ Operator user created:', operator.email);

    // Create viewer user
    const viewerPassword = await bcrypt.hash('Viewer123!', 10);
    
    const viewer = await prisma.user.create({
      data: {
        email: 'viewer@primeapps.com',
        password: viewerPassword,
        role: 'VIEWER'
      }
    });

    console.log('✅ Viewer user created:', viewer.email);
    console.log('🎉 Seeding complete!');

  } catch (error) {
    console.error('❌ Seeding error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
