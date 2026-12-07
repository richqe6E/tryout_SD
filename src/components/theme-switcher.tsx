"use client";

import { Palette } from "lucide-react";
import { cn } from "cn";
import { APP_THEMES, useAppTheme } from "@/lib/theme/app-theme";

type Props = {
  /** Compact mode hides text labels on narrow screens while keeping color swatches crystal clear. */
  compact?: boolean;
  className?: string;
};

/** Pemilih 3 tema Luxury Glassmorphism (Mint Glass · Peach Cream · Aurora Night). */
export function ThemeSwitcher({ compact = false, className }: Props) {
  const [theme, setTheme] = useAppTheme();

  return (
    <div
      role="group"
      aria-label="Pilih tema tampilan"
      className={cn(
        "glass-pill inline-flex items-center gap-1 rounded-full p-1",
        className,
      )}
    >
      {!compact ? (
        <span className="hidden items-center pl-2 pr-1 text-muted-foreground sm:inline-flex">
          <Palette aria-hidden="true" className="size-3.5" />
        </span>
      ) : null}
      {APP_THEMES.map((item) => {
        const active = theme === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setTheme(item.id)}
            aria-pressed={active}
            title={`${item.label} — ${item.description}`}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold transition-all duration-200",
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
              compact && "px-2",
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-3 shrink-0 rounded-full ring-1 ring-white/80",
                active && "scale-110 ring-2 ring-white",
              )}
              style={{ background: item.swatch }}
            />
            <span className={cn(compact ? "hidden sm:inline" : "inline")}>{item.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
