"use client";

import { CheckCircle2 } from "lucide-react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { cn } from "cn";
import type { TryoutQuestion } from "@/lib/tryout/types";
import { OPTION_LETTERS } from "./answer-status";

type OptionListProps = {
  question: TryoutQuestion;
  selectedOptionId: string | null;
  onSelect: (optionId: string) => void;
};

/**
 * Pilihan ganda adaptif: 2x2 di layar sedang/lebar jika seluruh opsi ringkas,
 * dan 1 kolom penuh jika opsi panjang agar selalu nyaman dibaca di semua device.
 */
export function OptionList({ question, selectedOptionId, onSelect }: OptionListProps) {
  const allShort =
    question.options.length === 4 && question.options.every((opt) => opt.text.trim().length <= 28);

  return (
    <RadioGroupPrimitive.Root
      value={selectedOptionId ?? ""}
      onValueChange={onSelect}
      aria-label={`Pilihan jawaban soal ${question.orderNumber}`}
      className={cn("grid gap-2.5 sm:gap-3", allShort && "md:grid-cols-2")}
      loop
    >
      {question.options.map((option, index) => (
        <RadioGroupPrimitive.Item
          key={option.id}
          value={option.id}
          className="group press-3d flex min-h-14 w-full items-start gap-3 rounded-2xl border-solid border-play-line bg-card px-3.5 py-3 text-left text-[var(--text-option)] leading-[1.55] font-medium text-foreground transition-colors duration-150 hover:border-play-blue/50 hover:bg-play-polar/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring data-[state=checked]:border-play-blue data-[state=checked]:border-b-play-blue-strong data-[state=checked]:bg-play-blue-soft/75 data-[state=checked]:font-semibold data-[state=checked]:text-play-blue-ink sm:gap-3.5 sm:px-4 sm:py-3.5"
        >
          <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg border-2 border-play-line bg-white font-heading text-xs font-extrabold text-muted-foreground transition-colors group-data-[state=checked]:animate-pop group-data-[state=checked]:border-play-blue group-data-[state=checked]:bg-play-blue group-data-[state=checked]:text-white sm:size-8 sm:text-sm">
            {OPTION_LETTERS[index]}
          </span>
          <span className="min-w-0 flex-1 pt-0.5 [overflow-wrap:anywhere]">{option.text}</span>
          <CheckCircle2
            aria-hidden="true"
            className="mt-1 size-5 shrink-0 text-play-blue opacity-0 transition-opacity group-data-[state=checked]:opacity-100"
          />
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  );
}
