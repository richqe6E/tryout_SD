import "server-only";

import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { cache } from "react";
import { db } from "@/db";
import { users } from "@/db/schema";
import { auth } from "@/server/auth";

export type UserRole = "student" | "admin";

export type CurrentUser = {
  id: string;
  name: string;
  username: string | null;
  role: UserRole;
  className: string;
  email: string;
  phone: string | null;
  createdAt: Date;
};

/**
 * Pengguna yang sedang masuk (baris tabel `users`), dari sesi Better Auth.
 * Membaca role/username/kelas dari tabel `users` supaya hak admin selalu mutakhir.
 */
export const getCurrentDbUser = cache(async (): Promise<CurrentUser | null> => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;

  const [row] = await db
    .select({
      id: users.id,
      name: users.name,
      username: users.username,
      role: users.role,
      className: users.className,
      email: users.email,
      phone: users.phoneNumber,
      createdAt: users.createdAt,
    })
    .from(users)
    .where(eq(users.id, session.user.id))
    .limit(1);

  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    username: row.username,
    role: row.role,
    className: row.className,
    email: row.email,
    phone: row.phone,
    createdAt: new Date(row.createdAt),
  };
});

/** Pastikan pengguna masuk dan berperan sebagai admin. */
export async function getCurrentAdminUser(): Promise<CurrentUser | null> {
  const user = await getCurrentDbUser();
  return user?.role === "admin" ? user : null;
}
