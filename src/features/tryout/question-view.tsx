import type { ReactNode } from "react";
import { BookOpenText } from "lucide-react";
import { Mascot } from "@/components/mascot";
import { QuestionVisual } from "@/components/question-visual";
import { SubjectIcon } from "@/components/subject-icon";
import {
  DIFFICULTY_LABEL,
  QUESTION_TYPE_LABEL,
  type Difficulty,
  type TryoutQuestion,
} from "@/lib/tryout/types";

type QuestionViewProps = {
  question: TryoutQuestion;
  total: number;
  subjectId: string;
  subjectName: string;
  difficulty: Difficulty;
  badges?: ReactNode;
  children: ReactNode;
  footnote?: ReactNode;
};

const PROMPT_HEADING = {
  pg: "Pilih jawaban yang paling tepat",
  isian: "Tuliskan jawaban singkat dengan tepat",
  esai: "Tuliskan jawaban uraian dengan lengkap dan jelas",
} as const;

export function QuestionView({
  question,
  total,
  subjectId,
  subjectName,
  difficulty,
  badges,
  children,
  footnote,
}: QuestionViewProps) {
  const qType = question.questionType ?? "pg";

  return (
    <section aria-labelledby="tryout-question-title" className="min-w-0 select-none">
      <div className="flex animate-enter flex-col gap-5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-black tracking-[0.06em] text-play-blue-ink uppercase">
            Soal {question.orderNumber} dari {total}
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-play-polar px-3 py-1 text-xs font-extrabold text-play-ink-muted sm:text-sm">
            <SubjectIcon subjectId={subjectId} />
            {subjectName} · {DIFFICULTY_LABEL[difficulty]}
          </span>
          <span className="rounded-full bg-play-blue-soft px-3 py-1 text-xs font-black text-play-blue-ink uppercase">
            {QUESTION_TYPE_LABEL[qType]}
          </span>
          {question.bab ? (
            <span className="rounded-full bg-play-gold-soft px-3 py-1 text-xs font-extrabold text-play-gold-ink">
              {question.bab}
            </span>
          ) : null}
          {badges}
        </div>

        <h1
          id="tryout-question-title"
          className="text-xl leading-tight font-black tracking-tight text-play-ink md:text-2xl"
        >
          {PROMPT_HEADING[qType]}
        </h1>

        {question.stimulusText ? (
          <div className="rounded-2xl border-2 border-play-blue/30 bg-play-blue-soft/45 p-4 text-sm leading-relaxed font-bold whitespace-pre-line text-play-ink sm:text-base">
            <p className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-black tracking-wide text-play-blue-ink uppercase">
              <BookOpenText aria-hidden="true" className="size-4" />
              Bacaan / Data Pendukung
            </p>
            <div>{question.stimulusText}</div>
          </div>
        ) : null}

        {question.visualKey ? <QuestionVisual visualKey={question.visualKey} /> : null}

        <div className="flex items-start gap-3 md:gap-4">
          <Mascot className="size-12 shrink-0 sm:size-[72px] md:size-20" />
          <p className="relative min-w-0 flex-1 rounded-2xl border-2 border-play-line bg-white px-4 py-3 text-base leading-relaxed font-bold whitespace-pre-line [overflow-wrap:anywhere] text-play-ink before:absolute before:top-6 before:-left-[9px] before:size-4 before:rotate-45 before:border-b-2 before:border-l-2 before:border-play-line before:bg-white before:content-[''] sm:px-5 sm:py-4 sm:text-lg sm:before:top-8">
            {question.text}
          </p>
        </div>

        {children}

        {footnote}
      </div>
    </section>
  );
}
