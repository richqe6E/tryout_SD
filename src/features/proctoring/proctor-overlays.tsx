"use client";

import { AlertTriangle, Maximize2, ShieldAlert, SplitSquareHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PlayButton } from "@/components/ui/play-button";
import type { ProctorWarningReason, ProctorWarningState } from "./use-exam-proctor";

const REASON_TITLE: Record<ProctorWarningReason, string> = {
  tab_switch: "Kamu terdeteksi keluar dari aplikasi atau berpindah tab.",
  window_blur: "Kamu terdeteksi membuka aplikasi atau jendela lain.",
  split_screen: "Mode layar dibelah (Split-Screen) terdeteksi.",
  fullscreen_exit: "Kamu keluar dari mode layar penuh.",
  copy_attempt: "Menyalin teks soal tidak diperbolehkan saat ujian.",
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
          ? "border-b border-play-red/40 bg-play-red-soft text-play-red-ink"
          : warn
            ? "border-b border-play-gold/60 bg-play-gold-soft text-play-gold-ink"
            : "border-b border-border bg-card text-muted-foreground"
      }
    >
      <div className="mx-auto flex w-full max-w-[1100px] flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-xs font-semibold sm:px-5 sm:text-sm md:px-8">
        <span className="inline-flex items-center gap-1.5">
          <ShieldAlert aria-hidden="true" className="size-4 shrink-0" />
          <span>
            Mode Ujian Jujur · Peringatan{" "}
            <strong className="font-extrabold tabular-nums">
              {violationCount}/{maxWarnings}
            </strong>
            {danger ? " — Peringatan terakhir, pelanggaran berikutnya otomatis dikumpulkan." : ""}
          </span>
        </span>
        {!isFullscreen ? (
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={onEnterFullscreen}
            className="h-7 rounded-lg bg-white/90 px-2.5 text-xs font-bold text-foreground hover:bg-white"
          >
            <Maximize2 aria-hidden="true" className="size-3.5" />
            Layar Penuh
          </Button>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-destructive/95 p-4 text-center text-destructive-foreground backdrop-blur-sm sm:p-6"
        >
          <div className="flex w-full max-w-md flex-col items-center gap-4">
            <span className="inline-flex size-16 items-center justify-center rounded-2xl bg-white/15">
              <SplitSquareHorizontal aria-hidden="true" className="size-9" />
            </span>
            <h2 id="split-screen-title" className="font-heading text-xl font-extrabold sm:text-2xl">
              Layar Dibelah / Mode Jendela Terdeteksi
            </h2>
            <p className="text-sm leading-relaxed text-white/90 sm:text-base">
              Soal disembunyikan sementara karena tampilan layar dibelah atau diperkecil dianggap sebagai
              pelanggaran ujian dan sudah tercatat di Portal Admin Guru.
            </p>
            {splitScreenDetail ? (
              <p className="rounded-xl bg-black/25 px-3.5 py-2 text-xs font-semibold text-white/90">
                {splitScreenDetail}
              </p>
            ) : null}
            <p className="text-xs font-semibold text-play-gold-soft sm:text-sm">
              Tutup mode split-screen dan kembalikan aplikasi ke layar penuh untuk melanjutkan ujian.
            </p>
            <PlayButton tone="green" onClick={onEnterFullscreen}>
              <Maximize2 aria-hidden="true" />
              Kembalikan ke Layar Penuh
            </PlayButton>
          </div>
        </div>
      ) : null}

      {warning && !splitScreenActive ? (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="proctor-warning-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
        >
          <Card className="w-full max-w-md rounded-3xl border-2 border-play-red bg-card py-6 text-center shadow-2xl ring-0">
            <CardContent className="flex flex-col items-center gap-4 px-5 sm:px-6">
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-play-red-soft text-play-red-ink">
                <AlertTriangle aria-hidden="true" className="size-8" />
              </span>
              <Badge className="h-6 rounded-full bg-play-red px-3 text-xs font-extrabold tracking-wide text-white uppercase">
                Peringatan {warning.count} dari {warning.maxWarnings}
              </Badge>
              <h2 id="proctor-warning-title" className="font-heading text-lg font-extrabold text-foreground sm:text-xl">
                {REASON_TITLE[warning.reason]}
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Aktivitas ini tercatat otomatis dan dapat dilihat oleh guru di Portal Admin. Batas maksimal
                adalah <strong className="font-bold text-play-red-ink">{warning.maxWarnings} kali peringatan</strong>{" "}
                — jika terlampaui, pekerjaanmu akan{" "}
                <strong className="font-bold text-play-red-ink">dikumpulkan otomatis</strong>.
              </p>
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
            </CardContent>
          </Card>
        </div>
      ) : null}
    </>
  );
}
