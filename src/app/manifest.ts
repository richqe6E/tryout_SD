import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Latihan Soal Yuk SD Kelas 5",
    short_name: "LatihanYuk",
    description: "Aplikasi latihan soal dan tryout kisi-kisi ujian semester 1 SD Kelas 5.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#58cc02",
    lang: "id",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Mulai 6 Modul Latihan",
        short_name: "Mulai",
        url: "/mulai",
      },
      {
        name: "Portal Admin Guru",
        short_name: "Admin",
        url: "/admin",
      },
    ],
  };
}
