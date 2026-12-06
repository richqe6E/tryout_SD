import { BookMarked, Check, CircleAlert, Lightbulb, Sparkles, X } from "lucide-react";
import { cn } from "cn";
import { QuestionVisual } from "@/components/question-visual";
import { StimulusCard } from "@/components/stimulus-card";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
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
    row: "border-play-green bg-play-green-soft/65 text-play-green-ink",
    badge: "border-play-green bg-play-green text-white",
  },
  salah: {
    row: "border-play-red bg-play-red-soft/65 text-play-red-ink",
    badge: "border-play-red bg-play-red text-white",
  },
  biasa: {
    row: "border-border bg-card text-foreground",
    badge: "border-border bg-muted/60 text-muted-foreground",
  },
};

/**
 * Satu kartu pembahasan soal (PG, Isian Singkat, Esai) dengan struktur penjelasan 4 lapis
 * serta ringkasan Analisis Cerdas Per Kata & Kalimat (> 60%).
 */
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
    <Card
      id={`soal-${question.orderNumber}`}
      aria-labelledby={titleId}
      className="scroll-mt-24 gap-4 rounded-2xl border border-border bg-card py-4 shadow-2xs ring-0 sm:py-5"
    >
      <CardHeader className="flex flex-col gap-2 px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id={titleId}
              className="font-heading text-xs font-extrabold tracking-wider text-play-blue-ink uppercase sm:text-sm"
            >
              Soal {question.orderNumber} / {total}
            </h2>
            <Badge
              variant="secondary"
              className="h-6 rounded-full px-2.5 text-[11px] font-bold uppercase"
            >
              {QUESTION_TYPE_LABEL[qType]}
            </Badge>
            {question.bab ? (
              <Badge
                variant="secondary"
                className="h-6 rounded-full bg-play-gold-soft px-2.5 text-[11px] font-semibold text-play-gold-ink"
              >
                {question.bab}
              </Badge>
            ) : null}
          </div>

          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold sm:text-sm",
              style.chip,
            )}
          >
            <OutcomeIcon aria-hidden="true" className="size-3.5 sm:size-4" strokeWidth={3} />
            {style.label}
            {qType !== "pg" && similarity != null ? ` · ${similarity}%` : ""}
          </span>
        </div>
      </CardHeader>

      <CardContent className="flex flex-col gap-4 px-4 sm:px-6">
        {question.stimulusText ? <StimulusCard text={question.stimulusText} /> : null}

        {question.visualKey ? (
          <div className="flex justify-center overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
            <QuestionVisual visualKey={question.visualKey} />
          </div>
        ) : null}

        <p className="text-[var(--text-question)] leading-[1.65] font-semibold whitespace-pre-line [overflow-wrap:anywhere] text-foreground">
          {question.text}
        </p>

        {/* Jawaban PG */}
        {qType === "pg" ? (
          <ul aria-label="Pilihan jawaban" className="grid gap-2">
            {question.options.map((option, index) => {
              const isKey = option.id === question.correctOptionId;
              const isSelected = option.id === selectedOptionId;
              const role: OptionRole = isKey ? "kunci" : isSelected ? "salah" : "biasa";
              const tone = OPTION_TONE[role];
              const tags = [isKey ? "Kunci Jawaban" : null, isSelected ? "Pilihanmu" : null].filter(
                (tag): tag is string => tag !== null,
              );

              return (
                <li
                  key={option.id}
                  className={cn(
                    "flex flex-wrap items-start gap-x-3 gap-y-1.5 rounded-xl border-2 px-3 py-2.5 text-[var(--text-option)] leading-[1.55] font-medium sm:px-4 sm:py-3",
                    tone.row,
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-lg border-2 font-heading text-xs font-extrabold sm:size-8 sm:text-sm",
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
                  <span className="min-w-0 flex-1 pt-0.5 [overflow-wrap:anywhere]">
                    {role !== "biasa" ? <span className="sr-only">{OPTION_LETTERS[index]}. </span> : null}
                    {option.text}
                  </span>
                  {tags.length ? (
                    <span className="ml-auto flex flex-wrap justify-end gap-1 pt-0.5">
                      {tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="h-5 rounded-full border-current/25 bg-white/90 px-2 text-[10px] font-extrabold tracking-wide uppercase"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ul>
        ) : (
          /* Jawaban Isian Singkat & Esai + Analisis Cerdas */
          <div className="flex flex-col gap-3">
            <div className="grid gap-3 md:grid-cols-2">
              <div
                className={cn(
                  "flex flex-col gap-1.5 rounded-xl border-2 p-3.5 sm:p-4",
                  outcome === "benar"
                    ? "border-play-green/70 bg-play-green-soft/45"
                    : outcome === "salah"
                      ? "border-play-red/70 bg-play-red-soft/45"
                      : "border-border bg-muted/40",
                )}
              >
                <p className="text-[11px] font-extrabold tracking-wider text-muted-foreground uppercase">
                  Jawabanmu
                </p>
                <p className="text-[var(--text-reading)] leading-[1.65] font-medium whitespace-pre-line [overflow-wrap:anywhere] text-foreground">
                  {textAnswer?.trim() ? textAnswer : "(Belum dijawab)"}
                </p>
              </div>

              <div className="flex flex-col gap-1.5 rounded-xl border-2 border-play-green/60 bg-play-green-soft/30 p-3.5 sm:p-4">
                <p className="text-[11px] font-extrabold tracking-wider text-play-green-ink uppercase">
                  Kunci / Contoh Jawaban Asli
                </p>
                <p className="text-[var(--text-reading)] leading-[1.65] font-semibold whitespace-pre-line [overflow-wrap:anywhere] text-foreground">
                  {question.modelAnswer ?? question.acceptedAnswers?.join(" / ") ?? "-"}
                </p>
              </div>
            </div>

            {similarity != null ? (
              <div className="flex flex-col gap-2.5 rounded-xl border border-border bg-muted/40 p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5 text-foreground">
                    <Sparkles aria-hidden="true" className="size-4 text-play-blue-ink" />
                    Analisis Cerdas Per Kata &amp; Kalimat
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2.5 py-0.5 font-extrabold tabular-nums",
                      similarity > 60
                        ? "bg-play-green-soft text-play-green-ink"
                        : "bg-play-red-soft text-play-red-ink",
                    )}
                  >
                    Kesesuaian {similarity}% · {similarity > 60 ? "Sesuai (> 60%)" : "Perlu Dilengkapi (≤ 60%)"}
                  </span>
                </div>

                {/* Progress bar dengan penanda ambang lulus 60% */}
                <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-play-line">
                  <div
                    className={cn("h-full rounded-full transition-all", similarity > 60 ? "bg-play-green" : "bg-play-red")}
                    style={{ width: `${Math.min(100, Math.max(0, similarity))}%` }}
                  />
                  <span
                    aria-hidden="true"
                    title="Batas benar 60%"
                    className="absolute inset-y-0 left-[60%] w-0.5 bg-foreground/45"
                  />
                </div>

                {analysis ? (
                  <div className="flex flex-col gap-2 text-xs">
                    <p className="font-medium text-muted-foreground">
                      Terdeteksi{" "}
                      <strong className="font-bold text-foreground">{analysis.detectedSentences} kalimat</strong>{" "}
                      dan{" "}
                      <strong className="font-bold text-foreground">{analysis.detectedClauses} bagian/klausa</strong>
                      . Batas benar adalah kesesuaian di atas 60%.
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {analysis.matchedConcepts.map((concept) => (
                        <Badge
                          key={concept}
                          variant="secondary"
                          className="h-auto rounded-lg bg-play-green-soft px-2 py-0.5 text-[11px] font-bold whitespace-normal text-play-green-ink"
                        >
                          ✓ {concept}
                        </Badge>
                      ))}
                      {analysis.missingConcepts.map((concept) => (
                        <Badge
                          key={concept}
                          variant="secondary"
                          className="h-auto rounded-lg bg-play-red-soft px-2 py-0.5 text-[11px] font-bold whitespace-normal text-play-red-ink"
                        >
                          • Belum muncul: {concept}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        )}

        {/* Kotak Pembahasan Terstruktur 4 Lapis */}
        <section
          aria-label={`Pembahasan soal ${question.orderNumber}`}
          className="flex flex-col gap-3 rounded-2xl border border-play-blue/25 bg-play-blue-soft/35 p-4 sm:p-5"
        >
          {/* Lapis 1: Ringkasan status untuk PG */}
          {qType === "pg" ? (
            <p className="text-sm font-semibold text-foreground sm:text-base">
              {outcome === "kosong" ? (
                <>
                  Soal ini belum sempat kamu jawab. Kunci jawaban yang tepat adalah{" "}
                  <strong className="font-extrabold text-play-green-ink">{OPTION_LETTERS[keyIndex]}</strong>.
                </>
              ) : outcome === "benar" ? (
                <>
                  Bagus! Pilihanmu{" "}
                  <strong className="font-extrabold text-play-green-ink">{OPTION_LETTERS[selectedIndex]}</strong>{" "}
                  sudah tepat.
                </>
              ) : (
                <>
                  Pilihanmu{" "}
                  <strong className="font-extrabold text-play-red-ink">{OPTION_LETTERS[selectedIndex]}</strong>{" "}
                  belum tepat. Kunci jawaban yang benar adalah{" "}
                  <strong className="font-extrabold text-play-green-ink">{OPTION_LETTERS[keyIndex]}</strong>.
                </>
              )}
            </p>
          ) : null}

          {/* Lapis 2: Inti Penjelasan */}
          <div className="flex flex-col gap-1.5">
            <h3 className="flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-play-blue-ink uppercase">
              <Lightbulb aria-hidden="true" className="size-4 shrink-0" />
              Inti Penjelasan
            </h3>
            <p className="text-[var(--text-reading)] leading-[1.7] font-normal [overflow-wrap:anywhere] text-foreground sm:font-medium">
              {question.explanation}
            </p>
          </div>

          {/* Lapis 3: Catatan kenapa pilihan salah (khusus PG salah) */}
          {wrongNote ? (
            <div className="flex items-start gap-2.5 rounded-xl border border-play-red/30 bg-play-red-soft/55 p-3 text-sm">
              <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-play-red-ink" />
              <div className="flex min-w-0 flex-col gap-0.5">
                <h3 className="text-xs font-extrabold tracking-wide text-play-red-ink uppercase">
                  Mengapa pilihan {OPTION_LETTERS[selectedIndex]} keliru?
                </h3>
                <p className="text-[var(--text-reading)] leading-[1.6] font-normal text-foreground">
                  {wrongNote}
                </p>
              </div>
            </div>
          ) : null}

          {/* Lapis 4: Referensi Kisi-Kisi */}
          {question.indicator ? (
            <>
              <Separator className="bg-play-blue/15" />
              <p className="flex items-start gap-1.5 text-xs leading-relaxed font-medium text-play-blue-ink">
                <BookMarked aria-hidden="true" className="mt-0.5 size-3.5 shrink-0" />
                <span>
                  <strong className="font-bold">Indikator Kisi-Kisi:</strong> {question.indicator}
                </span>
              </p>
            </>
          ) : null}
        </section>
      </CardContent>
    </Card>
  );
}
