"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Minus, Plus, Type } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "cn";

export type FontScale = "sm" | "md" | "lg";

const STORAGE_KEY = "latihansoalyuk:font-scale";
const SCALES: FontScale[] = ["sm", "md", "lg"];
const SCALE_LABEL: Record<FontScale, string> = {
  sm: "Kecil",
  md: "Normal",
  lg: "Besar",
};

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): FontScale {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (value === "sm" || value === "md" || value === "lg") return value;
  } catch {
    // Ignore storage errors in private mode.
  }
  return "md";
}

function getServerSnapshot(): FontScale {
  return "md";
}

export function useFontScale() {
  const scale = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setScale = useCallback((next: FontScale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors.
    }
    listeners.forEach((fn) => fn());
  }, []);

  return { scale, setScale };
}

/**
 * Pengatur ukuran teks bacaan & soal (A- / A / A+) agar nyaman di semua layar.
 */
export function TextSizeControl({
  scale,
  onChange,
  className,
}: {
  scale: FontScale;
  onChange: (next: FontScale) => void;
  className?: string;
}) {
  const idx = SCALES.indexOf(scale);

  return (
    <div
      role="group"
      aria-label="Atur ukuran huruf soal"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-xl border border-border bg-card p-0.5 shadow-2xs",
        className,
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        disabled={idx <= 0}
        onClick={() => onChange(SCALES[Math.max(0, idx - 1)])}
        aria-label="Perkecil ukuran huruf"
        title="Perkecil huruf"
        className="size-8 rounded-lg text-muted-foreground hover:text-foreground"
      >
        <Minus className="size-3.5" />
      </Button>
      <button
        type="button"
        onClick={() => onChange("md")}
        title={`Ukuran huruf: ${SCALE_LABEL[scale]} (klik untuk reset ke Normal)`}
        className="inline-flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-bold text-foreground transition-colors hover:bg-muted"
      >
        <Type aria-hidden="true" className="size-3.5 text-play-blue-ink" />
        <span className="tabular-nums">{SCALE_LABEL[scale]}</span>
      </button>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        disabled={idx >= SCALES.length - 1}
        onClick={() => onChange(SCALES[Math.min(SCALES.length - 1, idx + 1)])}
        aria-label="Perbesar ukuran huruf"
        title="Perbesar huruf"
        className="size-8 rounded-lg text-muted-foreground hover:text-foreground"
      >
        <Plus className="size-3.5" />
      </Button>
    </div>
  );
}
