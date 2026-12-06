"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  FlaskConical,
  NotebookPen,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card } from "@/components/ui/Primitives";
import { useAuth } from "@/context/AuthContext";
import { useLabData } from "@/context/LabDataContext";
import { formatDateId } from "@/lib/utils";

export default function DashboardPage() {
  const { user } = useAuth();
  const {
    courses,
    simulationResults,
    quizAttempts,
    reports,
    assignments,
    metrics,
  } = useLabData();

  // Build real progress chart data solely from user's saved quiz & simulation records
  const chartData = useMemo(() => {
    const events: { date: string; score: number; aktivitas: number; label: string }[] = [];

    const combined = [
      ...simulationResults.map((s) => ({
        ts: new Date(s.completedAt).getTime(),
        date: new Date(s.completedAt).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
        }),
        type: "sim" as const,
        score: 0,
      })),
      ...quizAttempts.map((q) => ({
        ts: new Date(q.completedAt).getTime(),
        date: new Date(q.completedAt).toLocaleDateString("id-ID", {
          day: "2-digit",
          month: "short",
        }),
        type: "quiz" as const,
        score: q.percentage,
      })),
    ].sort((a, b) => a.ts - b.ts);

    const byDay = new Map<string, { aktivitas: number; scores: number[] }>();
    for (const ev of combined) {
      const curr = byDay.get(ev.date) ?? { aktivitas: 0, scores: [] };
      curr.aktivitas += 1;
      if (ev.type === "quiz") curr.scores.push(ev.score);
      byDay.set(ev.date, curr);
    }

    let runningTotal = 0;
    byDay.forEach((val, date) => {
      runningTotal += val.aktivitas;
      const avg =
        val.scores.length > 0
          ? Math.round(val.scores.reduce((a, b) => a + b, 0) / val.scores.length)
          : 0;
      events.push({
        date,
        aktivitas: runningTotal,
        score: avg,
        label: date,
      });
    });

    return events;
  }, [simulationResults, quizAttempts]);

  // Recent combined activities from real DB records
  const recentActivities = useMemo(() => {
    const list = [
      ...simulationResults.map((s) => ({
        id: s.id,
        type: "Simulasi",
        title: s.moduleTitle,
        subtitle: s.courseName,
        time: s.completedAt,
        href: `/courses/${courses.find((c) => c.id === s.courseId)?.slug ?? ""}`,
      })),
      ...quizAttempts.map((q) => ({
        id: q.id,
        type: `Kuis (${q.percentage}%)`,
        title: q.moduleTitle,
        subtitle: q.courseName,
        time: q.completedAt,
        href: `/courses/${courses.find((c) => c.id === q.courseId)?.slug ?? ""}`,
      })),
      ...reports.map((r) => ({
        id: r.id,
        type: "Laporan Lab",
        title: r.title,
        subtitle: r.courseName,
        time: r.updatedAt,
        href: "/canvas",
      })),
    ];
    return list
      .sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime())
      .slice(0, 6);
  }, [simulationResults, quizAttempts, reports, courses]);

  // Recommended modules based on user's semester and incomplete status
  const recommendedModules = useMemo(() => {
    const doneIds = new Set(simulationResults.map((s) => s.moduleId));
    const sem = user?.currentSemester ?? 1;
    return courses
      .filter((c) => c.isPublished)
      .sort(
        (a, b) =>
          Math.abs(a.semesterRecommended - sem) -
          Math.abs(b.semesterRecommended - sem)
      )
      .flatMap((c) =>
        c.modules
          .filter((m) => m.isPublished && !doneIds.has(m.id))
          .map((m) => ({ course: c, mod: m }))
      )
      .slice(0, 4);
  }, [courses, simulationResults, user]);

  const continueTarget = recommendedModules[0];

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Hero Welcome Banner */}
        <Card className="p-6 bg-gradient-to-br from-brand-primary to-[#1E4F45] text-white border-none">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/15 px-3 py-0.5 text-xs font-medium text-brand-accent">
                  Semester {user?.currentSemester ?? 1} • {user?.studyProgram}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-0.5 text-xs text-white/90">
                  {user?.university}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Selamat datang kembali, {user?.fullName}
              </h1>
              <p className="text-sm text-brand-accent/90 max-w-2xl">
                Pantau progres praktikum farmasi Anda, lanjutkan simulasi laboratorium virtual, dan simpan seluruh catatan serta laporan ilmiah ke Personal Lab Canvas.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link href="/lab">
                <Button variant="secondary" size="lg">
                  <FlaskConical className="h-4 w-4" />
                  Buka Laboratorium
                </Button>
              </Link>
              <Link href="/canvas">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  <NotebookPen className="h-4 w-4" />
                  Personal Canvas
                </Button>
              </Link>
            </div>
          </div>
        </Card>

        {/* 4 Real Metric KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4 space-y-1.5">
            <div className="flex items-center justify-between text-brand-muted">
              <span className="text-xs font-medium">Praktikum Selesai</span>
              <CheckCircle2 className="h-4 w-4 text-brand-primary" />
            </div>
            <p className="text-2xl font-bold text-brand-primary">
              {metrics.completedPracticals}
            </p>
            <p className="text-[11px] text-brand-muted">
              Modul unik terselesaikan
            </p>
          </Card>

          <Card className="p-4 space-y-1.5">
            <div className="flex items-center justify-between text-brand-muted">
              <span className="text-xs font-medium">Total Simulasi</span>
              <FlaskConical className="h-4 w-4 text-brand-primary" />
            </div>
            <p className="text-2xl font-bold text-brand-primary">
              {metrics.completedSimulations}
            </p>
            <p className="text-[11px] text-brand-muted">
              Sesi eksperimen tersimpan
            </p>
          </Card>

          <Card className="p-4 space-y-1.5">
            <div className="flex items-center justify-between text-brand-muted">
              <span className="text-xs font-medium">Rata-Rata Skor Kuis</span>
              <Award className="h-4 w-4 text-brand-primary" />
            </div>
            <p className="text-2xl font-bold text-brand-primary">
              {quizAttempts.length > 0 ? `${metrics.averageQuizScore}%` : "—"}
            </p>
            <p className="text-[11px] text-brand-muted">
              Dari {quizAttempts.length} percobaan kuis
            </p>
          </Card>

          <Card className="p-4 space-y-1.5">
            <div className="flex items-center justify-between text-brand-muted">
              <span className="text-xs font-medium">Progres Belajar</span>
              <TrendingUp className="h-4 w-4 text-brand-primary" />
            </div>
            <p className="text-2xl font-bold text-brand-primary">
              {metrics.overallProgressPercent}%
            </p>
            <div className="h-1.5 w-full rounded-full bg-brand-accent overflow-hidden">
              <div
                className="h-full bg-brand-primary transition-all"
                style={{ width: `${metrics.overallProgressPercent}%` }}
              />
            </div>
          </Card>
        </div>

        {/* Chart + Continue Learning & Upcoming */}
        <div className="grid lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-7 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-brand-primary">
                  Grafik Progres Belajar Mahasiswa
                </h2>
                <p className="text-xs text-brand-muted">
                  Dihitung otomatis dari riwayat simulasi & skor kuis yang tersimpan di akun Anda.
                </p>
              </div>
              <Badge variant="mint">Real-Time DB</Badge>
            </div>

            {chartData.length === 0 ? (
              <div className="h-60 rounded-xl border border-dashed border-brand-border bg-brand-bg/50 flex flex-col items-center justify-center p-6 text-center space-y-2">
                <TrendingUp className="h-7 w-7 text-brand-secondary" />
                <p className="text-sm font-semibold text-brand-primary">
                  Belum Ada Data Aktivitas Tersimpan
                </p>
                <p className="text-xs text-brand-muted max-w-sm">
                  Selesaikan minimal satu simulasi laboratorium atau kuis praktikum untuk mulai merekam grafik progres belajar Anda.
                </p>
                <Link href="/lab">
                  <Button size="sm" variant="secondary" className="mt-1">
                    Mulai Simulasi Pertama
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="h-60 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="progGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#153D35" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="#153D35" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#5C6D67" }} />
                    <YAxis tick={{ fontSize: 11, fill: "#5C6D67" }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: 12,
                        borderColor: "#E1E8E4",
                        fontSize: 12,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="aktivitas"
                      name="Aktivitas Kumulatif"
                      stroke="#153D35"
                      strokeWidth={2}
                      fill="url(#progGrad)"
                    />
                    <Area
                      type="monotone"
                      dataKey="score"
                      name="Skor Kuis (%)"
                      stroke="#5C9476"
                      strokeWidth={2}
                      fillOpacity={0}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </Card>

          <div className="lg:col-span-5 space-y-4">
            {/* Continue Learning */}
            <Card className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                  <Sparkles className="h-4 w-4" />
                  Lanjutkan Belajar
                </h2>
                <Badge variant="outline">Rekomendasi Semester {user?.currentSemester}</Badge>
              </div>
              {continueTarget ? (
                <div className="rounded-xl border border-brand-border bg-brand-bg/60 p-4 space-y-2.5">
                  <p className="text-xs font-medium text-brand-muted">
                    {continueTarget.course.name}
                  </p>
                  <p className="text-sm font-bold text-brand-primary">
                    {continueTarget.mod.title}
                  </p>
                  <p className="text-xs text-brand-muted line-clamp-2">
                    {continueTarget.mod.description}
                  </p>
                  <Link href={`/courses/${continueTarget.course.slug}`} className="block pt-1">
                    <Button size="sm" className="w-full">
                      Masuk Ruang Praktikum
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              ) : (
                <p className="text-xs text-brand-muted">
                  Luar biasa! Anda telah menyelesaikan simulasi di seluruh modul yang tersedia.
                </p>
              )}
            </Card>

            {/* Upcoming Practical Activities / Assignments */}
            <Card className="p-5 space-y-3">
              <h2 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <CalendarClock className="h-4 w-4" />
                Agenda & Tugas Praktikum Mendatang
              </h2>
              <div className="space-y-2.5">
                {assignments.slice(0, 3).map((asg) => (
                  <div
                    key={asg.id}
                    className="rounded-xl border border-brand-border p-3 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-brand-primary">
                        {asg.courseName}
                      </span>
                      <Badge variant="warning" className="text-[10px]">
                        Tenggat: {asg.dueDate}
                      </Badge>
                    </div>
                    <p className="text-xs font-medium text-brand-text">{asg.title}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* 15 Subjects Course Progress Grid */}
        <Card className="p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-brand-primary flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Progres 15 Mata Kuliah Praktikum
              </h2>
              <p className="text-xs text-brand-muted">
                Klik mata kuliah manapun untuk membuka simulasi, kuis, dan materi praktikumnya.
              </p>
            </div>
            <Link href="/courses">
              <Button size="sm" variant="outline">
                Lihat Direktori Lengkap
              </Button>
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {courses.map((course) => {
              const prog = metrics.courseProgress.find((p) => p.courseId === course.id);
              const pct = prog?.progressPercent ?? 0;
              return (
                <Link key={course.id} href={`/courses/${course.slug}`}>
                  <div className="rounded-xl border border-brand-border p-3.5 hover:border-brand-primary/50 hover:bg-brand-bg/50 transition-all space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-brand-primary truncate">
                        {course.name}
                      </span>
                      <span className="text-xs font-semibold text-brand-primary shrink-0">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-brand-accent overflow-hidden">
                      <div
                        className="h-full bg-brand-primary transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-brand-muted">
                      <span>
                        Simulasi: {prog?.completedSimulations ?? 0}/{prog?.totalModules ?? 0}
                      </span>
                      <span>
                        Kuis: {prog?.completedQuizzes ?? 0}/{prog?.totalModules ?? 0}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>

        {/* Bottom Row: Recent Activities, Recommended Modules, Recently Saved Reports */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Activities */}
          <Card className="p-5 space-y-3">
            <h2 className="text-sm font-bold text-brand-primary flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Aktivitas Terbaru
            </h2>
            {recentActivities.length === 0 ? (
              <p className="text-xs text-brand-muted py-6 text-center">
                Belum ada riwayat aktivitas. Eksperimen dan kuis Anda akan tercatat otomatis di sini.
              </p>
            ) : (
              <div className="space-y-2.5">
                {recentActivities.map((act) => (
                  <Link
                    key={act.id}
                    href={act.href}
                    className="block rounded-xl border border-brand-border p-3 hover:bg-brand-bg/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="mint" className="text-[10px]">
                        {act.type}
                      </Badge>
                      <span className="text-[10px] text-brand-muted">
                        {formatDateId(act.time)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-brand-primary truncate">
                      {act.title}
                    </p>
                    <p className="text-[11px] text-brand-muted truncate">{act.subtitle}</p>
                  </Link>
                ))}
              </div>
            )}
          </Card>

          {/* Recommended Modules */}
          <Card className="p-5 space-y-3">
            <h2 className="text-sm font-bold text-brand-primary flex items-center gap-2">
              <FlaskConical className="h-4 w-4" />
              Modul Direkomendasikan
            </h2>
            <div className="space-y-2.5">
              {recommendedModules.map(({ course, mod }) => (
                <Link
                  key={mod.id}
                  href={`/courses/${course.slug}`}
                  className="block rounded-xl border border-brand-border p-3 hover:border-brand-secondary"
                >
                  <div className="flex items-center justify-between text-[11px] text-brand-muted">
                    <span>{course.shortName}</span>
                    <span>~{mod.estimatedMinutes} mnt</span>
                  </div>
                  <p className="text-xs font-semibold text-brand-primary mt-0.5">
                    {mod.title}
                  </p>
                </Link>
              ))}
            </div>
          </Card>

          {/* Recently Saved Lab Reports */}
          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <ClipboardList className="h-4 w-4" />
                Laporan Praktikum Tersimpan
              </h2>
              <Link href="/canvas" className="text-xs font-medium text-brand-primary hover:underline">
                Kelola
              </Link>
            </div>
            {reports.length === 0 ? (
              <div className="py-6 text-center space-y-2">
                <p className="text-xs text-brand-muted">
                  Belum ada laporan praktikum tersimpan.
                </p>
                <Link href="/canvas">
                  <Button size="sm" variant="outline">
                    Buat Laporan di Canvas
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-2.5">
                {reports.slice(0, 4).map((rep) => (
                  <Link
                    key={rep.id}
                    href="/canvas"
                    className="block rounded-xl border border-brand-border p-3 hover:bg-brand-bg/60"
                  >
                    <div className="flex items-center justify-between">
                      <Badge
                        variant={
                          rep.status === "reviewed"
                            ? "success"
                            : rep.status === "submitted"
                            ? "warning"
                            : "outline"
                        }
                        className="text-[10px]"
                      >
                        {rep.status}
                      </Badge>
                      <span className="text-[10px] text-brand-muted">
                        {formatDateId(rep.updatedAt)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-brand-primary truncate">
                      {rep.title}
                    </p>
                    <p className="text-[11px] text-brand-muted truncate">{rep.courseName}</p>
                  </Link>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
