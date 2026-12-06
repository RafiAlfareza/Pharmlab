"use client";

import React, { useState } from "react";
import { Award, CheckCircle2, ClipboardCheck, Crosshair, GitCompare, XCircle } from "lucide-react";
import {
  ANIMAL_ROUTES,
  AnimalRouteSpec,
  RESEARCH_SCENARIOS,
  RouteId,
} from "@/data/animalRoutes";
import { Badge, Button, Card } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

type ActivityTab =
  | "route_quiz"
  | "site_id"
  | "compartment_match"
  | "scenarios"
  | "sequencing";

const COMPARTMENT_PAIRS: { routeId: RouteId; label: string; target: string }[] = [
  { routeId: "iv", label: "Intravena (IV)", target: "Kompartemen Vaskular (Vena Lateralis Ekor)" },
  { routeId: "ip", label: "Intraperitoneal (IP)", target: "Rongga Peritoneum (Kuadran Kanan Bawah)" },
  { routeId: "im", label: "Intramuskular (IM)", target: "Otot Rangka (Biceps Femoris / Gluteus)" },
  { routeId: "sc", label: "Subkutan (SC)", target: "Jaringan Subkutan / Hipodermis Tengkuk" },
  { routeId: "id", label: "Intradermal (ID)", target: "Lapisan Dermis Kulit (Bleb Terbatas)" },
];

