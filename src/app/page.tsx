import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  BookOpenCheck,
  ChartLine,
  ClipboardList,
  LogIn,
  ShieldCheck,
  Sparkles,
  UserCircle2,
  UserPlus,
} from "lucide-react";
import { InfoPopover } from "@/components/info-popover";
import { PwaInstallPrompt } from "@/components/pwa-install-prompt";
import { StudentAvatarHero } from "@/components/student-avatar-hero";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Badge } from "@/components/ui/badge";
import { PlayButton } from "@/components/ui/play-button";
import { ANIMOJI_AVATARS } from "@/lib/theme/constants";
import { getCurrentUser } from "@/lib/user/data";

/**
 * Beranda bergaya Luxury Glassmorphism (ref Gambar 4): lega, tenang, minim teks,
 * dengan pemilih 3 tema, karakter 3D Figma transparan, dan pop-up `?` untuk penjelasan.
 */
export default function HomePage() {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-20 glass-bar border-b">
        <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Sparkles aria-hidden="true" className="size-4" />
            </span>
            <span className="font-heading text-sm font-extrabold tracking-tight text-foreground sm:text-base">
              LatihanYuk
            </span>
            <InfoPopover
              title="Tentang Latihan Soal Yuk"
              subtitle="Kisi-Kisi Ujian Semester 1 · SD Kelas 5"
              ariaLabel="Penjelasan aplikasi Latihan Soal Yuk"
            >
              <ul className="flex flex-col gap-3">
                <li className="flex items-start gap-2.5">
                  <BookOpenCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">6 Modul · 435 Soal Acak:</strong> Bahasa
                    Inggris, Bahasa Indonesia, IPAS, Matematika, Pancasila &amp; Seni Rupa (PG, Isian
                    &amp; Esai) yang selalu diacak berbeda tiap sesi.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Sparkles aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">Analisis Esai Cerdas:</strong> Jawaban isian
                    dan uraian dianalisis per kata &amp; kalimat lengkap dengan pembahasan terstruktur.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">Mode Ujian Jujur:</strong> Terhubung langsung
                    dengan Portal Guru untuk pantauan live.
                  </span>
                </li>
              </ul>
            </InfoPopover>
          </div>
          <ThemeSwitcher compact />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center gap-6 px-4 py-8 sm:px-6 sm:py-12">
        <Suspense fallback={<HomeSkeleton />}>
          <HomeContent />
        </Suspense>

        <PwaInstallPrompt variant="student" />
      </main>
    </div>
  );
}

