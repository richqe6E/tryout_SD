import { NextResponse } from "next/server";
import { z } from "zod";
import { PRIVATE_NO_STORE, requireApiUser } from "@/server/route-auth";
import { recordProctorEvent, TryoutServiceError } from "@/server/tryout-service";

const answerStateSchema = z.object({
  selectedOptionId: z.uuid().nullable(),
  textAnswer: z.string().max(4000).nullable().optional(),
  isFlagged: z.boolean(),
});

const proctorSchema = z.object({
  kind: z.enum([
    "heartbeat",
    "tab_switch",
    "window_blur",
    "split_screen",
    "fullscreen_exit",
    "copy_attempt",
  ]),
  detail: z.string().max(400).optional(),
  lastOrderNumber: z.number().int().min(1).max(500).optional(),
  deviceInfo: z.string().max(240).optional(),
  answers: z.record(z.uuid(), answerStateSchema).optional(),
});

/**
 * POST /api/tryout/:sessionId/proctor
 * Mencatat detak jantung live atau pelanggaran anti-curang (keluar app/tab/layar dibelah).
 * Jika melewati batas 3x peringatan, server otomatis menutup dan mengumpulkan ujian.
 */
export async function POST(
  request: Request,
  { params }: RouteContext<"/api/tryout/[sessionId]/proctor">,
) {
  const auth = await requireApiUser();
  if (auth.response) return auth.response;

  const { sessionId } = await params;
  if (!z.uuid().safeParse(sessionId).success) {
    return NextResponse.json({ error: "Sesi tidak valid." }, { status: 400, headers: PRIVATE_NO_STORE });
  }

  const body = await request.json().catch(() => null);
  const parsed = proctorSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Payload proctor tidak valid." }, { status: 400, headers: PRIVATE_NO_STORE });
  }

  try {
    const result = await recordProctorEvent(auth.user.id, {
      sessionId,
      ...parsed.data,
    });
    return NextResponse.json(result, { headers: PRIVATE_NO_STORE });
  } catch (error) {
    if (error instanceof TryoutServiceError && error.code === "not_found") {
      return NextResponse.json({ error: error.message }, { status: 404, headers: PRIVATE_NO_STORE });
    }
    console.error(error);
    return NextResponse.json({ error: "Gagal mencatat status ujian." }, { status: 500, headers: PRIVATE_NO_STORE });
  }
}
