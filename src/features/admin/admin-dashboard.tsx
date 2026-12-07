"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Download,
  ExternalLink,
  Eye,
  KeyRound,
  LogOut,
  Radio,
  RefreshCw,
  ShieldAlert,
  SplitSquareHorizontal,
  StopCircle,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "cn";
import { PwaInstallPrompt } from "@/components/pwa-install-prompt";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlayButton } from "@/components/ui/play-button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatClock } from "@/lib/format";
import { logoutAction } from "@/server/actions/account-actions";
import type {
  AdminSessionAnswerItem,
  AdminSnapshot,
  AdminStudentRow,
} from "@/server/admin-service";

type AdminTab = "live" | "results" | "logs" | "students";

const EVENT_LABEL: Record<string, string> = {
  tab_switch: "Keluar Aplikasi / Pindah Tab",
  window_blur: "Pindah Fokus Jendela",
  split_screen: "Layar Dibelah (Split-Screen)",
  fullscreen_exit: "Keluar Layar Penuh",
  copy_attempt: "Percobaan Salin Teks",
};

const SUBMIT_REASON_LABEL: Record<string, string> = {
  manual: "Kumpul Manual",
  timeout: "Waktu Habis",
  cheat_limit: "Otomatis (Curang >3x)",
  admin_forced: "Dipaksa Guru",
};

