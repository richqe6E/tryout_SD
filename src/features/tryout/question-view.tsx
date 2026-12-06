import type { ReactNode } from "react";
import { QuestionVisual } from "@/components/question-visual";
import { StimulusCard } from "@/components/stimulus-card";
import { SubjectIcon } from "@/components/subject-icon";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  DIFFICULTY_LABEL,
  QUESTION_TYPE_LABEL,
  type Difficulty,
  type QuestionType,
  type TryoutQuestion,
} from "@/lib/tryout/types";

type QuestionViewProps = {
  question: TryoutQuestion;
  total: number;
  subjectId: string;
  subjectName: string;
  difficulty: Difficulty;
  badges?: ReactNode;
  controls?: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
};

const PROMPT_INSTRUCTION: Record<QuestionType, string> = {
  pg: "Pilih satu jawaban yang paling tepat di bawah ini.",
  isian: "Ketik jawaban singkat dengan jelas dan tepat.",
  esai: "Tulis jawaban uraian secara lengkap, jelas, dan berurutan.",
};

export function QuestionView({
  question,
  total,
  subjectId,
  subjectName,
  difficulty,
  badges,
  controls,
  children,
  footnote,
}: QuestionViewProps) {
  const qType = question.questionType ?? "pg";

  return (
    <section aria-labelledby="tryout-question-title" className="min-w-0 select-none">
      <div className="flex animate-enter flex-col gap-4 sm:gap-5">
        {/* Header ringkas 2 zona: metadata soal di kiri, kontrol ukuran teks di kanan */}
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-heading text-xs font-extrabold tracking-wider text-play-blue-ink uppercase sm:text-sm">
                Soal {question.orderNumber} / {total}
              </span>
              <Badge
                variant="secondary"
                className="h-6 rounded-full bg-play-blue-soft px-2.5 text-[11px] font-bold text-play-blue-ink uppercase"
              >
                {QUESTION_TYPE_LABEL[qType]}
              </Badge>
              {badges}
            </div>
            {controls}
          </div>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-muted-foreground sm:text-sm">
            <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
              <SubjectIcon subjectId={subjectId} className="size-3.5 sm:size-4" />
              {subjectName}
            </span>
            <span aria-hidden="true">·</span>
            <span>Tingkat {DIFFICULTY_LABEL[difficulty]}</span>
            {question.bab ? (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-play-gold-ink">{question.bab}</span>
              </>
            ) : null}
          </div>
        </div>

        {/* Bacaan / Data Pendukung (jika ada) */}
        {question.stimulusText ? <StimulusCard text={question.stimulusText} /> : null}

        {/* Ilustrasi / Diagram SVG soal (jika ada) */}
        {question.visualKey ? (
          <div className="flex justify-center overflow-hidden rounded-2xl border border-border bg-card p-3 sm:p-4">
            <QuestionVisual visualKey={question.visualKey} />
          </div>
        ) : null}

        {/* Kartu Pertanyaan utama penuh lebar — lega di HP 360px maupun desktop */}
        <Card className="rounded-2xl border-2 border-border border-l-4 border-l-play-blue bg-card py-4 shadow-2xs ring-0 sm:py-5">
          <CardContent className="px-4 sm:px-6">
            <h1
              id="tryout-question-title"
              className="font-sans text-[var(--text-question)] leading-[1.65] font-semibold whitespace-pre-line [overflow-wrap:anywhere] text-foreground"
            >
              {question.text}
            </h1>
          </CardContent>
        </Card>

        {/* Instruksi singkat tepat di atas area jawaban */}
        <div className="flex flex-col gap-3">
          <p className="text-xs font-semibold text-muted-foreground sm:text-sm">
            {PROMPT_INSTRUCTION[qType]}
          </p>
          {children}
        </div>

        {footnote}
      </div>
    </section>
  );
}
