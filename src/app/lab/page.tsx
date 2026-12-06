"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, FlaskConical } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, Select } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";
import { SimulationWorkspace } from "@/components/simulations/SimulationWorkspace";

export default function VirtualLabPage() {
  const { courses } = useLabData();
  const [selectedCourseId, setSelectedCourseId] = useState(courses[4]?.id ?? courses[0].id); // Default ABBF Titration or first
  const course = courses.find((c) => c.id === selectedCourseId) ?? courses[0];
  const [selectedModId, setSelectedModId] = useState(course.modules[0]?.id ?? "");

  const mod =
    course.modules.find((m) => m.id === selectedModId) ?? course.modules[0];

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <Badge variant="mint">Interactive Simulation Engine</Badge>
            <h1 className="mt-1 text-2xl font-bold text-brand-primary flex items-center gap-2">
              <FlaskConical className="h-6 w-6" />
              Virtual Laboratory Workbench
            </h1>
            <p className="text-sm text-brand-muted">
              Pilih mata kuliah dan modul praktikum untuk langsung menjalankan simulasi laboratorium di meja kerja terpadu.
            </p>
          </div>
          {course && (
            <Link href={`/courses/${course.slug}`}>
              <Button variant="outline" size="sm">
                Buka Halaman Lengkap {course.shortName}
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          )}
        </div>

        <Card className="p-4 grid sm:grid-cols-2 gap-4">
          <Select
            label="Pilih Mata Kuliah (15 Praktikum)"
            value={course.id}
            onChange={(e) => {
              const next = courses.find((c) => c.id === e.target.value)!;
              setSelectedCourseId(next.id);
              setSelectedModId(next.modules[0]?.id ?? "");
            }}
          >
            {courses.map((c, idx) => (
              <option key={c.id} value={c.id}>
                {idx + 1}. {c.name} ({c.shortName})
              </option>
            ))}
          </Select>

          <Select
            label="Pilih Modul Simulasi"
            value={mod?.id ?? ""}
            onChange={(e) => setSelectedModId(e.target.value)}
          >
            {course.modules.map((m) => (
              <option key={m.id} value={m.id}>
                {m.title}
              </option>
            ))}
          </Select>
        </Card>

        {mod && (
          <SimulationWorkspace
            courseId={course.id}
            courseName={course.name}
            mod={mod}
          />
        )}
      </div>
    </AppShell>
  );
}
