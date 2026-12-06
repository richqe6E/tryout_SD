import { redirect } from "next/navigation";
import { Suspense } from "react";
import { AdminDashboard } from "@/features/admin/admin-dashboard";
import { getAdminDashboardSnapshot } from "@/server/admin-service";
import { getCurrentDbUser } from "@/server/current-user";

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminLoader />
    </Suspense>
  );
}

async function AdminLoader() {
  const user = await getCurrentDbUser();
  if (!user) redirect("/masuk?next=/admin");
  if (user.role !== "admin") redirect("/");

  const initial = await getAdminDashboardSnapshot();
  return <AdminDashboard initial={initial} adminName={user.name} />;
}

function AdminSkeleton() {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-6xl flex-col gap-4 px-4 py-8 md:px-8">
      <div className="h-12 w-72 animate-pulse rounded-xl bg-play-polar" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-2xl bg-play-polar" />
        ))}
      </div>
      <div className="h-96 animate-pulse rounded-2xl bg-play-polar" />
    </div>
  );
}
