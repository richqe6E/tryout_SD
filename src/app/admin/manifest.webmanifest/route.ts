import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      name: "Admin · Latihan Soal Yuk",
      short_name: "AdminYuk",
      description: "Portal Guru & Admin untuk memantau ujian siswa SD secara live.",
      start_url: "/admin",
      scope: "/admin",
      display: "standalone",
      background_color: "#ffffff",
      theme_color: "#1cb0f6",
      lang: "id",
      icons: [
        {
          src: "/icons/admin-192.png",
          sizes: "192x192",
          type: "image/png",
          purpose: "any",
        },
        {
          src: "/icons/admin-512.png",
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        },
      ],
    },
    {
      headers: {
        "Content-Type": "application/manifest+json; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    },
  );
}
