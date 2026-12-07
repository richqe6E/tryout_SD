"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { cn } from "cn";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ANIMOJI_AVATARS, useStudentAvatar } from "@/lib/theme/app-theme";

type Props = {
  size?: "md" | "lg";
  interactive?: boolean;
  className?: string;
};

/** Avatar 3D Animoji transparan dari Figma yang bisa diganti sendiri oleh siswa (6 pilihan). */
export function StudentAvatarHero({ size = "lg", interactive = true, className }: Props) {
  const { index, src, setIndex } = useStudentAvatar();
  const [pickerOpen, setPickerOpen] = useState(false);

  const dims = size === "lg" ? "size-28 sm:size-32" : "size-20 sm:size-24";

  return (
    <>
      <div className={cn("relative inline-flex items-center justify-center", className)}>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-1 rounded-full bg-primary/20 blur-xl"
        />
        <button
          type="button"
          disabled={!interactive}
          onClick={() => interactive && setPickerOpen(true)}
          aria-label={interactive ? "Ganti karakter avatar 3D" : "Avatar siswa"}
          className={cn(
            "group relative inline-flex items-center justify-center rounded-full transition-transform duration-200",
            interactive && "hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
            dims,
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt="Karakter 3D Latihan Soal Yuk"
            width={160}
            height={160}
            className="size-full object-contain drop-shadow-[0_14px_22px_rgba(15,23,42,0.18)]"
          />
          {interactive ? (
            <span className="glass-pill absolute -right-1 bottom-1 inline-flex size-7 items-center justify-center rounded-full text-primary shadow-sm transition-transform group-hover:scale-110">
              <Sparkles aria-hidden="true" className="size-3.5" />
            </span>
          ) : null}
        </button>
      </div>

      {interactive ? (
        <Dialog open={pickerOpen} onOpenChange={setPickerOpen}>
          <DialogContent className="glass-card-strong flex flex-col gap-4 rounded-3xl p-5 sm:max-w-sm sm:p-6">
            <div className="text-center">
              <DialogTitle className="font-heading text-lg font-extrabold text-foreground">
                Pilih Karakter 3D Kamu
              </DialogTitle>
              <DialogDescription className="mt-1 text-xs text-muted-foreground">
                Sentuh salah satu karakter Animoji favoritmu.
              </DialogDescription>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {ANIMOJI_AVATARS.map((avatarSrc, idx) => {
                const active = idx === index;
                return (
                  <button
                    key={avatarSrc}
                    type="button"
                    onClick={() => {
                      setIndex(idx);
                      setPickerOpen(false);
                    }}
                    aria-pressed={active}
                    className={cn(
                      "glass-card flex aspect-square items-center justify-center rounded-2xl p-2 transition-all hover:-translate-y-0.5",
                      active && "ring-2 ring-primary ring-offset-2 ring-offset-background",
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={avatarSrc}
                      alt={`Karakter ${idx + 1}`}
                      width={96}
                      height={96}
                      className="size-full object-contain drop-shadow-sm"
                    />
                  </button>
                );
              })}
            </div>
          </DialogContent>
        </Dialog>
      ) : null}
    </>
  );
}
