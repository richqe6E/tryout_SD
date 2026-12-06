import { NextResponse } from "next/server";
import { z } from "zod";
import { getSessionAnswersForAdmin } from "@/server/admin-service";
import { PRIVATE_NO_STORE, requireAdminApiUser } from "@/server/route-auth";

export async function GET(
  _request: Request,
  { params }: RouteContext<"/api/admin/sessions/[sessionId]/answers">,
) {
  const auth = await requireAdminApiUser();
  if (auth.response) return auth.response;

  const { sessionId } = await params;
  if (!z.uuid().safeParse(sessionId).success) {
    return NextResponse.json({ error: "Sesi tidak valid." }, { status: 400, headers: PRIVATE_NO_STORE });
  }

  const detail = await getSessionAnswersForAdmin(sessionId);
  if (!detail) {
    return NextResponse.json({ error: "Sesi tidak ditemukan." }, { status: 404, headers: PRIVATE_NO_STORE });
  }
  return NextResponse.json(detail, { headers: PRIVATE_NO_STORE });
}
