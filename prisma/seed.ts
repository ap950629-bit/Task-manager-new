import { PrismaClient } from '@prisma/client';

async function main() {
  const prisma = new PrismaClient();
  
  try {
    // Ensure the guest user exists
    await prisma.user.upsert({
      where: { id: 'guest' },
      update: {},
      create: {
        id: 'guest',
        name: 'Guest User',
        email: 'guest@example.com',
      },
    });
    console.log('✅ Database seeded: guest user ready.');
  } catch (e) {
    console.error('Seed error:', e);
  } finally {
    await prisma.$disconnect();
  }
}

main();
