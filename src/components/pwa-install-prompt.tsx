"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Download, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const noopSubscribe = () => () => {};

function getStandaloneSnapshot(): boolean {
  return (
    window.matchMedia?.("(display-mode: standalone)").matches ||
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

function getIosSnapshot(): boolean {
  return /iPhone|iPad|iPod/i.test(navigator.userAgent);
}

/**
 * Registrasi Service Worker + panduan instalasi PWA di HP Android/iOS untuk Siswa maupun Portal Admin.
 */
export function PwaInstallPrompt({ variant = "student" }: { variant?: "student" | "admin" }) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const isStandalone = useSyncExternalStore(noopSubscribe, getStandaloneSnapshot, () => false);
  const isIos = useSyncExternalStore(noopSubscribe, getIosSnapshot, () => false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => null);
    }
    if (isStandalone) return;

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, [isStandalone]);

  if (installed || isStandalone) return null;

  const title =
    variant === "admin"
      ? "Instal Portal Admin di HP"
      : "Pasang Aplikasi Latihan Soal di HP";

  const handleInstall = async () => {
    if (!deferred) return;
    await deferred.prompt();
    const choice = await deferred.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setDeferred(null);
  };

  return (
    <Card className="w-full rounded-2xl border border-play-blue/30 bg-play-blue-soft/35 py-3.5 text-left shadow-none ring-0">
      <CardContent className="flex items-center justify-between gap-3 px-4">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white text-play-blue-ink shadow-2xs">
            <Smartphone aria-hidden="true" className="size-4" />
          </span>
          <div className="text-xs leading-relaxed text-foreground sm:text-sm">
            <p className="font-heading font-bold text-play-blue-ink">{title}</p>
            {deferred ? (
              <p className="text-muted-foreground">
                Tambahkan ke layar utama agar tampil penuh seperti aplikasi asli.
              </p>
            ) : isIos ? (
              <p className="text-muted-foreground">
                Di Safari iPhone/iPad: tekan <strong className="text-foreground">Bagikan (Share)</strong>{" "}
                → <strong className="text-foreground">Tambah ke Layar Utama</strong>.
              </p>
            ) : (
              <p className="text-muted-foreground">
                Di Chrome HP: buka menu <strong className="text-foreground">⋮</strong> → pilih{" "}
                <strong className="text-foreground">Tambahkan ke layar utama / Instal aplikasi</strong>.
              </p>
            )}
          </div>
        </div>
        {deferred ? (
          <Button
            type="button"
            size="sm"
            onClick={() => void handleInstall()}
            className="h-9 shrink-0 rounded-xl bg-play-blue-strong px-3.5 text-xs font-bold text-white hover:bg-play-blue-strong/90"
          >
            <Download aria-hidden="true" className="size-3.5" />
            Instal
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}
