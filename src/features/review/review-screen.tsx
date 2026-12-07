"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Mascot } from "@/components/mascot";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Badge } from "@/components/ui/badge";
import { PlayButton } from "@/components/ui/play-button";
import { useSubmittedAnswers } from "@/features/result/use-submitted-answers";
import { TextSizeControl, useFontScale } from "@/features/tryout/text-size-control";
import { gradeAnswers } from "@/lib/tryout/grading";
import type { QuestionOutcome, TryoutReview } from "@/lib/tryout/types";
import {
  ReviewFilterBar,
  parseReviewFilterOption,
  type ReviewFilterOption as ReviewFilter,
} from "./review-filter";
import { ReviewQuestionCard } from "./review-question-card";

const EMPTY_MESSAGE: Record<Exclude<ReviewFilter, "semua">, { title: string; body: string }> = {
  salah: {
    title: "Tidak ada jawaban yang salah",
    body: "Hebat! Semua soal yang kamu jawab pada sesi ini sudah tepat.",
  },
  kosong: {
    title: "Semua soal sudah dijawab",
    body: "Mantap! Tidak ada satu pun soal yang terlewat.",
  },
};

/** Halaman pembahasan: soal, kunci, jawaban siswa, analisis cerdas (>60%), dan penjelasan terstruktur. */
export function ReviewScreen({ review }: { review: TryoutReview }) {
  const { ready, submission } = useSubmittedAnswers(review.sessionId);
  const { scale: fontScale, setScale: setFontScale } = useFontScale();
  const answers = submission?.answers ?? review.answers;
  const fallback = gradeAnswers(review.questions, answers);

  const outcomes: Record<string, QuestionOutcome> = {};
  let correct = 0;
  let wrong = 0;
  let empty = 0;
  for (const q of review.questions) {
    const serverOutcome = review.serverGraded?.[q.id]?.outcome;
    const outcome = serverOutcome ?? fallback.outcomes[q.id] ?? "kosong";
    outcomes[q.id] = outcome;
    if (outcome === "benar") correct += 1;
    else if (outcome === "salah") wrong += 1;
    else empty += 1;
  }

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filter = parseReviewFilterOption(searchParams.get("filter"));

  const setFilter = (next: ReviewFilter) => {
    const params = new URLSearchParams(searchParams.toString());
    if (next === "semua") params.delete("filter");
    else params.set("filter", next);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const counts: Record<ReviewFilter, number> = {
    semua: review.questions.length,
    salah: wrong,
    kosong: empty,
  };
  const visible =
    filter === "semua"
      ? review.questions
      : review.questions.filter((question) => outcomes[question.id] === filter);

  return (
    <div data-font-scale={fontScale} className="flex min-h-dvh flex-col text-foreground">
      <header className="scroll-edge sticky top-0 z-20 glass-bar border-b">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 sm:px-5 sm:py-3 md:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              href={`/tryout/${review.sessionId}/hasil`}
              aria-label="Kembali ke hasil"
              className="glass-pill inline-flex size-9 shrink-0 items-center justify-center rounded-full text-foreground transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-10"
            >
              <ArrowLeft aria-hidden="true" className="size-4 sm:size-5" />
            </Link>
            <div className="min-w-0">
              <h1 className="truncate font-heading text-lg font-extrabold tracking-tight sm:text-2xl">
                Pembahasan Soal
              </h1>
              <p className="truncate text-xs font-medium text-muted-foreground sm:text-sm">
                {review.title}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeSwitcher compact className="hidden sm:inline-flex" />
            <TextSizeControl scale={fontScale} onChange={setFontScale} />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-5 px-3.5 pt-5 pb-12 sm:px-5 md:px-8">
        {ready ? (
          <>
            <div className="glass-card flex flex-wrap items-center justify-between gap-3 rounded-3xl p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="h-6 rounded-full bg-play-green-soft px-2.5 text-xs font-bold text-play-green-ink">
                  {correct} Benar
                </Badge>
                <Badge className="h-6 rounded-full bg-play-red-soft px-2.5 text-xs font-bold text-play-red-ink">
                  {wrong} Salah
                </Badge>
                <Badge variant="secondary" className="h-6 rounded-full px-2.5 text-xs font-bold">
                  {empty} Kosong
                </Badge>
              </div>
              <p aria-live="polite" className="text-xs font-medium text-muted-foreground sm:text-sm">
                Menampilkan {visible.length} dari {review.questions.length} soal
              </p>
              <div className="w-full">
                <ReviewFilterBar value={filter} counts={counts} onChange={setFilter} />
              </div>
            </div>

            {visible.length > 0 ? (
              visible.map((question) => {
                const graded = review.serverGraded?.[question.id];
                return (
                  <ReviewQuestionCard
                    key={question.id}
                    question={question}
                    total={review.questions.length}
                    selectedOptionId={answers[question.id]?.selectedOptionId ?? null}
                    textAnswer={answers[question.id]?.textAnswer ?? null}
                    graded={graded}
                    outcome={outcomes[question.id] ?? "kosong"}
                  />
                );
              })
            ) : filter !== "semua" ? (
              <section className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-card px-6 py-12 text-center shadow-2xs">
                <Mascot mood="proud" className="size-24" />
                <h2 className="font-heading text-xl font-extrabold sm:text-2xl">
                  {EMPTY_MESSAGE[filter].title}
                </h2>
                <p className="max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {EMPTY_MESSAGE[filter].body}
                </p>
                <PlayButton onClick={() => setFilter("semua")}>Lihat semua soal</PlayButton>
              </section>
            ) : null}
          </>
        ) : (
          <div aria-busy="true" aria-label="Memuat pembahasan" className="flex flex-col gap-4">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="h-72 animate-pulse rounded-2xl bg-card ring-1 ring-border" />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
