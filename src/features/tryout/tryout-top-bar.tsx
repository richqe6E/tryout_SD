"use client";

import type { ReactNode } from "react";
import { ChevronDown, LayoutGrid } from "lucide-react";
import { Progress as ProgressPrimitive } from "radix-ui";

type TryoutTopBarProps = {
  answered: number;
  total: number;
  leading?: ReactNode;
  trailing?: ReactNode;
  onOpenPanel?: () => void;
};

function ProgressMeter({ answered, total }: { answered: number; total: number }) {
  const percent = total > 0 ? Math.round((answered / total) * 100) : 0;
  return (
    <ProgressPrimitive.Root
      value={answered}
      max={total}
      aria-label="Soal terjawab"
      getValueLabel={(value, max) => `${value} dari ${max} soal terjawab`}
      className="relative h-3 w-full overflow-hidden rounded-full bg-play-line sm:h-3.5"
    >
      <ProgressPrimitive.Indicator
        className="relative h-full rounded-full bg-play-green transition-[width] duration-300 ease-out after:absolute after:inset-x-2 after:top-0.5 after:h-1 after:rounded-full after:bg-white/30"
        style={{ width: `${percent}%` }}
      />
    </ProgressPrimitive.Root>
  );
}

export function TryoutTopBar({ answered, total, leading, trailing, onOpenPanel }: TryoutTopBarProps) {
  return (
    <header className="scroll-edge sticky top-0 z-20 border-b border-border/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto grid w-full max-w-[1100px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2.5 px-3 py-2.5 sm:gap-4 sm:px-5 sm:py-3 md:px-8">
        <div className="flex items-center">{leading}</div>

        <div
          className={
            onOpenPanel ? "hidden min-w-0 flex-col gap-1 lg:flex" : "flex min-w-0 flex-col gap-1"
          }
        >
          <ProgressMeter answered={answered} total={total} />
          <p className="text-xs font-semibold text-muted-foreground sm:text-sm">
            {answered} dari {total} soal terjawab
          </p>
        </div>

        {onOpenPanel ? (
          <button
            type="button"
            onClick={onOpenPanel}
            aria-haspopup="dialog"
            className="-my-1 flex min-w-0 flex-col gap-1 rounded-xl px-2 py-1 text-left transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden"
          >
            <ProgressMeter answered={answered} total={total} />
            <span className="flex items-center gap-1 text-xs font-semibold whitespace-nowrap text-muted-foreground sm:text-sm">
              <LayoutGrid aria-hidden="true" className="size-3.5 shrink-0 text-play-blue-ink sm:size-4" />
              <span className="font-bold text-foreground tabular-nums">
                {answered}/{total}
              </span>
              <span className="hidden min-[360px]:inline">· Daftar soal</span>
              <span className="sr-only min-[360px]:hidden">terjawab, buka daftar soal</span>
              <ChevronDown aria-hidden="true" className="size-3.5 shrink-0 sm:size-4" />
            </span>
          </button>
        ) : null}

        <div className="flex items-center">{trailing}</div>
      </div>
    </header>
  );
}
