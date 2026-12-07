"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Download, Smartphone } from "lucide-react";
import { InfoPopover } from "@/components/info-popover";
import { Button } from "@/components/ui/button";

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
 * Strip PWA ringkas bergaya kaca: tombol Instal langsung saat tersedia, atau tombol `?`
 * pop-up panduan agar tampilan layar utama tetap bersih & lega.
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

  const title = variant === "admin" ? "Pasang Portal Admin di HP" : "Pasang Aplikasi di HP";

  const handleInstall = async () => {
    if (!deferred) return;
    await deferred.prompt();
    const choice = await deferred.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setDeferred(null);
  };

  return (
    <div className="glass-card flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left">
      <div className="flex min-w-0 items-center gap-3">
        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
          <Smartphone aria-hidden="true" className="size-4" />
        </span>
        <p className="truncate font-heading text-xs font-bold text-foreground sm:text-sm">{title}</p>
      </div>
      {deferred ? (
        <Button
          type="button"
          size="sm"
          onClick={handleInstall}
          className="h-8 shrink-0 gap-1.5 rounded-full bg-primary px-3.5 text-xs font-bold text-primary-foreground hover:brightness-105"
        >
          <Download aria-hidden="true" className="size-3.5" />
          Instal
        </Button>
      ) : (
        <InfoPopover title={title} subtitle="Agar tampil layar penuh seperti aplikasi asli" label="Cara">
          {isIos ? (
            <p>
              Di Safari iPhone/iPad: tekan ikon <strong className="text-foreground">Bagikan (Share)</strong>, lalu
              pilih <strong className="text-foreground">Tambah ke Layar Utama</strong>.
            </p>
          ) : (
            <p>
              Di Chrome Android: ketuk menu <strong className="text-foreground">⋮</strong> di pojok kanan atas, lalu
              pilih <strong className="text-foreground">Tambahkan ke layar utama / Instal aplikasi</strong>.
            </p>
          )}
        </InfoPopover>
      )}
    </div>
  );
}
