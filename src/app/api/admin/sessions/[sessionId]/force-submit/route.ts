import { NextResponse } from "next/server";
import { z } from "zod";
import { PRIVATE_NO_STORE, requireAdminApiUser } from "@/server/route-auth";
import { forceSubmitSessionAsAdmin, TryoutServiceError } from "@/server/tryout-service";

export async function POST(
  _request: Request,
  { params }: RouteContext<"/api/admin/sessions/[sessionId]/force-submit">,
) {
  const auth = await requireAdminApiUser();
  if (auth.response) return auth.response;

  const { sessionId } = await params;
  if (!z.uuid().safeParse(sessionId).success) {
    return NextResponse.json({ error: "Sesi tidak valid." }, { status: 400, headers: PRIVATE_NO_STORE });
  }

  try {
    const result = await forceSubmitSessionAsAdmin(sessionId);
    return NextResponse.json(result, { headers: PRIVATE_NO_STORE });
  } catch (error) {
    if (error instanceof TryoutServiceError && error.code === "not_found") {
      return NextResponse.json({ error: error.message }, { status: 404, headers: PRIVATE_NO_STORE });
    }
    console.error(error);
    return NextResponse.json({ error: "Gagal mengumpulkan sesi." }, { status: 500, headers: PRIVATE_NO_STORE });
  }
}
