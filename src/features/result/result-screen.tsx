"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import {
  AlertTriangle,
  BookOpen,
  ChartLine,
  CircleCheck,
  Gauge,
  Home,
  ListOrdered,
  RotateCcw,
  Shuffle,
  Target,
  Timer,
} from "lucide-react";
import { cn } from "cn";
import { Mascot } from "@/components/mascot";
import { SubjectIcon } from "@/components/subject-icon";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { PlayButton } from "@/components/ui/play-button";
import { announceLimitedSession } from "@/features/start/limited-session-notice";
import { TimeoutNotice } from "@/features/timer/timeout-notice";
import { hasAnswerValue } from "@/features/tryout/answer-status";
import { formatClock } from "@/lib/format";
import { gradeAnswers } from "@/lib/tryout/grading";
import { DIFFICULTY_LABEL, type QuestionOutcome, type TryoutReview, type TryoutScore } from "@/lib/tryout/types";
import { startTryoutAction } from "@/server/actions/tryout-actions";
import { ScoreBreakdown } from "./score-breakdown";
import { ScoreComparison } from "./score-comparison";
import { ScoreHero } from "./score-hero";
import { useSubmittedAnswers } from "./use-submitted-answers";

type ResultScreenProps = {
  review: TryoutReview;
  timedOut: boolean;
};

const STAT_TONE = {
  green: "border-play-green/60 bg-play-green-soft/60 text-play-green-ink",
  gold: "border-play-gold/70 bg-play-gold-soft/60 text-play-gold-ink",
  blue: "border-play-blue/60 bg-play-blue-soft/60 text-play-blue-ink",
} as const;

function StatCard({
  tone,
  label,
  value,
  icon: Icon,
}: {
  tone: keyof typeof STAT_TONE;
  label: string;
  value: string | number;
  icon: typeof CircleCheck;
}) {
  return (
    <li className={cn("flex flex-col overflow-hidden rounded-2xl border-2", STAT_TONE[tone])}>
      <p className="py-1.5 text-center text-[11px] font-extrabold tracking-wider uppercase">{label}</p>
      <p className="m-0.5 mt-0 flex items-center justify-center gap-1.5 rounded-xl bg-white py-3 font-heading text-lg font-extrabold tabular-nums sm:text-xl">
        <Icon aria-hidden="true" className="size-4 shrink-0 max-[359px]:hidden sm:size-5" />
        {value}
      </p>
    </li>
  );
}

function buildAuthoritativeScore(review: TryoutReview, fallback: TryoutScore): TryoutScore {
  if (!review.serverGraded || review.serverScore === undefined) return fallback;
  const outcomes: Record<string, QuestionOutcome> = {};
  let correct = 0;
  let wrong = 0;
  let empty = 0;
  for (const q of review.questions) {
    const entry = review.serverGraded[q.id];
    const outcome: QuestionOutcome = entry ? entry.outcome : "kosong";
    outcomes[q.id] = outcome;
    if (outcome === "benar") correct += 1;
    else if (outcome === "salah") wrong += 1;
    else empty += 1;
  }
  return {
    score: review.serverScore,
    correct,
    wrong,
    empty,
    total: review.questions.length,
    outcomes,
  };
}

