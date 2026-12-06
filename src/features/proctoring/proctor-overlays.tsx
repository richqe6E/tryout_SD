"use client";

import { AlertTriangle, Maximize2, ShieldAlert, SplitSquareHorizontal } from "lucide-react";
import { PlayButton } from "@/components/ui/play-button";
import type { ProctorWarningReason, ProctorWarningState } from "./use-exam-proctor";

const REASON_TITLE: Record<ProctorWarningReason, string> = {
  tab_switch: "Kamu terdeteksi keluar dari aplikasi / pindah tab!",
  window_blur: "Kamu terdeteksi membuka aplikasi atau jendela lain!",
  split_screen: "Layar dibelah (Split-Screen) terdeteksi sebagai kecurangan!",
  fullscreen_exit: "Kamu keluar dari mode layar penuh!",
  copy_attempt: "Aktivitas salin teks tidak diperbolehkan saat ujian!",
};

export function ProctorStatusBanner({
  violationCount,
  maxWarnings,
  isFullscreen,
  onEnterFullscreen,
}: {
  violationCount: number;
  maxWarnings: number;
  isFullscreen: boolean;
  onEnterFullscreen: () => void;
}) {
  const danger = violationCount >= maxWarnings;
  const warn = violationCount > 0 && violationCount < maxWarnings;

  return (
    <div
      className={
        danger
          ? "border-b-2 border-play-red bg-play-red-soft text-play-red-ink"
          : warn
            ? "border-b-2 border-play-gold bg-play-gold-soft text-play-gold-ink"
            : "border-b-2 border-play-line bg-play-polar text-play-ink-muted"
      }
    >
      <div className="mx-auto flex w-full max-w-[1080px] flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs font-black sm:text-sm md:px-8">
        <span className="inline-flex items-center gap-1.5">
          <ShieldAlert aria-hidden="true" className="size-4 shrink-0" />
          Mode Ujian Terkunci · Peringatan {violationCount}/{maxWarnings}
          {danger ? " (Peringatan terakhir! Pelanggaran berikutnya langsung dikumpulkan)" : ""}
        </span>
        {!isFullscreen ? (
          <button
            type="button"
            onClick={onEnterFullscreen}
            className="inline-flex items-center gap-1 rounded-lg border border-current/30 bg-white/80 px-2.5 py-1 text-xs font-black text-play-ink hover:bg-white"
          >
            <Maximize2 aria-hidden="true" className="size-3.5" />
            Layar Penuh
          </button>
        ) : null}
      </div>
    </div>
  );
}

export function ProctorOverlays({
  warning,
  onDismissWarning,
  splitScreenActive,
  splitScreenDetail,
  onEnterFullscreen,
}: {
  warning: ProctorWarningState | null;
  onDismissWarning: () => void;
  splitScreenActive: boolean;
  splitScreenDetail: string;
  onEnterFullscreen: () => void;
}) {
  return (
    <>
      {splitScreenActive ? (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="split-screen-title"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-5 bg-red-700/95 p-6 text-center text-white backdrop-blur-sm"
        >
          <SplitSquareHorizontal aria-hidden="true" className="size-16" />
          <h2 id="split-screen-title" className="max-w-lg text-2xl font-black sm:text-3xl">
            Layar Dibelah / Mode Jendela Terdeteksi!
          </h2>
          <p className="max-w-md text-base font-bold text-red-100">
            Soal disembunyikan sementara karena tampilan layar dibelah atau diperkecil dianggap sebagai kecurangan dan sudah tercatat di Portal Admin Guru.
          </p>
          {splitScreenDetail ? (
            <p className="rounded-xl bg-black/25 px-4 py-2 text-xs font-extrabold text-red-100">
              {splitScreenDetail}
            </p>
          ) : null}
          <p className="max-w-md text-sm font-extrabold text-yellow-200">
            Tutup mode split-screen / kembalikan jendela ke layar penuh agar bisa melanjutkan ujian.
          </p>
          <PlayButton tone="green" onClick={onEnterFullscreen}>
            <Maximize2 aria-hidden="true" />
            Kembalikan ke Layar Penuh
          </PlayButton>
        </div>
      ) : null}

      {warning && !splitScreenActive ? (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="proctor-warning-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
        >
          <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-3xl border-4 border-play-red bg-white p-6 text-center shadow-2xl">
            <span className="inline-flex size-16 items-center justify-center rounded-full bg-play-red-soft text-play-red-ink">
              <AlertTriangle aria-hidden="true" className="size-9" />
            </span>
            <p className="rounded-full bg-play-red px-4 py-1 text-sm font-black tracking-wide text-white uppercase">
              Peringatan {warning.count} dari {warning.maxWarnings}
            </p>
            <h2 id="proctor-warning-title" className="text-xl font-black text-play-ink sm:text-2xl">
              {REASON_TITLE[warning.reason]}
            </h2>
            <p className="text-sm leading-relaxed font-bold text-play-ink-muted">
              Kejadian ini tercatat secara otomatis dan terlihat oleh guru di Portal Admin. Maksimal{" "}
              <strong className="text-play-red-ink">{warning.maxWarnings}x peringatan</strong> — jika
              melewati batas 3x, pekerjaanmu akan <strong className="text-play-red-ink">dikumpulkan otomatis</strong>!
            </p>
            <div className="flex w-full flex-col gap-2 pt-2">
              <PlayButton
                tone="green"
                block
                onClick={() => {
                  onDismissWarning();
                  onEnterFullscreen();
                }}
              >
                Saya Mengerti, Kembali ke Ujian
              </PlayButton>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
