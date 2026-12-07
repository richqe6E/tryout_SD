"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  LoaderCircle,
  ShieldCheck,
} from "lucide-react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { toast } from "sonner";
import { cn } from "cn";
import { InfoPopover } from "@/components/info-popover";
import { StudentAvatarHero } from "@/components/student-avatar-hero";
import { ThemeSwitcher } from "@/components/theme-switcher";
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
  "Tetap di dalam aplikasi/browser — jangan pindah tab.",
  "Hindari mode layar dibelah (split-screen) atau jendela melayang.",
  "Pelanggaran tercatat di Portal Guru dengan batas maksimal 3 peringatan.",
  "Melewati 3 peringatan akan mengumpulkan ujian secara otomatis.",
];

/** Halaman pilih 6 modul & paket tryout bergaya Luxury Glassmorphism yang lega & minim teks. */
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
    <div className="flex min-h-dvh flex-col text-foreground">
      <header className="sticky top-0 z-20 glass-bar border-b">
        <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-2 px-4 py-3 md:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              href="/"
              aria-label="Kembali ke beranda"
              className="glass-pill inline-flex size-9 shrink-0 items-center justify-center rounded-full text-foreground transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Link>
            <div className="min-w-0">
              <h1 className="truncate font-heading text-base font-extrabold tracking-tight sm:text-xl">
                Pilih Modul Latihan
              </h1>
            </div>
            <InfoPopover
              title="Aturan Mode Ujian Jujur"
              subtitle="Berlaku selama sesi latihan berlangsung"
              ariaLabel="Penjelasan mode ujian jujur"
            >
              <ol className="flex flex-col gap-2.5">
                {EXAM_RULES.map((rule, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-extrabold text-primary-foreground">
                      {index + 1}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ol>
            </InfoPopover>
          </div>

          <ThemeSwitcher compact />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-7 px-4 pt-6 pb-12 md:px-8">
        <section aria-labelledby="subject-title" className="flex flex-col gap-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 id="subject-title" className="font-heading text-base font-extrabold sm:text-lg">
                Mata Pelajaran
              </h2>
              <Badge variant="secondary" className="glass-pill h-6 rounded-full border-0 px-2.5 text-xs font-bold text-primary">
                {subjects.length} Modul
              </Badge>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
              <ShieldCheck aria-hidden="true" className="size-3.5 text-primary" />
              <span className="hidden sm:inline">Mode Jujur Aktif</span>
            </span>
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
            className="grid gap-3.5 sm:grid-cols-2"
          >
            {subjects.map((item) => (
              <SubjectCard key={item.id} subject={item} />
            ))}
          </RadioGroupPrimitive.Root>
        </section>

        <section aria-labelledby="mode-title" className="flex flex-col gap-3.5">
          <div className="flex items-center gap-2">
            <h2 id="mode-title" className="font-heading text-base font-extrabold sm:text-lg">
              Mode Latihan
            </h2>
            <InfoPopover
              title="Perbedaan Mode Latihan"
              subtitle="Pilih sesuai kebutuhan belajarmu"
              ariaLabel="Penjelasan mode latihan"
              className="size-7"
            >
              <ul className="flex flex-col gap-3 text-sm">
                <li>
                  <strong className="text-foreground">Paket Lengkap (60 menit):</strong> Mengambil
                  1 soal acak untuk tiap indikator kisi-kisi (PG → Isian → Esai) beserta acak opsi
                  A–D, persis simulasi ujian semester.
                </li>
                <li>
                  <strong className="text-foreground">Per Tingkat Kesulitan:</strong> Fokus melatih
                  soal Mudah, Sedang, atau Sulit saja secara bertahap.
                </li>
              </ul>
            </InfoPopover>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setMode("full")}
              className={cn(
                "glass-card anim-hover-lift flex items-center gap-3.5 rounded-3xl p-4 text-left transition-all",
                mode === "full" && "border-primary bg-primary/10 ring-2 ring-primary/35",
              )}
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/14 text-primary">
                <ClipboardCheck aria-hidden="true" className="size-5" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="flex flex-wrap items-center gap-1.5">
                  <span className="font-heading text-sm font-extrabold text-foreground sm:text-base">
                    Paket Lengkap
                  </span>
                  <Badge className="h-5 rounded-full bg-primary px-2 text-[10px] font-bold text-primary-foreground">
                    Acak
                  </Badge>
                </span>
                <span className="text-xs text-muted-foreground">
                  PG · Isian · Esai · 60 menit
                </span>
              </span>
              {mode === "full" ? (
                <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-primary" />
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => setMode("by_difficulty")}
              className={cn(
                "glass-card anim-hover-lift flex items-center gap-3.5 rounded-3xl p-4 text-left transition-all",
                mode === "by_difficulty" && "border-primary bg-primary/10 ring-2 ring-primary/35",
              )}
            >
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-2xl bg-play-gold-soft text-play-gold-ink">
                <Layers aria-hidden="true" className="size-5" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="font-heading text-sm font-extrabold text-foreground sm:text-base">
                  Per Tingkat
                </span>
                <span className="text-xs text-muted-foreground">
                  Mudah, Sedang, atau Sulit
                </span>
              </span>
              {mode === "by_difficulty" ? (
                <CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-primary" />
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

      <footer className="sticky bottom-0 z-20 glass-bar border-t">
        <div className="mx-auto flex w-full max-w-4xl flex-col gap-2.5 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between md:px-8 md:py-4">
          <p aria-live="polite" className="text-xs font-semibold text-muted-foreground sm:text-sm">
            {!subject ? (
              "Pilih satu mata pelajaran untuk memulai."
            ) : available === 0 ? (
              `Soal ${subject.name} belum tersedia.`
            ) : (
              <>
                <strong className="font-bold text-foreground">{subject.name}</strong> ·{" "}
                {mode === "full" ? "Paket Acak" : DIFFICULTY_LABEL[difficulty]} ·{" "}
                <strong className="font-bold text-foreground">{questionCount} soal</strong> ·{" "}
                {durationMinutes} menit
              </>
            )}
          </p>
          <PlayButton
            tone="green"
            disabled={!subject || available === 0 || starting}
            onClick={() => setRulesOpen(true)}
            className="justify-between gap-3 sm:min-w-48"
          >
            <span>Mulai Ujian</span>
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-white/20">
              <ArrowRight aria-hidden="true" className="size-4" />
            </span>
          </PlayButton>
        </div>
      </footer>

      <Dialog open={rulesOpen} onOpenChange={(open) => !starting && setRulesOpen(open)}>
        <DialogContent className="glass-card-strong flex flex-col gap-4 rounded-3xl p-5 sm:max-w-md sm:p-6">
          <div className="flex flex-col items-center gap-2 text-center">
            <StudentAvatarHero size="md" interactive={false} />
            <DialogTitle className="font-heading text-xl font-extrabold text-foreground sm:text-2xl">
              Siap Mulai Ujian?
            </DialogTitle>
            <DialogDescription className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              <strong className="text-foreground">{subject?.name}</strong> · {questionCount} soal
              acak · {durationMinutes} menit
            </DialogDescription>
          </div>
          <ol className="flex flex-col gap-2.5 rounded-2xl bg-muted/60 p-4 text-xs leading-relaxed font-medium text-foreground sm:text-sm">
            {EXAM_RULES.map((rule, index) => (
              <li key={index} className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-extrabold text-primary-foreground">
                  {index + 1}
                </span>
                <span>{rule}</span>
              </li>
            ))}
          </ol>
          <div className="flex flex-col gap-2 pt-1">
            <PlayButton tone="green" block onClick={confirmAndStart} disabled={starting}>
              {starting ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : null}
              {starting ? "Menyiapkan soal acak…" : "Saya Mengerti & Mulai"}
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
