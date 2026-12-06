import { Check, Sparkles, X } from "lucide-react";
import { cn } from "cn";
import { Mascot } from "@/components/mascot";
import { QuestionVisual } from "@/components/question-visual";
import { OPTION_LETTERS } from "@/features/tryout/answer-status";
import {
  QUESTION_TYPE_LABEL,
  type QuestionOutcome,
  type ReviewQuestion,
  type ServerGradedEntry,
} from "@/lib/tryout/types";
import { OUTCOME_STYLE } from "./outcome-style";

type ReviewQuestionCardProps = {
  question: ReviewQuestion;
  total: number;
  selectedOptionId: string | null;
  textAnswer?: string | null;
  graded?: ServerGradedEntry;
  outcome: QuestionOutcome;
};

type OptionRole = "kunci" | "salah" | "biasa";

const OPTION_TONE: Record<OptionRole, { row: string; badge: string }> = {
  kunci: {
    row: "border-play-green bg-play-green-soft text-play-green-ink",
    badge: "border-play-green bg-white text-play-green-ink",
  },
  salah: {
    row: "border-play-red bg-play-red-soft text-play-red-ink",
    badge: "border-play-red bg-white text-play-red-ink",
  },
  biasa: {
    row: "border-play-line text-play-ink",
    badge: "border-play-line text-play-ink-muted",
  },
};

