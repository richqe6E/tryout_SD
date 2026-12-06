import { NextResponse } from "next/server";
import { z } from "zod";
import { PASSWORD_MIN_LENGTH } from "@/lib/auth/validation";
import { resetStudentPasswordAsAdmin } from "@/server/admin-service";
import { PRIVATE_NO_STORE, requireAdminApiUser } from "@/server/route-auth";

const bodySchema = z.object({
  newPassword: z.string().min(PASSWORD_MIN_LENGTH).max(72),
});

export async function POST(
  request: Request,
  { params }: RouteContext<"/api/admin/students/[userId]/reset-password">,
) {
  const auth = await requireAdminApiUser();
  if (auth.response) return auth.response;

  const { userId } = await params;
  if (!z.uuid().safeParse(userId).success) {
    return NextResponse.json({ error: "ID siswa tidak valid." }, { status: 400, headers: PRIVATE_NO_STORE });
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: `Password baru minimal ${PASSWORD_MIN_LENGTH} karakter.` },
      { status: 400, headers: PRIVATE_NO_STORE },
    );
  }

  const ok = await resetStudentPasswordAsAdmin(userId, parsed.data.newPassword);
  if (!ok) {
    return NextResponse.json({ error: "Siswa tidak ditemukan." }, { status: 404, headers: PRIVATE_NO_STORE });
  }
  return NextResponse.json({ ok: true }, { headers: PRIVATE_NO_STORE });
}
