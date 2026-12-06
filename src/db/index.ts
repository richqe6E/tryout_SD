import "server-only";

import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

/**
 * Koneksi database (node-postgres). Pool disimpan di globalThis agar
 * hot reload saat development tidak membuka koneksi baru terus-menerus.
 */
const globalForDb = globalThis as unknown as { tryoutPool?: Pool };

function createPool() {
  const connectionString = process.env.DATABASE_URL?.trim();
  if (!connectionString) {
    // Saat fase build Next.js, hindari crash di import-time; query runtime tetap akan gagal dengan pesan jelas.
    if (process.env.NEXT_PHASE === "phase-production-build") {
      return new Pool({ connectionString: "postgres://127.0.0.1:5432/build_placeholder", max: 1 });
    }
    throw new Error("DATABASE_URL belum diatur. Lihat .env.example.");
  }
  const needsSsl =
    connectionString.includes("supabase.co") ||
    connectionString.includes("supabase.com") ||
    connectionString.includes("sslmode=require");
  return new Pool({
    connectionString,
    max: process.env.VERCEL ? 5 : 10,
    ...(needsSsl ? { ssl: { rejectUnauthorized: false } } : {}),
  });
}

const pool = globalForDb.tryoutPool ?? createPool();
if (process.env.NODE_ENV !== "production") globalForDb.tryoutPool = pool;

export const db = drizzle({ client: pool, schema });
export type Database = typeof db;
