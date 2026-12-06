"use client";

import React from "react";
import Link from "next/link";
import { Award, CheckCircle2, Clock } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Card } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";
import { formatDateId } from "@/lib/utils";

export default function ProgressPage() {
  const { courses, metrics, quizAttempts, simulationResults } = useLabData();

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Badge variant="mint">Rekam Jejak Akademik</Badge>
          <h1 className="mt-1 text-2xl font-bold text-brand-primary flex items-center gap-2">
            <Award className="h-6 w-6" />
            My Progress & Capaian Belajar
          </h1>
          <p className="text-sm text-brand-muted">
            Ringkasan menyeluruh ketercapaian praktikum, riwayat kuis, dan lencana pencapaian pribadi Anda.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4">
            <p className="text-xs text-brand-muted">Progres Keseluruhan</p>
            <p className="text-2xl font-bold text-brand-primary">{metrics.overallProgressPercent}%</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-brand-muted">Simulasi Tersimpan</p>
            <p className="text-2xl font-bold text-brand-primary">{simulationResults.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-brand-muted">Percobaan Kuis</p>
            <p className="text-2xl font-bold text-brand-primary">{quizAttempts.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-brand-muted">Rata-Rata Skor Kuis</p>
            <p className="text-2xl font-bold text-brand-primary">
              {quizAttempts.length ? `${metrics.averageQuizScore}%` : "—"}
            </p>
          </Card>
        </div>

        <Card className="p-5 space-y-4">
          <h2 className="text-base font-bold text-brand-primary">
            Status Penyelesaian 15 Mata Kuliah
          </h2>
          <div className="space-y-3">
            {metrics.courseProgress.map((cp) => {
              const slug = courses.find((c) => c.id === cp.courseId)?.slug ?? "";
              return (
                <div
                  key={cp.courseId}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-brand-border p-3.5"
                >
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between">
                      <Link
                        href={`/courses/${slug}`}
                        className="text-sm font-semibold text-brand-primary hover:underline"
                      >
                        {cp.courseName}
                      </Link>
                      <span className="text-xs font-bold text-brand-primary">
                        {cp.progressPercent}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-brand-accent overflow-hidden">
                      <div
                        className="h-full bg-brand-primary"
                        style={{ width: `${cp.progressPercent}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex gap-2 shrink-0 text-[11px]">
                    <Badge variant={cp.completedSimulations > 0 ? "success" : "outline"}>
                      Sim: {cp.completedSimulations}/{cp.totalModules}
                    </Badge>
                    <Badge variant={cp.completedQuizzes > 0 ? "success" : "outline"}>
                      Kuis: {cp.completedQuizzes}/{cp.totalModules}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="p-5 space-y-3">
            <h2 className="text-sm font-bold text-brand-primary flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4" />
              Lencana Pencapaian (Badges)
            </h2>
            <div className="space-y-2.5">
              {metrics.badges.map((b) => (
                <div
                  key={b.code}
                  className={`rounded-xl border p-3 flex items-center justify-between gap-3 ${
                    b.earned ? "border-brand-primary bg-brand-accent/40" : "border-brand-border opacity-60"
                  }`}
                >
                  <div>
                    <p className="text-xs font-bold text-brand-primary">{b.title}</p>
                    <p className="text-[11px] text-brand-muted">{b.description}</p>
                  </div>
                  <Badge variant={b.earned ? "success" : "outline"}>
                    {b.earned ? "Tercapai" : "Belum"}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5 space-y-3">
            <h2 className="text-sm font-bold text-brand-primary flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Riwayat Skor Kuis
            </h2>
            {quizAttempts.length === 0 ? (
              <p className="text-xs text-brand-muted py-6 text-center">
                Belum ada riwayat kuis.
              </p>
            ) : (
              <div className="space-y-2">
                {quizAttempts.map((q) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-brand-border p-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-bold text-brand-primary">{q.moduleTitle}</p>
                      <p className="text-[11px] text-brand-muted">
                        {q.courseName} • {formatDateId(q.completedAt)}
                      </p>
                    </div>
                    <Badge variant={q.percentage >= 75 ? "success" : "warning"}>
                      {q.percentage}% ({q.score}/{q.maxScore})
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
