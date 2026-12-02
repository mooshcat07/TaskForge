import "dotenv/config";
import prisma from "../lib/prisma";

async function testDatabase() {
  console.log("Testing Prisma connection...\n");

  try {
    await prisma.$queryRaw`SELECT 1`;
    console.log("Connected to database.");

    const newUser = await prisma.user.upsert({
      where: { email: "demo@example.com" },
      update: {},
      create: {
        authProviderId: "demo-example",
        email: "demo@example.com",
        name: "Demo User",
      },
    });
    console.log("Created or found test user:", newUser.email);

    const users = await prisma.user.findMany();
    console.log(`Found ${users.length} user(s).`);
  } catch (error) {
    console.error("Database test failed:", error);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

testDatabase();
