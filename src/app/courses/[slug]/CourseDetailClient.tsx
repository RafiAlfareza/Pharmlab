"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FlaskConical,
  FolderOpen,
  NotebookPen,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, Input, ScientificNotice } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";
import { SimulationWorkspace } from "@/components/simulations/SimulationWorkspace";
import { QuizEngine } from "@/components/learning/QuizEngine";
import { FlashcardDeck } from "@/components/learning/FlashcardDeck";

type CourseTab = "simulation" | "guide" | "quiz" | "flashcards" | "materials" | "notes_report";

export default function CourseDetailClient({ slug }: { slug: string }) {
  const {
    courses,
    quizzes,
    flashcards,
    driveResources,
    toggleBookmark,
    isBookmarked,
    saveNote,
    saveReport,
    saveSimulationResult,
  } = useLabData();

  const course = courses.find((c) => c.slug === slug);
  const [selectedModIdx, setSelectedModIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<CourseTab>("simulation");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  // Quick personal notes & report draft state
  const [noteText, setNoteText] = useState("");
  const [noteObs, setNoteObs] = useState("");
  const [noteSaved, setNoteSaved] = useState(false);

  const [reportData, setReportData] = useState("");
  const [reportDiscussion, setReportDiscussion] = useState("");
  const [reportConclusion, setReportConclusion] = useState("");
  const [reportSaved, setReportSaved] = useState(false);
  const [progressSaved, setProgressSaved] = useState(false);

  const activeModule = course?.modules[selectedModIdx] ?? course?.modules[0];

  const moduleQuizzes = useMemo(() => {
    if (!activeModule) return [];
    return quizzes.filter((q) => q.moduleId === activeModule.id);
  }, [quizzes, activeModule]);

  const courseFlashcards = useMemo(() => {
    if (!course) return [];
    const exact = flashcards.filter((f) => f.courseId === course.id);
    return exact.length > 0 ? exact : flashcards.slice(0, 4);
  }, [flashcards, course]);

  const courseDriveResources = useMemo(() => {
    if (!course) return [];
    return driveResources.filter((d) => d.courseId === course.id);
  }, [driveResources, course]);

  if (!course || !activeModule) {
    return (
      <AppShell>
        <Card className="p-8 text-center space-y-3">
          <h1 className="text-lg font-bold text-brand-primary">
            Mata Kuliah Tidak Ditemukan
          </h1>
          <Link href="/courses">
            <Button variant="outline">Kembali ke Daftar Mata Kuliah</Button>
          </Link>
        </Card>
      </AppShell>
    );
  }

  const bookmarked = isBookmarked("module", activeModule.id);

  const handleSaveQuickNote = (e: React.FormEvent) => {
    e.preventDefault();
    saveNote({
      courseId: course.id,
      moduleId: activeModule.id,
      title: `Catatan ${course.shortName}: ${activeModule.title}`,
      heading: activeModule.title,
      content: noteText,
      observations: noteObs,
      conclusions: "",
      formulas: [],
      tableRows: [],
    });
    setNoteSaved(true);
  };

  const handleSaveQuickReport = (e: React.FormEvent) => {
    e.preventDefault();
    saveReport({
      courseId: course.id,
      courseName: course.name,
      moduleId: activeModule.id,
      title: `Laporan Praktikum — ${activeModule.title}`,
      objective: activeModule.learningObjectives.join("\n"),
      theoreticalBackground: `${course.description}\nReferensi: ${activeModule.referenceSource}`,
      materialsEquipment: activeModule.materialsEquipment.join(", "),
      procedureText: activeModule.procedureSteps.map((s, i) => `${i + 1}. ${s}`).join("\n"),
      experimentalData: reportData || "Data diambil dari hasil simulasi virtual PHARMLAB.",
      calculationsText: "Lihat lampiran perhitungan di tab My Calculations / Simulator.",
      resultsText: reportData || "Hasil simulasi sesuai rentang evaluasi edukatif.",
      discussion: reportDiscussion,
      conclusion: reportConclusion,
      isSimulatedData: true,
      status: "submitted",
    });
    setReportSaved(true);
  };

  const handleSaveModuleProgress = () => {
    saveSimulationResult({
      courseId: course.id,
      courseName: course.name,
      moduleId: activeModule.id,
      moduleTitle: activeModule.title,
      simulationType: activeModule.simulationType,
      parameters: { Modul: activeModule.title, Mode: "Penyimpanan Progres Modul" },
      materialsUsed: activeModule.materialsEquipment.slice(0, 3),
      calculationResults: { Status: "Progres Modul Disimpan" },
      outcomeSummary: `Mahasiswa menyelesaikan peninjauan & penyimpanan progres modul ${activeModule.title}.`,
    });
    setProgressSaved(true);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Breadcrumb & Header */}
        <div className="space-y-3">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-muted hover:text-brand-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Kembali ke 15 Mata Kuliah
          </Link>

          <Card className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="mint">{course.code}</Badge>
                  <Badge variant="outline">{course.category}</Badge>
                  <Badge variant="outline">Semester {course.semesterRecommended}</Badge>
                </div>
                <h1 className="text-2xl font-bold text-brand-primary">{course.name}</h1>
                <p className="text-sm text-brand-muted max-w-3xl">{course.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 shrink-0">
                <Button
                  size="sm"
                  variant={bookmarked ? "secondary" : "outline"}
                  onClick={() =>
                    toggleBookmark({
                      itemType: "module",
                      itemId: activeModule.id,
                      title: activeModule.title,
                      subtitle: course.name,
                      href: `/courses/${course.slug}`,
                    })
                  }
                >
                  <Bookmark className="h-3.5 w-3.5" />
                  {bookmarked ? "Tersimpan" : "Bookmark"}
                </Button>
                <a href={course.driveFolderUrl} target="_blank" rel="noreferrer">
                  <Button size="sm" variant="outline">
                    <ExternalLink className="h-3.5 w-3.5" />
                    Folder Google Drive
                  </Button>
                </a>
                <Button size="sm" onClick={handleSaveModuleProgress}>
                  {progressSaved ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Progres Tersimpan
                    </>
                  ) : (
                    "Simpan Progres"
                  )}
                </Button>
              </div>
            </div>

            {/* Module Selector if multiple */}
            {course.modules.length > 1 && (
              <div className="flex flex-wrap gap-2 pt-2 border-t border-brand-border">
                {course.modules.map((m, idx) => (
                  <Button
                    key={m.id}
                    size="sm"
                    variant={selectedModIdx === idx ? "primary" : "outline"}
                    onClick={() => setSelectedModIdx(idx)}
                  >
                    Modul {idx + 1}: {m.title}
                  </Button>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-brand-border pb-3">
          {[
            { id: "simulation", label: "Ruang Simulasi Virtual", icon: FlaskConical },
            { id: "guide", label: "Tujuan, Alat & Prosedur", icon: ClipboardList },
            { id: "quiz", label: `Kuis Modul (${moduleQuizzes.length})`, icon: CheckCircle2 },
            { id: "flashcards", label: "Flashcards", icon: Sparkles },
            { id: "materials", label: `Materi Google Drive (${courseDriveResources.length})`, icon: FolderOpen },
            { id: "notes_report", label: "Catatan & Laporan", icon: NotebookPen },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <Button
                key={t.id}
                size="sm"
                variant={activeTab === t.id ? "primary" : "outline"}
                onClick={() => setActiveTab(t.id as CourseTab)}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </Button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === "simulation" && (
          <SimulationWorkspace
            courseId={course.id}
            courseName={course.name}
            mod={activeModule}
          />
        )}

        {activeTab === "guide" && (
          <div className="grid lg:grid-cols-12 gap-5">
            <Card className="lg:col-span-6 p-5 space-y-4">
              <div>
                <h2 className="text-base font-bold text-brand-primary">
                  Tujuan Pembelajaran
                </h2>
                <ul className="mt-2 space-y-2 text-xs text-brand-text">
                  {activeModule.learningObjectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-brand-primary shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-brand-border pt-4">
                <h2 className="text-base font-bold text-brand-primary">
                  Alat & Bahan Laboratorium
                </h2>
                <ul className="mt-2 list-disc list-inside space-y-1 text-xs text-brand-text">
                  {activeModule.materialsEquipment.map((eq, i) => (
                    <li key={i}>{eq}</li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card className="lg:col-span-6 p-5 space-y-4">
              <div>
                <h2 className="text-base font-bold text-brand-primary">
                  Instruksi Langkah Praktikum
                </h2>
                <ol className="mt-2 space-y-2 text-xs text-brand-text">
                  {activeModule.procedureSteps.map((st, i) => (
                    <li key={i} className="rounded-xl bg-brand-bg px-3 py-2">
                      <strong className="text-brand-primary">{i + 1}.</strong> {st}
                    </li>
                  ))}
                </ol>
              </div>
              <ScientificNotice variant="warning" title="Keselamatan & Sumber Referensi">
                <p>{activeModule.safetyNotes}</p>
                <p className="mt-1 font-semibold">Referensi: {activeModule.referenceSource}</p>
              </ScientificNotice>
            </Card>
          </div>
        )}

        {activeTab === "quiz" && (
          <QuizEngine
            courseId={course.id}
            courseName={course.name}
            moduleId={activeModule.id}
            moduleTitle={activeModule.title}
            questions={moduleQuizzes}
          />
        )}

        {activeTab === "flashcards" && (
          <FlashcardDeck
            cards={courseFlashcards}
            title={`Flashcard — ${course.name}`}
          />
        )}

        {activeTab === "materials" && (
          <div className="space-y-4">
            <ScientificNotice variant="info" title="Learning Materials & Practical References (Google Drive)">
              Materi tertaut ke repositori Google Drive praktikum. Jika pratinjau terhalang izin akun Google Drive institusi, gunakan tombol &ldquo;Buka di Google Drive&rdquo;.
            </ScientificNotice>

            <div className="grid md:grid-cols-2 gap-4">
              {courseDriveResources.map((res) => (
                <Card key={res.id} className="p-4 flex flex-col justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Badge variant="mint">{res.resourceType.toUpperCase()}</Badge>
                      {res.isDemo && <Badge variant="warning">Demo</Badge>}
                    </div>
                    <h3 className="text-sm font-bold text-brand-primary">{res.title}</h3>
                    <p className="text-xs text-brand-muted">{res.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-brand-border/70">
                    {res.embedUrl && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setPreviewUrl(res.embedUrl!)}
                      >
                        Pratinjau Sematan
                      </Button>
                    )}
                    <a href={res.driveUrl} target="_blank" rel="noreferrer">
                      <Button size="sm" variant="outline">
                        <ExternalLink className="h-3.5 w-3.5" />
                        Buka di Google Drive
                      </Button>
                    </a>
                  </div>
                </Card>
              ))}
            </div>

            {previewUrl && (
              <Card className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-brand-primary">
                    Pratinjau Dokumen Google Drive
                  </p>
                  <Button size="sm" variant="ghost" onClick={() => setPreviewUrl(null)}>
                    Tutup Pratinjau
                  </Button>
                </div>
                <iframe
                  src={previewUrl}
                  className="w-full h-[460px] rounded-xl border border-brand-border"
                  allow="autoplay"
                  title="Google Drive Resource Preview"
                />
              </Card>
            )}
          </div>
        )}

        {activeTab === "notes_report" && (
          <div className="grid lg:grid-cols-2 gap-5">
            {/* Personal Notes */}
            <Card className="p-5 space-y-3">
              <h2 className="text-base font-bold text-brand-primary">
                Catatan Laboratorium Pribadi
              </h2>
              <form onSubmit={handleSaveQuickNote} className="space-y-3">
                <label className="block space-y-1 text-xs">
                  <span className="font-medium">Catatan Teori & Poin Penting</span>
                  <textarea
                    rows={4}
                    value={noteText}
                    onChange={(e) => {
                      setNoteText(e.target.value);
                      setNoteSaved(false);
                    }}
                    placeholder="Tulis catatan praktikum pribadi Anda di sini..."
                    className="w-full rounded-xl border border-brand-border p-3 text-xs focus:border-brand-primary focus:outline-none"
                    required
                  />
                </label>
                <label className="block space-y-1 text-xs">
                  <span className="font-medium">Observasi Eksperimen</span>
                  <textarea
                    rows={3}
                    value={noteObs}
                    onChange={(e) => setNoteObs(e.target.value)}
                    placeholder="Misal: Perubahan warna terjadi pada volume 18,05 mL..."
                    className="w-full rounded-xl border border-brand-border p-3 text-xs focus:border-brand-primary focus:outline-none"
                  />
                </label>
                <Button type="submit" size="sm">
                  {noteSaved ? "✓ Tersimpan di Personal Canvas" : "Simpan Catatan ke Canvas"}
                </Button>
              </form>
            </Card>

            {/* Quick Practical Report */}
            <Card className="p-5 space-y-3">
              <h2 className="text-base font-bold text-brand-primary">
                Kirim Draft Laporan Praktikum
              </h2>
              <form onSubmit={handleSaveQuickReport} className="space-y-3">
                <Input
                  label="Ringkasan Data Eksperimen (Simulasi)"
                  value={reportData}
                  onChange={(e) => setReportData(e.target.value)}
                  placeholder="cth. Volume NaOH 18,00 mL, Kadar terhitung 99,45%"
                  required
                />
                <label className="block space-y-1 text-xs">
                  <span className="font-medium">Pembahasan</span>
                  <textarea
                    rows={3}
                    value={reportDiscussion}
                    onChange={(e) => setReportDiscussion(e.target.value)}
                    placeholder="Jelaskan mekanisme reaksi / prinsip kerja instrumen / interpretasi hasil..."
                    className="w-full rounded-xl border border-brand-border p-3 text-xs focus:border-brand-primary focus:outline-none"
                    required
                  />
                </label>
                <Input
                  label="Kesimpulan"
                  value={reportConclusion}
                  onChange={(e) => setReportConclusion(e.target.value)}
                  placeholder="cth. Sediaan memenuhi syarat kadar Farmakope Indonesia VI."
                  required
                />
                <div className="flex items-center justify-between pt-1">
                  <Button type="submit" size="sm">
                    {reportSaved ? "✓ Laporan Disimpan" : "Simpan & Kirim Laporan"}
                  </Button>
                  <Link href="/canvas" className="text-xs font-medium text-brand-primary hover:underline">
                    Ekspor PDF di Personal Canvas →
                  </Link>
                </div>
              </form>
            </Card>
          </div>
        )}
      </div>
    </AppShell>
  );
}
