import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { ALLOWLIST } from "../lib/auth/allowlist";

const dbUrl = process.env.DATABASE_URL ?? "file:./prisma/dev.db";
const adapter = new PrismaBetterSqlite3({ url: dbUrl });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding HR users from allowlist...");

  for (const entry of ALLOWLIST) {
    const user = await prisma.user.upsert({
      where: { email: entry.email },
      update: { role: entry.role, name: entry.name, isActive: true },
      create: {
        email: entry.email,
        name: entry.name,
        role: entry.role,
        isActive: true,
      },
    });
    console.log(`  - ${user.email} (${user.role})`);
  }

  console.log("Seeding complete.");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
