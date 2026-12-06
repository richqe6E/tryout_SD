"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Download, Smartphone } from "lucide-react";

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
 * Registrasi Service Worker + tombol instalasi PWA di HP Android/iOS untuk Siswa maupun Portal Admin.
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
      : "Instal Aplikasi Latihan Soal di HP";

  const handleInstall = async () => {
    if (!deferred) return;
    await deferred.prompt();
    const choice = await deferred.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setDeferred(null);
  };

  return (
    <div className="flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-play-blue/40 bg-play-blue-soft/50 p-3.5 text-left">
      <div className="flex items-start gap-2.5">
        <Smartphone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-play-blue-ink" />
        <div className="text-xs font-bold text-play-ink sm:text-sm">
          <p className="font-black text-play-blue-ink">{title}</p>
          {deferred ? (
            <p className="text-play-ink-muted">Pasang ke layar utama agar tampil penuh seperti aplikasi asli.</p>
          ) : isIos ? (
            <p className="text-play-ink-muted">
              Di Safari iPhone/iPad: tekan tombol <strong>Bagikan (Share)</strong> →{" "}
              <strong>Tambah ke Layar Utama</strong>.
            </p>
          ) : (
            <p className="text-play-ink-muted">
              Di Chrome HP: buka menu <strong>⋮</strong> → pilih <strong>Tambahkan ke layar utama / Instal aplikasi</strong>.
            </p>
          )}
        </div>
      </div>
      {deferred ? (
        <button
          type="button"
          onClick={() => void handleInstall()}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-play-blue px-3.5 py-2 text-xs font-black text-white shadow-sm hover:opacity-95"
        >
          <Download aria-hidden="true" className="size-4" />
          Instal
        </button>
      ) : null}
    </div>
  );
}
