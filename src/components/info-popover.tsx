"use client";

import { useState, type ReactNode } from "react";
import { HelpCircle, Sparkles } from "lucide-react";
import { cn } from "cn";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

type Props = {
  title: string;
  subtitle?: string;
  children: ReactNode;
  ariaLabel?: string;
  /** Optional text next to the `?` icon (default: icon-only circular glass button). */
  label?: string;
  className?: string;
};

/**
 * Tombol `?` bergaya glassmorphism yang membuka pop-up keterangan rapi,
 * sehingga halaman utama & kartu soal tetap lega dan tidak penuh teks panjang.
 */
export function InfoPopover({
  title,
  subtitle,
  children,
  ariaLabel,
  label,
  className,
}: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          setOpen(true);
        }}
        onPointerDown={(event) => event.stopPropagation()}
        aria-label={ariaLabel ?? `Penjelasan: ${title}`}
        className={cn(
          "glass-pill inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full text-muted-foreground transition-all hover:scale-105 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          label ? "h-8 px-3 text-xs font-bold" : "size-8",
          className,
        )}
      >
        <HelpCircle aria-hidden="true" className="size-4" />
        {label ? <span>{label}</span> : null}
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          onClick={(event) => event.stopPropagation()}
          className="glass-card-strong flex flex-col gap-4 rounded-3xl p-5 sm:max-w-md sm:p-6"
        >
          <div className="flex items-start gap-3">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Sparkles aria-hidden="true" className="size-5" />
            </span>
            <div className="min-w-0 flex-1 pr-6">
              <DialogTitle className="font-heading text-lg font-extrabold text-foreground">
                {title}
              </DialogTitle>
              {subtitle ? (
                <DialogDescription className="mt-0.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {subtitle}
                </DialogDescription>
              ) : (
                <DialogDescription className="sr-only">Keterangan {title}</DialogDescription>
              )}
            </div>
          </div>

          <div className="text-sm leading-relaxed text-foreground/90">{children}</div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-5 font-heading text-sm font-bold text-primary-foreground shadow-sm transition-all hover:brightness-105"
          >
            Mengerti
          </button>
        </DialogContent>
      </Dialog>
    </>
  );
}
