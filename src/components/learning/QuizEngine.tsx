"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Award, CheckCircle2, Clock, RefreshCw, Shuffle, XCircle } from "lucide-react";
import { DifficultyLevel, QuizQuestion } from "@/lib/types";
import { Badge, Button, Card, Input, ScientificNotice } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

export function QuizEngine({
  courseId,
  courseName,
  moduleId,
  moduleTitle,
  questions,
}: {
  courseId: string;
  courseName: string;
  moduleId: string;
  moduleTitle: string;
  questions: QuizQuestion[];
}) {
  const { saveQuizAttempt, quizAttempts } = useLabData();
  const [difficulty, setDifficulty] = useState<DifficultyLevel | "all">("all");
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [seed, setSeed] = useState(0);

  const filtered = useMemo(() => {
    const base =
      difficulty === "all"
        ? questions
        : questions.filter((q) => q.difficulty === difficulty);
    if (seed === 0) return base;
    return [...base].sort((a, b) => (a.id.charCodeAt(2) + seed) % 7 - (b.id.charCodeAt(2) + seed) % 7);
  }, [questions, difficulty, seed]);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [orderSelections, setOrderSelections] = useState<Record<string, number[]>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!timerEnabled || submitted) return;
    const t = setInterval(() => setSecondsElapsed((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [timerEnabled, submitted]);

  const isQuestionCorrect = (q: QuizQuestion): boolean => {
    if (q.questionType === "calculation" && q.numericAnswer) {
      const val = Number(answers[q.id]);
      if (Number.isNaN(val)) return false;
      return Math.abs(val - q.numericAnswer.value) <= q.numericAnswer.tolerance;
    }
    if (q.questionType === "procedure_ordering" && q.correctOrder) {
      const chosen = orderSelections[q.id] ?? [];
      return (
        chosen.length === q.correctOrder.length &&
        chosen.every((v, i) => v === q.correctOrder![i])
      );
    }
    const chosenId = answers[q.id];
    return Boolean(q.options?.find((o) => o.id === chosenId && o.isCorrect));
  };

  const handleSubmitAll = () => {
    if (filtered.length === 0) return;
    const nextChecked: Record<string, boolean> = {};
    let score = 0;
    let maxScore = 0;
    for (const q of filtered) {
      nextChecked[q.id] = true;
      maxScore += q.points;
      if (isQuestionCorrect(q)) score += q.points;
    }
    setChecked(nextChecked);
    setSubmitted(true);
    const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 0;
    saveQuizAttempt({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      difficulty,
      score,
      maxScore,
      percentage: pct,
      timeSpentSeconds: secondsElapsed,
    });
  };

  const handleRetake = () => {
    setAnswers({});
    setChecked({});
    setOrderSelections({});
    setSubmitted(false);
    setSecondsElapsed(0);
    setSeed((s) => s + 1);
  };

  const moduleHistory = quizAttempts.filter((a) => a.moduleId === moduleId);

  if (questions.length === 0) {
    return (
      <ScientificNotice variant="info" title="Kuis Modul">
        Belum ada butir soal untuk modul ini. Administrator dapat menambahkannya melalui Admin CMS.
      </ScientificNotice>
    );
  }

  return (
    <div className="space-y-4">
      {/* Quiz Toolbar */}
      <Card className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-brand-primary">Tingkat Kesulitan:</span>
          {(["all", "basic", "intermediate", "advanced"] as const).map((lvl) => (
            <Button
              key={lvl}
              size="sm"
              variant={difficulty === lvl ? "primary" : "outline"}
              onClick={() => {
                setDifficulty(lvl);
                handleRetake();
              }}
            >
              {lvl === "all"
                ? "Semua"
                : lvl === "basic"
                ? "Basic"
                : lvl === "intermediate"
                ? "Intermediate"
                : "Advanced"}
            </Button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={timerEnabled ? "secondary" : "outline"}
            onClick={() => setTimerEnabled((t) => !t)}
          >
            <Clock className="h-3.5 w-3.5" />
            {timerEnabled
              ? `${Math.floor(secondsElapsed / 60)}:${String(secondsElapsed % 60).padStart(2, "0")}`
              : "Aktifkan Timer"}
          </Button>
          <Button size="sm" variant="outline" onClick={handleRetake}>
            <Shuffle className="h-3.5 w-3.5" />
            Acak & Ulangi
          </Button>
        </div>
      </Card>

      {filtered.length === 0 ? (
        <Card className="p-6 text-center text-xs text-brand-muted">
          Tidak ada soal pada tingkat kesulitan yang dipilih. Pilih &ldquo;Semua&rdquo; untuk melihat seluruh soal modul.
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((q, idx) => {
            const isVerified = checked[q.id];
            const correct = isQuestionCorrect(q);

            return (
              <Card key={q.id} className="p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="mint">Soal {idx + 1}</Badge>
                    <Badge variant="outline">{q.questionType.replace(/_/g, " ")}</Badge>
                    <Badge variant="outline">{q.difficulty}</Badge>
                  </div>
                  <span className="text-xs font-medium text-brand-muted">{q.points} poin</span>
                </div>

                {q.mediaLabel && (
                  <div className="rounded-xl border border-brand-secondary bg-brand-accent/40 px-3.5 py-2 text-xs font-medium text-brand-primary">
                    Referensi Visual: {q.mediaLabel}
                  </div>
                )}

                {q.chartHint && (
                  <div className="rounded-xl bg-brand-bg p-3 text-xs space-y-1">
                    <p className="font-semibold text-brand-primary">Data Puncak Kromatogram:</p>
                    <div className="flex flex-wrap gap-3 font-mono">
                      {q.chartHint.peaks.map((pk) => (
                        <span key={pk.name}>
                          {pk.name}: tR={pk.tr} mnt, Area={pk.area}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-sm font-medium text-brand-text leading-relaxed">
                  {q.questionText}
                </p>

                {/* Options */}
                {q.options && (
                  <div className="space-y-2">
                    {q.options.map((opt) => {
                      const selected = answers[q.id] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          disabled={isVerified}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all flex items-center justify-between ${
                            isVerified
                              ? opt.isCorrect
                                ? "border-brand-success bg-brand-success-bg text-brand-success font-semibold"
                                : selected
                                ? "border-brand-error bg-brand-error-bg text-brand-error"
                                : "border-brand-border opacity-75"
                              : selected
                              ? "border-brand-primary bg-brand-accent/60 font-semibold text-brand-primary"
                              : "border-brand-border hover:bg-brand-bg"
                          }`}
                        >
                          <span>
                            <strong>{opt.key}.</strong> {opt.text}
                          </span>
                          {isVerified && opt.isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                          {isVerified && selected && !opt.isCorrect && <XCircle className="h-4 w-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Numeric Calculation */}
                {q.questionType === "calculation" && q.numericAnswer && (
                  <div className="flex items-end gap-3 max-w-sm">
                    <Input
                      label={`Jawaban Numerik (${q.numericAnswer.unit})`}
                      type="number"
                      step="0.01"
                      disabled={isVerified}
                      value={answers[q.id] ?? ""}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    />
                  </div>
                )}

                {/* Procedure Ordering */}
                {q.questionType === "procedure_ordering" && q.orderedSteps && (
                  <div className="space-y-2">
                    <p className="text-xs text-brand-muted">
                      Klik langkah secara berurutan dari tahap pertama hingga terakhir:
                    </p>
                    <div className="grid gap-2">
                      {q.orderedSteps.map((st, sIdx) => {
                        const chosenPos = (orderSelections[q.id] ?? []).indexOf(sIdx);
                        return (
                          <button
                            key={sIdx}
                            disabled={isVerified}
                            onClick={() => {
                              const prev = orderSelections[q.id] ?? [];
                              const next = prev.includes(sIdx)
                                ? prev.filter((x) => x !== sIdx)
                                : [...prev, sIdx];
                              setOrderSelections((o) => ({ ...o, [q.id]: next }));
                            }}
                            className={`rounded-xl border px-3 py-2 text-left text-xs flex items-center justify-between ${
                              chosenPos >= 0
                                ? "border-brand-primary bg-brand-accent/60 font-medium"
                                : "border-brand-border hover:bg-brand-bg"
                            }`}
                          >
                            <span>{st}</span>
                            {chosenPos >= 0 && (
                              <Badge variant="default">Urutan #{chosenPos + 1}</Badge>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between pt-1">
                  {!isVerified ? (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setChecked((prev) => ({ ...prev, [q.id]: true }))}
                    >
                      Periksa Jawaban
                    </Button>
                  ) : (
                    <div
                      className={`w-full rounded-xl border p-3 text-xs space-y-1 ${
                        correct
                          ? "border-brand-success/40 bg-brand-success-bg text-brand-success"
                          : "border-brand-error/40 bg-brand-error-bg text-brand-error"
                      }`}
                    >
                      <p className="font-bold">
                        {correct ? "✓ Jawaban Tepat!" : "✗ Belum Tepat"}
                      </p>
                      <p className="text-brand-text">{q.explanation}</p>
                    </div>
                  )}
                </div>
              </Card>
            );
          })}

          <Card className="p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-brand-muted">
              {submitted ? (
                <span className="font-semibold text-brand-primary flex items-center gap-1.5">
                  <Award className="h-4 w-4" />
                  Skor Kuis Tersimpan! Skor: {filtered.filter(isQuestionCorrect).reduce((s, q) => s + q.points, 0)} /{" "}
                  {filtered.reduce((s, q) => s + q.points, 0)}
                </span>
              ) : (
                "Kirim seluruh jawaban untuk merekam skor ke riwayat progres & Personal Canvas Anda."
              )}
            </div>
            <div className="flex gap-2">
              {submitted ? (
                <Button variant="outline" onClick={handleRetake}>
                  <RefreshCw className="h-4 w-4" />
                  Ulangi Kuis
                </Button>
              ) : (
                <Button onClick={handleSubmitAll}>Selesaikan & Simpan Skor Kuis</Button>
              )}
            </div>
          </Card>

          {moduleHistory.length > 0 && (
            <Card className="p-4 space-y-2">
              <p className="text-xs font-bold text-brand-primary">Riwayat Skor Modul Ini</p>
              <div className="flex flex-wrap gap-2">
                {moduleHistory.slice(0, 6).map((att) => (
                  <Badge key={att.id} variant={att.percentage >= 75 ? "success" : "warning"}>
                    {att.percentage}% ({att.score}/{att.maxScore})
                  </Badge>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
