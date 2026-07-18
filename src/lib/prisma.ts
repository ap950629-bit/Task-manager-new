import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

// Ensure the guest user is created on first load
export async function ensureGuestUser() {
  try {
    await prisma.user.upsert({
      where: { id: 'guest' },
      update: {},
      create: {
        id: 'guest',
        name: 'Guest User',
        email: 'guest@example.com',
      },
    });
  } catch {
    // Silently handle - tables may not exist yet during build
  }
}