export function ResultScreen({ review, timedOut }: ResultScreenProps) {
  const { ready, submission } = useSubmittedAnswers(review.sessionId);
  const answers = submission?.answers ?? review.answers;
  const fallbackResult = gradeAnswers(review.questions, answers);
  const result = buildAuthoritativeScore(review, fallbackResult);
  const usedSeconds =
    submission?.usedSeconds ??
    review.usedSeconds ??
    Math.round((new Date(review.finishedAt).getTime() - new Date(review.startedAt).getTime()) / 1000);
  const passed = result.score >= 60;
  const answeredCount = result.correct + result.wrong;
  const accuracy = answeredCount > 0 ? Math.round((result.correct / answeredCount) * 100) : 0;
  const cheatSubmitted = review.submitReason === "cheat_limit";
  const adminForced = review.submitReason === "admin_forced";
  const celebrate = passed && !timedOut && !cheatSubmitted && !adminForced;

  const router = useRouter();
  const [retrying, startRetry] = useTransition();
  const retry = () => {
    startRetry(async () => {
      const res = await startTryoutAction({
        subjectSlug: review.subject.id,
        difficulty: review.difficulty,
        questionCount: review.questions.length,
        durationSeconds: review.durationSeconds,
        fullModule: true,
        examMode: true,
      });
      if (!res.ok) {
        toast.error("Tryout belum bisa dimulai", { description: res.message });
        return;
      }
      announceLimitedSession(res.data);
      router.push(`/tryout/${res.data.sessionId}`);
    });
  };

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center gap-5 px-4 py-8 text-center sm:gap-6 sm:py-12">
      {celebrate ? (
        <div className="flex flex-col items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/award.gif"
            alt="Piala prestasi"
            width={112}
            height={112}
            className="size-24 rounded-2xl object-contain motion-reduce:hidden sm:size-28"
          />
          <Mascot mood="proud" className="hidden size-24 motion-reduce:block sm:size-28" />
        </div>
      ) : (
        <Mascot
          mood={timedOut || cheatSubmitted || !passed ? "worried" : "proud"}
          className="size-24 animate-bounce-in sm:size-28"
        />
      )}

      <div className="flex flex-col gap-1.5">
        <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          {cheatSubmitted
            ? "Ujian Dikumpulkan Otomatis"
            : adminForced
              ? "Ujian Dihentikan oleh Guru"
              : timedOut
                ? "Waktu Pengerjaan Habis"
                : passed
                  ? "Hebat! Tryout Selesai"
                  : "Tryout Selesai"}
        </h1>
        <p className="text-sm text-muted-foreground sm:text-base">
          {cheatSubmitted
            ? "Batas 3x peringatan terlewati. Jawaban yang sudah terisi tetap tersimpan dan dinilai."
            : passed
              ? "Lihat pembahasan lengkap untuk memperkuat materi yang sudah kamu kuasai."
              : "Jangan menyerah! Pelajari pembahasan di bawah lalu coba ulangi modul ini."}
        </p>
      </div>

      {cheatSubmitted || adminForced ? (
        <Alert
          variant="destructive"
          className="rounded-2xl border-2 border-play-red/60 bg-play-red-soft/70 p-4 text-left text-play-red-ink"
        >
          <AlertTriangle aria-hidden="true" className="size-5" />
          <AlertTitle className="font-heading text-sm font-extrabold">
            {cheatSubmitted
              ? `Terdeteksi ${review.violationCount ?? 4} pelanggaran (melewati batas 3x)`
              : "Sesi dikumpulkan oleh Guru / Admin"}
          </AlertTitle>
          <AlertDescription className="text-xs leading-relaxed text-play-red-ink/90 sm:text-sm">
            Seluruh jawaban yang sudah kamu isi sebelum penutupan tetap tersimpan dan dinilai otomatis.
          </AlertDescription>
        </Alert>
      ) : null}

      <ul aria-label="Informasi modul" className="flex flex-wrap justify-center gap-2">
        <li>
          <Badge variant="secondary" className="h-7 gap-1.5 rounded-full px-3 text-xs font-bold">
            <SubjectIcon subjectId={review.subject.id} className="size-3.5" />
            {review.subject.name}
          </Badge>
        </li>
        <li>
          <Badge variant="secondary" className="h-7 gap-1.5 rounded-full px-3 text-xs font-bold">
            <Gauge aria-hidden="true" className="size-3.5" />
            {DIFFICULTY_LABEL[review.difficulty]}
          </Badge>
        </li>
        <li>
          <Badge variant="secondary" className="h-7 gap-1.5 rounded-full px-3 text-xs font-bold">
            <ListOrdered aria-hidden="true" className="size-3.5" />
            {review.questions.length} soal
          </Badge>
        </li>
      </ul>

      {timedOut ? (
        <TimeoutNotice
          sessionId={review.sessionId}
          fallback={{
            submittedAt: review.finishedAt,
            answered: Object.values(review.answers).filter((answer) => hasAnswerValue(answer)).length,
            total: review.questions.length,
          }}
        />
      ) : null}

      <ScoreHero score={result.score} ready={ready} />

      <ul aria-label="Ringkasan hasil" className="grid w-full grid-cols-3 gap-2 sm:gap-3">
        <StatCard
          tone="green"
          label="Terjawab"
          value={ready ? `${answeredCount}/${result.total}` : "–"}
          icon={CircleCheck}
        />
        <StatCard tone="gold" label="Akurasi" value={ready ? `${accuracy}%` : "–"} icon={Target} />
        <StatCard
          tone="blue"
          label="Waktu"
          value={ready ? formatClock(Math.min(usedSeconds, review.durationSeconds)) : "–"}
          icon={Timer}
        />
      </ul>

      {ready ? (
        <>
          <ScoreComparison score={result.score} history={review.history} title={review.title} />
          <ScoreBreakdown sessionId={review.sessionId} questions={review.questions} result={result} />
        </>
      ) : null}

      <nav aria-label="Langkah berikutnya" className="flex w-full flex-col gap-3">
        <PlayButton tone="green" size="lg" block asChild>
          <Link href={`/tryout/${review.sessionId}/pembahasan`}>
            <BookOpen aria-hidden="true" />
            Lihat Pembahasan &amp; Analisis Jawaban
          </Link>
        </PlayButton>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <PlayButton block onClick={retry} disabled={retrying}>
            <RotateCcw aria-hidden="true" />
            Kerjakan Ulang Modul
          </PlayButton>
          <PlayButton block asChild>
            <Link href="/nilai">
              <ChartLine aria-hidden="true" />
              Riwayat Nilai
            </Link>
          </PlayButton>
        </div>
        <PlayButton block asChild>
          <Link href="/mulai">
            <Shuffle aria-hidden="true" />
            Pilih Modul Mapel Lain
          </Link>
        </PlayButton>
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-1.5 self-center rounded-lg px-3 py-1.5 text-sm font-bold text-play-blue-ink hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Home aria-hidden="true" className="size-4" />
          Kembali ke Beranda
        </Link>
      </nav>
    </main>
  );
}
