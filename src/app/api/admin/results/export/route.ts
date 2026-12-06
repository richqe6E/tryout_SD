import { NextResponse } from "next/server";
import { exportResultsCsv } from "@/server/admin-service";
import { PRIVATE_NO_STORE, requireAdminApiUser } from "@/server/route-auth";

export async function GET() {
  const auth = await requireAdminApiUser();
  if (auth.response) return auth.response;

  const csv = await exportResultsCsv();
  return new NextResponse(csv, {
    status: 200,
    headers: {
      ...PRIVATE_NO_STORE,
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="rekap-nilai-latihansoalyuk.csv"',
    },
  });
}