async function HomeContent() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="flex w-full anim-fade-up flex-col gap-5">
        <section className="glass-hero relative overflow-hidden rounded-[2rem] px-6 py-8 text-center sm:px-8 sm:py-10">
          {/* Aksen ilustrasi line-art transparan Figma di sudut kartu */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/figma/subj-bahasa-indonesia.png"
            alt=""
            aria-hidden="true"
            className="figma-lineart pointer-events-none absolute -right-8 -bottom-6 size-40 opacity-[0.09] select-none sm:size-44"
          />

          <div className="relative flex flex-col items-center gap-4">
            <Badge
              variant="secondary"
              className="glass-pill h-7 rounded-full border-0 px-3.5 text-xs font-bold text-primary"
            >
              SD Kelas 5 · Semester 1
            </Badge>

            <StudentAvatarHero size="lg" />

            <div className="flex flex-col gap-1.5">
              <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Latihan Soal Yuk
              </h1>
              <p className="mx-auto max-w-xs text-sm text-muted-foreground">
                6 modul tryout acak dengan pembahasan cerdas &amp; nyaman di mata.
              </p>
            </div>

            <div className="mt-2 flex w-full flex-col gap-3">
              <PlayButton tone="green" size="lg" block asChild className="justify-between px-6">
                <Link href="/daftar">
                  <span className="inline-flex items-center gap-2">
                    <UserPlus aria-hidden="true" />
                    Daftar Akun Siswa
                  </span>
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-white/20">
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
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
        </section>

        {/* Strip ringkas dengan klaster avatar 3D Figma (terinspirasi Gambar 4) */}
        <div className="glass-card flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex -space-x-2">
              {ANIMOJI_AVATARS.slice(0, 3).map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt=""
                  aria-hidden="true"
                  width={28}
                  height={28}
                  className="size-7 rounded-full bg-white/80 object-contain ring-2 ring-white"
                  style={{ zIndex: 3 - i }}
                />
              ))}
            </span>
            <p className="text-xs font-semibold text-muted-foreground">
              <strong className="font-bold text-foreground">435 soal acak</strong> siap dilatih
            </p>
          </div>
          <span className="rounded-full bg-primary/12 px-2.5 py-1 text-[11px] font-bold text-primary">
            6 Mapel
          </span>
        </div>
      </div>
    );
  }

  const firstName = user.name.split(/\s+/)[0];
  return (
    <div className="flex w-full anim-fade-up flex-col gap-5">
      <section className="glass-hero relative overflow-hidden rounded-[2rem] px-6 py-7 text-center sm:px-8 sm:py-9">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/figma/subj-bahasa-indonesia.png"
          alt=""
          aria-hidden="true"
          className="figma-lineart pointer-events-none absolute -right-6 -bottom-6 size-36 opacity-[0.09] select-none"
        />

        <div className="relative flex flex-col items-center gap-3.5">
          <Badge
            variant="secondary"
            className="glass-pill h-7 rounded-full border-0 px-3.5 text-xs font-bold text-primary"
          >
            {user.username ? `@${user.username} · ` : ""}
            {user.className}
          </Badge>

          <StudentAvatarHero size="lg" />

          <div>
            <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Halo, {firstName}!
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Siap latihan hari ini? Sentuh karakter untuk mengganti avatar.
            </p>
          </div>

          <nav aria-label="Menu utama" className="mt-2 flex w-full flex-col gap-3">
            {user.role === "admin" ? (
              <PlayButton tone="blue" size="lg" block asChild className="justify-between px-6">
                <Link href="/admin">
                  <span className="inline-flex items-center gap-2">
                    <ShieldCheck aria-hidden="true" />
                    Portal Admin Live
                  </span>
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-white/20">
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </span>
                </Link>
              </PlayButton>
            ) : null}

            <PlayButton tone="green" size="lg" block asChild className="justify-between px-6">
              <Link href="/mulai">
                <span className="inline-flex items-center gap-2">
                  <BookOpenCheck aria-hidden="true" />
                  Mulai Latihan Soal
                </span>
                <span className="inline-flex size-7 items-center justify-center rounded-full bg-white/20">
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
            </PlayButton>
          </nav>
        </div>
      </section>

      {/* Akses cepat lega dalam 3 ubin kaca */}
      <nav aria-label="Menu cepat" className="grid grid-cols-3 gap-3">
        <Link
          href="/riwayat"
          className="glass-card anim-hover-lift flex flex-col items-center gap-2 rounded-2xl px-3 py-4 text-center"
        >
          <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-primary/12 text-primary">
            <ClipboardList aria-hidden="true" className="size-5" />
          </span>
          <span className="font-heading text-xs font-bold text-foreground sm:text-sm">Riwayat</span>
        </Link>
        <Link
          href="/nilai"
          className="glass-card anim-hover-lift flex flex-col items-center gap-2 rounded-2xl px-3 py-4 text-center"
        >
          <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-play-gold-soft text-play-gold-ink">
            <ChartLine aria-hidden="true" className="size-5" />
          </span>
          <span className="font-heading text-xs font-bold text-foreground sm:text-sm">Nilai</span>
        </Link>
        <Link
          href="/akun"
          className="glass-card anim-hover-lift flex flex-col items-center gap-2 rounded-2xl px-3 py-4 text-center"
        >
          <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-play-blue-soft text-play-blue-ink">
            <UserCircle2 aria-hidden="true" className="size-5" />
          </span>
          <span className="font-heading text-xs font-bold text-foreground sm:text-sm">Akun</span>
        </Link>
      </nav>
    </div>
  );
}

function HomeSkeleton() {
  return (
    <div aria-busy="true" aria-label="Memuat" className="glass-card flex w-full flex-col items-center gap-4 rounded-[2rem] p-8">
      <div className="size-24 animate-pulse rounded-full bg-muted" />
      <div className="h-7 w-44 animate-pulse rounded-full bg-muted" />
      <div className="h-4 w-56 animate-pulse rounded-full bg-muted" />
      <div className="mt-2 h-13 w-full animate-pulse rounded-full bg-muted" />
    </div>
  );
}
