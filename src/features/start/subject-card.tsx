"use client";

import { SubjectIcon } from "@/components/subject-icon";
import { Badge } from "@/components/ui/badge";
import type { Difficulty, QuestionType, Subject } from "@/lib/tryout/types";
import { ChoiceCard } from "./choice-card";

export type SubjectOption = Subject & {
  counts: Record<Difficulty, number>;
  typeCounts?: Record<QuestionType, number>;
  total?: number;
  examQuestionCount?: number;
  examTypeCounts?: Record<QuestionType, number>;
};

/** Kartu pilihan 1 dari 6 modul kisi-kisi SD Kelas 5 Semester 1. */
export function SubjectCard({ subject }: { subject: SubjectOption }) {
  const total = subject.total ?? subject.counts.mudah + subject.counts.sedang + subject.counts.sulit;
  const examCount = subject.examQuestionCount && subject.examQuestionCount > 0 ? subject.examQuestionCount : total;
  const sessionTypes = subject.examTypeCounts ?? subject.typeCounts;
  const pg = sessionTypes?.pg ?? 0;
  const isian = sessionTypes?.isian ?? 0;
  const esai = sessionTypes?.esai ?? 0;

  return (
    <ChoiceCard
      value={subject.id}
      disabled={total === 0}
      className="anim-hover-lift items-start gap-3.5 p-4"
    >
      <SubjectIcon subjectId={subject.id} tile />
      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="font-heading text-base leading-snug font-extrabold text-foreground group-data-[state=checked]:text-play-blue-ink sm:text-lg">
          {subject.name}
        </span>
        <span className="line-clamp-3 text-xs leading-relaxed font-normal text-muted-foreground sm:text-[13px]">
          {subject.description}
        </span>
        <span className="mt-0.5 flex flex-wrap gap-1.5">
          {total === 0 ? (
            <Badge variant="secondary" className="h-5 text-[11px] font-bold uppercase">
              Segera hadir
            </Badge>
          ) : (
            <>
              <Badge className="h-5 rounded-full bg-play-blue-soft px-2 text-[11px] font-extrabold text-play-blue-ink">
                Bank {total} Soal
              </Badge>
              {examCount < total ? (
                <Badge className="h-5 rounded-full bg-play-green-soft px-2 text-[11px] font-extrabold text-play-green-ink">
                  {examCount} Acak/Sesi
                </Badge>
              ) : null}
              {pg > 0 ? (
                <Badge
                  variant="secondary"
                  className="h-5 rounded-full px-2 text-[11px] font-semibold group-data-[state=checked]:bg-white"
                >
                  {pg} PG
                </Badge>
              ) : null}
              {isian > 0 ? (
                <Badge
                  variant="secondary"
                  className="h-5 rounded-full px-2 text-[11px] font-semibold group-data-[state=checked]:bg-white"
                >
                  {isian} Isian
                </Badge>
              ) : null}
              {esai > 0 ? (
                <Badge
                  variant="secondary"
                  className="h-5 rounded-full px-2 text-[11px] font-semibold group-data-[state=checked]:bg-white"
                >
                  {esai} Esai
                </Badge>
              ) : null}
            </>
          )}
        </span>
      </span>
    </ChoiceCard>
  );
}
