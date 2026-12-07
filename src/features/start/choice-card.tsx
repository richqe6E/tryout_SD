"use client";

import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { cn } from "cn";

/** Kartu pilihan bergaya Luxury Glassmorphism dengan indikator centang halus saat aktif. */
export function ChoiceCard({
  value,
  disabled,
  className,
  children,
}: {
  value: string;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <RadioGroupPrimitive.Item
      value={value}
      disabled={disabled}
      className={cn(
        "glass-card anim-hover-lift group relative flex w-full items-center gap-4 overflow-hidden rounded-3xl p-4 pr-12 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-primary data-[state=checked]:bg-primary/10 data-[state=checked]:ring-2 data-[state=checked]:ring-primary/35",
        className,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute top-3.5 right-3.5 inline-flex size-6 items-center justify-center rounded-full border border-border bg-background/70 text-transparent transition-all group-data-[state=checked]:animate-pop group-data-[state=checked]:border-primary group-data-[state=checked]:bg-primary group-data-[state=checked]:text-primary-foreground"
      >
        <Check className="size-3.5" strokeWidth={3} />
      </span>
    </RadioGroupPrimitive.Item>
  );
}
