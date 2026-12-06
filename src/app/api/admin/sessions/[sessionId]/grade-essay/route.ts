import { NextResponse } from "next/server";
import { z } from "zod";
import { gradeAnswerAsAdmin } from "@/server/admin-service";
import { PRIVATE_NO_STORE, requireAdminApiUser } from "@/server/route-auth";

const bodySchema = z.object({
  questionId: z.uuid(),
  earnedPoints: z.number().int().min(0).max(20),
});

export async function PATCH(
  request: Request,
  { params }: RouteContext<"/api/admin/sessions/[sessionId]/grade-essay">,
) {
  const auth = await requireAdminApiUser();
  if (auth.response) return auth.response;

  const { sessionId } = await params;
  if (!z.uuid().safeParse(sessionId).success) {
    return NextResponse.json({ error: "Sesi tidak valid." }, { status: 400, headers: PRIVATE_NO_STORE });
  }

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Input nilai tidak valid." }, { status: 400, headers: PRIVATE_NO_STORE });
  }

  const updated = await gradeAnswerAsAdmin(sessionId, parsed.data.questionId, parsed.data.earnedPoints);
  if (!updated) {
    return NextResponse.json({ error: "Soal tidak ditemukan." }, { status: 404, headers: PRIVATE_NO_STORE });
  }
  return NextResponse.json(updated, { headers: PRIVATE_NO_STORE });
}