/** Satu soal di halaman pembahasan: mendukung PG, Isian Singkat, dan Esai + analisis persentase cerdas. */
export function ReviewQuestionCard({
  question,
  total,
  selectedOptionId,
  textAnswer,
  graded,
  outcome,
}: ReviewQuestionCardProps) {
  const style = OUTCOME_STYLE[outcome];
  const OutcomeIcon = style.icon;
  const titleId = `soal-${question.orderNumber}-judul`;
  const qType = question.questionType ?? "pg";
  const keyIndex = question.options.findIndex((option) => option.id === question.correctOptionId);
  const selectedIndex = question.options.findIndex((option) => option.id === selectedOptionId);
  const wrongNote =
    qType === "pg" && outcome === "salah" ? question.options[selectedIndex]?.explanation : undefined;

  const similarity = graded?.similarityPercent;
  const analysis = graded?.analysis;

  return (
    <article
      id={`soal-${question.orderNumber}`}
      aria-labelledby={titleId}
      className="flex scroll-mt-28 flex-col gap-4 rounded-2xl border-2 border-play-line bg-white p-4 sm:p-5"
    >
      <header className="flex flex-wrap items-center gap-2">
        <h2 id={titleId} className="text-sm font-black tracking-[0.06em] text-play-blue-ink uppercase">
          Soal {question.orderNumber} dari {total}
        </h2>
        <span className="rounded-full bg-play-polar px-2.5 py-0.5 text-xs font-black text-play-ink-muted uppercase">
          {QUESTION_TYPE_LABEL[qType]}
        </span>
        {question.bab ? (
          <span className="rounded-full bg-play-gold-soft px-2.5 py-0.5 text-xs font-extrabold text-play-gold-ink">
            {question.bab}
          </span>
        ) : null}
        <p
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-black",
            style.chip,
          )}
        >
          <OutcomeIcon aria-hidden="true" className="size-4" strokeWidth={3} />
          {style.label}
          {qType !== "pg" && similarity != null ? ` (${similarity}%)` : ""}
        </p>
      </header>

      {question.stimulusText ? (
        <div className="rounded-xl border border-play-line bg-play-polar/70 p-3 text-sm leading-relaxed font-bold whitespace-pre-line text-play-ink">
          {question.stimulusText}
        </div>
      ) : null}

      {question.visualKey ? <QuestionVisual visualKey={question.visualKey} /> : null}

      <p className="text-lg leading-relaxed font-bold whitespace-pre-line [overflow-wrap:anywhere] text-play-ink sm:text-xl">
        {question.text}
      </p>

      {qType === "pg" ? (
        <ul aria-label="Pilihan jawaban" className="grid gap-2">
          {question.options.map((option, index) => {
            const isKey = option.id === question.correctOptionId;
            const isSelected = option.id === selectedOptionId;
            const role: OptionRole = isKey ? "kunci" : isSelected ? "salah" : "biasa";
            const tone = OPTION_TONE[role];
            const tags = [isKey ? "Kunci" : null, isSelected ? "Jawabanmu" : null].filter(
              (tag) => tag !== null,
            );

            return (
              <li
                key={option.id}
                className={cn(
                  "flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border-2 px-3 py-3 text-lg leading-relaxed font-bold sm:px-4",
                  tone.row,
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-8 shrink-0 items-center justify-center rounded-lg border-2 text-sm font-black",
                    tone.badge,
                  )}
                >
                  {role === "kunci" ? (
                    <Check aria-hidden="true" className="size-4" strokeWidth={3} />
                  ) : role === "salah" ? (
                    <X aria-hidden="true" className="size-4" strokeWidth={3} />
                  ) : (
                    OPTION_LETTERS[index]
                  )}
                </span>
                <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">
                  {role !== "biasa" ? <span className="sr-only">{OPTION_LETTERS[index]}. </span> : null}
                  {option.text}
                </span>
                {tags.length ? (
                  <span className="ml-auto flex flex-wrap justify-end gap-1">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white px-2 py-0.5 text-xs font-black tracking-[0.04em] uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </span>
                ) : null}
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="flex flex-col gap-3">
          <div
            className={cn(
              "rounded-2xl border-2 p-4",
              outcome === "benar"
                ? "border-play-green bg-play-green-soft/60"
                : outcome === "salah"
                  ? "border-play-red bg-play-red-soft/60"
                  : "border-play-line bg-play-polar",
            )}
          >
            <p className="text-xs font-black tracking-wide text-play-ink-muted uppercase">Jawabanmu</p>
            <p className="mt-1 text-base font-bold whitespace-pre-line text-play-ink">
              {textAnswer?.trim() ? textAnswer : "(Belum dijawab)"}
            </p>
            {similarity != null ? (
              <div className="mt-3 flex flex-col gap-1.5 border-t border-black/10 pt-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-black">
                  <span className="inline-flex items-center gap-1 text-play-ink">
                    <Sparkles aria-hidden="true" className="size-3.5" />
                    Analisis Cerdas Per Kata & Kalimat
                  </span>
                  <span className={similarity > 60 ? "text-play-green-ink" : "text-play-red-ink"}>
                    Kesesuaian {similarity}% · {similarity > 60 ? "Dianggap Benar (> 60%)" : "Belum Sesuai (≤ 60%)"}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/80">
                  <div
                    className={cn("h-full rounded-full", similarity > 60 ? "bg-play-green" : "bg-play-red")}
                    style={{ width: `${Math.min(100, Math.max(0, similarity))}%` }}
                  />
                </div>
                {analysis ? (
                  <div className="mt-1 flex flex-wrap gap-1.5 text-xs font-bold">
                    <span className="rounded-md bg-white/80 px-2 py-0.5 text-play-ink-muted">
                      {analysis.detectedSentences} kalimat · {analysis.detectedClauses} bagian/klausa
                    </span>
                    {analysis.matchedConcepts.map((c) => (
                      <span
                        key={c}
                        className="rounded-md bg-play-green-soft px-2 py-0.5 font-extrabold text-play-green-ink"
                      >
                        ✓ {c}
                      </span>
                    ))}
                    {analysis.missingConcepts.map((c) => (
                      <span
                        key={c}
                        className="rounded-md bg-play-red-soft px-2 py-0.5 font-extrabold text-play-red-ink"
                      >
                        ✗ Belum ada: {c}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="rounded-2xl border-2 border-play-green bg-play-green-soft/40 p-4">
            <p className="text-xs font-black tracking-wide text-play-green-ink uppercase">
              Kunci / Contoh Jawaban Asli
            </p>
            <p className="mt-1 text-base font-extrabold whitespace-pre-line text-play-ink">
              {question.modelAnswer ?? question.acceptedAnswers?.join(" / ") ?? "-"}
            </p>
          </div>
        </div>
      )}

      <section
        aria-label={`Pembahasan soal ${question.orderNumber}`}
        className="flex items-start gap-3 rounded-2xl bg-play-blue-soft p-3 sm:p-4"
      >
        <Mascot
          mood={outcome === "benar" ? "proud" : "happy"}
          className="size-10 shrink-0 max-[359px]:hidden sm:size-12"
        />
        <div className="flex min-w-0 flex-col gap-1.5">
          {qType === "pg" ? (
            <p className="font-bold text-play-ink">
              {outcome === "kosong" ? (
                <>
                  Kamu belum menjawab soal ini. Kunci jawabannya{" "}
                  <strong className="font-black">{OPTION_LETTERS[keyIndex]}</strong>.
                </>
              ) : outcome === "benar" ? (
                <>
                  Jawabanmu <strong className="font-black">{OPTION_LETTERS[selectedIndex]}</strong> sudah tepat!
                </>
              ) : (
                <>
                  Jawabanmu <strong className="font-black">{OPTION_LETTERS[selectedIndex]}</strong>, kunci
                  jawabannya <strong className="font-black">{OPTION_LETTERS[keyIndex]}</strong>.
                </>
              )}
            </p>
          ) : null}
          {question.indicator ? (
            <p className="text-xs font-extrabold text-play-blue-ink">
              Indikator Kisi-Kisi: {question.indicator}
            </p>
          ) : null}
          <h3 className="text-xs font-black tracking-[0.06em] text-play-blue-ink uppercase">Penjelasan</h3>
          <p className="leading-relaxed font-bold [overflow-wrap:anywhere] text-play-ink">
            {question.explanation}
          </p>
          {wrongNote ? (
            <>
              <h3 className="pt-1 text-xs font-black tracking-[0.06em] text-play-red-ink uppercase">
                Kenapa {OPTION_LETTERS[selectedIndex]} keliru?
              </h3>
              <p className="leading-relaxed font-bold [overflow-wrap:anywhere] text-play-ink">{wrongNote}</p>
            </>
          ) : null}
        </div>
      </section>
    </article>
  );
}