export function AdminDashboard({
  initial,
  adminName,
}: {
  initial: AdminSnapshot;
  adminName: string;
}) {
  const router = useRouter();
  const [data, setData] = useState<AdminSnapshot>(initial);
  const [tab, setTab] = useState<AdminTab>("live");
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState("semua");
  const [classFilter, setClassFilter] = useState("semua");

  // Modal konfirmasi paksa kumpulkan (menggantikan window.confirm)
  const [forceTarget, setForceTarget] = useState<{ sessionId: string; studentName: string } | null>(null);
  const [forcing, setForcing] = useState(false);

  // Modal tinjau & koreksi esai
  const [inspectSession, setInspectSession] = useState<{
    sessionId: string;
    studentName: string;
    username: string;
    className: string;
    subjectName: string;
    score: number;
    items: AdminSessionAnswerItem[];
  } | null>(null);
  const [inspectLoading, setInspectLoading] = useState(false);

  // Modal reset password siswa
  const [resetTarget, setResetTarget] = useState<AdminStudentRow | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [resetting, setResetting] = useState(false);

  const refresh = useCallback(async (silent = false) => {
    if (!silent) setRefreshing(true);
    try {
      const res = await fetch("/api/admin/monitor", { cache: "no-store" });
      if (res.ok) {
        const next = (await res.json()) as AdminSnapshot;
        setData(next);
      }
    } finally {
      if (!silent) setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    if (!autoRefresh) return;
    const id = window.setInterval(() => void refresh(true), 5000);
    return () => window.clearInterval(id);
  }, [autoRefresh, refresh]);

  const confirmForceSubmit = async () => {
    if (!forceTarget) return;
    setForcing(true);
    try {
      const res = await fetch(`/api/admin/sessions/${forceTarget.sessionId}/force-submit`, {
        method: "POST",
      });
      if (!res.ok) {
        toast.error("Gagal memaksa kumpulkan sesi.");
        return;
      }
      toast.success(`Ujian ${forceTarget.studentName} berhasil dikumpulkan.`);
      setForceTarget(null);
      void refresh(true);
    } finally {
      setForcing(false);
    }
  };

  const openInspect = async (sessionId: string) => {
    setInspectLoading(true);
    try {
      const res = await fetch(`/api/admin/sessions/${sessionId}/answers`, { cache: "no-store" });
      if (!res.ok) {
        toast.error("Gagal memuat jawaban siswa.");
        return;
      }
      setInspectSession(await res.json());
    } finally {
      setInspectLoading(false);
    }
  };

  const updateAnswerPoints = async (sessionId: string, questionId: string, earnedPoints: number) => {
    const res = await fetch(`/api/admin/sessions/${sessionId}/grade-essay`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId, earnedPoints }),
    });
    if (!res.ok) {
      toast.error("Gagal menyimpan koreksi nilai.");
      return;
    }
    const updated = (await res.json()) as { score: number; earnedPoints: number };
    toast.success(`Nilai diperbarui! Skor akhir sesi: ${updated.score}`);
    setInspectSession((prev) =>
      prev
        ? {
            ...prev,
            score: updated.score,
            items: prev.items.map((item) =>
              item.questionId === questionId
                ? {
                    ...item,
                    earnedPoints: updated.earnedPoints,
                    isCorrect: updated.earnedPoints > 0,
                    reviewedByAdmin: true,
                  }
                : item,
            ),
          }
        : null,
    );
    void refresh(true);
  };

  const handleResetPassword = async () => {
    if (!resetTarget) return;
    if (newPassword.trim().length < 6) {
      toast.error("Password baru minimal 6 karakter.");
      return;
    }
    setResetting(true);
    try {
      const res = await fetch(`/api/admin/students/${resetTarget.id}/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword: newPassword.trim() }),
      });
      if (!res.ok) {
        toast.error("Gagal reset password siswa.");
        return;
      }
      toast.success(`Password @${resetTarget.username} berhasil diubah.`);
      setResetTarget(null);
      setNewPassword("");
    } finally {
      setResetting(false);
    }
  };

  const handleLogout = async () => {
    await logoutAction();
    router.push("/masuk");
    router.refresh();
  };

  const uniqueSubjects = Array.from(new Set(data.finishedSessions.map((s) => s.subjectName))).sort();
  const uniqueClasses = Array.from(new Set(data.finishedSessions.map((s) => s.className))).sort();

  const filteredResults = data.finishedSessions.filter(
    (row) =>
      (subjectFilter === "semua" || row.subjectName === subjectFilter) &&
      (classFilter === "semua" || row.className === classFilter),
  );

  return (
    <div className="min-h-dvh text-foreground">
      <header className="sticky top-0 z-20 glass-bar border-b">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8">
          <div className="min-w-0">
            <p className="text-[11px] font-bold tracking-wider text-primary uppercase">
              Portal Guru / Admin · {adminName}
            </p>
            <h1 className="truncate font-heading text-lg font-extrabold tracking-tight sm:text-2xl">
              Pantauan Ujian Latihan Soal Yuk
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ThemeSwitcher compact />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setAutoRefresh((v) => !v)}
              className={cn(
                "h-9 rounded-xl px-3 text-xs font-bold",
                autoRefresh && "border-play-green bg-play-green-soft/70 text-play-green-ink hover:bg-play-green-soft",
              )}
            >
              <Radio aria-hidden="true" className={cn("size-3.5", autoRefresh && "animate-pulse")} />
              Live {autoRefresh ? "ON (5d)" : "OFF"}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => void refresh(false)}
              disabled={refreshing}
              className="h-9 rounded-xl px-3 text-xs font-bold"
            >
              <RefreshCw aria-hidden="true" className={cn("size-3.5", refreshing && "animate-spin")} />
              Muat Ulang
            </Button>
            <Button variant="outline" size="sm" asChild className="h-9 rounded-xl px-3 text-xs font-bold">
              <Link href="/mulai">
                <ExternalLink aria-hidden="true" className="size-3.5" />
                Mode Siswa
              </Link>
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() => void handleLogout()}
              className="h-9 rounded-xl px-3 text-xs font-bold"
            >
              <LogOut aria-hidden="true" className="size-3.5" />
              Keluar
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 py-5 sm:gap-6 sm:py-6 md:px-8">
        <PwaInstallPrompt variant="admin" />

        {/* Statistik Ringkas */}
        <section aria-label="Ringkasan statistik" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Card className="rounded-2xl border border-play-blue/40 bg-card py-4 shadow-2xs ring-0">
            <CardContent className="flex items-start justify-between gap-2 px-4">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-play-blue-ink uppercase">
                  Sedang Ujian Live
                </p>
                <p className="mt-1 font-heading text-2xl font-extrabold tabular-nums sm:text-3xl">
                  {data.stats.activeNow}
                </p>
              </div>
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-play-blue-soft text-play-blue-ink">
                <Radio aria-hidden="true" className="size-4" />
              </span>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-play-red/40 bg-card py-4 shadow-2xs ring-0">
            <CardContent className="flex items-start justify-between gap-2 px-4">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-play-red-ink uppercase">
                  Terdeteksi Pelanggaran
                </p>
                <p className="mt-1 font-heading text-2xl font-extrabold text-play-red-ink tabular-nums sm:text-3xl">
                  {data.stats.flaggedNow}
                </p>
              </div>
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-play-red-soft text-play-red-ink">
                <ShieldAlert aria-hidden="true" className="size-4" />
              </span>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-play-green/40 bg-card py-4 shadow-2xs ring-0">
            <CardContent className="flex items-start justify-between gap-2 px-4">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-play-green-ink uppercase">
                  Ujian Selesai
                </p>
                <p className="mt-1 font-heading text-2xl font-extrabold tabular-nums sm:text-3xl">
                  {data.stats.totalFinished}
                </p>
              </div>
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-play-green-soft text-play-green-ink">
                <ClipboardCheck aria-hidden="true" className="size-4" />
              </span>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-border bg-card py-4 shadow-2xs ring-0">
            <CardContent className="flex items-start justify-between gap-2 px-4">
              <div>
                <p className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                  Siswa Terdaftar
                </p>
                <p className="mt-1 font-heading text-2xl font-extrabold tabular-nums sm:text-3xl">
                  {data.stats.totalStudents}
                </p>
              </div>
              <span className="inline-flex size-9 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                <Users aria-hidden="true" className="size-4" />
              </span>
            </CardContent>
          </Card>
        </section>

        {/* Tab Navigasi Resmi shadcn/ui */}
        <Tabs value={tab} onValueChange={(v) => setTab(v as AdminTab)} className="flex flex-col gap-4">
          <div className="overflow-x-auto pb-1">
            <TabsList className="inline-flex h-auto w-auto gap-1 rounded-2xl border border-border bg-card p-1 shadow-2xs">
              <TabsTrigger
                value="live"
                className="h-9 rounded-xl px-3.5 text-xs font-bold data-active:bg-play-blue-strong data-active:text-white sm:text-sm"
              >
                Pantau Live ({data.liveSessions.length})
              </TabsTrigger>
              <TabsTrigger
                value="results"
                className="h-9 rounded-xl px-3.5 text-xs font-bold data-active:bg-play-blue-strong data-active:text-white sm:text-sm"
              >
                Rekap &amp; Koreksi ({data.finishedSessions.length})
              </TabsTrigger>
              <TabsTrigger
                value="logs"
                className="h-9 rounded-xl px-3.5 text-xs font-bold data-active:bg-play-blue-strong data-active:text-white sm:text-sm"
              >
                Log Kecurangan ({data.proctorLogs.length})
              </TabsTrigger>
              <TabsTrigger
                value="students"
                className="h-9 rounded-xl px-3.5 text-xs font-bold data-active:bg-play-blue-strong data-active:text-white sm:text-sm"
              >
                Data Siswa ({data.students.length})
              </TabsTrigger>
            </TabsList>
          </div>

          {/* TAB 1: PANTAU LIVE */}
          <TabsContent value="live" className="flex flex-col gap-3">
            {data.liveSessions.length === 0 ? (
              <Card className="rounded-2xl border border-border bg-card py-10 text-center shadow-2xs ring-0">
                <CardContent className="flex flex-col items-center gap-2 px-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/verified.gif"
                    alt=""
                    width={64}
                    height={64}
                    className="size-16 object-contain motion-reduce:hidden"
                  />
                  <p className="font-heading text-base font-extrabold sm:text-lg">
                    Belum ada siswa yang sedang mengerjakan ujian saat ini.
                  </p>
                  <p className="max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    Halaman ini otomatis memperbarui setiap 5 detik begitu ada siswa memulai salah satu dari 6
                    modul latihan.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {data.liveSessions.map((session) => (
                  <Card
                    key={session.sessionId}
                    className={cn(
                      "rounded-2xl border-2 bg-card py-4 shadow-2xs ring-0",
                      session.splitScreenDetected || session.violationCount >= 2
                        ? "border-play-red bg-play-red-soft/20"
                        : session.violationCount > 0
                          ? "border-play-gold bg-play-gold-soft/20"
                          : "border-border",
                    )}
                  >
                    <CardContent className="flex flex-col gap-3 px-4 sm:px-5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-heading text-base font-extrabold sm:text-lg">
                            {session.studentName}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            @{session.username} · {session.className} · {session.subjectName}
                          </p>
                        </div>
                        <Badge
                          variant="secondary"
                          className={cn(
                            "h-6 shrink-0 rounded-full px-2.5 text-[11px] font-bold",
                            session.online
                              ? "bg-play-green-soft text-play-green-ink"
                              : "bg-muted text-muted-foreground",
                          )}
                        >
                          {session.online ? "● Online" : "○ Terjeda/Offline"}
                        </Badge>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        <Badge className="h-6 rounded-lg bg-play-blue-soft px-2.5 text-xs font-bold text-play-blue-ink">
                          Soal #{session.lastOrderNumber} · Terjawab {session.answeredCount}/{session.totalQuestions}
                        </Badge>
                        <Badge variant="secondary" className="h-6 rounded-lg px-2.5 text-xs font-bold tabular-nums">
                          Sisa {formatClock(session.remainingSeconds)}
                        </Badge>
                        <Badge
                          className={cn(
                            "h-6 rounded-lg px-2.5 text-xs font-bold",
                            session.violationCount > 0
                              ? "bg-play-red text-white"
                              : "bg-play-green-soft text-play-green-ink",
                          )}
                        >
                          <ShieldAlert aria-hidden="true" className="size-3.5" />
                          Peringatan {session.violationCount}/3
                        </Badge>
                        {session.splitScreenDetected ? (
                          <Badge className="h-6 rounded-lg bg-destructive px-2.5 text-xs font-bold text-destructive-foreground">
                            <SplitSquareHorizontal aria-hidden="true" className="size-3.5" />
                            Layar Belah / Curang
                          </Badge>
                        ) : null}
                      </div>

                      {session.deviceInfo ? (
                        <p className="text-xs text-muted-foreground">Perangkat: {session.deviceInfo}</p>
                      ) : null}

                      <div className="pt-1">
                        <Button
                          type="button"
                          variant="destructive"
                          size="sm"
                          onClick={() =>
                            setForceTarget({
                              sessionId: session.sessionId,
                              studentName: session.studentName,
                            })
                          }
                          className="h-9 rounded-xl px-3 text-xs font-bold"
                        >
                          <StopCircle aria-hidden="true" className="size-4" />
                          Paksa Kumpulkan
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* TAB 2: REKAP NILAI & KOREKSI ESAI */}
          <TabsContent value="results" className="flex flex-col gap-4">
            <Card className="rounded-2xl border border-border bg-card py-3.5 shadow-2xs ring-0">
              <CardContent className="flex flex-wrap items-center justify-between gap-3 px-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Select value={subjectFilter} onValueChange={setSubjectFilter}>
                    <SelectTrigger
                      aria-label="Filter Mata Pelajaran"
                      className="h-9 w-48 rounded-xl bg-muted/50 text-xs font-semibold sm:text-sm"
                    >
                      <SelectValue placeholder="Semua Mata Pelajaran" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="semua">Semua Mata Pelajaran</SelectItem>
                      {uniqueSubjects.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={classFilter} onValueChange={setClassFilter}>
                    <SelectTrigger
                      aria-label="Filter Kelas"
                      className="h-9 w-40 rounded-xl bg-muted/50 text-xs font-semibold sm:text-sm"
                    >
                      <SelectValue placeholder="Semua Kelas" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="semua">Semua Kelas</SelectItem>
                      {uniqueClasses.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  asChild
                  size="sm"
                  className="h-9 rounded-xl bg-play-green-strong px-4 text-xs font-bold text-white hover:bg-play-green-strong/90"
                >
                  <a href="/api/admin/results/export">
                    <Download aria-hidden="true" className="size-4" />
                    Unduh Rekap CSV
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Tampilan kartu mobile (< md) */}
            <div className="grid gap-3 md:hidden">
              {filteredResults.length === 0 ? (
                <Card className="rounded-2xl border border-border bg-card py-8 text-center shadow-2xs ring-0">
                  <CardContent className="text-sm text-muted-foreground">
                    Belum ada data hasil ujian.
                  </CardContent>
                </Card>
              ) : (
                filteredResults.map((row) => (
                  <Card key={row.sessionId} className="rounded-2xl border border-border bg-card py-4 shadow-2xs ring-0">
                    <CardContent className="flex flex-col gap-3 px-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-heading text-base font-extrabold">{row.studentName}</p>
                          <p className="text-xs text-muted-foreground">
                            @{row.username} · {row.className} · {row.subjectName}
                          </p>
                        </div>
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 font-heading text-base font-extrabold tabular-nums",
                            row.score >= 70
                              ? "bg-play-green-soft text-play-green-ink"
                              : "bg-play-red-soft text-play-red-ink",
                          )}
                        >
                          {row.score}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs">
                        <Badge variant="secondary" className="h-6 rounded-lg px-2 font-semibold">
                          ✓ {row.correctCount} · ✗ {row.wrongCount} · ○ {row.unansweredCount}
                        </Badge>
                        <Badge
                          className={cn(
                            "h-6 rounded-lg px-2 font-bold",
                            row.violationCount > 0 || row.submitReason === "cheat_limit"
                              ? "bg-play-red-soft text-play-red-ink"
                              : "bg-play-green-soft text-play-green-ink",
                          )}
                        >
                          {SUBMIT_REASON_LABEL[row.submitReason ?? "manual"]} ({row.violationCount}x)
                        </Badge>
                        {row.splitScreenDetected ? (
                          <Badge className="h-6 rounded-lg bg-destructive px-2 font-bold text-destructive-foreground">
                            Split-Screen
                          </Badge>
                        ) : null}
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => void openInspect(row.sessionId)}
                        disabled={inspectLoading}
                        className="h-9 w-full rounded-xl border-play-blue/50 bg-play-blue-soft/50 text-xs font-bold text-play-blue-ink"
                      >
                        <Eye aria-hidden="true" className="size-3.5" />
                        Detail &amp; Koreksi Esai
                      </Button>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            {/* Tampilan tabel desktop (md+) */}
            <Card className="hidden overflow-hidden rounded-2xl border border-border bg-card py-0 shadow-2xs ring-0 md:block">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                  <thead className="border-b border-border bg-muted/50 text-xs font-bold text-muted-foreground uppercase">
                    <tr>
                      <th className="px-4 py-3">Siswa</th>
                      <th className="px-4 py-3">Modul Mapel</th>
                      <th className="px-4 py-3">Nilai</th>
                      <th className="px-4 py-3">Benar / Salah</th>
                      <th className="px-4 py-3">Status Anti-Curang</th>
                      <th className="px-4 py-3">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filteredResults.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">
                          Belum ada data hasil ujian.
                        </td>
                      </tr>
                    ) : (
                      filteredResults.map((row) => (
                        <tr key={row.sessionId} className="transition-colors hover:bg-muted/30">
                          <td className="px-4 py-3">
                            <p className="font-bold text-foreground">{row.studentName}</p>
                            <p className="text-xs text-muted-foreground">
                              @{row.username} · {row.className}
                            </p>
                          </td>
                          <td className="px-4 py-3 font-medium">{row.subjectName}</td>
                          <td className="px-4 py-3">
                            <span
                              className={cn(
                                "inline-block rounded-full px-3 py-0.5 font-heading text-sm font-extrabold tabular-nums",
                                row.score >= 70
                                  ? "bg-play-green-soft text-play-green-ink"
                                  : "bg-play-red-soft text-play-red-ink",
                              )}
                            >
                              {row.score}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-xs font-semibold tabular-nums">
                            ✓ {row.correctCount} · ✗ {row.wrongCount} · ○ {row.unansweredCount}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex flex-wrap gap-1">
                              <Badge
                                className={cn(
                                  "h-6 rounded-lg px-2 text-xs font-bold",
                                  row.violationCount > 0 || row.submitReason === "cheat_limit"
                                    ? "bg-play-red-soft text-play-red-ink"
                                    : "bg-play-green-soft text-play-green-ink",
                                )}
                              >
                                {SUBMIT_REASON_LABEL[row.submitReason ?? "manual"]} ({row.violationCount}x)
                              </Badge>
                              {row.splitScreenDetected ? (
                                <Badge className="h-6 rounded-lg bg-destructive px-2 text-xs font-bold text-destructive-foreground">
                                  Split-Screen
                                </Badge>
                              ) : null}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => void openInspect(row.sessionId)}
                              disabled={inspectLoading}
                              className="h-8 rounded-lg border-play-blue/50 bg-play-blue-soft/50 px-3 text-xs font-bold text-play-blue-ink hover:bg-play-blue-soft"
                            >
                              <Eye aria-hidden="true" className="size-3.5" />
                              Koreksi Esai
                            </Button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          {/* TAB 3: LOG KECURANGAN */}
          <TabsContent value="logs">
            <Card className="overflow-hidden rounded-2xl border border-border bg-card py-0 shadow-2xs ring-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead className="border-b border-border bg-muted/50 text-xs font-bold text-muted-foreground uppercase">
                    <tr>
                      <th className="px-4 py-3">Waktu</th>
                      <th className="px-4 py-3">Siswa</th>
                      <th className="px-4 py-3">Mapel</th>
                      <th className="px-4 py-3">Jenis Kejadian</th>
                      <th className="px-4 py-3">Peringatan</th>
                      <th className="px-4 py-3">Detail</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {data.proctorLogs.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">
                          Belum ada pelanggaran tercatat. Semua ujian berjalan jujur!
                        </td>
                      </tr>
                    ) : (
                      data.proctorLogs.map((log) => (
                        <tr key={log.id} className="transition-colors hover:bg-play-red-soft/15">
                          <td className="px-4 py-3 text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                            {new Date(log.createdAt).toLocaleString("id-ID")}
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-bold text-foreground">{log.studentName}</p>
                            <p className="text-xs text-muted-foreground">
                              @{log.username} · {log.className}
                            </p>
                          </td>
                          <td className="px-4 py-3 font-medium">{log.subjectName}</td>
                          <td className="px-4 py-3">
                            <Badge
                              className={cn(
                                "h-6 rounded-full px-2.5 text-xs font-bold",
                                log.eventType === "split_screen"
                                  ? "bg-destructive text-destructive-foreground"
                                  : "bg-play-red-soft text-play-red-ink",
                              )}
                            >
                              <AlertTriangle aria-hidden="true" className="size-3.5" />
                              {EVENT_LABEL[log.eventType] ?? log.eventType}
                            </Badge>
                          </td>
                          <td className="px-4 py-3 font-heading font-extrabold text-play-red-ink tabular-nums">
                            #{log.warningNumber}
                          </td>
                          <td className="px-4 py-3 text-xs text-muted-foreground">{log.detail || "-"}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          {/* TAB 4: DATA SISWA */}
          <TabsContent value="students">
            <div className="grid gap-3 md:hidden">
              {data.students.length === 0 ? (
                <Card className="rounded-2xl border border-border bg-card py-8 text-center shadow-2xs ring-0">
                  <CardContent className="text-sm text-muted-foreground">
                    Belum ada siswa yang mendaftar.
                  </CardContent>
                </Card>
              ) : (
                data.students.map((student) => (
                  <Card key={student.id} className="rounded-2xl border border-border bg-card py-4 shadow-2xs ring-0">
                    <CardContent className="flex flex-col gap-3 px-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-heading text-base font-extrabold">{student.name}</p>
                          <p className="text-xs text-muted-foreground">
                            @{student.username} · {student.className}
                          </p>
                        </div>
                        <Badge
                          className={cn(
                            "h-6 rounded-full px-2.5 text-xs font-bold",
                            student.totalViolations > 0
                              ? "bg-play-red-soft text-play-red-ink"
                              : "bg-play-green-soft text-play-green-ink",
                          )}
                        >
                          {student.totalViolations}x pelanggaran
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Tryout selesai: <strong className="text-foreground">{student.completedCount}</strong> ·
                        Rata-rata: <strong className="text-foreground">{student.averageScore}</strong>
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setResetTarget(student);
                          setNewPassword("");
                        }}
                        className="h-9 w-full rounded-xl text-xs font-bold"
                      >
                        <KeyRound aria-hidden="true" className="size-3.5" />
                        Reset Password
                      </Button>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            <Card className="hidden overflow-hidden rounded-2xl border border-border bg-card py-0 shadow-2xs ring-0 md:block">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead className="border-b border-border bg-muted/50 text-xs font-bold text-muted-foreground uppercase">
                    <tr>
                      <th className="px-4 py-3">Nama &amp; Username</th>
                      <th className="px-4 py-3">Kelas</th>
                      <th className="px-4 py-3">Tryout Selesai</th>
                      <th className="px-4 py-3">Rata-Rata</th>
                      <th className="px-4 py-3">Total Pelanggaran</th>
                      <th className="px-4 py-3">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {data.students.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">
                          Belum ada siswa yang mendaftar.
                        </td>
                      </tr>
                    ) : (
                      data.students.map((student) => (
                        <tr key={student.id} className="transition-colors hover:bg-muted/30">
                          <td className="px-4 py-3">
                            <p className="inline-flex items-center gap-1.5 font-bold text-foreground">
                              <Users aria-hidden="true" className="size-4 text-play-blue-ink" />
                              {student.name}
                            </p>
                            <p className="text-xs text-muted-foreground">@{student.username}</p>
                          </td>
                          <td className="px-4 py-3 font-medium">{student.className}</td>
                          <td className="px-4 py-3 font-semibold tabular-nums">{student.completedCount}</td>
                          <td className="px-4 py-3 font-heading font-extrabold tabular-nums">
                            {student.averageScore}
                          </td>
                          <td className="px-4 py-3">
                            <Badge
                              className={cn(
                                "h-6 rounded-full px-2.5 text-xs font-bold",
                                student.totalViolations > 0
                                  ? "bg-play-red-soft text-play-red-ink"
                                  : "bg-play-green-soft text-play-green-ink",
                              )}
                            >
                              {student.totalViolations}x
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setResetTarget(student);
                                setNewPassword("");
                              }}
                              className="h-8 rounded-lg px-3 text-xs font-bold"
                            >
                              <KeyRound aria-hidden="true" className="size-3.5" />
                              Reset Password
                            </Button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Dialog Konfirmasi Paksa Kumpulkan */}
      <Dialog open={Boolean(forceTarget)} onOpenChange={(open) => !forcing && !open && setForceTarget(null)}>
        <DialogContent className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 sm:max-w-md">
          <DialogTitle className="font-heading text-xl font-extrabold text-foreground">
            Paksa Kumpulkan Ujian?
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
            Sesi ujian milik <strong className="text-foreground">{forceTarget?.studentName}</strong> akan
            langsung ditutup. Semua jawaban yang sudah terisi otomatis tersimpan dan dinilai.
          </DialogDescription>
          <div className="flex gap-2 pt-1">
            <PlayButton block onClick={() => setForceTarget(null)} disabled={forcing}>
              Batal
            </PlayButton>
            <PlayButton tone="blue" block onClick={() => void confirmForceSubmit()} disabled={forcing}>
              {forcing ? "Mengumpulkan…" : "Ya, Kumpulkan Sekarang"}
            </PlayButton>
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog Detail & Koreksi Esai */}
      <Dialog open={Boolean(inspectSession)} onOpenChange={(open) => !open && setInspectSession(null)}>
        <DialogContent className="max-h-[85dvh] overflow-y-auto rounded-3xl border border-border bg-card p-5 sm:max-w-3xl sm:p-6">
          <DialogTitle className="font-heading text-lg font-extrabold sm:text-xl">
            Koreksi &amp; Analisis Jawaban — {inspectSession?.studentName}
          </DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground sm:text-sm">
            @{inspectSession?.username} · {inspectSession?.className} · {inspectSession?.subjectName} ·{" "}
            <strong className="font-bold text-play-blue-ink">Skor Saat Ini: {inspectSession?.score}</strong>
          </DialogDescription>

          <Separator />

          <div className="flex flex-col gap-3">
            {inspectSession?.items
              .filter((item) => item.questionType !== "pg")
              .map((item) => (
                <Card key={item.questionId} className="rounded-2xl border border-border bg-card py-4 shadow-none ring-0">
                  <CardContent className="flex flex-col gap-3 px-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="secondary" className="h-6 rounded-full px-2.5 text-[11px] font-bold uppercase">
                        No. {item.orderNumber} · {item.questionType} (Maks {item.maxPoints} poin)
                      </Badge>
                      <Badge
                        className={cn(
                          "h-6 rounded-full px-2.5 text-xs font-bold",
                          item.isCorrect
                            ? "bg-play-green-soft text-play-green-ink"
                            : "bg-play-red-soft text-play-red-ink",
                        )}
                      >
                        {item.reviewedByAdmin ? (
                          <CheckCircle2 aria-hidden="true" className="size-3.5" />
                        ) : null}
                        Kesesuaian: {item.similarityPercent ?? 0}% · Poin {item.earnedPoints}/{item.maxPoints}
                      </Badge>
                    </div>
                    <p className="text-sm leading-relaxed font-semibold text-foreground">{item.questionText}</p>
                    <div className="grid gap-2.5 md:grid-cols-2">
                      <div className="rounded-xl bg-muted/60 p-3 text-xs leading-relaxed sm:text-sm">
                        <p className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">
                          Jawaban Siswa
                        </p>
                        <p className="mt-1 whitespace-pre-line text-foreground">
                          {item.textAnswer || "(Kosong)"}
                        </p>
                      </div>
                      <div className="rounded-xl bg-play-green-soft/35 p-3 text-xs leading-relaxed sm:text-sm">
                        <p className="text-[11px] font-bold tracking-wide text-play-green-ink uppercase">
                          Kunci / Contoh Jawaban Asli
                        </p>
                        <p className="mt-1 text-foreground">{item.modelAnswer}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="mr-1 text-xs font-bold text-muted-foreground">Koreksi Poin Guru:</span>
                      {Array.from({ length: item.maxPoints + 1 }, (_, pt) => (
                        <Button
                          key={pt}
                          type="button"
                          size="sm"
                          variant={item.earnedPoints === pt ? "default" : "outline"}
                          onClick={() => void updateAnswerPoints(inspectSession.sessionId, item.questionId, pt)}
                          className={cn(
                            "h-8 min-w-9 rounded-lg px-2.5 text-xs font-bold tabular-nums",
                            item.earnedPoints === pt && "bg-play-blue-strong text-white hover:bg-play-blue-strong/90",
                          )}
                        >
                          {pt}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog Reset Password Siswa */}
      <Dialog open={Boolean(resetTarget)} onOpenChange={(open) => !open && setResetTarget(null)}>
        <DialogContent className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-6 sm:max-w-md">
          <DialogTitle className="font-heading text-xl font-extrabold">
            Reset Password @{resetTarget?.username}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            Buat password baru untuk <strong className="text-foreground">{resetTarget?.name}</strong> (minimal
            6 karakter).
          </DialogDescription>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="admin-reset-password" className="text-xs font-bold text-muted-foreground uppercase">
              Password Baru
            </Label>
            <Input
              id="admin-reset-password"
              type="text"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="h-11 rounded-xl bg-muted/50 px-3.5 text-sm font-semibold"
            />
          </div>
          <div className="flex gap-2 pt-1">
            <PlayButton block onClick={() => setResetTarget(null)} disabled={resetting}>
              Batal
            </PlayButton>
            <PlayButton tone="green" block onClick={() => void handleResetPassword()} disabled={resetting}>
              {resetting ? "Menyimpan…" : "Simpan Password"}
            </PlayButton>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