export function RouteLearningActivities({
  courseId,
  courseName,
  moduleId,
  moduleTitle,
  selectedRoute,
  completedRoutes,
  onMarkRouteCompleted,
}: {
  courseId: string;
  courseName: string;
  moduleId: string;
  moduleTitle: string;
  selectedRoute: AnimalRouteSpec;
  completedRoutes: RouteId[];
  onMarkRouteCompleted: (routeId: RouteId) => void;
}) {
  const { saveQuizAttempt } = useLabData();
  const [actTab, setActTab] = useState<ActivityTab>("route_quiz");

  // 1. Route Quiz state
  const [routeAnswers, setRouteAnswers] = useState<Record<string, string>>({});
  const [routeQuizSubmitted, setRouteQuizSubmitted] = useState(false);

  // 2. Site Identification challenge state
  const [siteTargetId, setSiteTargetId] = useState<RouteId>(selectedRoute.id);
  const [sitePickedId, setSitePickedId] = useState<RouteId | null>(null);

  // 3. Compartment matching state
  const [matchSelections, setMatchSelections] = useState<Record<string, string>>({});
  const [matchChecked, setMatchChecked] = useState(false);

  // 4. Scenario state
  const [scenarioAnswers, setScenarioAnswers] = useState<Record<string, RouteId>>({});
  const [scenarioChecked, setScenarioChecked] = useState(false);

  // 5. Step sequencing state
  const targetSeq = ["Persiapan", "Identifikasi Anatomis", "Konsep Administrasi", "Observasi Pasca-Administrasi", "Dokumentasi"];
  const shuffledOptions = ["Konsep Administrasi", "Dokumentasi", "Persiapan", "Observasi Pasca-Administrasi", "Identifikasi Anatomis"];
  const [pickedSeq, setPickedSeq] = useState<string[]>([]);
  const seqCorrect =
    pickedSeq.length === targetSeq.length &&
    pickedSeq.every((s, idx) => s === targetSeq[idx]);

  const handleSubmitRouteQuiz = () => {
    const qs = selectedRoute.quizQuestions;
    const correctCount = qs.filter((q) => {
      const chosen = routeAnswers[q.id];
      return q.options.some((o) => o.key === chosen && o.isCorrect);
    }).length;
    const maxScore = qs.length * 10;
    const score = correctCount * 10;
    const pct = maxScore > 0 ? Math.round((score / maxScore) * 100) : 100;

    setRouteQuizSubmitted(true);
    onMarkRouteCompleted(selectedRoute.id);

    saveQuizAttempt({
      courseId,
      courseName,
      moduleId: `${moduleId}-${selectedRoute.id}`,
      moduleTitle: `${moduleTitle} — Rute ${selectedRoute.shortCode}`,
      difficulty: "intermediate",
      score,
      maxScore,
      percentage: pct,
      timeSpentSeconds: 60,
    });
  };

  return (
    <Card className="p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border pb-3">
        <div>
          <h3 className="text-base font-bold text-brand-primary flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4" />
            Aktivitas Pembelajaran &amp; Asesmen Rute Hewan Uji
          </h3>
          <p className="text-xs text-brand-muted">
            Rute diselesaikan: <strong>{completedRoutes.length} / {ANIMAL_ROUTES.length}</strong> rute
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: "route_quiz", label: `Kuis Rute ${selectedRoute.shortCode}` },
            { id: "site_id", label: "Identifikasi Lokasi" },
            { id: "compartment_match", label: "Cocokkan Jaringan" },
            { id: "scenarios", label: "Skenario Riset" },
            { id: "sequencing", label: "Urutan Prosedur" },
          ].map((t) => (
            <Button
              key={t.id}
              size="sm"
              variant={actTab === t.id ? "primary" : "outline"}
              onClick={() => setActTab(t.id as ActivityTab)}
            >
              {t.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Tab 1: Route-Specific Knowledge Quiz + Summary */}
      {actTab === "route_quiz" && (
        <div className="space-y-4">
          <div className="rounded-xl bg-brand-bg p-3.5 text-xs flex flex-wrap items-center justify-between gap-2">
            <div>
              <strong className="text-brand-primary">Ringkasan Rute {selectedRoute.name}:</strong>{" "}
              <span className="text-brand-muted">
                Kompartemen target: {selectedRoute.targetCompartment} • {selectedRoute.pkProfile.onsetSummary}
              </span>
            </div>
            {completedRoutes.includes(selectedRoute.id) && (
              <Badge variant="success">Rute Selesai ✓</Badge>
            )}
          </div>

          {selectedRoute.quizQuestions.map((q, idx) => {
            const chosenKey = routeAnswers[q.id];
            const isCorrect = q.options.some((o) => o.key === chosenKey && o.isCorrect);
            return (
              <div key={q.id} className="rounded-xl border border-brand-border p-4 space-y-2.5">
                <div className="flex items-center gap-2">
                  <Badge variant="mint">Soal {idx + 1}</Badge>
                  <Badge variant="outline">{q.category}</Badge>
                </div>
                <p className="text-xs sm:text-sm font-medium text-brand-text">{q.question}</p>
                <div className="space-y-1.5">
                  {q.options.map((opt) => {
                    const selected = chosenKey === opt.key;
                    return (
                      <button
                        key={opt.key}
                        disabled={routeQuizSubmitted}
                        onClick={() =>
                          setRouteAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                        }
                        className={`w-full rounded-xl border px-3 py-2 text-left text-xs flex items-center justify-between ${
                          routeQuizSubmitted
                            ? opt.isCorrect
                              ? "border-brand-success bg-brand-success-bg text-brand-success font-semibold"
                              : selected
                              ? "border-brand-error bg-brand-error-bg text-brand-error"
                              : "border-brand-border opacity-75"
                            : selected
                            ? "border-brand-primary bg-brand-accent/60 font-semibold"
                            : "border-brand-border hover:bg-brand-bg"
                        }`}
                      >
                        <span>
                          <strong>{opt.key}.</strong> {opt.text}
                        </span>
                        {routeQuizSubmitted && opt.isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                        {routeQuizSubmitted && selected && !opt.isCorrect && <XCircle className="h-4 w-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                {routeQuizSubmitted && (
                  <p className={`text-xs rounded-lg p-2.5 ${isCorrect ? "bg-brand-success-bg text-brand-success" : "bg-brand-error-bg text-brand-error"}`}>
                    <strong>Penjelasan:</strong> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}

          <div className="flex items-center justify-between">
            {routeQuizSubmitted ? (
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setRouteAnswers({});
                  setRouteQuizSubmitted(false);
                }}
              >
                Ulangi Kuis Rute Ini
              </Button>
            ) : (
              <Button size="sm" onClick={handleSubmitRouteQuiz}>
                <Award className="h-4 w-4" />
                Kirim Jawaban &amp; Tandai Rute Selesai
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Tab 2: Click Anatomical Site Identification */}
      {actTab === "site_id" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs">
              <p className="font-bold text-brand-primary flex items-center gap-1.5">
                <Crosshair className="h-4 w-4" />
                Tantangan Identifikasi Lokasi Anatomis
              </p>
              <p className="text-brand-muted">
                Klik titik anatomis pada ilustrasi tikus yang sesuai untuk rute:{" "}
                <strong className="text-brand-primary">
                  {ANIMAL_ROUTES.find((r) => r.id === siteTargetId)?.indonesianName}
                </strong>
              </p>
            </div>
            <div className="flex flex-wrap gap-1">
              {(["po", "gavage", "iv", "ip", "im", "sc", "id"] as RouteId[]).map((r) => (
                <Button
                  key={r}
                  size="sm"
                  variant={siteTargetId === r ? "secondary" : "outline"}
                  onClick={() => {
                    setSiteTargetId(r);
                    setSitePickedId(null);
                  }}
                >
                  Uji {r.toUpperCase()}
                </Button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-brand-border bg-[#FCFDFB] p-3 max-w-xl mx-auto">
            <svg viewBox="0 0 540 260" className="w-full h-auto">
              <path
                d="M72 132 C84 114 112 104 142 102 C172 98 210 92 256 96 C305 100 342 128 346 166 C348 184 328 196 296 196 C255 196 205 194 158 188 C126 184 102 162 84 148 C72 142 66 138 72 132 Z"
                fill="#EDF1EE"
                stroke="#364A43"
                strokeWidth="2"
              />
              <path d="M342 172 Q415 190 488 220 Q512 228 525 224" fill="none" stroke="#DFBEBA" strokeWidth="8" strokeLinecap="round" />
              {ANIMAL_ROUTES.map((rt) => {
                const pt = rt.hotspotPos.lateral;
                const picked = sitePickedId === rt.id;
                const isTarget = rt.id === siteTargetId;
                return (
                  <g
                    key={rt.id}
                    onClick={() => setSitePickedId(rt.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={10}
                      fill={
                        sitePickedId
                          ? isTarget
                            ? "#1F6E58"
                            : picked
                            ? "#C24E4E"
                            : "#FFFFFF"
                          : "#FFFFFF"
                      }
                      stroke="#153D35"
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x}
                      y={pt.y + 3}
                      textAnchor="middle"
                      fontSize="7.5"
                      fontWeight="bold"
                      fill={sitePickedId && (isTarget || picked) ? "#FFFFFF" : "#153D35"}
                    >
                      ?
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {sitePickedId && (
            <div
              className={`rounded-xl p-3 text-xs ${
                sitePickedId === siteTargetId
                  ? "bg-brand-success-bg text-brand-success"
                  : "bg-brand-error-bg text-brand-error"
              }`}
            >
              {sitePickedId === siteTargetId ? (
                <span>
                  ✓ Tepat! Anda memilih lokasi{" "}
                  <strong>{ANIMAL_ROUTES.find((r) => r.id === siteTargetId)?.targetCompartment}</strong>.
                </span>
              ) : (
                <span>
                  ✗ Titik yang Anda klik adalah untuk rute{" "}
                  <strong>{ANIMAL_ROUTES.find((r) => r.id === sitePickedId)?.name}</strong>. Coba cari lokasi target{" "}
                  <strong>{ANIMAL_ROUTES.find((r) => r.id === siteTargetId)?.targetCompartment}</strong>.
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Match Routes to Tissue Compartments */}
      {actTab === "compartment_match" && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-brand-primary flex items-center gap-1.5">
            <GitCompare className="h-4 w-4" />
            Cocokkan 5 Rute Injeksi (IV, IP, IM, SC, ID) dengan Kompartemen Jaringan Tujuannya
          </p>
          <div className="space-y-2.5">
            {COMPARTMENT_PAIRS.map((pair) => {
              const chosen = matchSelections[pair.routeId] ?? "";
              const correct = chosen === pair.target;
              return (
                <div
                  key={pair.routeId}
                  className="grid sm:grid-cols-12 gap-2 items-center rounded-xl border border-brand-border p-3 text-xs"
                >
                  <div className="sm:col-span-4 font-bold text-brand-primary">
                    {pair.label}
                  </div>
                  <div className="sm:col-span-6">
                    <select
                      value={chosen}
                      onChange={(e) => {
                        setMatchChecked(false);
                        setMatchSelections((prev) => ({
                          ...prev,
                          [pair.routeId]: e.target.value,
                        }));
                      }}
                      className="w-full rounded-lg border border-brand-border bg-white px-2.5 py-1.5 text-xs"
                    >
                      <option value="">-- Pilih Kompartemen Jaringan --</option>
                      {COMPARTMENT_PAIRS.map((opt) => (
                        <option key={opt.target} value={opt.target}>
                          {opt.target}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2 text-right">
                    {matchChecked && (
                      <Badge variant={correct ? "success" : "error"}>
                        {correct ? "Benar" : "Keliru"}
                      </Badge>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <Button size="sm" onClick={() => setMatchChecked(true)}>
            Periksa Pencocokan Kompartemen
          </Button>
        </div>
      )}

      {/* Tab 4: Fictional Research Scenarios */}
      {actTab === "scenarios" && (
        <div className="space-y-3">
          <p className="text-xs font-bold text-brand-primary">
            Pilih Rute Administrasi Paling Tepat untuk Skenario Riset Praklinik Berikut
          </p>
          {RESEARCH_SCENARIOS.map((scn, idx) => {
            const chosen = scenarioAnswers[scn.id];
            const ok = chosen === scn.bestRoute;
            return (
              <div key={scn.id} className="rounded-xl border border-brand-border p-4 space-y-2 text-xs">
                <p className="font-semibold text-brand-primary">
                  Skenario {idx + 1}: <span className="font-normal text-brand-text">{scn.scenario}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {scn.options.map((opt) => (
                    <Button
                      key={opt.routeId}
                      size="sm"
                      variant={chosen === opt.routeId ? "primary" : "outline"}
                      onClick={() => {
                        setScenarioChecked(false);
                        setScenarioAnswers((p) => ({ ...p, [scn.id]: opt.routeId }));
                      }}
                    >
                      {opt.label}
                    </Button>
                  ))}
                </div>
                {scenarioChecked && (
                  <p className={`rounded-lg p-2.5 ${ok ? "bg-brand-success-bg text-brand-success" : "bg-brand-error-bg text-brand-error"}`}>
                    {ok ? "✓ Tepat! " : "✗ Kurang tepat. "}
                    {scn.explanation}
                  </p>
                )}
              </div>
            );
          })}
          <Button size="sm" onClick={() => setScenarioChecked(true)}>
            Evaluasi Jawaban Skenario
          </Button>
        </div>
      )}

      {/* Tab 5: Step Sequencing */}
      {actTab === "sequencing" && (
        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <p className="font-bold text-brand-primary">
              Urutkan 5 Tahap Umum Prosedur Administrasi Hewan Uji dari Awal hingga Akhir:
            </p>
            <Button size="sm" variant="ghost" onClick={() => setPickedSeq([])}>
              Reset Urutan
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {shuffledOptions.map((item) => {
              const pos = pickedSeq.indexOf(item);
              return (
                <Button
                  key={item}
                  size="sm"
                  variant={pos >= 0 ? "primary" : "outline"}
                  onClick={() =>
                    setPickedSeq((prev) =>
                      prev.includes(item)
                        ? prev.filter((x) => x !== item)
                        : [...prev, item]
                    )
                  }
                >
                  {pos >= 0 ? `#${pos + 1} ` : ""}
                  {item}
                </Button>
              );
            })}
          </div>
          {pickedSeq.length === targetSeq.length && (
            <div
              className={`rounded-xl p-3 ${
                seqCorrect
                  ? "bg-brand-success-bg text-brand-success"
                  : "bg-brand-error-bg text-brand-error"
              }`}
            >
              {seqCorrect
                ? "✓ Urutan Prosedur Benar: Persiapan → Identifikasi Anatomis → Konsep Administrasi → Observasi Pasca-Administrasi → Dokumentasi."
                : "✗ Urutan belum sesuai. Pastikan mulai dari Persiapan dan diakhiri Dokumentasi."}
            </div>
          )}
        </div>
      )}
    </Card>
  );
}
