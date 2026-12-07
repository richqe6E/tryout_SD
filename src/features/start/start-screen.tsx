"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  LoaderCircle,
  Play,
  ShieldAlert,
} from "lucide-react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { toast } from "sonner";
import { cn } from "cn";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PlayButton } from "@/components/ui/play-button";
import { getDeviceSummary } from "@/features/proctoring/use-exam-proctor";
import { DIFFICULTY_LABEL, type Difficulty, type UserSettings } from "@/lib/tryout/types";
import { startTryoutAction } from "@/server/actions/tryout-actions";
import { DIFFICULTIES, DifficultyPicker } from "./difficulty-picker";
import { announceLimitedSession } from "./limited-session-notice";
import { SubjectCard, type SubjectOption } from "./subject-card";

type PracticeMode = "full" | "by_difficulty";

const EXAM_RULES = [
  "Tetap berada di dalam aplikasi/browser — jangan keluar atau membuka tab lain.",
  "Jangan membelah layar (split-screen) atau membuka jendela melayang.",
  "Setiap pelanggaran tercatat di Portal Admin Guru dan mendapat peringatan (maks. 3 kali).",
  "Jika melewati batas 3 kali peringatan, pekerjaan akan dikumpulkan otomatis.",
];

/** Pilih 1 dari 6 modul kisi-kisi SD Kelas 5 Semester 1 dan mulai ujian terkunci. */
export function StartScreen({ subjects, settings }: { subjects: SubjectOption[]; settings: UserSettings }) {
  const router = useRouter();
  const [subjectId, setSubjectId] = useState<string>("");
  const [mode, setMode] = useState<PracticeMode>("full");
  const [difficulty, setDifficulty] = useState<Difficulty>("sedang");
  const [rulesOpen, setRulesOpen] = useState(false);
  const [starting, startTransition] = useTransition();

  const subject = subjects.find((item) => item.id === subjectId);
  const totalInSubject = subject
    ? (subject.total ?? subject.counts.mudah + subject.counts.sedang + subject.counts.sulit)
    : 0;
  const fullSessionCount = subject
    ? subject.examQuestionCount && subject.examQuestionCount > 0
      ? subject.examQuestionCount
      : Math.min(totalInSubject, 25)
    : 0;
  const available =
    mode === "full" ? totalInSubject : subject ? subject.counts[difficulty] : 0;
  const questionCount =
    mode === "full" ? fullSessionCount : Math.min(settings.defaultQuestionCount, available);
  const durationMinutes =
    mode === "full" ? 60 : Math.round(settings.defaultDurationSeconds / 60);

  const confirmAndStart = () => {
    if (!subject || available === 0) return;
    if (typeof document !== "undefined" && document.documentElement.requestFullscreen) {
      void document.documentElement.requestFullscreen().catch(() => null);
    }

    startTransition(async () => {
      const result = await startTryoutAction({
        subjectSlug: subject.id,
        difficulty,
        questionCount,
        durationSeconds: durationMinutes * 60,
        fullModule: mode === "full",
        examMode: true,
        deviceInfo: getDeviceSummary(),
      });
      if (!result.ok) {
        toast.error("Tryout belum bisa dimulai", { description: result.message });
        return;
      }
      setRulesOpen(false);
      announceLimitedSession(result.data);
      router.push(`/tryout/${result.data.sessionId}`);
    });
  };

  return (
    <div className="flex min-h-dvh flex-col bg-muted/30 text-foreground">
      <header className="sticky top-0 z-20 border-b border-border/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-4xl items-center gap-3 px-4 py-3 md:px-8">
          <Link
            href="/"
            aria-label="Kembali ke beranda"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-11"
          >
            <ArrowLeft aria-hidden="true" className="size-5 sm:size-6" />
          </Link>
          <div className="min-w-0">
            <h1 className="truncate font-heading text-lg font-extrabold tracking-tight sm:text-2xl">
              6 Modul Latihan Ujian SD
            </h1>
            <p className="truncate text-xs font-medium text-muted-foreground sm:text-sm">
              Kisi-kisi Semester 1 Kelas 5 · PG, Isian Singkat &amp; Esai
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 px-4 pt-5 pb-10 md:px-8">
        <Alert className="rounded-2xl border border-play-gold/70 bg-play-gold-soft/55 p-4 text-play-gold-ink">
          <ShieldAlert aria-hidden="true" className="size-5" />
          <AlertTitle className="font-heading text-sm font-extrabold">
            Mode Ujian Jujur Aktif
          </AlertTitle>
          <AlertDescription className="text-xs leading-relaxed text-play-gold-ink/90 sm:text-sm">
            Selama mengerjakan, tetap di dalam aplikasi/browser dan hindari mode layar dibelah (
            <em>split-screen</em>). Melewati 3 kali peringatan akan mengumpulkan ujian secara otomatis.
          </AlertDescription>
        </Alert>

        <section aria-labelledby="subject-title" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 id="subject-title" className="font-heading text-base font-extrabold sm:text-lg">
              1. Pilih Modul Mata Pelajaran
            </h2>
            <Badge variant="secondary" className="h-6 rounded-full px-2.5 text-xs font-bold">
              {subjects.length} Modul
            </Badge>
          </div>
          <RadioGroupPrimitive.Root
            value={subjectId}
            onValueChange={(id) => {
              setSubjectId(id);
              const counts = subjects.find((item) => item.id === id)?.counts;
              if (counts && counts[difficulty] === 0) {
                const firstAvailable = DIFFICULTIES.find((level) => counts[level] > 0);
                if (firstAvailable) setDifficulty(firstAvailable);
              }
            }}
            aria-labelledby="subject-title"
            className="grid gap-3 sm:grid-cols-2"
          >
            {subjects.map((item) => (
              <SubjectCard key={item.id} subject={item} />
            ))}
          </RadioGroupPrimitive.Root>
        </section>

        <section aria-labelledby="mode-title" className="flex flex-col gap-3">
          <h2 id="mode-title" className="font-heading text-base font-extrabold sm:text-lg">
            2. Pilih Paket Pengerjaan
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setMode("full")}
              className={cn(
                "press-3d anim-hover-lift flex items-start gap-3 rounded-2xl border-solid p-4 text-left transition-colors",
                mode === "full"
                  ? "border-play-blue border-b-play-blue-strong bg-play-blue-soft/65"
                  : "border-play-line bg-card hover:bg-play-polar/70",
              )}
            >
              <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-play-blue-ink shadow-2xs">
                <ClipboardCheck aria-hidden="true" className="size-5" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="flex flex-wrap items-center gap-1.5">
                  <span className="font-heading text-sm font-extrabold text-foreground sm:text-base">
                    Paket Lengkap Kisi-Kisi
                  </span>
                  <Badge className="h-5 rounded-full bg-play-green-strong px-2 text-[10px] font-bold text-white">
                    Direkomendasikan
                  </Badge>
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                  1 soal acak per indikator kisi-kisi (PG → Isian → Esai, 60 menit) — soal dan
                  pilihan A–D selalu berbeda tiap sesi &amp; tiap siswa.
                </span>
              </span>
              {mode === "full" ? (
                <CheckCircle2 aria-hidden="true" className="mt-1 size-5 shrink-0 text-play-blue" />
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => setMode("by_difficulty")}
              className={cn(
                "press-3d anim-hover-lift flex items-start gap-3 rounded-2xl border-solid p-4 text-left transition-colors",
                mode === "by_difficulty"
                  ? "border-play-blue border-b-play-blue-strong bg-play-blue-soft/65"
                  : "border-play-line bg-card hover:bg-play-polar/70",
              )}
            >
              <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-play-gold-ink shadow-2xs">
                <Layers aria-hidden="true" className="size-5" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="font-heading text-sm font-extrabold text-foreground sm:text-base">
                  Latihan Per Tingkat Kesulitan
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                  Fokus berlatih soal Mudah, Sedang, atau Sulit saja secara bertahap.
                </span>
              </span>
              {mode === "by_difficulty" ? (
                <CheckCircle2 aria-hidden="true" className="mt-1 size-5 shrink-0 text-play-blue" />
              ) : null}
            </button>
          </div>

          {mode === "by_difficulty" ? (
            <div className="pt-1">
              <DifficultyPicker
                value={difficulty}
                onChange={setDifficulty}
                counts={subject?.counts}
                labelledBy="mode-title"
              />
            </div>
          ) : null}
        </section>
      </main>

      <footer className="sticky bottom-0 z-20 border-t border-border bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-2.5 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between md:px-8 md:py-4">
          <p aria-live="polite" className="text-xs font-semibold text-muted-foreground sm:text-sm">
            {!subject ? (
              "Pilih salah satu dari 6 modul di atas untuk mulai."
            ) : available === 0 ? (
              `Soal ${subject.name} belum tersedia untuk pilihan ini.`
            ) : (
              <>
                <strong className="font-bold text-foreground">{subject.name}</strong> ·{" "}
                {mode === "full" ? "Paket Lengkap Acak" : DIFFICULTY_LABEL[difficulty]} ·{" "}
                <strong className="font-bold text-foreground">{questionCount} soal</strong>
                {mode === "full" && totalInSubject > questionCount
                  ? ` (dari bank ${totalInSubject} soal)`
                  : ""}{" "}
                · {durationMinutes} menit
              </>
            )}
          </p>
          <PlayButton
            tone="green"
            disabled={!subject || available === 0 || starting}
            onClick={() => setRulesOpen(true)}
            className="sm:min-w-44"
          >
            <Play aria-hidden="true" className="fill-current" />
            Mulai Ujian
          </PlayButton>
        </div>
      </footer>

      <Dialog open={rulesOpen} onOpenChange={(open) => !starting && setRulesOpen(open)}>
        <DialogContent className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-5 sm:max-w-md sm:p-6">
          <div className="flex flex-col items-center gap-2 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/writing-exam.gif"
              alt="Persiapan ujian"
              width={88}
              height={88}
              className="size-20 rounded-2xl object-contain motion-reduce:hidden"
            />
            <DialogTitle className="font-heading text-xl font-extrabold text-foreground sm:text-2xl">
              Tata Tertib Ujian Jujur
            </DialogTitle>
            <DialogDescription className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Sebelum mengerjakan <strong className="text-foreground">{subject?.name}</strong> (
              {questionCount} soal · {durationMinutes} menit), pahami 4 aturan berikut:
            </DialogDescription>
          </div>
          <ol className="flex flex-col gap-2.5 rounded-2xl bg-muted/60 p-4 text-xs leading-relaxed font-medium text-foreground sm:text-sm">
            {EXAM_RULES.map((rule, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-play-blue text-[11px] font-extrabold text-white">
                  {index + 1}
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-2 pt-1">
            <PlayButton tone="green" block onClick={confirmAndStart} disabled={starting}>
              {starting ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : null}
              {starting ? "Menyiapkan soal…" : "Saya Mengerti & Mulai Ujian"}
            </PlayButton>
            <PlayButton block onClick={() => setRulesOpen(false)} disabled={starting}>
              Batal
            </PlayButton>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
