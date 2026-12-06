"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  Bookmark,
  Calculator,
  ClipboardList,
  Download,
  FlaskConical,
  NotebookPen,
  Plus,
  Trash2,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, Input, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useAuth } from "@/context/AuthContext";
import { useLabData } from "@/context/LabDataContext";
import { exportPracticalReportPDF } from "@/lib/pdfExport";
import { formatDateId } from "@/lib/utils";
import { PracticalReport } from "@/lib/types";

type CanvasTab = "experiments" | "notes" | "calculations" | "reports" | "progress" | "bookmarks";

export default function PersonalCanvasPage() {
  const { user } = useAuth();
  const {
    courses,
    simulationResults,
    quizAttempts,
    notes,
    calculations,
    reports,
    bookmarks,
    metrics,
    saveNote,
    deleteNote,
    deleteCalculation,
    saveReport,
    deleteReport,
    toggleBookmark,
  } = useLabData();

  const [tab, setTab] = useState<CanvasTab>("experiments");

  // Note composer
  const [noteTitle, setNoteTitle] = useState("");
  const [noteHeading, setNoteHeading] = useState("");
  const [noteCourseId, setNoteCourseId] = useState(courses[0]?.id ?? "");
  const [noteContent, setNoteContent] = useState("");
  const [noteObs, setNoteObs] = useState("");
  const [noteConc, setNoteConc] = useState("");
  const [noteFormula, setNoteFormula] = useState("");
  const [noteImageUrl, setNoteImageUrl] = useState("");
  const [tableParam, setTableParam] = useState("");
  const [tableVal, setTableVal] = useState("");
  const [tableUnit, setTableUnit] = useState("");
  const [tableRows, setTableRows] = useState<{ param: string; value: string; unit: string }[]>([]);

  // Report composer
  const [repCourseId, setRepCourseId] = useState(courses[0]?.id ?? "");
  const [repTitle, setRepTitle] = useState("");
  const [repObjective, setRepObjective] = useState("");
  const [repTheory, setRepTheory] = useState("");
  const [repMaterials, setRepMaterials] = useState("");
  const [repProcedure, setRepProcedure] = useState("");
  const [repData, setRepData] = useState("");
  const [repCalc, setRepCalc] = useState("");
  const [repResults, setRepResults] = useState("");
  const [repDiscussion, setRepDiscussion] = useState("");
  const [repConclusion, setRepConclusion] = useState("");
  const [repIsSim, setRepIsSim] = useState(true);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    saveNote({
      courseId: noteCourseId,
      title: noteTitle,
      heading: noteHeading || noteTitle,
      content: noteContent,
      observations: noteObs,
      conclusions: noteConc,
      formulas: noteFormula ? noteFormula.split("\n").filter(Boolean) : [],
      tableRows,
      imageUrl: noteImageUrl || undefined,
    });
    setNoteTitle("");
    setNoteHeading("");
    setNoteContent("");
    setNoteObs("");
    setNoteConc("");
    setNoteFormula("");
    setNoteImageUrl("");
    setTableRows([]);
  };

  const handleCreateReport = (status: PracticalReport["status"]) => {
    const course = courses.find((c) => c.id === repCourseId);
    if (!repTitle.trim() || !course) return;
    saveReport({
      courseId: course.id,
      courseName: course.name,
      title: repTitle,
      objective: repObjective,
      theoreticalBackground: repTheory,
      materialsEquipment: repMaterials,
      procedureText: repProcedure,
      experimentalData: repData,
      calculationsText: repCalc,
      resultsText: repResults,
      discussion: repDiscussion,
      conclusion: repConclusion,
      isSimulatedData: repIsSim,
      status,
    });
    setRepTitle("");
    setRepObjective("");
    setRepTheory("");
    setRepMaterials("");
    setRepProcedure("");
    setRepData("");
    setRepCalc("");
    setRepResults("");
    setRepDiscussion("");
    setRepConclusion("");
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <Badge variant="mint">Ruang Kerja Pribadi Terisolasi</Badge>
            <h1 className="mt-1 text-2xl font-bold text-brand-primary flex items-center gap-2">
              <NotebookPen className="h-6 w-6" />
              My Personal Lab Canvas
            </h1>
            <p className="text-sm text-brand-muted">
              Buku catatan laboratorium privat milik <strong>{user?.fullName}</strong> ({user?.email}). Data ini hanya dapat diakses oleh akun Anda.
            </p>
          </div>
        </div>

        {/* 6 Canvas Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-brand-border pb-3">
          {[
            { id: "experiments", label: `My Experiments (${simulationResults.length})`, icon: FlaskConical },
            { id: "notes", label: `My Laboratory Notes (${notes.length})`, icon: NotebookPen },
            { id: "calculations", label: `My Calculations (${calculations.length})`, icon: Calculator },
            { id: "reports", label: `My Reports & PDF (${reports.length})`, icon: ClipboardList },
            { id: "progress", label: "My Progress", icon: Award },
            { id: "bookmarks", label: `Bookmarks (${bookmarks.length})`, icon: Bookmark },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <Button
                key={t.id}
                size="sm"
                variant={tab === t.id ? "primary" : "outline"}
                onClick={() => setTab(t.id as CanvasTab)}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </Button>
            );
          })}
        </div>

        {/* A. My Experiments */}
        {tab === "experiments" && (
          <div className="space-y-4">
            {simulationResults.length === 0 ? (
              <Card className="p-8 text-center space-y-3">
                <FlaskConical className="h-8 w-8 text-brand-secondary mx-auto" />
                <p className="text-sm font-bold text-brand-primary">
                  Belum Ada Eksperimen Tersimpan
                </p>
                <p className="text-xs text-brand-muted max-w-md mx-auto">
                  Jalankan simulasi pada salah satu dari 15 laboratorium mata kuliah lalu klik tombol &ldquo;Simpan ke Canvas&rdquo;.
                </p>
                <Link href="/lab">
                  <Button size="sm">Buka Virtual Laboratory</Button>
                </Link>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {simulationResults.map((exp) => (
                  <Card key={exp.id} className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="mint">{exp.courseName}</Badge>
                      <Badge variant="outline">Data Simulasi</Badge>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-brand-primary">{exp.moduleTitle}</h3>
                      <p className="text-[11px] text-brand-muted">{formatDateId(exp.completedAt)}</p>
                    </div>
                    <p className="text-xs text-brand-text">{exp.outcomeSummary}</p>
                    <div className="rounded-xl bg-brand-bg p-3 text-xs space-y-1">
                      <p className="font-semibold text-brand-primary">Parameter & Hasil:</p>
                      {Object.entries(exp.parameters).map(([k, v]) => (
                        <p key={k} className="text-brand-muted">
                          {k}: <strong className="text-brand-text">{String(v)}</strong>
                        </p>
                      ))}
                      {Object.entries(exp.calculationResults).map(([k, v]) => (
                        <p key={k} className="text-brand-primary font-mono">
                          {k}: <strong>{String(v)}</strong>
                        </p>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* B. My Laboratory Notes */}
        {tab === "notes" && (
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-5 p-5 space-y-3 h-fit">
              <h2 className="text-sm font-bold text-brand-primary">Buat Catatan Lab Baru</h2>
              <form onSubmit={handleAddNote} className="space-y-3">
                <Select
                  label="Mata Kuliah Terkait"
                  value={noteCourseId}
                  onChange={(e) => setNoteCourseId(e.target.value)}
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
                <Input
                  label="Judul Catatan"
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="cth. Titrasi Asam Salisilat"
                  required
                />
                <Input
                  label="Sub-Heading Bagian"
                  value={noteHeading}
                  onChange={(e) => setNoteHeading(e.target.value)}
                  placeholder="cth. Prinsip Alkalimetri & Pembakuan"
                />
                <label className="block space-y-1 text-xs">
                  <span className="font-medium">Isi Catatan</span>
                  <textarea
                    rows={3}
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    className="w-full rounded-xl border border-brand-border p-2.5 text-xs"
                    required
                  />
                </label>
                <Input
                  label="Rumus / Persamaan (pisahkan baris baru)"
                  value={noteFormula}
                  onChange={(e) => setNoteFormula(e.target.value)}
                  placeholder="cth. % Kadar = (V × N × BE / mg sampel) × 100%"
                />
                <Input
                  label="Observasi"
                  value={noteObs}
                  onChange={(e) => setNoteObs(e.target.value)}
                />
                <Input
                  label="Kesimpulan"
                  value={noteConc}
                  onChange={(e) => setNoteConc(e.target.value)}
                />
                <Input
                  label="URL Gambar Referensi (Opsional)"
                  value={noteImageUrl}
                  onChange={(e) => setNoteImageUrl(e.target.value)}
                  placeholder="https://..."
                />

                {/* Mini Table Builder */}
                <div className="rounded-xl border border-brand-border p-3 space-y-2">
                  <p className="text-xs font-semibold text-brand-primary">Tambah Baris Tabel Data</p>
                  <div className="grid grid-cols-3 gap-1.5">
                    <input
                      placeholder="Parameter"
                      value={tableParam}
                      onChange={(e) => setTableParam(e.target.value)}
                      className="rounded-lg border border-brand-border px-2 py-1 text-xs"
                    />
                    <input
                      placeholder="Nilai"
                      value={tableVal}
                      onChange={(e) => setTableVal(e.target.value)}
                      className="rounded-lg border border-brand-border px-2 py-1 text-xs"
                    />
                    <input
                      placeholder="Satuan"
                      value={tableUnit}
                      onChange={(e) => setTableUnit(e.target.value)}
                      className="rounded-lg border border-brand-border px-2 py-1 text-xs"
                    />
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      if (!tableParam) return;
                      setTableRows((r) => [
                        ...r,
                        { param: tableParam, value: tableVal, unit: tableUnit },
                      ]);
                      setTableParam("");
                      setTableVal("");
                      setTableUnit("");
                    }}
                  >
                    <Plus className="h-3 w-3" /> Sisipkan ke Tabel ({tableRows.length})
                  </Button>
                </div>

                <Button type="submit" className="w-full">
                  Simpan Catatan Lab
                </Button>
              </form>
            </Card>

            <div className="lg:col-span-7 space-y-4">
              {notes.length === 0 ? (
                <Card className="p-8 text-center text-xs text-brand-muted">
                  Belum ada catatan laboratorium. Gunakan formulir di samping untuk membuat catatan baru.
                </Card>
              ) : (
                notes.map((n) => (
                  <Card key={n.id} className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Badge variant="mint">
                          {courses.find((c) => c.id === n.courseId)?.shortName ?? "Umum"}
                        </Badge>
                        <h3 className="mt-1 text-base font-bold text-brand-primary">{n.title}</h3>
                        {n.heading && (
                          <p className="text-xs font-semibold text-brand-muted">{n.heading}</p>
                        )}
                      </div>
                      <button
                        onClick={() => deleteNote(n.id)}
                        className="text-brand-error hover:opacity-75"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-brand-text whitespace-pre-wrap">{n.content}</p>
                    {n.formulas.length > 0 && (
                      <div className="rounded-lg bg-brand-bg p-2.5 font-mono text-xs text-brand-primary">
                        {n.formulas.map((f, i) => (
                          <p key={i}>{f}</p>
                        ))}
                      </div>
                    )}
                    {n.tableRows.length > 0 && (
                      <table className="w-full text-xs border border-brand-border">
                        <thead>
                          <tr className="bg-brand-bg">
                            <th className="p-1.5 text-left">Parameter</th>
                            <th className="p-1.5 text-left">Nilai</th>
                            <th className="p-1.5 text-left">Satuan</th>
                          </tr>
                        </thead>
                        <tbody>
                          {n.tableRows.map((tr, i) => (
                            <tr key={i} className="border-t border-brand-border">
                              <td className="p-1.5">{tr.param}</td>
                              <td className="p-1.5 font-mono">{tr.value}</td>
                              <td className="p-1.5">{tr.unit}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                    {n.observations && (
                      <p className="text-xs">
                        <strong>Observasi:</strong> {n.observations}
                      </p>
                    )}
                    {n.conclusions && (
                      <p className="text-xs">
                        <strong>Kesimpulan:</strong> {n.conclusions}
                      </p>
                    )}
                    <p className="text-[10px] text-brand-muted">
                      Diperbarui: {formatDateId(n.updatedAt)}
                    </p>
                  </Card>
                ))
              )}
            </div>
          </div>
        )}

        {/* C. My Calculations */}
        {tab === "calculations" && (
          <div className="grid md:grid-cols-2 gap-4">
            {calculations.length === 0 ? (
              <Card className="p-8 text-center text-xs text-brand-muted md:col-span-2">
                Belum ada perhitungan tersimpan. Gunakan{" "}
                <Link href="/calculator" className="text-brand-primary font-semibold underline">
                  Pharmaceutical Calculator Center
                </Link>{" "}
                dan klik &ldquo;Simpan ke Personal Canvas&rdquo;.
              </Card>
            ) : (
              calculations.map((calc) => (
                <Card key={calc.id} className="p-5 space-y-2.5">
                  <div className="flex items-start justify-between">
                    <div>
                      <Badge variant="mint">{calc.calculatorType}</Badge>
                      <h3 className="mt-1 text-sm font-bold text-brand-primary">{calc.title}</h3>
                    </div>
                    <button
                      onClick={() => deleteCalculation(calc.id)}
                      className="text-brand-error hover:opacity-75"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-lg font-bold font-mono text-brand-primary">
                    {calc.resultValue} <span className="text-xs font-normal">{calc.resultUnit}</span>
                  </p>
                  <div className="rounded-lg bg-brand-bg p-2.5 font-mono text-[11px] space-y-1">
                    <p className="font-semibold">{calc.formulaUsed}</p>
                    {calc.steps.map((s, i) => (
                      <p key={i}>{s}</p>
                    ))}
                  </div>
                  <p className="text-[11px] text-brand-muted">{calc.referenceNote}</p>
                </Card>
              ))
            )}
          </div>
        )}

        {/* D. My Reports & PDF Export */}
        {tab === "reports" && (
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-6 p-5 space-y-3">
              <h2 className="text-sm font-bold text-brand-primary">
                Susun Laporan Praktikum Resmi (12 Bagian)
              </h2>
              <ScientificNotice variant="info">
                Laporan secara eksplisit memisahkan <strong>Data Simulasi Virtual</strong> dari data praktikum laboratorium basah aktual saat diekspor ke PDF.
              </ScientificNotice>

              <Select
                label="Mata Kuliah"
                value={repCourseId}
                onChange={(e) => setRepCourseId(e.target.value)}
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
              <Input
                label="Judul Laporan Praktikum"
                value={repTitle}
                onChange={(e) => setRepTitle(e.target.value)}
                placeholder="cth. Penetapan Kadar Asam Salisilat secara Alkalimetri"
              />
              <div className="grid sm:grid-cols-2 gap-3">
                <Input label="Tujuan" value={repObjective} onChange={(e) => setRepObjective(e.target.value)} />
                <Input label="Alat & Bahan" value={repMaterials} onChange={(e) => setRepMaterials(e.target.value)} />
              </div>
              <Input label="Landasan Teori" value={repTheory} onChange={(e) => setRepTheory(e.target.value)} />
              <Input label="Prosedur Kerja" value={repProcedure} onChange={(e) => setRepProcedure(e.target.value)} />
              <div className="grid sm:grid-cols-2 gap-3">
                <Input label="Data Eksperimen" value={repData} onChange={(e) => setRepData(e.target.value)} />
                <Input label="Perhitungan" value={repCalc} onChange={(e) => setRepCalc(e.target.value)} />
              </div>
              <Input label="Hasil" value={repResults} onChange={(e) => setRepResults(e.target.value)} />
              <Input label="Pembahasan" value={repDiscussion} onChange={(e) => setRepDiscussion(e.target.value)} />
              <Input label="Kesimpulan" value={repConclusion} onChange={(e) => setRepConclusion(e.target.value)} />

              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={repIsSim}
                  onChange={(e) => setRepIsSim(e.target.checked)}
                  className="accent-brand-primary"
                />
                Tandai sebagai Data Simulasi Virtual PHARMLAB
              </label>

              <div className="flex gap-2 pt-1">
                <Button size="sm" variant="outline" onClick={() => handleCreateReport("draft")}>
                  Simpan Draft
                </Button>
                <Button size="sm" onClick={() => handleCreateReport("submitted")}>
                  Kirim ke Dosen Pembimbing
                </Button>
              </div>
            </Card>

            <div className="lg:col-span-6 space-y-4">
              {reports.length === 0 ? (
                <Card className="p-8 text-center text-xs text-brand-muted">
                  Belum ada laporan praktikum tersimpan. Susun laporan di formulir sebelah kiri untuk mengunduh PDF.
                </Card>
              ) : (
                reports.map((rep) => (
                  <Card key={rep.id} className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap gap-1.5">
                          <Badge variant="mint">{rep.courseName}</Badge>
                          <Badge
                            variant={
                              rep.status === "reviewed"
                                ? "success"
                                : rep.status === "submitted"
                                ? "warning"
                                : "outline"
                            }
                          >
                            {rep.status}
                          </Badge>
                          <Badge variant="outline">
                            {rep.isSimulatedData ? "Data Simulasi" : "Data Aktual"}
                          </Badge>
                        </div>
                        <h3 className="mt-1.5 text-sm font-bold text-brand-primary">{rep.title}</h3>
                      </div>
                      <button
                        onClick={() => deleteReport(rep.id)}
                        className="text-brand-error hover:opacity-75"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-brand-muted line-clamp-2">{rep.conclusion || rep.resultsText}</p>
                    {rep.lecturerFeedback && (
                      <div className="rounded-xl border border-brand-success/30 bg-brand-success-bg p-3 text-xs text-brand-success">
                        <strong>Umpan Balik Dosen:</strong> {rep.lecturerFeedback}
                      </div>
                    )}
                    <div className="flex items-center justify-between pt-2 border-t border-brand-border/70">
                      <span className="text-[11px] text-brand-muted">
                        {formatDateId(rep.updatedAt)}
                      </span>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => exportPracticalReportPDF(rep, user)}
                      >
                        <Download className="h-3.5 w-3.5" />
                        Unduh Laporan PDF
                      </Button>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        )}

        {/* E. My Progress */}
        {tab === "progress" && (
          <div className="space-y-5">
            <div className="grid sm:grid-cols-3 gap-4">
              <Card className="p-4">
                <p className="text-xs text-brand-muted">Praktikum Selesai</p>
                <p className="text-2xl font-bold text-brand-primary">{metrics.completedPracticals}</p>
              </Card>
              <Card className="p-4">
                <p className="text-xs text-brand-muted">Rata-Rata Skor Kuis</p>
                <p className="text-2xl font-bold text-brand-primary">
                  {quizAttempts.length ? `${metrics.averageQuizScore}%` : "—"}
                </p>
              </Card>
              <Card className="p-4">
                <p className="text-xs text-brand-muted">Lencana Pencapaian</p>
                <p className="text-2xl font-bold text-brand-primary">
                  {metrics.badges.filter((b) => b.earned).length}/{metrics.badges.length}
                </p>
              </Card>
            </div>

            <Card className="p-5 space-y-3">
              <h3 className="text-sm font-bold text-brand-primary">Achievement Badges</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {metrics.badges.map((b) => (
                  <div
                    key={b.code}
                    className={`rounded-xl border p-3.5 ${
                      b.earned
                        ? "border-brand-primary bg-brand-accent/50"
                        : "border-brand-border opacity-60"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-xs text-brand-primary">{b.title}</strong>
                      <Badge variant={b.earned ? "success" : "outline"}>
                        {b.earned ? "Diraih" : "Terkunci"}
                      </Badge>
                    </div>
                    <p className="mt-1 text-[11px] text-brand-muted">{b.description}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* F. Bookmarks */}
        {tab === "bookmarks" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bookmarks.length === 0 ? (
              <Card className="p-8 text-center text-xs text-brand-muted sm:col-span-2 lg:col-span-3">
                Belum ada item di-bookmark. Klik ikon Bookmark pada modul praktikum, flashcard, atau materi Google Drive.
              </Card>
            ) : (
              bookmarks.map((bm) => (
                <Card key={bm.id} className="p-4 flex flex-col justify-between gap-3">
                  <div>
                    <Badge variant="mint">{bm.itemType}</Badge>
                    <h3 className="mt-1.5 text-sm font-bold text-brand-primary">{bm.title}</h3>
                    <p className="text-xs text-brand-muted">{bm.subtitle}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-brand-border/70">
                    <Link href={bm.href} className="text-xs font-semibold text-brand-primary hover:underline">
                      Buka Item →
                    </Link>
                    <button
                      onClick={() =>
                        toggleBookmark({
                          itemType: bm.itemType,
                          itemId: bm.itemId,
                          title: bm.title,
                          subtitle: bm.subtitle,
                          href: bm.href,
                        })
                      }
                      className="text-xs text-brand-error"
                    >
                      Hapus
                    </button>
                  </div>
                </Card>
              ))
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}
