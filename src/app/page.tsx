import Link from "next/link";
import { Suspense } from "react";
import {
  BookOpenCheck,
  ChartLine,
  ClipboardList,
  LogIn,
  ShieldCheck,
  Sparkles,
  UserCircle2,
  UserPlus,
} from "lucide-react";
import { Mascot } from "@/components/mascot";
import { PwaInstallPrompt } from "@/components/pwa-install-prompt";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PlayButton } from "@/components/ui/play-button";
import { getCurrentUser } from "@/lib/user/data";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col items-center justify-center gap-6 px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col items-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/education.gif"
          alt="Ilustrasi belajar SD Kelas 5"
          width={128}
          height={128}
          className="size-28 rounded-3xl object-contain motion-reduce:hidden sm:size-32"
        />
        <Mascot mood="proud" className="hidden size-28 motion-reduce:block sm:size-32" />
      </div>

      <Suspense fallback={<HomeSkeleton />}>
        <HomeContent />
      </Suspense>

      <PwaInstallPrompt variant="student" />
    </main>
  );
}

async function HomeContent() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="flex w-full anim-fade-up flex-col gap-5 text-center">
        <div className="flex flex-col items-center gap-2">
          <Badge
            variant="secondary"
            className="h-6 rounded-full bg-play-blue-soft px-3 text-xs font-bold text-play-blue-ink"
          >
            Kisi-Kisi Ujian Semester 1 · SD Kelas 5
          </Badge>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Latihan Soal Yuk
          </h1>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Persiapkan ujian semester lebih percaya diri dengan 6 modul tryout lengkap beserta
            pembahasan cerdas.
          </p>
        </div>

        <Card className="rounded-2xl border border-border bg-card py-4 text-left shadow-2xs ring-0">
          <CardContent className="grid gap-3 px-4 sm:grid-cols-3 sm:px-5">
            <div className="flex items-start gap-2.5 sm:flex-col sm:gap-1.5">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-play-blue-soft text-play-blue-ink">
                <BookOpenCheck aria-hidden="true" className="size-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-foreground">6 Modul · 435 Soal</p>
                <p className="text-xs leading-snug text-muted-foreground">PG, Isian &amp; Esai acak tiap sesi</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 sm:flex-col sm:gap-1.5">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-play-green-soft text-play-green-ink">
                <Sparkles aria-hidden="true" className="size-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-foreground">Analisis Cerdas</p>
                <p className="text-xs leading-snug text-muted-foreground">Nilai uraian per kata &amp; kalimat</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 sm:flex-col sm:gap-1.5">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-play-gold-soft text-play-gold-ink">
                <ShieldCheck aria-hidden="true" className="size-4" />
              </span>
              <div>
                <p className="text-xs font-extrabold text-foreground">Mode Ujian Jujur</p>
                <p className="text-xs leading-snug text-muted-foreground">Pantauan live di Portal Guru</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex w-full flex-col gap-2.5">
          <PlayButton tone="green" size="lg" block asChild>
            <Link href="/daftar">
              <UserPlus aria-hidden="true" />
              Daftar Akun Siswa Baru
            </Link>
          </PlayButton>
          <PlayButton block asChild>
            <Link href="/masuk">
              <LogIn aria-hidden="true" />
              Sudah Punya Akun (Masuk)
            </Link>
          </PlayButton>
        </div>
      </div>
    );
  }

  const firstName = user.name.split(/\s+/)[0];
  return (
    <div className="flex w-full flex-col gap-5 text-center">
      <div className="flex flex-col items-center gap-1.5">
        <Badge variant="secondary" className="h-6 rounded-full px-3 text-xs font-bold">
          {user.username ? `@${user.username} · ` : ""}
          {user.className}
        </Badge>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Halo, {firstName}!
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          Siap berlatih kisi-kisi ujian semester 1 hari ini?
        </p>
      </div>

      <nav aria-label="Menu utama" className="flex w-full flex-col gap-2.5">
        {user.role === "admin" ? (
          <PlayButton tone="blue" size="lg" block asChild>
            <Link href="/admin">
              <ShieldCheck aria-hidden="true" />
              Buka Portal Admin (Pantau Live)
            </Link>
          </PlayButton>
        ) : null}
        <PlayButton tone="green" size="lg" block asChild>
          <Link href="/mulai">
            <BookOpenCheck aria-hidden="true" />
            Mulai 6 Modul Latihan
          </Link>
        </PlayButton>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <PlayButton block asChild>
            <Link href="/riwayat">
              <ClipboardList aria-hidden="true" />
              Riwayat Latihan
            </Link>
          </PlayButton>
          <PlayButton block asChild>
            <Link href="/nilai">
              <ChartLine aria-hidden="true" />
              Riwayat Nilai
            </Link>
          </PlayButton>
        </div>
        <PlayButton block asChild>
          <Link href="/akun">
            <UserCircle2 aria-hidden="true" />
            Akun Saya
          </Link>
        </PlayButton>
      </nav>
    </div>
  );
}

function HomeSkeleton() {
  return (
    <div aria-busy="true" aria-label="Memuat" className="flex w-full flex-col items-center gap-3">
      <div className="h-8 w-44 animate-pulse rounded-xl bg-muted" />
      <div className="h-5 w-64 animate-pulse rounded-xl bg-muted" />
      <div className="mt-2 h-13 w-full animate-pulse rounded-xl bg-muted" />
      <div className="h-12 w-full animate-pulse rounded-xl bg-muted" />
    </div>
  );
}
