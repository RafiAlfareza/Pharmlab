"use client";

import React, { useState } from "react";
import { ClipboardCheck, Plus, ShieldAlert, UserCheck } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, Input, Select } from "@/components/ui/Primitives";
import { useAuth } from "@/context/AuthContext";
import { useLabData } from "@/context/LabDataContext";

export default function LecturerPage() {
  const { user, allUsers } = useAuth();
  const {
    courses,
    assignments,
    addAssignment,
    getAllStudentsReportsForStaff,
    getAllStudentsStatsForStaff,
    reviewStudentReport,
  } = useLabData();

  const [asgCourseId, setAsgCourseId] = useState(courses[0]?.id ?? "");
  const [asgTitle, setAsgTitle] = useState("");
  const [asgInstructions, setAsgInstructions] = useState("");
  const [asgDueDate, setAsgDueDate] = useState("2026-12-28");
  const [feedbackMap, setFeedbackMap] = useState<Record<string, string>>({});
  const [refreshTick, setRefreshTick] = useState(0);

  if (user?.role !== "lecturer" && user?.role !== "admin") {
    return (
      <AppShell>
        <Card className="p-8 text-center space-y-3 max-w-lg mx-auto mt-10">
          <ShieldAlert className="h-10 w-10 text-brand-error mx-auto" />
          <h1 className="text-lg font-bold text-brand-primary">
            Akses Khusus Dosen / Pengajar
          </h1>
          <p className="text-xs text-brand-muted">
            Halaman ini hanya tersedia untuk peran Dosen atau Administrator.
          </p>
        </Card>
      </AppShell>
    );
  }

  const studentStats = getAllStudentsStatsForStaff();
  const studentReports = getAllStudentsReportsForStaff();
  void refreshTick;

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find((c) => c.id === asgCourseId);
    if (!course || !asgTitle.trim()) return;
    addAssignment({
      lecturerName: user.fullName,
      courseId: course.id,
      courseName: course.name,
      title: asgTitle.trim(),
      instructions: asgInstructions.trim(),
      dueDate: asgDueDate,
    });
    setAsgTitle("");
    setAsgInstructions("");
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Badge variant="mint">Portal Dosen Pembimbing</Badge>
          <h1 className="mt-1 text-2xl font-bold text-brand-primary flex items-center gap-2">
            <UserCheck className="h-6 w-6" />
            Pemantauan Progres & Tinjauan Laporan Mahasiswa
          </h1>
          <p className="text-sm text-brand-muted">
            Pantau capaian simulasi & kuis mahasiswa, berikan umpan balik laporan praktikum, dan buat penugasan praktikum.
          </p>
        </div>

        {/* Student Progress Table */}
        <Card className="p-5 space-y-3">
          <h2 className="text-sm font-bold text-brand-primary">
            Ringkasan Progres Mahasiswa
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-brand-border text-left text-brand-muted">
                  <th className="py-2 pr-3">Nama Mahasiswa</th>
                  <th className="py-2 pr-3">NIM</th>
                  <th className="py-2 pr-3">Simulasi</th>
                  <th className="py-2 pr-3">Kuis</th>
                  <th className="py-2 pr-3">Rata-Rata Kuis</th>
                  <th className="py-2">Laporan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border/70">
                {allUsers
                  .filter((u) => u.role === "student")
                  .map((stu) => {
                    const st = studentStats.find((s) => s.userId === stu.id);
                    return (
                      <tr key={stu.id}>
                        <td className="py-2.5 pr-3 font-semibold text-brand-primary">
                          {stu.fullName}
                        </td>
                        <td className="py-2.5 pr-3 font-mono">{stu.nimOrNidn}</td>
                        <td className="py-2.5 pr-3">{st?.sims ?? 0}</td>
                        <td className="py-2.5 pr-3">{st?.quizzes ?? 0}</td>
                        <td className="py-2.5 pr-3">
                          {st?.quizzes ? `${st.avgScore}%` : "—"}
                        </td>
                        <td className="py-2.5">{st?.reports ?? 0}</td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </Card>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Create Assignment */}
          <Card className="lg:col-span-5 p-5 space-y-3 h-fit">
            <h2 className="text-sm font-bold text-brand-primary">
              Buat Tugas Praktikum Baru
            </h2>
            <form onSubmit={handleCreateAssignment} className="space-y-3">
              <Select
                label="Mata Kuliah"
                value={asgCourseId}
                onChange={(e) => setAsgCourseId(e.target.value)}
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
              <Input
                label="Judul Penugasan"
                value={asgTitle}
                onChange={(e) => setAsgTitle(e.target.value)}
                required
              />
              <Input
                label="Instruksi Tugas"
                value={asgInstructions}
                onChange={(e) => setAsgInstructions(e.target.value)}
                required
              />
              <Input
                label="Batas Pengumpulan"
                type="date"
                value={asgDueDate}
                onChange={(e) => setAsgDueDate(e.target.value)}
              />
              <Button type="submit" size="sm" className="w-full">
                <Plus className="h-3.5 w-3.5" /> Publikasikan Tugas ({assignments.length})
              </Button>
            </form>
          </Card>

          {/* Review Student Reports */}
          <Card className="lg:col-span-7 p-5 space-y-3">
            <h2 className="text-sm font-bold text-brand-primary flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4" />
              Laporan Praktikum Mahasiswa ({studentReports.length})
            </h2>
            {studentReports.length === 0 ? (
              <p className="text-xs text-brand-muted py-6 text-center">
                Belum ada laporan praktikum yang dikirim mahasiswa.
              </p>
            ) : (
              <div className="space-y-3">
                {studentReports.map(({ studentId, studentName, report }) => (
                  <div
                    key={report.id}
                    className="rounded-xl border border-brand-border p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-brand-primary">{report.title}</p>
                        <p className="text-[11px] text-brand-muted">
                          Oleh {studentName} • {report.courseName}
                        </p>
                      </div>
                      <Badge variant={report.status === "reviewed" ? "success" : "warning"}>
                        {report.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-brand-text">{report.resultsText || report.conclusion}</p>
                    <div className="flex gap-2">
                      <input
                        placeholder="Tulis umpan balik dosen..."
                        value={feedbackMap[report.id] ?? report.lecturerFeedback ?? ""}
                        onChange={(e) =>
                          setFeedbackMap((m) => ({ ...m, [report.id]: e.target.value }))
                        }
                        className="flex-1 rounded-xl border border-brand-border px-3 py-1.5 text-xs"
                      />
                      <Button
                        size="sm"
                        onClick={() => {
                          reviewStudentReport(
                            studentId,
                            report.id,
                            feedbackMap[report.id] || "Laporan baik, perhitungan dan interpretasi tepat."
                          );
                          setRefreshTick((t) => t + 1);
                        }}
                      >
                        Kirim Feedback
                      </Button>
                    </div>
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
