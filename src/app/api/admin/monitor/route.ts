import { NextResponse } from "next/server";
import { getAdminDashboardSnapshot } from "@/server/admin-service";
import { PRIVATE_NO_STORE, requireAdminApiUser } from "@/server/route-auth";

export async function GET() {
  const auth = await requireAdminApiUser();
  if (auth.response) return auth.response;

  const snapshot = await getAdminDashboardSnapshot();
  return NextResponse.json(snapshot, { headers: PRIVATE_NO_STORE });
}
