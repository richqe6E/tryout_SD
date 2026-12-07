"use client";

import { InfoPopover } from "@/components/info-popover";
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

const SUBJECT_FIGMA_ART: Record<string, string> = {
  "bahasa-inggris": "/assets/figma/subj-bahasa-inggris.png",
  "bahasa-indonesia": "/assets/figma/subj-bahasa-indonesia.png",
  ipas: "/assets/figma/subj-ipas.png",
  matematika: "/assets/figma/subj-matematika.png",
  "pendidikan-pancasila": "/assets/figma/subj-pendidikan-pancasila.svg",
  "seni-rupa": "/assets/figma/subj-seni-rupa.png",
};

/**
 * Kartu modul bergaya Luxury Glassmorphism: lega, bebas teks panjang,
 * dengan aksen ilustrasi transparan Figma di sudut & tombol `?` untuk melihat detail kisi-kisi.
 */
export function SubjectCard({ subject }: { subject: SubjectOption }) {
  const total = subject.total ?? subject.counts.mudah + subject.counts.sedang + subject.counts.sulit;
  const examCount =
    subject.examQuestionCount && subject.examQuestionCount > 0 ? subject.examQuestionCount : total;
  const sessionTypes = subject.examTypeCounts ?? subject.typeCounts;
  const pg = sessionTypes?.pg ?? 0;
  const isian = sessionTypes?.isian ?? 0;
  const esai = sessionTypes?.esai ?? 0;
  const artSrc = SUBJECT_FIGMA_ART[subject.id];

  return (
    <div className="relative">
      <ChoiceCard
        value={subject.id}
        disabled={total === 0}
        className="min-h-[112px] items-center gap-3.5 p-4 pr-14 sm:min-h-[120px] sm:p-5 sm:pr-14"
      >
        {/* Ilustrasi transparan Figma yang menyatu lembut di latar belakang kartu */}
        {artSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={artSrc}
            alt=""
            aria-hidden="true"
            className="figma-lineart pointer-events-none absolute -right-2 -bottom-2 size-24 object-contain opacity-[0.13] select-none group-hover:scale-105 group-hover:opacity-[0.22] sm:size-28"
          />
        ) : null}

        <SubjectIcon subjectId={subject.id} tile className="relative z-10 shadow-2xs" />

        <span className="relative z-10 flex min-w-0 flex-1 flex-col gap-1.5">
          <span className="font-heading text-base leading-snug font-extrabold text-foreground group-data-[state=checked]:text-primary sm:text-[17px]">
            {subject.name}
          </span>

          <span className="flex flex-wrap items-center gap-1.5">
            {total === 0 ? (
              <Badge variant="secondary" className="h-5 rounded-full text-[11px] font-bold uppercase">
                Segera hadir
              </Badge>
            ) : (
              <>
                <Badge className="h-5.5 rounded-full bg-primary/14 px-2.5 text-[11px] font-bold text-primary">
                  {examCount} Soal Acak
                </Badge>
                {total > examCount ? (
                  <Badge
                    variant="secondary"
                    className="h-5.5 rounded-full bg-background/70 px-2 text-[11px] font-semibold text-muted-foreground"
                  >
                    Bank {total}
                  </Badge>
                ) : null}
              </>
            )}
          </span>
        </span>
      </ChoiceCard>

      {/* Tombol `?` terpisah (tidak bersarang dalam radio button) untuk info kisi-kisi lengkap */}
      <div className="absolute right-3.5 bottom-3.5 z-20">
        <InfoPopover
          title={subject.name}
          subtitle="Detail Kisi-Kisi & Komposisi Soal"
          ariaLabel={`Lihat kisi-kisi ${subject.name}`}
          className="size-7"
        >
          <div className="flex flex-col gap-3">
            {artSrc ? (
              <div className="flex justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={artSrc}
                  alt={`Ilustrasi ${subject.name}`}
                  className="figma-lineart size-24 object-contain opacity-85"
                />
              </div>
            ) : null}
            <p className="text-sm leading-relaxed text-foreground/90">{subject.description}</p>
            <div className="flex flex-wrap gap-1.5 rounded-2xl bg-muted/60 p-3 text-xs font-semibold text-foreground">
              <Badge className="rounded-full bg-primary/15 text-primary">Bank {total} Soal</Badge>
              <Badge variant="secondary" className="rounded-full">
                {examCount} Soal/Sesi
              </Badge>
              {pg > 0 ? <Badge variant="secondary" className="rounded-full">{pg} PG</Badge> : null}
              {isian > 0 ? <Badge variant="secondary" className="rounded-full">{isian} Isian</Badge> : null}
              {esai > 0 ? <Badge variant="secondary" className="rounded-full">{esai} Esai</Badge> : null}
            </div>
            <p className="text-xs text-muted-foreground">
              Setiap kali kamu mulai latihan, soal dan urutan opsi A–D diacak berbeda dari bank soal.
            </p>
          </div>
        </InfoPopover>
      </div>
    </div>
  );
}
