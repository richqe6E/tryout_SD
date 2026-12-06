/**
 * Seed aman untuk produksi & pengembangan:
 * - Memasukkan 6 modul soal SD Kelas 5 Semester 1 (145 soal: PG, Isian, Esai) secara idempoten.
 * - Memastikan akun admin awal (`username: admin`) tersedia.
 * Jalankan: npm run db:seed
 */
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { ensureAdminAccount, seedQuestionBank } from "./bank-seed";
import * as schema from "./schema";

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL belum diatur.");
  const needsSsl =
    url.includes("supabase.co") || url.includes("supabase.com") || url.includes("sslmode=require");
  const pool = new Pool({
    connectionString: url,
    ...(needsSsl ? { ssl: { rejectUnauthorized: false } } : {}),
  });
  const db = drizzle({ client: pool, schema });

  const bank = await seedQuestionBank(db);
  const admin = await ensureAdminAccount(db);

  console.log(
    `✓ ${bank.subjects} modul, ${bank.totalQuestions} soal (baru: ${bank.inserted}, diperbarui: ${bank.updated})`,
  );
  console.log(`✓ Akun admin "${admin.username}" ${admin.created ? "baru dibuat" : "sudah ada"}`);
  await pool.end();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
