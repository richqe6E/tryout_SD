"use client";

import { useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
import type { AnswerState } from "@/lib/tryout/types";

export type ProctorWarningReason =
  | "tab_switch"
  | "window_blur"
  | "split_screen"
  | "fullscreen_exit"
  | "copy_attempt";

export type ProctorWarningState = {
  count: number;
  maxWarnings: number;
  reason: ProctorWarningReason;
  detail: string;
};

const MAX_WARNINGS = 3;
const HEARTBEAT_MS = 15_000;
const SPLIT_CHECK_MS = 2_500;
const CLIENT_DEDUPE_MS = 2_200;

function isTypingInputFocused() {
  const el = document.activeElement;
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || (el as HTMLElement).isContentEditable;
}

/**
 * Deteksi apakah layar sedang dibelah (split-screen / floating window / multi-window).
 * Membedakan dengan keyboard virtual HP agar tidak memicu false positive saat mengetik soal isian/esai.
 */
function detectSplitScreen(): { isSplit: boolean; detail: string } {
  if (typeof window === "undefined" || !window.screen) return { isSplit: false, detail: "" };

  const sw = Math.max(window.screen.availWidth || window.screen.width || 1, 1);
  const sh = Math.max(window.screen.availHeight || window.screen.height || 1, 1);
  const ow = window.outerWidth || window.innerWidth;
  const oh = window.outerHeight || window.innerHeight;
  const iw = window.innerWidth;
  const ih = window.innerHeight;

  const outerWidthRatio = ow / sw;
  const outerHeightRatio = oh / sh;
  const innerWidthRatio = iw / sw;
  const innerHeightRatio = ih / sh;

  const isTouchMobile = sw <= 900 || "ontouchstart" in window;
  const typing = isTypingInputFocused();

  // Di HP saat keyboard muncul, innerHeight menyusut tapi outerHeight tetap penuh (>= 82% layar).
  // Pada Split-Screen Android / Pop-up View, outerHeight atau outerWidth ikut terbelah (< 72%).
  if (isTouchMobile) {
    const splitByOuterHeight = outerHeightRatio > 0 && outerHeightRatio < 0.72;
    const splitByOuterWidth = outerWidthRatio > 0 && outerWidthRatio < 0.72;
    const splitByInnerWithoutKeyboard = !typing && innerHeightRatio < 0.6;
    if (splitByOuterHeight || splitByOuterWidth || splitByInnerWithoutKeyboard) {
      return {
        isSplit: true,
        detail: `Layar dibelah/jendela kecil terdeteksi (jendela ${iw}x${ih} / luar ${ow}x${oh} dari layar ${sw}x${sh})`,
      };
    }
    return { isSplit: false, detail: "" };
  }

  // Di Desktop/Tablet: deteksi jika jendela diperkecil/disandingkan (split-screen browser).
  if (outerWidthRatio < 0.74 || outerHeightRatio < 0.68 || innerWidthRatio < 0.66) {
    return {
      isSplit: true,
      detail: `Mode jendela/layar terbelah terdeteksi (jendela ${iw}x${ih} dari layar ${sw}x${sh})`,
    };
  }
  return { isSplit: false, detail: "" };
}

export function getDeviceSummary(): string {
  if (typeof window === "undefined") return "unknown";
  const sw = window.screen?.width ?? 0;
  const sh = window.screen?.height ?? 0;
  const mobile = /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent) ? "HP/Tablet" : "Desktop";
  const standalone =
    window.matchMedia?.("(display-mode: standalone)").matches ? "PWA" : "Browser";
  return `${mobile} (${standalone}) ${sw}x${sh}`;
}

