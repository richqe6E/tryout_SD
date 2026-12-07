"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useEffectEvent, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Keyboard, PenLine, Send, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { InfoPopover } from "@/components/info-popover";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlayButton } from "@/components/ui/play-button";
import { Textarea } from "@/components/ui/textarea";
import { TimeWarningBanner } from "@/features/timer/time-warning-banner";
import { TimerChip } from "@/features/timer/timer-chip";
import { getTimerLevel } from "@/features/timer/timer-level";
import { useCountdown } from "@/features/timer/use-countdown";
import { useCountdownTitle } from "@/features/timer/use-countdown-title";
import { useServerClock } from "@/features/timer/use-server-clock";
import {
  clearPersistentDeadline,
  resumePersistentDeadline,
  usePersistentDeadline,
} from "@/features/timer/use-persistent-deadline";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { ProctorOverlays, ProctorStatusBanner } from "@/features/proctoring/proctor-overlays";
import { useExamProctor } from "@/features/proctoring/use-exam-proctor";
import { parseAnswerSegments } from "@/lib/tryout/smart-grader";
import type { AnswerState, SubmitReason, TryoutSession } from "@/lib/tryout/types";
import { countAnswers, getOptionLetter, getQuestionStatus, hasAnswerValue } from "./answer-status";
import { FlagToggle } from "./flag-toggle";
import { NumberPanel } from "./number-panel";
import { OptionList } from "./option-list";
import { QuestionView } from "./question-view";
import { StatusBadge } from "./status-badge";
import { submitTryout } from "./mock-api";
import { TextSizeControl, useFontScale } from "./text-size-control";
import { TimeUpOverlay } from "./time-up-overlay";
import { SubmitDialog } from "./submit-dialog";
import { TryoutFooter } from "./tryout-footer";
import { ExitDialog } from "./exit-dialog";
import { clearProgress, readProgress, writeProgress, type SavedProgress } from "./progress-store";
import { TryoutTopBar } from "./tryout-top-bar";
import { SaveStatusText } from "./save-status";
import { useOptionShortcuts } from "./use-option-shortcuts";
import { useServerAutosave } from "./use-server-autosave";
import { pauseTryoutAction, resumeTryoutAction, submitTryoutAction } from "@/server/actions/tryout-actions";

function getInitialIndex(session: TryoutSession, saved: SavedProgress | null) {
  if (saved) return Math.min(Math.max(saved.lastIndex, 0), session.questions.length - 1);
  if (session.lastOrderNumber) {
    return Math.min(Math.max(session.lastOrderNumber - 1, 0), session.questions.length - 1);
  }
  const index = session.questions.findIndex((item) => !hasAnswerValue(session.answers[item.id]));
  return index === -1 ? 0 : index;
}

type TryoutScreenProps = {
  session: TryoutSession;
  saved: SavedProgress | null;
};

