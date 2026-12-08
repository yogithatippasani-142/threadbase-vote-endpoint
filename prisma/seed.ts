import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const user = await prisma.user.create({
    data: {
      name: "Test User",
    },
  });

  const post1 = await prisma.post.create({
    data: {
      title: "First Post",
      body: "This is the first test post.",
    },
  });

  const post2 = await prisma.post.create({
    data: {
      title: "Second Post",
      body: "This is the second test post.",
    },
  });

  console.log({ user, post1, post2 });
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());