"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ExternalLink, Search } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, Input } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

const CATEGORIES = [
  "Semua",
  "Kimia Analisis Farmasi",
  "Teknologi & Formulasi",
  "Biologi & Bahan Alam",
  "Farmakologi & Klinis",
];

export default function CoursesPage() {
  const { courses, metrics } = useLabData();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (!c.isPublished) return false;
      const matchCat = category === "Semua" || c.category === category;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [courses, category, search]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Badge variant="mint">Direktori Akademik</Badge>
            <h1 className="mt-1 text-2xl font-bold text-brand-primary">
              15 Mata Kuliah Praktikum Farmasi
            </h1>
            <p className="text-sm text-brand-muted">
              Pilih mata kuliah untuk mengakses materi praktikum, simulator virtual, flashcard, kuis, dan tautan Google Drive.
            </p>
          </div>
          <div className="w-full md:w-72 relative">
            <Search className="h-4 w-4 text-brand-muted absolute left-3 top-3" />
            <Input
              placeholder="Cari mata kuliah atau kode..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              size="sm"
              variant={category === cat ? "primary" : "outline"}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((course) => {
            const prog = metrics.courseProgress.find((p) => p.courseId === course.id);
            const pct = prog?.progressPercent ?? 0;

            return (
              <Card key={course.id} className="p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="mint">{course.code}</Badge>
                    <span className="text-xs font-medium text-brand-muted">
                      Semester {course.semesterRecommended}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-base font-bold text-brand-primary flex items-center gap-2">
                      <BookOpen className="h-4 w-4 shrink-0" />
                      {course.name}
                    </h2>
                    <p className="mt-1.5 text-xs text-brand-muted leading-relaxed line-clamp-3">
                      {course.description}
                    </p>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-medium">
                      <span className="text-brand-muted">Progres Modul</span>
                      <span className="text-brand-primary">{pct}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-brand-accent overflow-hidden">
                      <div
                        className="h-full bg-brand-primary transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-brand-border/70">
                  <a
                    href={course.driveFolderUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-brand-muted hover:text-brand-primary"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Drive Materi
                  </a>
                  <Link href={`/courses/${course.slug}`}>
                    <Button size="sm">
                      Masuk Lab
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