const TIMEOUT_RETRY_MS = 5000;
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function TryoutScreen({ session, saved }: TryoutScreenProps) {
  const serverBacked = UUID_PATTERN.test(session.id);
  const examMode = serverBacked && session.examMode !== false;

  const [currentIndex, setCurrentIndex] = useState(() => getInitialIndex(session, saved));
  const [answers, setAnswers] = useState<Record<string, AnswerState>>(() => ({
    ...session.answers,
    ...saved?.answers,
  }));
  const [exitOpen, setExitOpen] = useState(false);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const router = useRouter();

  const localDeadline = usePersistentDeadline(session.id, session.deadline, session.startedAt);
  const serverClock = useServerClock(session.id, serverBacked, session.deadline);
  const deadline = serverBacked ? serverClock.deadline : localDeadline;
  const pausedRef = useRef(false);
  const remaining = useCountdown(deadline, submitting, serverBacked ? serverClock.offsetMs : 0);
  useCountdownTitle(remaining);

  const autosave = useServerAutosave({
    enabled: serverBacked && !submitting,
    sessionId: session.id,
    questions: session.questions,
    answers,
    currentIndex,
  });

  const handleCheatAutoSubmitted = useCallback(() => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    clearPersistentDeadline(session.id);
    clearProgress(session.id);
    toast.error("Ujian dikumpulkan otomatis!", {
      description: "Kamu melewati batas maksimal 3x peringatan anti-curang.",
    });
    router.replace(`/tryout/${session.id}/hasil?alasan=pelanggaran`);
  }, [router, session.id]);

  const proctor = useExamProctor({
    enabled: examMode && !submitting,
    sessionId: session.id,
    initialViolationCount: session.violationCount ?? 0,
    currentOrderNumber: currentIndex + 1,
    answers,
    onAutoSubmitted: handleCheatAutoSubmitted,
  });

  const total = session.questions.length;
  const question = session.questions[currentIndex];
  const qType = question.questionType ?? "pg";
  const counts = countAnswers(session.questions, answers);
  const currentAnswer = answers[question.id];
  const selectedOptionId = currentAnswer?.selectedOptionId ?? null;
  const textAnswer = currentAnswer?.textAnswer ?? "";
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === total - 1;

  const hasNavigated = useRef(false);
  useEffect(() => {
    if (!hasNavigated.current) {
      hasNavigated.current = true;
      return;
    }
    if (window.scrollY > 0) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }, [currentIndex]);

  const goTo = (index: number) => {
    setCurrentIndex(Math.min(Math.max(index, 0), total - 1));
  };

  const buildProgress = (pausedRemaining: number | null): SavedProgress => ({
    sessionId: session.id,
    title: session.title,
    subjectId: session.subject.id,
    subjectName: session.subject.name,
    difficulty: session.difficulty,
    totalQuestions: total,
    answers,
    lastIndex: currentIndex,
    pausedRemaining,
    savedAt: new Date().toISOString(),
  });

  const resumeIfPaused = useEffectEvent(async () => {
    pausedRef.current = false;
    if (serverBacked) {
      const sentAt = Date.now();
      const result = await resumeTryoutAction(session.id);
      if (result.ok) serverClock.apply(result.data, sentAt, Date.now());
      return;
    }
    const stored = readProgress(session.id);
    if (stored?.pausedRemaining != null) {
      resumePersistentDeadline(session.id, stored.pausedRemaining, session.deadline);
    }
    if (!submittingRef.current) writeProgress(buildProgress(null));
  });
  useEffect(() => {
    void resumeIfPaused();
  }, [session.id]);

  const persist = useEffectEvent(() => {
    if (serverBacked) return;
    if (!submittingRef.current && !pausedRef.current) writeProgress(buildProgress(null));
  });
  useEffect(() => {
    persist();
  }, [answers, currentIndex]);

  const [pausing, setPausing] = useState(false);
  const pauseAndExit = async () => {
    pausedRef.current = true;
    if (serverBacked) {
      setPausing(true);
      const result = await pauseTryoutAction({
        sessionId: session.id,
        lastOrderNumber: currentIndex + 1,
        answers,
      });
      setPausing(false);
      if (!result.ok) {
        pausedRef.current = false;
        toast.error("Gagal menjeda tryout", {
          description: "Timer masih berjalan. Periksa koneksi lalu coba lagi.",
        });
        return;
      }
    } else {
      writeProgress(buildProgress(remaining));
      clearPersistentDeadline(session.id);
    }
    setExitOpen(false);
    router.push("/riwayat");
  };

  const selectAnswer = useCallback(
    (optionId: string) => {
      setAnswers((prev) => {
        const previous = prev[question.id];
        if (previous?.selectedOptionId === optionId) return prev;
        return {
          ...prev,
          [question.id]: {
            selectedOptionId: optionId,
            textAnswer: previous?.textAnswer ?? null,
            isFlagged: previous?.isFlagged ?? false,
          },
        };
      });
    },
    [question.id],
  );

  const changeTextAnswer = useCallback(
    (value: string) => {
      setAnswers((prev) => {
        const previous = prev[question.id];
        return {
          ...prev,
          [question.id]: {
            selectedOptionId: null,
            textAnswer: value,
            isFlagged: previous?.isFlagged ?? false,
          },
        };
      });
    },
    [question.id],
  );

  const reviewFirst = (kind: "empty" | "flagged") => {
    const index = session.questions.findIndex((item) =>
      kind === "empty" ? !hasAnswerValue(answers[item.id]) : answers[item.id]?.isFlagged,
    );
    setSubmitOpen(false);
    if (index >= 0) goTo(index);
  };

  const submit = async (reason: SubmitReason) => {
    if (submittingRef.current || pausedRef.current) return;
    submittingRef.current = true;
    setSubmitting(true);
    setSubmitOpen(false);
    setPanelOpen(false);
    try {
      if (serverBacked) {
        const result = await submitTryoutAction({ sessionId: session.id, reason, answers });
        if (!result.ok) throw new Error(result.message);
      } else {
        const usedSeconds = session.durationSeconds - (remaining ?? 0);
        await submitTryout(session.id, total, answers, reason === "timeout" ? "timeout" : "manual", usedSeconds);
      }
      clearPersistentDeadline(session.id);
      clearProgress(session.id);
      if (document.fullscreenElement) {
        void document.exitFullscreen?.().catch(() => null);
      }
      router.replace(
        reason === "timeout"
          ? `/tryout/${session.id}/hasil?alasan=waktu-habis`
          : `/tryout/${session.id}/hasil`,
      );
    } catch {
      submittingRef.current = false;
      setSubmitting(false);
      if (reason === "timeout") {
        toast.error("Gagal mengumpulkan jawaban", {
          id: "timeout-submit",
          description: "Kami coba kirim lagi otomatis begitu koneksi kembali.",
        });
        setTimeoutRetries((count) => count + 1);
        return;
      }
      toast.error("Gagal mengumpulkan jawaban", {
        description: "Periksa koneksi lalu coba lagi.",
        action: { label: "Coba lagi", onClick: () => void submit(reason) },
      });
    }
  };

  const timeUp = remaining === 0;
  const onTimeUp = useEffectEvent(() => {
    void submit("timeout");
  });
  useEffect(() => {
    if (remaining === 0) onTimeUp();
  }, [remaining]);

  const [timeoutRetries, setTimeoutRetries] = useState(0);
  useEffect(() => {
    if (timeoutRetries === 0) return;
    const id = window.setTimeout(() => onTimeUp(), TIMEOUT_RETRY_MS);
    const onOnline = () => onTimeUp();
    window.addEventListener("online", onOnline);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("online", onOnline);
    };
  }, [timeoutRetries]);

  const closedByServer = serverBacked && (serverClock.finished || autosave.closed);
  const onClosedByServer = useEffectEvent(() => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    clearProgress(session.id);
    toast.info("Tryout ini sudah dikumpulkan", { description: "Membuka hasilnya…" });
    router.replace(`/tryout/${session.id}/hasil`);
  });
  useEffect(() => {
    if (closedByServer) onClosedByServer();
  }, [closedByServer]);

  const toggleFlag = () => {
    setAnswers((prev) => {
      const previous = prev[question.id];
      return {
        ...prev,
        [question.id]: {
          selectedOptionId: previous?.selectedOptionId ?? null,
          textAnswer: previous?.textAnswer ?? null,
          isFlagged: !previous?.isFlagged,
        },
      };
    });
  };

  const pickByIndex = useCallback(
    (index: number) => {
      if (qType !== "pg") return;
      const option = question.options[index];
      if (option) selectAnswer(option.id);
    },
    [qType, question.options, selectAnswer],
  );

  useOptionShortcuts(
    qType === "pg" && !submitOpen && !panelOpen && !exitOpen && !proctor.warningModal && !proctor.splitScreenActive,
    question.options.length,
    pickByIndex,
  );

  const { scale: fontScale, setScale: setFontScale } = useFontScale();
  const wordCount = textAnswer.trim() ? textAnswer.trim().split(/\s+/).length : 0;
  const segments = qType === "esai" && textAnswer.trim() ? parseAnswerSegments(textAnswer) : null;

  return (
    <div data-font-scale={fontScale} className="flex min-h-dvh flex-col text-foreground">
      <TryoutTopBar
        answered={counts.answered}
        total={total}
        onOpenPanel={() => setPanelOpen(true)}
        trailing={
          <div className="flex items-center gap-1.5 sm:gap-2">
            <ThemeSwitcher compact className="hidden md:inline-flex" />
            <InfoPopover
              title="Panduan Singkat Ujian"
              subtitle="Tips nyaman menjawab soal"
              ariaLabel="Bantuan & pintasan ujian"
            >
              <ul className="flex flex-col gap-2.5 text-xs sm:text-sm">
                <li className="flex items-start gap-2">
                  <Keyboard aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">Pintasan Keyboard:</strong> Tekan huruf{" "}
                    <strong>A–D</strong> atau angka <strong>1–4</strong> untuk memilih jawaban PG.
                  </span>
                </li>
                <li>
                  <strong className="text-foreground">Ukuran Huruf:</strong> Gunakan tombol{" "}
                  <strong>− T Normal +</strong> untuk memperbesar atau memperkecil tulisan soal.
                </li>
                <li>
                  <strong className="text-foreground">Esai &amp; Isian:</strong> Tulis jawaban
                  dengan koma/titik yang jelas; sistem menganalisis kata kunci &amp; struktur kalimatmu.
                </li>
              </ul>
            </InfoPopover>
            <TimerChip remaining={remaining} />
          </div>
        }
        leading={
          <button
            type="button"
            onClick={() => (examMode ? setSubmitOpen(true) : setExitOpen(true))}
            aria-label={examMode ? "Kumpulkan ujian" : "Keluar dari tryout"}
            aria-haspopup="dialog"
            className="glass-pill inline-flex size-9 items-center justify-center rounded-full text-foreground transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-10"
          >
            <X aria-hidden="true" className="size-4 sm:size-5" />
          </button>
        }
      />

      {examMode ? (
        <ProctorStatusBanner
          violationCount={proctor.violationCount}
          maxWarnings={proctor.maxWarnings}
          isFullscreen={proctor.isFullscreen}
          onEnterFullscreen={() => void proctor.requestFullscreen()}
        />
      ) : null}

      <TimeWarningBanner level={getTimerLevel(remaining)} />

      <main className="mx-auto grid w-full max-w-[1100px] flex-1 items-start gap-6 px-3.5 pt-4 pb-8 sm:px-5 md:px-8 md:pt-6 md:pb-10 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-8">
        <QuestionView
          key={question.id}
          question={question}
          total={total}
          subjectId={session.subject.id}
          subjectName={session.subject.name}
          difficulty={session.difficulty}
          controls={<TextSizeControl scale={fontScale} onChange={setFontScale} />}
          badges={
            <StatusBadge
              status={getQuestionStatus(currentAnswer)}
              letter={qType === "pg" ? getOptionLetter(question, selectedOptionId) : null}
            />
          }
          footnote={
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              {qType === "pg" ? (
                <span />
              ) : (
                <p className="text-xs font-medium text-muted-foreground">
                  {wordCount} kata
                  {segments
                    ? ` · ${segments.sentences.length} kalimat · ${segments.clauses.length} bagian`
                    : ""}
                </p>
              )}
              {serverBacked ? <SaveStatusText status={autosave.status} onRetry={autosave.retry} /> : null}
            </div>
          }
        >
          {qType === "pg" ? (
            <OptionList question={question} selectedOptionId={selectedOptionId} onSelect={selectAnswer} />
          ) : qType === "isian" ? (
            <Card className="rounded-2xl border-2 border-border bg-card py-4 shadow-2xs ring-0">
              <CardContent className="flex flex-col gap-2.5 px-4 sm:px-5">
                <Label
                  htmlFor={`answer-${question.id}`}
                  className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-muted-foreground uppercase"
                >
                  <PenLine aria-hidden="true" className="size-3.5 text-play-blue-ink" />
                  Jawaban Isian Singkat
                </Label>
                <Input
                  id={`answer-${question.id}`}
                  type="text"
                  value={textAnswer}
                  onChange={(event) => changeTextAnswer(event.target.value)}
                  placeholder="Ketik jawaban singkatmu di sini…"
                  autoComplete="off"
                  className="h-12 rounded-xl border-2 border-play-line bg-play-polar/60 px-3.5 text-[var(--text-option)] font-semibold text-foreground placeholder:font-normal placeholder:text-muted-foreground focus-visible:border-play-blue focus-visible:bg-white sm:h-13 sm:px-4"
                />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Tulis jawaban inti dengan jelas (angka, istilah, atau frasa singkat). Huruf besar/kecil dan
                  tanda baca tidak mempengaruhi penilaian.
                </p>
              </CardContent>
            </Card>
          ) : (
            <Card className="rounded-2xl border-2 border-border bg-card py-4 shadow-2xs ring-0">
              <CardContent className="flex flex-col gap-2.5 px-4 sm:px-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Label
                    htmlFor={`answer-${question.id}`}
                    className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-muted-foreground uppercase"
                  >
                    <PenLine aria-hidden="true" className="size-3.5 text-play-blue-ink" />
                    Jawaban Esai / Uraian
                  </Label>
                  <Badge
                    variant="secondary"
                    className="h-6 rounded-full bg-play-blue-soft px-2.5 text-[11px] font-bold text-play-blue-ink"
                  >
                    <Sparkles aria-hidden="true" className="size-3" />
                    Dinilai Cerdas (&gt; 60% Benar)
                  </Badge>
                </div>
                <Textarea
                  id={`answer-${question.id}`}
                  rows={5}
                  value={textAnswer}
                  onChange={(event) => changeTextAnswer(event.target.value)}
                  placeholder="Tulis jawabanmu secara lengkap dan berurutan. Gunakan titik (.), koma (,), atau baris baru untuk memisahkan setiap poin jawaban…"
                  className="min-h-36 rounded-xl border-2 border-play-line bg-play-polar/60 p-3.5 text-[var(--text-option)] leading-[1.65] font-medium text-foreground placeholder:font-normal placeholder:text-muted-foreground focus-visible:border-play-blue focus-visible:bg-white sm:p-4"
                />
                <p className="text-xs leading-relaxed text-muted-foreground">
                  Sistem menganalisis kata kunci dan urutan kalimatmu secara otomatis. Semakin lengkap poin yang
                  kamu jelaskan, semakin tinggi persentase kesesuaiannya.
                </p>
              </CardContent>
            </Card>
          )}
        </QuestionView>

        <NumberPanel
          questions={session.questions}
          answers={answers}
          currentIndex={currentIndex}
          onSelect={goTo}
          className="hidden lg:sticky lg:top-24 lg:flex"
          action={
            <PlayButton tone="blue" block onClick={() => setSubmitOpen(true)}>
              <Send aria-hidden="true" />
              Kumpulkan Ujian
            </PlayButton>
          }
        />
      </main>

      <TryoutFooter
        start={
          <>
            <PlayButton
              aria-label="Soal sebelumnya"
              disabled={isFirst}
              onClick={() => goTo(currentIndex - 1)}
              className="max-sm:w-12 max-sm:px-0"
            >
              <ArrowLeft aria-hidden="true" />
              <span className="max-sm:hidden">Sebelumnya</span>
            </PlayButton>
            <FlagToggle pressed={Boolean(currentAnswer?.isFlagged)} onToggle={toggleFlag} />
          </>
        }
        end={
          isLast ? (
            <PlayButton
              tone="green"
              onClick={() => setSubmitOpen(true)}
              className="min-w-0 flex-1 sm:min-w-40 sm:flex-none"
            >
              <span>Selesai</span>
              <Check aria-hidden="true" className="max-sm:hidden" />
            </PlayButton>
          ) : (
            <PlayButton
              tone="green"
              aria-label="Soal berikutnya"
              onClick={() => goTo(currentIndex + 1)}
              className="min-w-0 flex-1 sm:min-w-40 sm:flex-none"
            >
              <span>Lanjut</span>
              <ArrowRight aria-hidden="true" className="max-sm:hidden" />
            </PlayButton>
          )
        }
      />

      <Sheet open={panelOpen} onOpenChange={setPanelOpen}>
        <SheetContent
          side="bottom"
          aria-describedby={undefined}
          onOpenAutoFocus={(event) => {
            const current = (event.currentTarget as HTMLElement | null)?.querySelector<HTMLElement>(
              "[data-current]",
            );
            if (current) {
              event.preventDefault();
              current.focus();
            }
          }}
          className="glass-card-strong max-h-[85dvh] gap-0 overflow-y-auto rounded-t-3xl p-0 pb-[env(safe-area-inset-bottom)] shadow-none"
        >
          <div aria-hidden="true" className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-play-line" />
          <SheetDescription className="sr-only">Pilih nomor untuk membuka soal.</SheetDescription>
          <NumberPanel
            questions={session.questions}
            answers={answers}
            currentIndex={currentIndex}
            onSelect={(index) => {
              goTo(index);
              setPanelOpen(false);
            }}
            className="rounded-none border-0 pt-8"
            showTooltips={false}
            renderTitle={(props) => <SheetTitle {...props} />}
            action={
              <PlayButton
                tone="blue"
                block
                onClick={() => {
                  setPanelOpen(false);
                  setSubmitOpen(true);
                }}
              >
                <Send aria-hidden="true" />
                Kumpulkan
              </PlayButton>
            }
          />
        </SheetContent>
      </Sheet>

      {timeUp ? <TimeUpOverlay /> : null}

      {examMode ? (
        <ProctorOverlays
          warning={proctor.warningModal}
          onDismissWarning={proctor.dismissWarning}
          splitScreenActive={proctor.splitScreenActive}
          splitScreenDetail={proctor.splitScreenDetail}
          onEnterFullscreen={() => void proctor.requestFullscreen()}
        />
      ) : null}

      {!examMode ? (
        <ExitDialog
          open={exitOpen}
          onOpenChange={(open) => {
            if (!pausing) setExitOpen(open);
          }}
          onExit={() => void pauseAndExit()}
          pending={pausing}
        />
      ) : null}

      <SubmitDialog
        open={submitOpen}
        onOpenChange={setSubmitOpen}
        counts={counts}
        onReview={reviewFirst}
        onConfirm={() => void submit("manual")}
        submitting={submitting}
      />
    </div>
  );
}
