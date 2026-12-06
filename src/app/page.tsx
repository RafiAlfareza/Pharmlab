"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  FlaskConical,
  FolderOpen,
  Microscope,
  NotebookPen,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Badge, Button, Card } from "@/components/ui/Primitives";
import { INITIAL_COURSES } from "@/data/courses";

export default function HomePage() {
  const { user, quickDemoLogin } = useAuth();
  const router = useRouter();

  const handleDemo = (role: "student" | "admin" | "lecturer") => {
    quickDemoLogin(role);
    router.push(role === "admin" ? "/admin" : role === "lecturer" ? "/lecturer" : "/dashboard");
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-brand-border bg-white/90 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-brand-primary text-white flex items-center justify-center shadow-sm">
              <FlaskConical className="h-5 w-5" />
            </div>
            <div>
              <span className="font-bold text-lg text-brand-primary tracking-tight">
                PHARMLAB
              </span>
              <p className="text-[11px] font-medium text-brand-muted leading-none">
                Learn. Simulate. Experiment.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {user ? (
              <Link href="/dashboard">
                <Button>
                  Buka Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline">Masuk</Button>
                </Link>
                <Link href="/register">
                  <Button>Daftar Mahasiswa</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="lab-grid-bg border-b border-brand-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="mint" className="px-3 py-1 text-xs">
              Platform Laboratorium Farmasi Virtual Indonesia • 15 Mata Kuliah Praktikum
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-primary leading-tight">
              Simulasi Praktikum Farmasi Digital yang Presisi, Interaktif, dan Terintegrasi.
            </h1>
            <p className="text-base sm:text-lg text-brand-muted max-w-2xl leading-relaxed">
              PHARMLAB menghadirkan pengalaman laboratorium kefarmasian secara digital untuk mahasiswa farmasi Indonesia — mulai dari titrasi analitik, kromatografi KCKT/UV-Vis, mikroskopi farmakognosi, formulasi sediaan hingga Personal Lab Canvas dan laporan PDF.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button size="lg" onClick={() => handleDemo("student")}>
                Masuk Demo Mahasiswa
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="secondary" onClick={() => handleDemo("admin")}>
                Demo Admin CMS
              </Button>
              <Button size="lg" variant="outline" onClick={() => handleDemo("lecturer")}>
                Demo Dosen
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg">
              <div className="rounded-xl border border-brand-border bg-white p-3.5">
                <p className="text-xl font-bold text-brand-primary">15</p>
                <p className="text-xs text-brand-muted">Mata Kuliah Praktikum</p>
              </div>
              <div className="rounded-xl border border-brand-border bg-white p-3.5">
                <p className="text-xl font-bold text-brand-primary">12+</p>
                <p className="text-xs text-brand-muted">Kalkulator Farmasi</p>
              </div>
              <div className="rounded-xl border border-brand-border bg-white p-3.5">
                <p className="text-xl font-bold text-brand-primary">PDF</p>
                <p className="text-xs text-brand-muted">Ekspor Laporan Lab</p>
              </div>
            </div>
          </div>

          {/* Right Scientific Workbench Preview Card */}
          <div className="lg:col-span-5">
            <Card className="p-6 space-y-4 border-brand-secondary/60">
              <div className="flex items-center justify-between border-b border-brand-border pb-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                    Ekosistem Laboratorium
                  </p>
                  <p className="text-base font-bold text-brand-primary">
                    Alur Pembelajaran Terpadu
                  </p>
                </div>
                <Badge variant="success">Siap Digunakan</Badge>
              </div>

              <div className="space-y-3">
                {[
                  {
                    icon: FlaskConical,
                    title: "Simulator Instrumen & Titrasi Real-Time",
                    desc: "Buret interaktif, kurva KCKT/UV-Vis/FTIR/GC, mikroskop farmakognosi, dan formulasi sediaan.",
                  },
                  {
                    icon: Calculator,
                    title: "Kalkulator Farmasi Tervalidasi",
                    desc: "Titrasi, konversi dosis FDA Km, ADME farmakokinetik, molaritas, hingga rendemen fitokimia.",
                  },
                  {
                    icon: NotebookPen,
                    title: "My Personal Lab Canvas",
                    desc: "Arsip eksperimen, catatan lab, perhitungan tersimpan, bookmark, dan generator laporan PDF.",
                  },
                  {
                    icon: FolderOpen,
                    title: "Integrasi Repositori Google Drive",
                    desc: "Terhubung langsung ke materi praktikum Database Prak FFUI & dapat dikelola melalui Admin CMS.",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3 rounded-xl border border-brand-border/80 bg-brand-bg/60 p-3"
                    >
                      <div className="h-9 w-9 shrink-0 rounded-lg bg-brand-accent text-brand-primary flex items-center justify-center">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-brand-primary">{item.title}</p>
                        <p className="text-xs text-brand-muted leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* 15 Subjects Directory */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge variant="outline">Kurikulum Kefarmasian</Badge>
            <h2 className="mt-2 text-2xl font-bold text-brand-primary">
              15 Mata Kuliah Praktikum Farmasi
            </h2>
            <p className="text-sm text-brand-muted">
              Setiap mata kuliah dilengkapi simulasi interaktif, tujuan pembelajaran, kuis evaluasi, dan tautan materi Google Drive.
            </p>
          </div>
          <Button variant="outline" onClick={() => handleDemo("student")}>
            Jelajahi Semua Lab
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INITIAL_COURSES.map((c, idx) => (
            <Card key={c.id} className="p-4 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Badge variant="mint">{c.code}</Badge>
                  <span className="text-xs text-brand-muted">Semester {c.semesterRecommended}</span>
                </div>
                <h3 className="font-semibold text-brand-primary text-base">
                  {idx + 1}. {c.name}
                </h3>
                <p className="text-xs text-brand-muted line-clamp-2 leading-relaxed">
                  {c.description}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-brand-border/70 text-xs">
                <span className="text-brand-muted">{c.category}</span>
                <span className="font-medium text-brand-primary flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {c.modules.length} Modul
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-brand-border bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-muted">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-brand-primary" />
            <span>
              PHARMLAB — Simulasi edukasi farmasi. Data praktikum virtual dibedakan secara eksplisit dari data klinis/laboratorium basah.
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Microscope className="h-3.5 w-3.5" /> Scientific Precision
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5" /> FI VI & CPOB Aligned
            </span>
            <span className="flex items-center gap-1">
              <Award className="h-3.5 w-3.5" /> Personal Lab Canvas
            </span>
            <span className="flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" /> Bahasa Indonesia
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
