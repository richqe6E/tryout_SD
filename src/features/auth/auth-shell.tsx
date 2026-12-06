import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Mascot, type MascotMood } from "@/components/mascot";
import { Card, CardContent } from "@/components/ui/card";
import { RedirectIfSignedIn } from "./redirect-if-signed-in";

type AuthShellProps = {
  title: string;
  subtitle: string;
  mood?: MascotMood;
  backHref?: string;
  children: ReactNode;
  footer?: ReactNode;
};

/** Kerangka halaman akun (daftar, masuk, lupa password) berbasis Card shadcn/ui. */
export function AuthShell({
  title,
  subtitle,
  mood = "happy",
  backHref = "/",
  children,
  footer,
}: AuthShellProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-muted/30 text-foreground">
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>
      <header className="mx-auto flex w-full max-w-md items-center px-4 pt-4">
        <Link
          href={backHref}
          aria-label="Kembali"
          className="inline-flex size-10 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-11"
        >
          <ArrowLeft aria-hidden="true" className="size-5 sm:size-6" />
        </Link>
      </header>
      <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center gap-5 px-4 pt-2 pb-12 sm:px-6">
        <Mascot mood={mood} className="size-20 sm:size-24" />
        <div className="flex flex-col gap-1.5 text-center">
          <h1 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{subtitle}</p>
        </div>
        <Card className="w-full rounded-2xl border border-border bg-card py-5 shadow-2xs ring-0 sm:py-6">
          <CardContent className="px-4 sm:px-6">{children}</CardContent>
        </Card>
        {footer ? <div className="text-center text-sm font-medium text-muted-foreground">{footer}</div> : null}
      </main>
    </div>
  );
}
