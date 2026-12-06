import "server-only";

import { NextResponse } from "next/server";
import { getCurrentDbUser, type CurrentUser } from "@/server/current-user";

/** Header untuk data pribadi pengguna: jangan disimpan cache bersama/peramban. */
export const PRIVATE_NO_STORE = { "Cache-Control": "private, no-store" } as const;

/** Respons 401 seragam untuk API yang wajib masuk. */
export function unauthorizedResponse() {
  return NextResponse.json(
    { error: "Silakan masuk dulu.", code: "unauthorized" },
    { status: 401, headers: PRIVATE_NO_STORE },
  );
}

/** Respons 403 untuk halaman/API khusus admin. */
export function forbiddenResponse() {
  return NextResponse.json(
    { error: "Akses khusus guru/admin.", code: "forbidden" },
    { status: 403, headers: PRIVATE_NO_STORE },
  );
}

/**
 * Penjaga Route Handler data pribadi (nilai, riwayat, sesi tryout): sesi divalidasi di server.
 */
export async function requireApiUser(): Promise<
  { user: CurrentUser; response?: undefined } | { user?: undefined; response: NextResponse }
> {
  const user = await getCurrentDbUser();
  return user ? { user } : { response: unauthorizedResponse() };
}

/** Penjaga Route Handler khusus admin (`/api/admin/*`). */
export async function requireAdminApiUser(): Promise<
  { user: CurrentUser; response?: undefined } | { user?: undefined; response: NextResponse }
> {
  const user = await getCurrentDbUser();
  if (!user) return { response: unauthorizedResponse() };
  if (user.role !== "admin") return { response: forbiddenResponse() };
  return { user };
}
