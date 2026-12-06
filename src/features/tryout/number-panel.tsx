"use client";

import { useId, type ReactNode } from "react";
import { Check, Flag } from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { QUESTION_TYPE_LABEL, type AnswerState, type QuestionType, type TryoutQuestion } from "@/lib/tryout/types";
import {
  STATUS_LABEL,
  countAnswers,
  getOptionLetter,
  getQuestionStatus,
  type QuestionStatus,
} from "./answer-status";

const TILE_TONE: Record<QuestionStatus, string> = {
  answered: "border-play-green border-b-play-green-strong bg-play-green-soft text-play-green-ink",
  flagged: "border-play-gold border-b-play-gold-shade bg-play-gold-soft text-play-gold-ink",
  empty: "border-play-line bg-white text-muted-foreground",
};

type NumberPanelProps = {
  questions: TryoutQuestion[];
  answers: Record<string, AnswerState>;
  currentIndex: number;
  onSelect: (index: number) => void;
  action?: ReactNode;
  className?: string;
  renderTitle?: (props: { id: string; className: string; children: string }) => ReactNode;
  showTooltips?: boolean;
};

const TITLE_CLASS = "font-heading text-lg font-extrabold text-foreground";

export function NumberPanel({
  questions,
  answers,
  currentIndex,
  onSelect,
  action,
  className,
  renderTitle,
  showTooltips = true,
}: NumberPanelProps) {
  const counts = countAnswers(questions, answers);
  const titleId = useId();

  // Kelompokkan berdasarkan tipe soal agar siswa mudah melompat antar bagian PG / Isian / Esai.
  const groups: Array<{ type: QuestionType; items: Array<{ question: TryoutQuestion; index: number }> }> = [];
  questions.forEach((question, index) => {
    const type = question.questionType ?? "pg";
    const last = groups[groups.length - 1];
    if (!last || last.type !== type) {
      groups.push({ type, items: [{ question, index }] });
    } else {
      last.items.push({ question, index });
    }
  });
  const showGroupHeaders = groups.length > 1;

  return (
    <aside
      aria-labelledby={titleId}
      className={cn(
        "flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-2xs sm:p-5",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        {renderTitle ? (
          renderTitle({ id: titleId, className: TITLE_CLASS, children: "Daftar Soal" })
        ) : (
          <h2 id={titleId} className={TITLE_CLASS}>
            Daftar Soal
          </h2>
        )}
        <Badge variant="secondary" className="h-6 rounded-full px-2.5 text-xs font-bold tabular-nums">
          {counts.answered}/{questions.length} terjawab
        </Badge>
      </div>

      <div className="flex flex-col gap-4">
        {groups.map((group) => (
          <div key={`${group.type}-${group.items[0].index}`} className="flex flex-col gap-2">
            {showGroupHeaders ? (
              <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                {QUESTION_TYPE_LABEL[group.type]} ({group.items.length})
              </p>
            ) : null}
            <ol className="grid grid-cols-5 gap-2 sm:grid-cols-6 lg:grid-cols-5">
              {group.items.map(({ question, index }) => {
                const answer = answers[question.id];
                const status = getQuestionStatus(answer);
                const qType = question.questionType ?? "pg";
                const letter = qType === "pg" ? getOptionLetter(question, answer?.selectedOptionId) : null;
                const isCurrent = index === currentIndex;
                const label = [
                  `Soal ${question.orderNumber}`,
                  STATUS_LABEL[status],
                  letter ? `pilihan ${letter}` : null,
                ]
                  .filter(Boolean)
                  .join(", ");

                const tile = (
                  <button
                    type="button"
                    onClick={() => onSelect(index)}
                    aria-label={label}
                    aria-current={isCurrent ? "step" : undefined}
                    data-current={isCurrent || undefined}
                    className={cn(
                      "press-3d relative flex h-11 w-full flex-col items-center justify-center gap-0.5 rounded-xl border-solid font-heading leading-none font-extrabold transition-[filter,background-color] hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-12",
                      TILE_TONE[status],
                      isCurrent && "ring-2 ring-play-blue ring-offset-2",
                    )}
                  >
                    <span className="text-sm tabular-nums">{question.orderNumber}</span>
                    {letter ? (
                      <span className="text-[10px] font-bold">{letter}</span>
                    ) : qType !== "pg" && status === "answered" ? (
                      <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                    ) : null}
                    {answer?.isFlagged ? (
                      <Flag aria-hidden="true" className="absolute top-1 right-1 size-2.5 fill-current" />
                    ) : null}
                  </button>
                );

                return (
                  <li key={question.id}>
                    {showTooltips ? (
                      <Tooltip>
                        <TooltipTrigger asChild>{tile}</TooltipTrigger>
                        <TooltipContent side="top" className="font-semibold">
                          Soal {question.orderNumber} · {STATUS_LABEL[status]}
                          {letter ? ` (${letter})` : ""}
                        </TooltipContent>
                      </Tooltip>
                    ) : (
                      tile
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>

      <Separator />

      <ul aria-label="Keterangan warna" className="grid gap-1.5 text-xs font-medium text-muted-foreground">
        {(["answered", "flagged", "empty"] as const).map((status) => (
          <li key={status} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className={cn("size-4 rounded border-2", TILE_TONE[status])}
            />
            <span className="flex-1">{STATUS_LABEL[status]}</span>
            <span className="font-bold text-foreground tabular-nums">
              {status === "answered" ? counts.answered : status === "flagged" ? counts.flagged : counts.empty}
            </span>
          </li>
        ))}
        <li className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-4 rounded border-2 border-play-line bg-white ring-2 ring-play-blue ring-offset-1"
          />
          <span className="flex-1">Soal yang sedang dibuka</span>
        </li>
      </ul>

      {action}
    </aside>
  );
}
