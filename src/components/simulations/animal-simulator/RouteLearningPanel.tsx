"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AnimalRouteSpec, AnimalSpeciesModel } from "@/data/animalRoutes";
import { Badge, Button, Card, ScientificNotice } from "@/components/ui/Primitives";

export function RouteLearningPanel({
  route,
  species,
  guidedStep,
  onGuidedStepChange,
}: {
  route: AnimalRouteSpec;
  species: AnimalSpeciesModel;
  guidedStep: number;
  onGuidedStepChange: (step: number) => void;
}) {
  const [sectionTab, setSectionTab] = useState<
    "overview" | "pk" | "welfare" | "references"
  >("overview");

  // Compare selected route vs IV reference plasma curve (Shargel / FFUI MEC-MTC concept)
  const pkCurveData = useMemo(() => {
    const pts: { t: number; selected: number; ivRef: number }[] = [];
    const ke = 0.25;
    for (let t = 0; t <= 8; t += 0.25) {
      const ivRef = 100 * Math.exp(-ke * t);
      const selected =
        route.id === "iv"
          ? ivRef
          : ((100 * route.pkProfile.f * route.pkProfile.ka) /
              Math.max(0.1, route.pkProfile.ka - ke)) *
            (Math.exp(-ke * t) - Math.exp(-route.pkProfile.ka * t));
      pts.push({
        t: Number(t.toFixed(2)),
        selected: Math.max(0, Number(selected.toFixed(1))),
        ivRef: Math.max(0, Number(ivRef.toFixed(1))),
      });
    }
    return pts;
  }, [route]);

  const currentGuided =
    route.guidedSteps.find((g) => g.step === guidedStep) ?? route.guidedSteps[0];

  return (
    <div className="space-y-5">
      {/* 7-Step Guided Learning Mode Stepper */}
      <Card className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold text-brand-primary flex items-center gap-1.5">
            <Sparkles className="h-4 w-4" />
            Mode Belajar Terpandu (7 Langkah — {route.shortCode})
          </p>
          <span className="text-[11px] text-brand-muted">
            Langkah {guidedStep} dari 7
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
          {route.guidedSteps.map((st) => (
            <button
              key={st.step}
              onClick={() => onGuidedStepChange(st.step)}
              className={`rounded-xl border px-2.5 py-2 text-left text-[11px] transition-all ${
                st.step === guidedStep
                  ? "border-brand-primary bg-brand-primary text-white font-semibold"
                  : st.step < guidedStep
                  ? "border-brand-secondary bg-brand-accent/60 text-brand-primary"
                  : "border-brand-border bg-white text-brand-muted hover:bg-brand-bg"
              }`}
            >
              <span className="block text-[10px] opacity-80">STEP {st.step}</span>
              <span className="line-clamp-1">{st.title}</span>
            </button>
          ))}
        </div>

        <div className="rounded-xl bg-brand-bg px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
          <div>
            <strong className="text-brand-primary">
              Step {currentGuided.step} — {currentGuided.title}:
            </strong>{" "}
            <span className="text-brand-text">{currentGuided.summary}</span>
          </div>
          {guidedStep < 7 && (
            <Button
              size="sm"
              variant="secondary"
              onClick={() => onGuidedStepChange(guidedStep + 1)}
            >
              Lanjut Step {guidedStep + 1}
            </Button>
          )}
        </div>
      </Card>

      {/* Comprehensive Learning Panel A-H */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border pb-3">
          <div>
            <h3 className="text-base font-bold text-brand-primary flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Panel Pembelajaran Ilmiah (A–H): {route.indonesianName}
            </h3>
            <p className="text-xs text-brand-muted">
              Batas volume acuan ({species === "rat" ? "Tikus 200 g" : "Mencit 20–30 g"}):{" "}
              <strong>
                {species === "rat" ? route.maxRefVolumeRat : route.maxRefVolumeMouse}
              </strong>
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "overview", label: "A–C. Definisi & Anatomi" },
              { id: "pk", label: "D–E. Farmakologi & Kurva PK" },
              { id: "welfare", label: "F–G. Risiko & Kesejahteraan 3Rs" },
              { id: "references", label: "H. Referensi" },
            ].map((t) => (
              <Button
                key={t.id}
                size="sm"
                variant={sectionTab === t.id ? "primary" : "outline"}
                onClick={() => setSectionTab(t.id as typeof sectionTab)}
              >
                {t.label}
              </Button>
            ))}
          </div>
        </div>

        {sectionTab === "overview" && (
          <div className="grid md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-xl border border-brand-border p-4 space-y-2">
              <Badge variant="mint">A. Definisi Rute</Badge>
              <p className="text-brand-text leading-relaxed">
                {route.learningPanel.definition}
              </p>
              <Badge variant="mint" className="mt-2">B. Lokasi Anatomis</Badge>
              <p className="text-brand-text leading-relaxed">
                {route.learningPanel.anatomicalLocation}
              </p>
            </div>
            <div className="rounded-xl border border-brand-border p-4 space-y-2">
              <Badge variant="mint">C. Tujuan Pemilihan Peneliti</Badge>
              <p className="text-brand-text leading-relaxed">
                {route.learningPanel.purpose}
              </p>
              <Badge variant="outline" className="mt-2">Konsep Peralatan</Badge>
              <p className="text-brand-text leading-relaxed">
                {route.equipmentConcept}
              </p>
              <div className="pt-2">
                <p className="font-semibold text-brand-primary mb-1">Tujuan Pembelajaran Modul:</p>
                <ul className="space-y-1">
                  {route.learningObjectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 text-brand-muted">
                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-primary shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {sectionTab === "pk" && (
          <div className="grid lg:grid-cols-12 gap-5 items-start">
            <div className="lg:col-span-6 space-y-3 text-xs">
              <Badge variant="mint">D. Implikasi Farmakologis</Badge>
              <div className="rounded-xl bg-brand-bg p-3.5 space-y-1.5">
                <p><strong>Absorpsi:</strong> {route.learningPanel.pharmacologicalImplications.absorption}</p>
                <p><strong>Bioavailabilitas:</strong> {route.learningPanel.pharmacologicalImplications.bioavailability}</p>
                <p><strong>Onset Kerja:</strong> {route.learningPanel.pharmacologicalImplications.onset}</p>
                <p><strong>Distribusi:</strong> {route.learningPanel.pharmacologicalImplications.distribution}</p>
                <p><strong>First-Pass Metabolism:</strong> {route.learningPanel.pharmacologicalImplications.firstPassMetabolism}</p>
                <p><strong>Efek Lokal vs Sistemik:</strong> {route.learningPanel.pharmacologicalImplications.localVsSystemic}</p>
              </div>
              <Badge variant="outline">E. Keuntungan &amp; Keterbatasan</Badge>
              <div className="grid sm:grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-brand-border p-3 space-y-1">
                  <p className="font-semibold text-brand-success">Keuntungan:</p>
                  {route.learningPanel.advantages.map((a, i) => (
                    <p key={i}>• {a}</p>
                  ))}
                </div>
                <div className="rounded-xl border border-brand-border p-3 space-y-1">
                  <p className="font-semibold text-[#8A5B09]">Keterbatasan:</p>
                  {route.learningPanel.limitations.map((l, i) => (
                    <p key={i}>• {l}</p>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-brand-primary">
                  Perbandingan Profil Konsentrasi Plasma ({route.shortCode} vs Referensi IV)
                </p>
                <Badge variant="outline">Model MEC–MTC (Shargel / FFUI)</Badge>
              </div>
              <div className="h-64 rounded-xl border border-brand-border p-2 bg-white">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={pkCurveData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                    <XAxis dataKey="t" tick={{ fontSize: 11 }} />
                    <YAxis domain={[0, 110]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <ReferenceLine y={25} stroke="#1F6E58" strokeDasharray="4 4" label={{ value: "MEC", fontSize: 10 }} />
                    <ReferenceLine y={90} stroke="#C24E4E" strokeDasharray="4 4" label={{ value: "MTC", fontSize: 10 }} />
                    <Line
                      type="monotone"
                      dataKey="ivRef"
                      name="Referensi IV (F=100%)"
                      stroke="#94A3B8"
                      strokeDasharray="4 4"
                      strokeWidth={1.8}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="selected"
                      name={`Rute ${route.shortCode}`}
                      stroke="#153D35"
                      strokeWidth={2.5}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {sectionTab === "welfare" && (
          <div className="grid md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-xl border border-[#E9C985] bg-brand-warning-bg/55 p-4 space-y-2">
              <p className="font-bold text-[#8A5B09] flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4" />
                F. Potensi Komplikasi &amp; Kesalahan Teknis
              </p>
              <ul className="space-y-1.5 text-brand-text">
                {route.learningPanel.potentialComplications.map((c, i) => (
                  <li key={i}>• {c}</li>
                ))}
              </ul>
              <div className="mt-2 rounded-lg bg-white/80 p-3 border border-[#E9C985]">
                <p className="font-semibold text-brand-primary">Studi Kasus Kesalahan Umum:</p>
                <p className="mt-0.5 text-brand-muted">{route.commonErrorCase.scenario}</p>
                <p className="mt-1 text-brand-error"><strong>Dampak:</strong> {route.commonErrorCase.whyHarmful}</p>
                <p className="mt-1 text-brand-success"><strong>Prinsip Benar:</strong> {route.commonErrorCase.correctPrinciple}</p>
              </div>
            </div>

            <div className="rounded-xl border border-brand-secondary bg-brand-accent/40 p-4 space-y-2.5">
              <p className="font-bold text-brand-primary flex items-center gap-1.5">
                <HeartHandshake className="h-4 w-4" />
                G. Kesejahteraan Hewan &amp; Prinsip 3Rs
              </p>
              <p className="text-brand-text leading-relaxed">
                {route.learningPanel.animalWelfare}
              </p>
              <ScientificNotice variant="info" title="Replacement, Reduction, Refinement (3Rs)">
                Simulator virtual PHARMLAB mendukung pelatihan awal mahasiswa tanpa penggunaan hewan hidup (<em>Replacement</em>) dan meningkatkan kesiapan kompetensi sebelum praktik laboratorium terawasi (<em>Reduction &amp; Refinement</em>).
              </ScientificNotice>
            </div>
          </div>
        )}

        {sectionTab === "references" && (
          <div className="space-y-3 text-xs">
            <Badge variant="mint">H. Referensi Ilmiah &amp; Pedoman Etik Terverifikasi</Badge>
            <ul className="space-y-2">
              {route.learningPanel.references.map((ref, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-brand-border bg-brand-bg/50 px-3.5 py-2.5 text-brand-text"
                >
                  {i + 1}. {ref}
                </li>
              ))}
            </ul>
            <ScientificNotice variant="warning" title="Penegasan Regulasi &amp; Supervisi">
              <span className="flex items-start gap-1.5">
                <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
                <span>
                  Simulator ini merupakan visualisasi anatomi edukatif dan <strong>bukan</strong> otorisasi untuk melakukan tindakan pada hewan hidup. Seluruh prosedur invasif nyata wajib dilakukan oleh personel terlatih di bawah supervisi dan persetujuan protokol etik hewan (IACUC / Komisi Etik Riset Indonesia).
                </span>
              </span>
            </ScientificNotice>
          </div>
        )}
      </Card>
    </div>
  );
}
