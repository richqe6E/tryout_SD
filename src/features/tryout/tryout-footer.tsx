import type { ReactNode } from "react";

/** Bilah aksi bawah responsif dengan dukungan safe-area untuk HP modern. */
export function TryoutFooter({ start, end }: { start?: ReactNode; end?: ReactNode }) {
  return (
    <footer className="sticky bottom-0 z-20 border-t border-border bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1100px] items-center justify-between gap-2 px-3 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:gap-3 sm:px-5 sm:py-3.5 md:px-8">
        <div className="flex items-center gap-2 sm:gap-2.5">{start}</div>
        {end}
      </div>
    </footer>
  );
}
