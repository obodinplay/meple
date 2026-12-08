import { prisma } from "../lib/prisma";

async function checkDatabase() {
  try {
    const [row] = await prisma.$queryRaw<{ result: number }[]>`SELECT 1 AS result`;
    if (row?.result !== 1) {
      throw new Error("Unexpected database response.");
    }
    console.log("Connected to PostgreSQL. SELECT 1 returned 1.");
  } finally {
    await prisma.$disconnect();
  }
}

checkDatabase().catch((error: unknown) => {
  const code = error instanceof Error && "code" in error ? error.code : "unknown";
  console.error(`Database check failed (error code ${code}).`);
  process.exitCode = 1;
});
