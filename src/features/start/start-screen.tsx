"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { ArrowLeft, LoaderCircle, ShieldAlert } from "lucide-react";
import { RadioGroup as RadioGroupPrimitive } from "radix-ui";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PlayButton } from "@/components/ui/play-button";
import { getDeviceSummary } from "@/features/proctoring/use-exam-proctor";
import { startTryoutAction } from "@/server/actions/tryout-actions";
import { announceLimitedSession } from "./limited-session-notice";
import { DIFFICULTY_LABEL, type Difficulty, type UserSettings } from "@/lib/tryout/types";
import { DIFFICULTIES, DifficultyPicker } from "./difficulty-picker";
import { SubjectCard, type SubjectOption } from "./subject-card";

type PracticeMode = "full" | "by_difficulty";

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
  const available =
    mode === "full" ? totalInSubject : subject ? subject.counts[difficulty] : 0;
  const questionCount =
    mode === "full" ? totalInSubject : Math.min(settings.defaultQuestionCount, available);
  const durationMinutes =
    mode === "full" ? 60 : Math.round(settings.defaultDurationSeconds / 60);

  const confirmAndStart = () => {
    if (!subject || available === 0) return;
    // Minta layar penuh saat klik tombol mulai (interaksi pengguna langsung).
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
    <div className="flex min-h-dvh flex-col bg-white text-play-ink">
      <header className="mx-auto flex w-full max-w-3xl items-center gap-3 px-4 pt-4 md:px-8 md:pt-6">
        <Link
          href="/"
          aria-label="Kembali ke beranda"
          className="inline-flex size-12 items-center justify-center rounded-lg text-play-ink-muted transition-colors hover:bg-play-polar focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-play-ink"
        >
          <ArrowLeft aria-hidden="true" className="size-6" />
        </Link>
        <div>
          <h1 className="text-2xl font-black tracking-tight md:text-3xl">6 Modul Latihan Ujian SD</h1>
          <p className="text-sm font-bold text-play-ink-muted">
            Kisi-kisi Ujian Semester 1 Kelas 5 · PG, Isian Singkat & Esai
          </p>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 pt-4 pb-8 md:px-8">
        <div className="flex items-start gap-3 rounded-2xl border-2 border-play-gold bg-play-gold-soft/60 p-4 text-sm font-bold text-play-gold-ink">
          <ShieldAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          <p>
            <strong>Mode Ujian Jujur Aktif:</strong> Selama mengerjakan, jangan keluar aplikasi/browser
            dan jangan membelah layar (<em>split-screen</em>). Melewati 3x peringatan akan membuat
            pekerjaan dikumpulkan otomatis.
          </p>
        </div>

        <section aria-labelledby="subject-title" className="flex flex-col gap-3">
          <h2 id="subject-title" className="text-xl font-black">
            1. Pilih Modul Mata Pelajaran
          </h2>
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
          <h2 id="mode-title" className="text-xl font-black">
            2. Pilih Paket Pengerjaan
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setMode("full")}
              className={
                mode === "full"
                  ? "rounded-2xl border-2 border-b-4 border-play-blue bg-play-blue-soft/60 p-4 text-left"
                  : "rounded-2xl border-2 border-b-4 border-play-line bg-white p-4 text-left hover:bg-play-polar"
              }
            >
              <p className="text-base font-black text-play-ink">Paket Lengkap Kisi-Kisi (Direkomendasikan)</p>
              <p className="mt-1 text-sm font-bold text-play-ink-muted">
                Semua soal modul urut PG → Isian Singkat → Esai (60 menit), persis seperti ujian semester.
              </p>
            </button>
            <button
              type="button"
              onClick={() => setMode("by_difficulty")}
              className={
                mode === "by_difficulty"
                  ? "rounded-2xl border-2 border-b-4 border-play-blue bg-play-blue-soft/60 p-4 text-left"
                  : "rounded-2xl border-2 border-b-4 border-play-line bg-white p-4 text-left hover:bg-play-polar"
              }
            >
              <p className="text-base font-black text-play-ink">Latihan Per Tingkat Kesulitan</p>
              <p className="mt-1 text-sm font-bold text-play-ink-muted">
                Pilih soal Mudah, Sedang, atau Sulit saja untuk latihan bertahap.
              </p>
            </button>
          </div>

          {mode === "by_difficulty" ? (
            <div className="pt-2">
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

      <footer className="sticky bottom-0 z-20 border-t-2 border-play-line bg-white">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between md:px-8 md:py-5">
          <p aria-live="polite" className="text-base font-bold text-play-ink-muted">
            {!subject
              ? "Pilih salah satu dari 6 modul di atas, ya."
              : available === 0
                ? `Soal ${subject.name} belum tersedia untuk pilihan ini.`
                : `${subject.name} · ${mode === "full" ? "Paket Lengkap" : DIFFICULTY_LABEL[difficulty]} · ${questionCount} soal · ${durationMinutes} menit`}
          </p>
          <PlayButton
            tone="green"
            disabled={!subject || available === 0 || starting}
            onClick={() => setRulesOpen(true)}
            className="sm:min-w-48"
          >
            Mulai Ujian
          </PlayButton>
        </div>
      </footer>

      <Dialog open={rulesOpen} onOpenChange={(open) => !starting && setRulesOpen(open)}>
        <DialogContent className="flex flex-col gap-4 rounded-3xl border-2 border-play-line bg-white p-6 sm:max-w-md">
          <DialogTitle className="text-2xl font-black text-play-ink">Tata Tertib Ujian Jujur</DialogTitle>
          <DialogDescription className="text-sm font-bold text-play-ink-muted">
            Sebelum mengerjakan <strong>{subject?.name}</strong> ({questionCount} soal · {durationMinutes} menit),
            patuhi aturan berikut:
          </DialogDescription>
          <ul className="flex flex-col gap-2 rounded-2xl bg-play-polar p-4 text-sm font-bold text-play-ink">
            <li>1. Dilarang keluar dari aplikasi/browser atau membuka tab lain.</li>
            <li>2. Dilarang membelah layar (<em>split-screen</em>) atau membuka jendela melayang.</li>
            <li>3. Setiap pelanggaran tercatat di Portal Admin Guru dan mendapat peringatan (maks. 3x).</li>
            <li>4. Jika melewati batas 3x peringatan, ujian akan <strong>dikumpulkan otomatis</strong>.</li>
          </ul>
          <div className="flex flex-col gap-2 pt-2">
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
