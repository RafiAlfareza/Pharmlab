"use client";

import React, { useState } from "react";
import {
  BookOpen,
  ExternalLink,
  FolderOpen,
  Plus,
  ShieldAlert,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, Input, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useAuth } from "@/context/AuthContext";
import { useLabData } from "@/context/LabDataContext";
import { buildDriveEmbedUrl, extractDriveFileId } from "@/lib/utils";
import {
  DifficultyLevel,
  DriveResourceType,
  PharmacyCourse,
  SimulationEngineType,
  UserRole,
} from "@/lib/types";

type AdminTab = "courses" | "drive" | "quizzes" | "users";

export default function AdminPage() {
  const { user, allUsers, adminUpdateUserRole } = useAuth();
  const {
    courses,
    driveResources,
    quizzes,
    upsertCourse,
    deleteCourse,
    upsertModule,
    upsertDriveResource,
    deleteDriveResource,
    addQuizQuestion,
  } = useLabData();

  const [tab, setTab] = useState<AdminTab>("courses");

  // Course / Module forms
  const [newCourseName, setNewCourseName] = useState("");
  const [newCourseCode, setNewCourseCode] = useState("");
  const [newCourseCat, setNewCourseCat] =
    useState<PharmacyCourse["category"]>("Kimia Analisis Farmasi");
  const [newCourseDesc, setNewCourseDesc] = useState("");
  const [newCourseDrive, setNewCourseDrive] = useState("");

  const [modCourseId, setModCourseId] = useState(courses[0]?.id ?? "");
  const [modTitle, setModTitle] = useState("");
  const [modDesc, setModDesc] = useState("");
  const [modSimType, setModSimType] = useState<SimulationEngineType>("titration");
  const [modDiff, setModDiff] = useState<DifficultyLevel>("intermediate");
  const [modObjectives, setModObjectives] = useState("");
  const [modEquip, setModEquip] = useState("");

  // Drive resource form
  const [drvCourseId, setDrvCourseId] = useState(courses[0]?.id ?? "");
  const [drvTitle, setDrvTitle] = useState("");
  const [drvType, setDrvType] = useState<DriveResourceType>("pdf");
  const [drvUrl, setDrvUrl] = useState("");
  const [drvDesc, setDrvDesc] = useState("");

  // Quiz form
  const [qModuleId, setQModuleId] = useState(courses[0]?.modules[0]?.id ?? "");
  const [qDiff, setQDiff] = useState<DifficultyLevel>("basic");
  const [qText, setQText] = useState("");
  const [qOptA, setQOptA] = useState("");
  const [qOptB, setQOptB] = useState("");
  const [qOptC, setQOptC] = useState("");
  const [qCorrect, setQCorrect] = useState<"A" | "B" | "C">("A");
  const [qExpl, setQExpl] = useState("");

  if (user?.role !== "admin") {
    return (
      <AppShell>
        <Card className="p-8 text-center space-y-3 max-w-lg mx-auto mt-10">
          <ShieldAlert className="h-10 w-10 text-brand-error mx-auto" />
          <h1 className="text-lg font-bold text-brand-primary">
            Akses Ditolak — Khusus Administrator
          </h1>
          <p className="text-xs text-brand-muted">
            Akun mahasiswa dan dosen tidak diizinkan mengakses pengelolaan CMS sistem. Gunakan akun Admin jika Anda ingin menguji fitur pengelolaan kurikulum dan tautan Google Drive.
          </p>
        </Card>
      </AppShell>
    );
  }

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseName.trim()) return;
    const slug = newCourseName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    upsertCourse({
      id: `course-${Date.now()}`,
      code: newCourseCode || "FRM-NEW",
      slug,
      name: newCourseName.trim(),
      shortName: newCourseName.split(" ").slice(0, 2).join(" "),
      category: newCourseCat,
      semesterRecommended: 4,
      description: newCourseDesc || "Mata kuliah praktikum farmasi baru.",
      iconName: "FlaskConical",
      driveFolderId: extractDriveFileId(newCourseDrive) ?? "",
      driveFolderUrl:
        newCourseDrive ||
        "https://drive.google.com/drive/folders/1sU2jzRZgC1I3I-gsx52wvk-b71Ps0lnX",
      isPublished: true,
      modules: [],
    });
    setNewCourseName("");
    setNewCourseCode("");
    setNewCourseDesc("");
    setNewCourseDrive("");
  };

  const handleAddModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modCourseId || !modTitle.trim()) return;
    upsertModule(modCourseId, {
      id: `mod-${Date.now()}`,
      courseId: modCourseId,
      slug: modTitle.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: modTitle.trim(),
      description: modDesc.trim() || "Modul praktikum baru.",
      difficulty: modDiff,
      estimatedMinutes: 40,
      simulationType: modSimType,
      learningObjectives: modObjectives
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean),
      materialsEquipment: modEquip
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean),
      procedureSteps: ["Baca tujuan pembelajaran", "Jalankan simulasi interaktif", "Kerjakan kuis evaluasi"],
      safetyNotes: "Ikuti panduan praktikum resmi institusi.",
      referenceSource: "Ditambahkan via Admin CMS PHARMLAB",
      isDemoContent: false,
      isPublished: true,
    });
    setModTitle("");
    setModDesc("");
    setModObjectives("");
    setModEquip("");
  };

  const handleAddDrive = (e: React.FormEvent) => {
    e.preventDefault();
    if (!drvTitle.trim() || !drvUrl.trim()) return;
    upsertDriveResource({
      id: `drv-${Date.now()}`,
      courseId: drvCourseId,
      title: drvTitle.trim(),
      resourceType: drvType,
      description: drvDesc.trim() || "Materi praktikum Google Drive",
      driveUrl: drvUrl.trim(),
      driveFileId: extractDriveFileId(drvUrl),
      embedUrl: buildDriveEmbedUrl(drvUrl, drvType),
      accessNote: "Dikelola oleh Admin melalui CMS PHARMLAB.",
      isPublicEmbed: true,
      isDemo: false,
    });
    setDrvTitle("");
    setDrvUrl("");
    setDrvDesc("");
  };

  const handleAddQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qText.trim() || !qModuleId) return;
    addQuizQuestion({
      id: `q-${Date.now()}`,
      moduleId: qModuleId,
      questionType: "multiple_choice",
      difficulty: qDiff,
      questionText: qText.trim(),
      options: [
        { id: "oa", key: "A", text: qOptA, isCorrect: qCorrect === "A" },
        { id: "ob", key: "B", text: qOptB, isCorrect: qCorrect === "B" },
        { id: "oc", key: "C", text: qOptC, isCorrect: qCorrect === "C" },
      ],
      explanation: qExpl || "Lihat referensi modul praktikum.",
      points: 10,
    });
    setQText("");
    setQOptA("");
    setQOptB("");
    setQOptC("");
    setQExpl("");
  };

  const allModules = courses.flatMap((c) =>
    c.modules.map((m) => ({ courseName: c.shortName, mod: m }))
  );

  return (
    <AppShell>
      <div className="space-y-6">
        <div>
          <Badge variant="default">Role: Administrator</Badge>
          <h1 className="mt-1 text-2xl font-bold text-brand-primary">
            Admin Content Management System (CMS)
          </h1>
          <p className="text-sm text-brand-muted">
            Kelola 15 mata kuliah, modul praktikum, tautan Google Drive, bank kuis, publikasi modul, dan akun pengguna.
          </p>
        </div>

        {/* Analytics Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4">
            <p className="text-xs text-brand-muted">Total Mata Kuliah</p>
            <p className="text-2xl font-bold text-brand-primary">{courses.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-brand-muted">Total Modul Praktikum</p>
            <p className="text-2xl font-bold text-brand-primary">{allModules.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-brand-muted">Tautan Google Drive</p>
            <p className="text-2xl font-bold text-brand-primary">{driveResources.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-brand-muted">Pengguna Terdaftar</p>
            <p className="text-2xl font-bold text-brand-primary">{allUsers.length}</p>
          </Card>
        </div>

        {/* Admin Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-brand-border pb-3">
          {[
            { id: "courses", label: "Mata Kuliah & Modul", icon: BookOpen },
            { id: "drive", label: "Google Drive Manager", icon: FolderOpen },
            { id: "quizzes", label: "Bank Kuis", icon: Sparkles },
            { id: "users", label: "Manajemen Akun", icon: Users },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <Button
                key={t.id}
                size="sm"
                variant={tab === t.id ? "primary" : "outline"}
                onClick={() => setTab(t.id as AdminTab)}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </Button>
            );
          })}
        </div>

        {/* 1. Courses & Modules */}
        {tab === "courses" && (
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-5">
              <Card className="p-5 space-y-3">
                <h2 className="text-sm font-bold text-brand-primary">Tambah Mata Kuliah Baru</h2>
                <form onSubmit={handleAddCourse} className="space-y-3">
                  <Input
                    label="Nama Mata Kuliah"
                    value={newCourseName}
                    onChange={(e) => setNewCourseName(e.target.value)}
                    required
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      label="Kode"
                      value={newCourseCode}
                      onChange={(e) => setNewCourseCode(e.target.value)}
                      placeholder="cth. FRM-405"
                    />
                    <Select
                      label="Kategori"
                      value={newCourseCat}
                      onChange={(e) => setNewCourseCat(e.target.value as PharmacyCourse["category"])}
                    >
                      <option value="Kimia Analisis Farmasi">Kimia Analisis Farmasi</option>
                      <option value="Teknologi & Formulasi">Teknologi & Formulasi</option>
                      <option value="Biologi & Bahan Alam">Biologi & Bahan Alam</option>
                      <option value="Farmakologi & Klinis">Farmakologi & Klinis</option>
                    </Select>
                  </div>
                  <Input
                    label="URL Folder Google Drive"
                    value={newCourseDrive}
                    onChange={(e) => setNewCourseDrive(e.target.value)}
                    placeholder="https://drive.google.com/drive/folders/..."
                  />
                  <Input
                    label="Deskripsi Singkat"
                    value={newCourseDesc}
                    onChange={(e) => setNewCourseDesc(e.target.value)}
                  />
                  <Button type="submit" size="sm" className="w-full">
                    <Plus className="h-3.5 w-3.5" /> Tambah Mata Kuliah
                  </Button>
                </form>
              </Card>

              <Card className="p-5 space-y-3">
                <h2 className="text-sm font-bold text-brand-primary">Tambah Modul Praktikum</h2>
                <form onSubmit={handleAddModule} className="space-y-3">
                  <Select
                    label="Pilih Mata Kuliah"
                    value={modCourseId}
                    onChange={(e) => setModCourseId(e.target.value)}
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </Select>
                  <Input
                    label="Judul Modul"
                    value={modTitle}
                    onChange={(e) => setModTitle(e.target.value)}
                    required
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <Select
                      label="Engine Simulasi"
                      value={modSimType}
                      onChange={(e) => setModSimType(e.target.value as SimulationEngineType)}
                    >
                      <option value="titration">Titrasi</option>
                      <option value="instrument">Instrumen (KCKT/UV/FTIR/GC)</option>
                      <option value="microscope">Mikroskop</option>
                      <option value="prescription">Resep & PIO</option>
                      <option value="physical_pharmacy">Farmasi Fisika</option>
                      <option value="microbiology">Mikrobiologi</option>
                      <option value="formulation">Formulasi & Kemasan</option>
                      <option value="pharmacology">Farmakologi</option>
                      <option value="pharmacokinetics">Farmakokinetika</option>
                      <option value="phytochemistry">Fitokimia</option>
                    </Select>
                    <Select
                      label="Tingkat Kesulitan"
                      value={modDiff}
                      onChange={(e) => setModDiff(e.target.value as DifficultyLevel)}
                    >
                      <option value="basic">Basic</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </Select>
                  </div>
                  <Input
                    label="Tujuan Pembelajaran (pisahkan baris baru)"
                    value={modObjectives}
                    onChange={(e) => setModObjectives(e.target.value)}
                  />
                  <Input
                    label="Alat & Bahan (pisahkan koma)"
                    value={modEquip}
                    onChange={(e) => setModEquip(e.target.value)}
                  />
                  <Input
                    label="Deskripsi"
                    value={modDesc}
                    onChange={(e) => setModDesc(e.target.value)}
                  />
                  <Button type="submit" size="sm" className="w-full">
                    <Plus className="h-3.5 w-3.5" /> Simpan Modul
                  </Button>
                </form>
              </Card>
            </div>

            <div className="lg:col-span-7 space-y-3">
              {courses.map((c) => (
                <Card key={c.id} className="p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="mint">{c.code}</Badge>
                        <strong className="text-sm text-brand-primary">{c.name}</strong>
                      </div>
                      <p className="text-[11px] text-brand-muted mt-0.5">
                        {c.modules.length} modul • {c.category}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant={c.isPublished ? "secondary" : "outline"}
                        onClick={() => upsertCourse({ ...c, isPublished: !c.isPublished })}
                      >
                        {c.isPublished ? "Published" : "Draft"}
                      </Button>
                      <button
                        onClick={() => deleteCourse(c.id)}
                        className="text-brand-error p-1.5"
                        title="Hapus mata kuliah"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* 2. Google Drive Manager */}
        {tab === "drive" && (
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-5 p-5 space-y-3 h-fit">
              <h2 className="text-sm font-bold text-brand-primary">
                Tambahkan Link Materi Google Drive
              </h2>
              <ScientificNotice variant="info">
                Tempelkan tautan Folder, PDF, Slide, Video, atau Gambar dari Google Drive. URL embed akan dibuat otomatis untuk pratinjau.
              </ScientificNotice>
              <form onSubmit={handleAddDrive} className="space-y-3">
                <Select
                  label="Mata Kuliah"
                  value={drvCourseId}
                  onChange={(e) => setDrvCourseId(e.target.value)}
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </Select>
                <Input
                  label="Judul Materi"
                  value={drvTitle}
                  onChange={(e) => setDrvTitle(e.target.value)}
                  placeholder="cth. Penuntun Praktikum KCKT.pdf"
                  required
                />
                <Select
                  label="Tipe Berkas"
                  value={drvType}
                  onChange={(e) => setDrvType(e.target.value as DriveResourceType)}
                >
                  <option value="folder">Google Drive Folder</option>
                  <option value="pdf">Dokumen PDF</option>
                  <option value="presentation">Presentasi (Slides)</option>
                  <option value="video">Video Pembelajaran</option>
                  <option value="image">Gambar / Atlas</option>
                  <option value="document">Dokumen Referensi</option>
                </Select>
                <Input
                  label="URL Google Drive"
                  value={drvUrl}
                  onChange={(e) => setDrvUrl(e.target.value)}
                  placeholder="https://drive.google.com/file/d/.../view"
                  required
                />
                <Input
                  label="Deskripsi"
                  value={drvDesc}
                  onChange={(e) => setDrvDesc(e.target.value)}
                />
                <Button type="submit" size="sm" className="w-full">
                  Simpan Tautan Drive
                </Button>
              </form>
            </Card>

            <div className="lg:col-span-7 space-y-2.5 max-h-[650px] overflow-y-auto pr-1">
              {driveResources.map((d) => (
                <Card key={d.id} className="p-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <Badge variant="mint">{d.resourceType.toUpperCase()}</Badge>
                      <span className="text-[11px] text-brand-muted">
                        {courses.find((c) => c.id === d.courseId)?.shortName}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-brand-primary truncate mt-1">
                      {d.title}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a href={d.driveUrl} target="_blank" rel="noreferrer">
                      <Button size="sm" variant="outline">
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Button>
                    </a>
                    <button
                      onClick={() => deleteDriveResource(d.id)}
                      className="text-brand-error p-1.5"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* 3. Quiz Builder */}
        {tab === "quizzes" && (
          <div className="grid lg:grid-cols-12 gap-6">
            <Card className="lg:col-span-5 p-5 space-y-3 h-fit">
              <h2 className="text-sm font-bold text-brand-primary">Buat Soal Kuis Baru</h2>
              <form onSubmit={handleAddQuiz} className="space-y-3">
                <Select
                  label="Modul Praktikum"
                  value={qModuleId}
                  onChange={(e) => setQModuleId(e.target.value)}
                >
                  {allModules.map(({ courseName, mod }) => (
                    <option key={mod.id} value={mod.id}>
                      [{courseName}] {mod.title}
                    </option>
                  ))}
                </Select>
                <Select
                  label="Kesulitan"
                  value={qDiff}
                  onChange={(e) => setQDiff(e.target.value as DifficultyLevel)}
                >
                  <option value="basic">Basic</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </Select>
                <Input
                  label="Pertanyaan"
                  value={qText}
                  onChange={(e) => setQText(e.target.value)}
                  required
                />
                <Input label="Opsi A" value={qOptA} onChange={(e) => setQOptA(e.target.value)} required />
                <Input label="Opsi B" value={qOptB} onChange={(e) => setQOptB(e.target.value)} required />
                <Input label="Opsi C" value={qOptC} onChange={(e) => setQOptC(e.target.value)} required />
                <Select
                  label="Jawaban Benar"
                  value={qCorrect}
                  onChange={(e) => setQCorrect(e.target.value as "A" | "B" | "C")}
                >
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                </Select>
                <Input
                  label="Penjelasan Jawaban"
                  value={qExpl}
                  onChange={(e) => setQExpl(e.target.value)}
                  required
                />
                <Button type="submit" size="sm" className="w-full">
                  Tambahkan ke Bank Soal
                </Button>
              </form>
            </Card>

            <div className="lg:col-span-7 space-y-2.5 max-h-[600px] overflow-y-auto">
              {quizzes.map((q) => (
                <Card key={q.id} className="p-4 space-y-1">
                  <div className="flex gap-2">
                    <Badge variant="mint">{q.difficulty}</Badge>
                    <Badge variant="outline">{q.questionType}</Badge>
                  </div>
                  <p className="text-xs font-semibold text-brand-primary pt-1">{q.questionText}</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* 4. User Management */}
        {tab === "users" && (
          <Card className="p-5 space-y-4">
            <h2 className="text-sm font-bold text-brand-primary">
              Daftar Akun Pengguna & Hak Akses
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-brand-border text-left text-brand-muted">
                    <th className="py-2 pr-3">Nama</th>
                    <th className="py-2 pr-3">Email</th>
                    <th className="py-2 pr-3">Universitas</th>
                    <th className="py-2 pr-3">Semester</th>
                    <th className="py-2">Peran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-border/70">
                  {allUsers.map((u) => (
                    <tr key={u.id}>
                      <td className="py-2.5 pr-3 font-medium text-brand-primary">{u.fullName}</td>
                      <td className="py-2.5 pr-3 text-brand-muted">{u.email}</td>
                      <td className="py-2.5 pr-3">{u.university}</td>
                      <td className="py-2.5 pr-3">Sem {u.currentSemester}</td>
                      <td className="py-2.5">
                        <select
                          value={u.role}
                          onChange={(e) =>
                            adminUpdateUserRole(u.id, e.target.value as UserRole)
                          }
                          className="rounded-lg border border-brand-border px-2 py-1 text-xs"
                        >
                          <option value="student">student</option>
                          <option value="lecturer">lecturer</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
