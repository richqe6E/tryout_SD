import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import type { MascotMood } from "@/components/mascot";
import { StudentAvatarHero } from "@/components/student-avatar-hero";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { RedirectIfSignedIn } from "./redirect-if-signed-in";

type AuthShellProps = {
  title: string;
  subtitle: string;
  mood?: MascotMood;
  backHref?: string;
  children: ReactNode;
  footer?: ReactNode;
};

/** Kerangka halaman akun (daftar, masuk, lupa password) bergaya Luxury Glassmorphism. */
export function AuthShell({
  title,
  subtitle,
  backHref = "/",
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="flex min-h-dvh flex-col text-foreground">
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>
      <header className="mx-auto flex w-full max-w-md items-center justify-between px-4 pt-5">
        <Link
          href={backHref}
          aria-label="Kembali"
          className="glass-pill inline-flex size-10 items-center justify-center rounded-full text-foreground transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <ArrowLeft aria-hidden="true" className="size-5" />
        </Link>
        <ThemeSwitcher compact />
      </header>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-5 px-4 pt-3 pb-12 sm:px-6">
        <StudentAvatarHero size="md" interactive={false} />
        <div className="flex flex-col gap-1 text-center">
          <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
          <p className="text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <div className="glass-card w-full rounded-[2rem] p-5 sm:p-7">{children}</div>
        {footer ? <div className="text-center text-sm font-medium text-muted-foreground">{footer}</div> : null}
      </main>
    </div>
  );
}
