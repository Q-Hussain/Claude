import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "@/generated/prisma/client";

// Next.js hot-reloads modules in dev, which would otherwise create a new
// PrismaClient (and a new DB connection pool) on every file save.
// Stashing the instance on `globalThis` survives the reload and keeps a
// single client alive, like a singleton registered in a DI container.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Prisma 7 always connects through an explicit driver adapter instead of
// reading the datasource URL implicitly — libSQL is the adapter for SQLite.
const adapter = new PrismaLibSql({ url: process.env.DATABASE_URL! });

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
