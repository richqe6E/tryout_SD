import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

/**
 * Tombol utama ramah anak dengan tepi bawah 3D yang responsif di semua ukuran layar.
 */
const playButtonVariants = cva(
  "press-3d inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border-solid font-heading text-center leading-snug font-extrabold transition-[background-color,border-color,color,filter,box-shadow] duration-150 outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:border-play-line disabled:bg-play-line disabled:text-play-ink-faint [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 sm:[&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      tone: {
        green:
          "border-play-green-strong border-b-play-green-shade bg-play-green-strong text-white hover:not-disabled:brightness-105",
        blue: "border-play-blue-strong border-b-play-blue-shade bg-play-blue-strong text-white hover:not-disabled:brightness-105",
        white:
          "border-play-line bg-white text-play-ink hover:not-disabled:bg-play-polar aria-pressed:border-play-gold aria-pressed:border-b-play-gold-shade aria-pressed:bg-play-gold-soft aria-pressed:text-play-gold-ink",
        danger: "border-transparent bg-transparent text-play-red-ink hover:not-disabled:bg-play-red-soft",
      },
      size: {
        default: "min-h-12 px-4 py-2 text-sm sm:min-h-[52px] sm:px-6 sm:text-base",
        lg: "min-h-[52px] px-5 py-2.5 text-base sm:min-h-14 sm:px-7 sm:text-lg",
        sm: "min-h-10 px-3.5 py-1.5 text-xs sm:text-sm",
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
