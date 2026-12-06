"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Download,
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
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PlayButton } from "@/components/ui/play-button";
import { PwaInstallPrompt } from "@/components/pwa-install-prompt";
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

  const forceSubmit = async (sessionId: string, studentName: string) => {
    const confirmed = window.confirm(
      `Paksa kumpulkan ujian milik ${studentName} sekarang? Jawaban yang sudah terisi akan langsung dinilai.`,
    );
    if (!confirmed) return;
    const res = await fetch(`/api/admin/sessions/${sessionId}/force-submit`, { method: "POST" });
    if (!res.ok) {
      toast.error("Gagal memaksa kumpulkan sesi.");
      return;
    }
    toast.success(`Ujian ${studentName} berhasil dikumpulkan.`);
    void refresh(true);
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
    <div className="min-h-dvh bg-play-polar/50 text-play-ink">
      <header className="sticky top-0 z-20 border-b-2 border-play-line bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8">
          <div>
            <p className="text-xs font-black tracking-wide text-play-blue-ink uppercase">
              Portal Guru / Admin · {adminName}
            </p>
            <h1 className="text-xl font-black tracking-tight sm:text-2xl">
              Pantauan Ujian Latihan Soal Yuk
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoRefresh((v) => !v)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-2 text-xs font-black",
                autoRefresh
                  ? "border-play-green bg-play-green-soft text-play-green-ink"
                  : "border-play-line bg-white text-play-ink-muted",
              )}
            >
              <Radio aria-hidden="true" className={cn("size-4", autoRefresh && "animate-pulse")} />
              Live {autoRefresh ? "ON (5d)" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => void refresh(false)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-play-line bg-white px-3 py-2 text-xs font-black text-play-ink hover:bg-play-polar"
            >
              <RefreshCw aria-hidden="true" className={cn("size-4", refreshing && "animate-spin")} />
              Muat Ulang
            </button>
            <Link
              href="/mulai"
              className="inline-flex items-center rounded-xl border-2 border-play-line bg-white px-3 py-2 text-xs font-black text-play-blue-ink hover:bg-play-polar"
            >
              Lihat Tampilan Siswa
            </Link>
            <button
              type="button"
              onClick={() => void handleLogout()}
              className="inline-flex items-center gap-1 rounded-xl border-2 border-play-red/40 bg-play-red-soft px-3 py-2 text-xs font-black text-play-red-ink"
            >
              <LogOut aria-hidden="true" className="size-4" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 md:px-8">
        <PwaInstallPrompt variant="admin" />

        {/* Statistik Ringkas */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border-2 border-play-blue bg-white p-4">
            <p className="text-xs font-black text-play-blue-ink uppercase">Sedang Ujian Live</p>
            <p className="mt-1 text-3xl font-black">{data.stats.activeNow}</p>
          </div>
          <div className="rounded-2xl border-2 border-play-red bg-white p-4">
            <p className="text-xs font-black text-play-red-ink uppercase">Terdeteksi Pelanggaran</p>
            <p className="mt-1 text-3xl font-black text-play-red-ink">{data.stats.flaggedNow}</p>
          </div>
          <div className="rounded-2xl border-2 border-play-green bg-white p-4">
            <p className="text-xs font-black text-play-green-ink uppercase">Ujian Selesai</p>
            <p className="mt-1 text-3xl font-black">{data.stats.totalFinished}</p>
          </div>
          <div className="rounded-2xl border-2 border-play-line bg-white p-4">
            <p className="text-xs font-black text-play-ink-muted uppercase">Siswa Terdaftar</p>
            <p className="mt-1 text-3xl font-black">{data.stats.totalStudents}</p>
          </div>
        </section>

        {/* Tab Navigasi */}
        <nav className="flex flex-wrap gap-2">
          {[
            { id: "live" as const, label: `Pantau Live (${data.liveSessions.length})` },
            { id: "results" as const, label: `Rekap Nilai & Koreksi (${data.finishedSessions.length})` },
            { id: "logs" as const, label: `Log Kecurangan (${data.proctorLogs.length})` },
            { id: "students" as const, label: `Data Siswa (${data.students.length})` },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                "rounded-xl border-2 px-4 py-2.5 text-sm font-black transition-colors",
                tab === item.id
                  ? "border-play-blue bg-play-blue text-white"
                  : "border-play-line bg-white text-play-ink hover:bg-play-polar",
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* TAB 1: PANTAU LIVE */}
        {tab === "live" ? (
          <section className="flex flex-col gap-3">
            {data.liveSessions.length === 0 ? (
              <div className="rounded-2xl border-2 border-play-line bg-white p-10 text-center">
                <p className="text-lg font-black">Belum ada siswa yang sedang mengerjakan ujian saat ini.</p>
                <p className="mt-1 text-sm font-bold text-play-ink-muted">
                  Halaman ini otomatis memperbarui tiap 5 detik begitu ada siswa memulai modul.
                </p>
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {data.liveSessions.map((session) => (
                  <article
                    key={session.sessionId}
                    className={cn(
                      "flex flex-col gap-3 rounded-2xl border-2 bg-white p-4",
                      session.splitScreenDetected || session.violationCount >= 2
                        ? "border-play-red bg-play-red-soft/25"
                        : session.violationCount > 0
                          ? "border-play-gold bg-play-gold-soft/20"
                          : "border-play-line",
                    )}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-lg font-black">{session.studentName}</p>
                        <p className="text-xs font-bold text-play-ink-muted">
                          @{session.username} · {session.className} · {session.subjectName}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "rounded-full px-2.5 py-1 text-xs font-black",
                          session.online
                            ? "bg-play-green-soft text-play-green-ink"
                            : "bg-play-polar text-play-ink-muted",
                        )}
                      >
                        {session.online ? "● Online" : "○ Terjeda/Offline"}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs font-black">
                      <span className="rounded-lg bg-play-blue-soft px-2.5 py-1 text-play-blue-ink">
                        Soal #{session.lastOrderNumber} · Terjawab {session.answeredCount}/{session.totalQuestions}
                      </span>
                      <span className="rounded-lg bg-play-polar px-2.5 py-1 text-play-ink">
                        Sisa {formatClock(session.remainingSeconds)}
                      </span>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 rounded-lg px-2.5 py-1",
                          session.violationCount > 0
                            ? "bg-play-red text-white"
                            : "bg-play-green-soft text-play-green-ink",
                        )}
                      >
                        <ShieldAlert aria-hidden="true" className="size-3.5" />
                        Peringatan {session.violationCount}/3
                      </span>
                      {session.splitScreenDetected ? (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-red-700 px-2.5 py-1 text-white">
                          <SplitSquareHorizontal aria-hidden="true" className="size-3.5" />
                          LAYAR BELAH / CURANG
                        </span>
                      ) : null}
                    </div>

                    {session.deviceInfo ? (
                      <p className="text-xs font-bold text-play-ink-muted">Perangkat: {session.deviceInfo}</p>
                    ) : null}

                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => void forceSubmit(session.sessionId, session.studentName)}
                        className="inline-flex items-center gap-1.5 rounded-xl border-2 border-play-red bg-play-red-soft px-3 py-2 text-xs font-black text-play-red-ink hover:bg-play-red hover:text-white"
                      >
                        <StopCircle aria-hidden="true" className="size-4" />
                        Paksa Kumpulkan
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        ) : null}

        {/* TAB 2: REKAP NILAI & KOREKSI ESAI */}
        {tab === "results" ? (
          <section className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-play-line bg-white p-4">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter Mata Pelajaran"
                  value={subjectFilter}
                  onChange={(e) => setSubjectFilter(e.target.value)}
                  className="rounded-xl border-2 border-play-line bg-play-polar px-3 py-2 text-sm font-bold"
                >
                  <option value="semua">Semua Mata Pelajaran</option>
                  {uniqueSubjects.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <select
                  aria-label="Filter Kelas"
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                  className="rounded-xl border-2 border-play-line bg-play-polar px-3 py-2 text-sm font-bold"
                >
                  <option value="semua">Semua Kelas</option>
                  {uniqueClasses.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <a
                href="/api/admin/results/export"
                className="inline-flex items-center gap-1.5 rounded-xl border-2 border-play-green bg-play-green px-4 py-2 text-sm font-black text-white"
              >
                <Download aria-hidden="true" className="size-4" />
                Unduh Rekap CSV
              </a>
            </div>

            <div className="overflow-x-auto rounded-2xl border-2 border-play-line bg-white">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead className="border-b-2 border-play-line bg-play-polar text-xs font-black text-play-ink-muted uppercase">
                  <tr>
                    <th className="px-4 py-3">Siswa</th>
                    <th className="px-4 py-3">Modul Mapel</th>
                    <th className="px-4 py-3">Nilai</th>
                    <th className="px-4 py-3">Benar/Salah</th>
                    <th className="px-4 py-3">Status Anti-Curang</th>
                    <th className="px-4 py-3">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-play-line font-bold">
                  {filteredResults.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-play-ink-muted">
                        Belum ada data hasil ujian.
                      </td>
                    </tr>
                  ) : (
                    filteredResults.map((row) => (
                      <tr key={row.sessionId} className="hover:bg-play-polar/40">
                        <td className="px-4 py-3">
                          <p className="font-black">{row.studentName}</p>
                          <p className="text-xs text-play-ink-muted">
                            @{row.username} · {row.className}
                          </p>
                        </td>
                        <td className="px-4 py-3">{row.subjectName}</td>
                        <td className="px-4 py-3">
                          <span
                            className={cn(
                              "rounded-full px-3 py-1 text-base font-black",
                              row.score >= 70
                                ? "bg-play-green-soft text-play-green-ink"
                                : "bg-play-red-soft text-play-red-ink",
                            )}
                          >
                            {row.score}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          ✓ {row.correctCount} · ✗ {row.wrongCount} · ○ {row.unansweredCount}
                        </td>
                        <td className="px-4 py-3 text-xs">
                          <div className="flex flex-wrap gap-1">
                            <span
                              className={cn(
                                "rounded-md px-2 py-0.5 font-black",
                                row.violationCount > 0 || row.submitReason === "cheat_limit"
                                  ? "bg-play-red-soft text-play-red-ink"
                                  : "bg-play-green-soft text-play-green-ink",
                              )}
                            >
                              {SUBMIT_REASON_LABEL[row.submitReason ?? "manual"]} ({row.violationCount}x)
                            </span>
                            {row.splitScreenDetected ? (
                              <span className="rounded-md bg-red-700 px-2 py-0.5 font-black text-white">
                                Split-Screen
                              </span>
                            ) : null}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => void openInspect(row.sessionId)}
                            disabled={inspectLoading}
                            className="inline-flex items-center gap-1 rounded-xl border-2 border-play-blue bg-play-blue-soft px-3 py-1.5 text-xs font-black text-play-blue-ink hover:bg-play-blue hover:text-white"
                          >
                            <Eye aria-hidden="true" className="size-3.5" />
                            Detail & Koreksi Esai
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        {/* TAB 3: LOG KECURANGAN */}
        {tab === "logs" ? (
          <section className="overflow-x-auto rounded-2xl border-2 border-play-line bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead className="border-b-2 border-play-line bg-play-polar text-xs font-black text-play-ink-muted uppercase">
                <tr>
                  <th className="px-4 py-3">Waktu</th>
                  <th className="px-4 py-3">Siswa</th>
                  <th className="px-4 py-3">Mapel</th>
                  <th className="px-4 py-3">Jenis Kejadian</th>
                  <th className="px-4 py-3">Peringatan</th>
                  <th className="px-4 py-3">Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-play-line font-bold">
                {data.proctorLogs.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-play-ink-muted">
                      Belum ada pelanggaran tercatat. Semua ujian berjalan jujur!
                    </td>
                  </tr>
                ) : (
                  data.proctorLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-play-red-soft/20">
                      <td className="px-4 py-3 text-xs whitespace-nowrap">
                        {new Date(log.createdAt).toLocaleString("id-ID")}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-black">{log.studentName}</p>
                        <p className="text-xs text-play-ink-muted">@{log.username} · {log.className}</p>
                      </td>
                      <td className="px-4 py-3">{log.subjectName}</td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-black",
                            log.eventType === "split_screen"
                              ? "bg-red-700 text-white"
                              : "bg-play-red-soft text-play-red-ink",
                          )}
                        >
                          <AlertTriangle aria-hidden="true" className="size-3.5" />
                          {EVENT_LABEL[log.eventType] ?? log.eventType}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-black text-play-red-ink">#{log.warningNumber}</td>
                      <td className="px-4 py-3 text-xs text-play-ink-muted">{log.detail || "-"}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </section>
        ) : null}

        {/* TAB 4: DATA SISWA */}
        {tab === "students" ? (
          <section className="overflow-x-auto rounded-2xl border-2 border-play-line bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead className="border-b-2 border-play-line bg-play-polar text-xs font-black text-play-ink-muted uppercase">
                <tr>
                  <th className="px-4 py-3">Nama & Username</th>
                  <th className="px-4 py-3">Kelas</th>
                  <th className="px-4 py-3">Tryout Selesai</th>
                  <th className="px-4 py-3">Rata-Rata</th>
                  <th className="px-4 py-3">Total Pelanggaran</th>
                  <th className="px-4 py-3">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-play-line font-bold">
                {data.students.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-play-ink-muted">
                      Belum ada siswa yang mendaftar.
                    </td>
                  </tr>
                ) : (
                  data.students.map((student) => (
                    <tr key={student.id}>
                      <td className="px-4 py-3">
                        <p className="inline-flex items-center gap-1.5 font-black">
                          <Users aria-hidden="true" className="size-4 text-play-blue-ink" />
                          {student.name}
                        </p>
                        <p className="text-xs text-play-ink-muted">@{student.username}</p>
                      </td>
                      <td className="px-4 py-3">{student.className}</td>
                      <td className="px-4 py-3">{student.completedCount}</td>
                      <td className="px-4 py-3 font-black">{student.averageScore}</td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-xs font-black",
                            student.totalViolations > 0
                              ? "bg-play-red-soft text-play-red-ink"
                              : "bg-play-green-soft text-play-green-ink",
                          )}
                        >
                          {student.totalViolations}x
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => {
                            setResetTarget(student);
                            setNewPassword("");
                          }}
                          className="inline-flex items-center gap-1 rounded-xl border-2 border-play-line bg-white px-3 py-1.5 text-xs font-black text-play-ink hover:bg-play-polar"
                        >
                          <KeyRound aria-hidden="true" className="size-3.5" />
                          Reset Password
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </section>
        ) : null}
      </main>

      {/* Dialog Detail & Koreksi Esai */}
      <Dialog open={Boolean(inspectSession)} onOpenChange={(open) => !open && setInspectSession(null)}>
        <DialogContent className="max-h-[85dvh] overflow-y-auto rounded-3xl border-2 border-play-line bg-white p-6 sm:max-w-3xl">
          <DialogTitle className="text-xl font-black">
            Koreksi & Analisis Jawaban — {inspectSession?.studentName}
          </DialogTitle>
          <DialogDescription className="text-sm font-bold text-play-ink-muted">
            @{inspectSession?.username} · {inspectSession?.className} · {inspectSession?.subjectName} ·{" "}
            <strong className="text-play-blue-ink">Skor Saat Ini: {inspectSession?.score}</strong>
          </DialogDescription>

          <div className="mt-2 flex flex-col gap-3">
            {inspectSession?.items
              .filter((item) => item.questionType !== "pg")
              .map((item) => (
                <div key={item.questionId} className="rounded-2xl border-2 border-play-line p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-black text-play-blue-ink uppercase">
                      No. {item.orderNumber} · {item.questionType.toUpperCase()} (Maks {item.maxPoints} poin)
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-black",
                        item.isCorrect
                          ? "bg-play-green-soft text-play-green-ink"
                          : "bg-play-red-soft text-play-red-ink",
                      )}
                    >
                      {item.reviewedByAdmin ? (
                        <CheckCircle2 aria-hidden="true" className="size-3.5" />
                      ) : null}
                      Kesesuaian Cerdas: {item.similarityPercent ?? 0}% · Poin {item.earnedPoints}/{item.maxPoints}
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-extrabold text-play-ink">{item.questionText}</p>
                  <div className="mt-2 rounded-xl bg-play-polar p-3 text-sm font-bold">
                    <p className="text-xs font-black text-play-ink-muted uppercase">Jawaban Siswa:</p>
                    <p className="mt-0.5 whitespace-pre-line">{item.textAnswer || "(Kosong)"}</p>
                  </div>
                  <div className="mt-2 rounded-xl bg-play-green-soft/40 p-3 text-xs font-bold">
                    <p className="font-black text-play-green-ink uppercase">Kunci Jawaban Asli:</p>
                    <p className="mt-0.5">{item.modelAnswer}</p>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black text-play-ink-muted">Koreksi Poin Guru:</span>
                    {Array.from({ length: item.maxPoints + 1 }, (_, pt) => (
                      <button
                        key={pt}
                        type="button"
                        onClick={() => void updateAnswerPoints(inspectSession.sessionId, item.questionId, pt)}
                        className={cn(
                          "rounded-lg border-2 px-3 py-1 text-xs font-black",
                          item.earnedPoints === pt
                            ? "border-play-blue bg-play-blue text-white"
                            : "border-play-line bg-white text-play-ink hover:bg-play-polar",
                        )}
                      >
                        {pt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Dialog Reset Password Siswa */}
      <Dialog open={Boolean(resetTarget)} onOpenChange={(open) => !open && setResetTarget(null)}>
        <DialogContent className="flex flex-col gap-4 rounded-3xl border-2 border-play-line bg-white p-6 sm:max-w-md">
          <DialogTitle className="text-xl font-black">
            Reset Password @{resetTarget?.username}
          </DialogTitle>
          <DialogDescription className="text-sm font-bold text-play-ink-muted">
            Buat password baru untuk <strong>{resetTarget?.name}</strong> (minimal 6 karakter).
          </DialogDescription>
          <input
            type="text"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Password baru (min. 6 karakter)"
            className="h-12 w-full rounded-xl border-2 border-play-line bg-play-polar px-4 font-bold"
          />
          <div className="flex gap-2">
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
