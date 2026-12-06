"use client";

import { SubjectIcon } from "@/components/subject-icon";
import type { Difficulty, QuestionType, Subject } from "@/lib/tryout/types";
import { ChoiceCard } from "./choice-card";

export type SubjectOption = Subject & {
  counts: Record<Difficulty, number>;
  typeCounts?: Record<QuestionType, number>;
  total?: number;
};

/** Kartu pilihan 1 dari 6 modul kisi-kisi SD Kelas 5 Semester 1. */
export function SubjectCard({ subject }: { subject: SubjectOption }) {
  const total = subject.total ?? subject.counts.mudah + subject.counts.sedang + subject.counts.sulit;
  const pg = subject.typeCounts?.pg ?? 0;
  const isian = subject.typeCounts?.isian ?? 0;
  const esai = subject.typeCounts?.esai ?? 0;

  return (
    <ChoiceCard value={subject.id} disabled={total === 0} className="items-start">
      <SubjectIcon subjectId={subject.id} tile />
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-lg leading-tight font-black group-data-[state=checked]:text-play-blue-ink">
          {subject.name}
        </span>
        <span className="text-sm leading-snug font-bold text-play-ink-muted">{subject.description}</span>
        <span className="mt-1 flex flex-wrap gap-1.5">
          {total === 0 ? (
            <span className="text-xs font-black text-play-ink-muted uppercase">Soal segera hadir</span>
          ) : (
            <>
              <span className="rounded-full bg-play-blue-soft px-2.5 py-0.5 text-xs font-black text-play-blue-ink">
                {total} Soal
              </span>
              {pg > 0 ? (
                <span className="rounded-full bg-play-polar px-2 py-0.5 text-xs font-extrabold text-play-ink-muted group-data-[state=checked]:bg-white">
                  {pg} PG
                </span>
              ) : null}
              {isian > 0 ? (
                <span className="rounded-full bg-play-polar px-2 py-0.5 text-xs font-extrabold text-play-ink-muted group-data-[state=checked]:bg-white">
                  {isian} Isian
                </span>
              ) : null}
              {esai > 0 ? (
                <span className="rounded-full bg-play-polar px-2 py-0.5 text-xs font-extrabold text-play-ink-muted group-data-[state=checked]:bg-white">
                  {esai} Esai
                </span>
              ) : null}
            </>
          )}
        </span>
      </span>
    </ChoiceCard>
  );
}
