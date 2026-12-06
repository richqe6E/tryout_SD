import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Portal Admin · Latihan Soal Yuk",
  description: "Pantau siswa mengerjakan soal secara live, deteksi kecurangan, koreksi esai, dan rekap nilai.",
  manifest: "/admin/manifest.webmanifest",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return children;
}
