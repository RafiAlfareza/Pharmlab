"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  ClipboardCheck,
  Gauge,
  Wrench,
} from "lucide-react";
import { Badge, Button, Card, ScientificNotice } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";
import {
  FARFIS_PRACTICUMS,
  type FarfisPracticumId,
} from "@/data/physicalPharmacyPracticums";
import {
  EmulsificationInstrumentSim,
  MicromeriticsInstrumentSim,
  SolubilityInstrumentSim,
  type FarfisTelemetry,
} from "./farfis/PracticumToolsPartA";
import {
  DissolutionUspSim,
  DuNouyTensiometerSim,
  RheologyBrookfieldSim,
  StabilityArrheniusSim,
} from "./farfis/PracticumToolsPartB";

export function PhysicalPharmacySimulator({
  courseId,
  courseName,
  moduleId,
  moduleTitle,
}: {
  courseId: string;
  courseName: string;
  moduleId: string;
  moduleTitle: string;
}) {
  const { saveSimulationResult } = useLabData();
  const [activeId, setActiveId] = useState<FarfisPracticumId>("kelarutan");
  const [checkedOps, setCheckedOps] = useState<Record<string, number[]>>({});
  const [telemetryByPracticum, setTelemetryByPracticum] = useState<
    Partial<Record<FarfisPracticumId, FarfisTelemetry>>
  >({});
  const [visitedIds, setVisitedIds] = useState<FarfisPracticumId[]>(["kelarutan"]);
  const [savedNotice, setSavedNotice] = useState(false);

  const activeIdx = FARFIS_PRACTICUMS.findIndex((p) => p.id === activeId);
  const activeSpec = FARFIS_PRACTICUMS[activeIdx] ?? FARFIS_PRACTICUMS[0];
  const checkedForActive = checkedOps[activeId] ?? [];

  const selectPracticum = (id: FarfisPracticumId) => {
    setActiveId(id);
    setVisitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setSavedNotice(false);
  };

  const toggleOpStep = (idx: number) => {
    setCheckedOps((prev) => {
      const current = prev[activeId] ?? [];
      const next = current.includes(idx)
        ? current.filter((i) => i !== idx)
        : [...current, idx];
      return { ...prev, [activeId]: next };
    });
  };

  const handleTelemetry = (id: FarfisPracticumId, data: FarfisTelemetry) => {
    setTelemetryByPracticum((prev) => ({ ...prev, [id]: data }));
    setSavedNotice(false);
  };

  const latestTelemetry = telemetryByPracticum[activeId];

  const sopDoneCount = checkedForActive.length;
  const sopTotalCount = activeSpec.operatingSteps.length;

  const practicedInstrumentsCount = useMemo(
    () => Object.keys(telemetryByPracticum).length,
    [telemetryByPracticum]
  );

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "physical_pharmacy",
      parameters: {
        Praktikum: activeSpec.title,
        "Instrumen Utama": activeSpec.instrumentName,
        ...(latestTelemetry?.details ?? {}),
      },
      materialsUsed: [
        activeSpec.instrumentName,
        ...visitedIds.map(
          (id) => FARFIS_PRACTICUMS.find((p) => p.id === id)?.instrumentName ?? id
        ),
      ],
      calculationResults: {
        [latestTelemetry?.summaryLabel ?? "Hasil Instrumen"]:
          latestTelemetry?.summaryValue ?? "Simulasi SOP diperiksa",
        "SOP Penggunaan Alat": `${sopDoneCount}/${sopTotalCount} langkah terverifikasi`,
        "Praktikum Dieksplorasi": `${visitedIds.length}/7 praktikum (${practicedInstrumentsCount} dengan data ukur)`,
      },
      outcomeSummary: `Simulasi Penggunaan Alat Farmasi Fisika (${activeSpec.title}) dengan ${activeSpec.instrumentName} selesai diverifikasi.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice variant="info" title="Laboratorium Instrumen Farmasi Fisika — Simulasi Penggunaan Alat 7 Praktikum">
        Pilih salah satu dari 7 praktikum Farmasi Fisika, pelajari langkah kalibrasi &amp; SOP instrumen di panel kiri, lalu operasikan langsung alat ukur virtual pada panel kanan untuk merekam data pengukuran.
      </ScientificNotice>

      {/* 7 Practicum Navigation Strip */}
      <Card className="p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-brand-primary">
            Pilih Topik Praktikum &amp; Instrumen ({visitedIds.length}/7 dibuka):
          </span>
          <Badge variant="mint">Instrumen ke-{activeSpec.number} dari 7</Badge>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FARFIS_PRACTICUMS.map((pr) => {
            const isActive = pr.id === activeId;
            const hasData = Boolean(telemetryByPracticum[pr.id]);
            return (
              <button
                key={pr.id}
                onClick={() => selectPracticum(pr.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? "border-brand-primary bg-brand-primary text-white shadow-sm"
                    : hasData
                    ? "border-brand-success/50 bg-brand-success-bg/70 text-brand-primary"
                    : "border-brand-border bg-white text-brand-text hover:bg-brand-bg"
                }`}
              >
                <Gauge className="h-3.5 w-3.5" />
                {pr.shortLabel}
                {hasData && !isActive && <span className="text-[10px]">✓</span>}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Split Workspace: Left = Calibration & SOP Checklist, Right = Live Instrument Simulation */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* LEFT PANEL: Calibration & Instrument Operating SOP */}
        <Card className="lg:col-span-4 p-5 space-y-4">
          <div className="border-b border-brand-border pb-3">
            <Badge variant="outline">Praktikum {activeSpec.number}</Badge>
            <h3 className="mt-1.5 text-sm font-bold text-brand-primary">{activeSpec.title}</h3>
            <p className="mt-1 text-xs font-semibold text-brand-primary flex items-start gap-1.5">
              <Wrench className="h-3.5 w-3.5 mt-0.5 shrink-0" />
              <span>{activeSpec.instrumentName}</span>
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-brand-primary">Tujuan Penggunaan Alat:</p>
            <p className="text-xs text-brand-text leading-relaxed">{activeSpec.objective}</p>
          </div>

          <div className="rounded-xl bg-brand-bg p-3.5 space-y-1.5">
            <p className="text-xs font-semibold text-brand-primary">
              Persiapan &amp; Kalibrasi Sebelum Operasi:
            </p>
            <ul className="list-disc pl-4 space-y-1 text-[11px] text-brand-text">
              {activeSpec.calibrationSteps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-brand-primary flex items-center gap-1.5">
                <ClipboardCheck className="h-3.5 w-3.5" />
                Checklist SOP Operasi Alat ({sopDoneCount}/{sopTotalCount}):
              </span>
            </div>
            <div className="space-y-1.5">
              {activeSpec.operatingSteps.map((step, idx) => {
                const checked = checkedForActive.includes(idx);
                return (
                  <button
                    key={idx}
                    onClick={() => toggleOpStep(idx)}
                    className={`w-full flex items-start gap-2 rounded-lg border px-2.5 py-2 text-left text-[11px] transition-colors ${
                      checked
                        ? "border-brand-success/50 bg-brand-success-bg/70 text-brand-primary"
                        : "border-brand-border bg-white text-brand-text hover:bg-brand-bg"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] font-bold ${
                        checked
                          ? "border-brand-success bg-brand-success text-white"
                          : "border-brand-border text-brand-muted"
                      }`}
                    >
                      {checked ? "✓" : idx + 1}
                    </span>
                    <span>{step}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 space-y-1">
            <p className="text-xs font-semibold text-amber-800 flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5" />
              Kesalahan Fatal Penggunaan Alat:
            </p>
            <ul className="list-disc pl-4 space-y-1 text-[11px] text-amber-900">
              {activeSpec.commonErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        </Card>

        {/* RIGHT PANEL: Active Instrument Virtual Simulator */}
        <Card className="lg:col-span-8 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border pb-3">
            <div>
              <h4 className="text-sm font-bold text-brand-primary">
                Meja Instrumen Virtual — {activeSpec.instrumentName}
              </h4>
              <p className="text-[11px] text-brand-muted">
                Operasikan kontrol alat di bawah ini dan amati pembacaan terkalibrasi secara real-time.
              </p>
            </div>
            {latestTelemetry && (
              <Badge variant="success">
                {latestTelemetry.summaryLabel}: {latestTelemetry.summaryValue}
              </Badge>
            )}
          </div>

          {activeId === "kelarutan" && (
            <SolubilityInstrumentSim
              onUpdate={(t) => handleTelemetry("kelarutan", t)}
            />
          )}
          {activeId === "emulsifikasi" && (
            <EmulsificationInstrumentSim
              onUpdate={(t) => handleTelemetry("emulsifikasi", t)}
            />
          )}
          {activeId === "mikromeritik" && (
            <MicromeriticsInstrumentSim
              onUpdate={(t) => handleTelemetry("mikromeritik", t)}
            />
          )}
          {activeId === "rheologi" && (
            <RheologyBrookfieldSim
              onUpdate={(t) => handleTelemetry("rheologi", t)}
            />
          )}
          {activeId === "stabilitas" && (
            <StabilityArrheniusSim
              onUpdate={(t) => handleTelemetry("stabilitas", t)}
            />
          )}
          {activeId === "tegangan_permukaan" && (
            <DuNouyTensiometerSim
              onUpdate={(t) => handleTelemetry("tegangan_permukaan", t)}
            />
          )}
          {activeId === "disolusi" && (
            <DissolutionUspSim
              onUpdate={(t) => handleTelemetry("disolusi", t)}
            />
          )}

          {/* Footer Navigation + Save to Canvas */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-brand-border">
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={activeIdx <= 0}
                onClick={() => selectPracticum(FARFIS_PRACTICUMS[activeIdx - 1].id)}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Praktikum Sebelumnya
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={activeIdx >= FARFIS_PRACTICUMS.length - 1}
                onClick={() => selectPracticum(FARFIS_PRACTICUMS[activeIdx + 1].id)}
              >
                Praktikum Berikutnya
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            <Button onClick={handleSave}>
              {savedNotice ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Data Alat &amp; Eksperimen Tersimpan
                </>
              ) : (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  Simpan Praktikum Alat ke Canvas
                </>
              )}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
