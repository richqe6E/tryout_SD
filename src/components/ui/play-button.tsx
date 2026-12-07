import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

/**
 * Tombol utama bergaya Luxury Glass & Pill (terinspirasi Gambar 4):
 * halus, elegan, nyaman disentuh, dan otomatis mengikuti 3 tema aplikasi.
 */
const playButtonVariants = cva(
  "press-3d inline-flex shrink-0 items-center justify-center gap-2 rounded-full border font-heading text-center leading-snug font-bold transition-all duration-200 outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-[18px]",
  {
    variants: {
      tone: {
        green:
          "border-white/25 bg-primary text-primary-foreground shadow-[0_10px_24px_-10px_color-mix(in_srgb,var(--primary)_70%,transparent)] hover:not-disabled:-translate-y-0.5 hover:not-disabled:brightness-105",
        blue:
          "border-white/25 bg-play-blue-strong text-white shadow-[0_10px_24px_-10px_rgba(2,132,199,0.55)] hover:not-disabled:-translate-y-0.5 hover:not-disabled:brightness-105",
        white:
          "glass-pill text-foreground hover:not-disabled:-translate-y-0.5 hover:not-disabled:bg-card aria-pressed:border-play-gold aria-pressed:bg-play-gold-soft aria-pressed:text-play-gold-ink",
        danger:
          "border-transparent bg-transparent text-play-red-ink hover:not-disabled:bg-play-red-soft",
      },
      size: {
        default: "min-h-12 px-5 py-2.5 text-sm sm:min-h-[50px] sm:px-6 sm:text-[15px]",
        lg: "min-h-[52px] px-6 py-3 text-sm sm:min-h-14 sm:px-7 sm:text-base",
        sm: "min-h-10 px-4 py-1.5 text-xs sm:text-sm",
        icon: "size-11 px-0 text-base sm:size-12 sm:text-lg",
      },
      block: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      tone: "white",
      size: "default",
      block: false,
    },
  },
);

function PlayButton({
  className,
  tone,
  size,
  block,
  asChild = false,
  type,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof playButtonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="play-button"
      data-tone={tone ?? "white"}
      className={cn(playButtonVariants({ tone, size, block, className }))}
      type={asChild ? undefined : (type ?? "button")}
      {...props}
    />
  );
}

export { PlayButton, playButtonVariants };