export function useExamProctor({
  enabled,
  sessionId,
  initialViolationCount = 0,
  currentOrderNumber,
  answers,
  onAutoSubmitted,
}: {
  enabled: boolean;
  sessionId: string;
  initialViolationCount?: number;
  currentOrderNumber: number;
  answers: Record<string, AnswerState>;
  onAutoSubmitted: () => void;
}) {
  const [violationCount, setViolationCount] = useState(initialViolationCount);
  const [warningModal, setWarningModal] = useState<ProctorWarningState | null>(null);
  const [splitScreenActive, setSplitScreenActive] = useState(false);
  const [splitScreenDetail, setSplitScreenDetail] = useState("");
  const [isFullscreen, setIsFullscreen] = useState(false);

  const lastViolationAtRef = useRef(0);
  const hadFullscreenRef = useRef(false);
  const autoSubmittedRef = useRef(false);
  const splitReportedRef = useRef(false);

  const reportEvent = useEffectEvent(
    async (kind: "heartbeat" | ProctorWarningReason, detail?: string) => {
      if (!enabled || autoSubmittedRef.current) return;

      if (kind !== "heartbeat") {
        const now = Date.now();
        if (now - lastViolationAtRef.current < CLIENT_DEDUPE_MS) return;
        lastViolationAtRef.current = now;
      }

      try {
        const res = await fetch(`/api/tryout/${sessionId}/proctor`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            kind,
            detail,
            lastOrderNumber: currentOrderNumber,
            deviceInfo: kind === "heartbeat" ? getDeviceSummary() : undefined,
            answers: kind !== "heartbeat" ? answers : undefined,
          }),
          keepalive: kind !== "heartbeat",
        });
        if (!res.ok) return;
        const data = (await res.json()) as {
          violationCount: number;
          maxWarnings: number;
          autoSubmitted: boolean;
          status: "berjalan" | "selesai";
        };
        setViolationCount(data.violationCount);

        if (data.autoSubmitted || data.status === "selesai") {
          autoSubmittedRef.current = true;
          setWarningModal(null);
          onAutoSubmitted();
          return;
        }

        if (kind !== "heartbeat") {
          setWarningModal({
            count: data.violationCount,
            maxWarnings: data.maxWarnings ?? MAX_WARNINGS,
            reason: kind,
            detail: detail ?? "",
          });
        }
      } catch {
        // Jaringan sementara terputus; heartbeat berikutnya akan menyinkronkan ulang.
      }
    },
  );

  // Deteksi keluar tab / keluar aplikasi (visibilitychange + blur).
  useEffect(() => {
    if (!enabled) return;

    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        void reportEvent("tab_switch", "Siswa keluar dari aplikasi atau berpindah tab/layar lain.");
      }
    };

    const onBlur = () => {
      // Hanya catat blur jika dokumen tidak sedang fokus pada dialog internal atau input.
      window.setTimeout(() => {
        if (!document.hasFocus()) {
          void reportEvent("window_blur", "Fokus jendela ujian berpindah ke aplikasi atau jendela lain.");
        }
      }, 250);
    };

    const onFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      if (active) {
        hadFullscreenRef.current = true;
      } else if (hadFullscreenRef.current && !autoSubmittedRef.current) {
        void reportEvent("fullscreen_exit", "Siswa keluar dari mode layar penuh saat ujian.");
      }
    };

    const blockCopy = (event: ClipboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      event.preventDefault();
    };

    const blockContextMenu = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      event.preventDefault();
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onBlur);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("copy", blockCopy);
    document.addEventListener("cut", blockCopy);
    document.addEventListener("contextmenu", blockContextMenu);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      document.removeEventListener("copy", blockCopy);
      document.removeEventListener("cut", blockCopy);
      document.removeEventListener("contextmenu", blockContextMenu);
    };
  }, [enabled]);

  // Deteksi layar dibelah (split-screen / floating window) secara berkala dan saat resize.
  useEffect(() => {
    if (!enabled) return;

    const checkSplit = () => {
      const result = detectSplitScreen();
      setSplitScreenActive(result.isSplit);
      setSplitScreenDetail(result.detail);
      if (result.isSplit && !splitReportedRef.current) {
        splitReportedRef.current = true;
        void reportEvent("split_screen", result.detail);
      } else if (!result.isSplit) {
        splitReportedRef.current = false;
      }
    };

    checkSplit();
    const timer = window.setInterval(checkSplit, SPLIT_CHECK_MS);
    window.addEventListener("resize", checkSplit);
    window.addEventListener("orientationchange", checkSplit);
    window.visualViewport?.addEventListener("resize", checkSplit);

    return () => {
      window.clearInterval(timer);
      window.removeEventListener("resize", checkSplit);
      window.removeEventListener("orientationchange", checkSplit);
      window.visualViewport?.removeEventListener("resize", checkSplit);
    };
  }, [enabled]);

  // Heartbeat live setiap 15 detik untuk Portal Admin.
  useEffect(() => {
    if (!enabled) return;
    const initial = window.setTimeout(() => {
      void reportEvent("heartbeat");
    }, 300);
    const timer = window.setInterval(() => {
      void reportEvent("heartbeat");
    }, HEARTBEAT_MS);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(timer);
    };
  }, [enabled]);

  const requestFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
        await document.documentElement.requestFullscreen();
        hadFullscreenRef.current = true;
        setIsFullscreen(true);
      }
    } catch {
      // iOS Safari tidak mendukung Fullscreen API penuh — tetap dilindungi visibility + split-screen.
    }
  }, []);

  const dismissWarning = useCallback(() => {
    setWarningModal(null);
  }, []);

  return {
    violationCount,
    maxWarnings: MAX_WARNINGS,
    warningModal,
    dismissWarning,
    splitScreenActive,
    splitScreenDetail,
    isFullscreen,
    requestFullscreen,
  };
}
