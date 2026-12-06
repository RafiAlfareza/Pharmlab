"use client";

import React, { useMemo, useState } from "react";
import { Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, Select } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";
import { FlashcardDeck } from "@/components/learning/FlashcardDeck";
import { QuizEngine } from "@/components/learning/QuizEngine";

export default function PracticePage() {
  const { courses, flashcards, quizzes } = useLabData();
  const [tab, setTab] = useState<"flashcards" | "quiz">("flashcards");
  const [courseFilter, setCourseFilter] = useState("all");

  const filteredFlashcards = useMemo(() => {
    if (courseFilter === "all") return flashcards;
    return flashcards.filter((f) => f.courseId === courseFilter);
  }, [flashcards, courseFilter]);

  const activeCourse =
    courses.find((c) => c.id === courseFilter) ?? courses[0];

  const activeModule = activeCourse.modules[0];

  const filteredQuizzes = useMemo(() => {
    if (courseFilter === "all") return quizzes;
    const modIds = new Set(activeCourse.modules.map((m) => m.id));
    return quizzes.filter((q) => modIds.has(q.moduleId));
  }, [quizzes, courseFilter, activeCourse]);

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Badge variant="mint">Evaluasi & Pemahaman Konsep</Badge>
            <h1 className="mt-1 text-2xl font-bold text-brand-primary flex items-center gap-2">
              <Sparkles className="h-6 w-6" />
              Flashcards & Quiz Center
            </h1>
            <p className="text-sm text-brand-muted">
              Latih hafalan simplisia, instrumen analisis, singkatan resep, dan uji kompetensi lintas 15 mata kuliah.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={tab === "flashcards" ? "primary" : "outline"}
              onClick={() => setTab("flashcards")}
            >
              Flashcard Dek ({filteredFlashcards.length})
            </Button>
            <Button
              size="sm"
              variant={tab === "quiz" ? "primary" : "outline"}
              onClick={() => setTab("quiz")}
            >
              Bank Kuis ({filteredQuizzes.length})
            </Button>
          </div>
        </div>

        <Card className="p-4 max-w-md">
          <Select
            label="Filter Berdasarkan Mata Kuliah"
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
          >
            <option value="all">Semua 15 Mata Kuliah</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </Select>
        </Card>

        {tab === "flashcards" ? (
          <FlashcardDeck
            cards={filteredFlashcards.length ? filteredFlashcards : flashcards}
            title="Dek Flashcard Kefarmasian"
          />
        ) : (
          <QuizEngine
            courseId={activeCourse.id}
            courseName={courseFilter === "all" ? "Kuis Komprehensif Farmasi" : activeCourse.name}
            moduleId={activeModule?.id ?? "mod-all"}
            moduleTitle={courseFilter === "all" ? "Latihan Gabungan 15 Mata Kuliah" : activeModule?.title ?? activeCourse.name}
            questions={filteredQuizzes}
          />
        )}
      </div>
    </AppShell>
  );
}
