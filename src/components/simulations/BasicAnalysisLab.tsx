"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  FileText,
  FlaskConical,
  Scale,
} from "lucide-react";
import { Badge, Button, Card, Input, ScientificNotice } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";
import { AFD_PRACTICUMS, type AfdTabId } from "@/data/afdPracticums";
import {
  AugSimulator,
  PanSimulator,
  SkdSimulator,
  type AfdTelemetry,
} from "./afd/AfdPracticumsPartA";
import {
  DesSimulator,
  KroSimulator,
  TfkSimulator,
} from "./afd/AfdPracticumsPartB";

export function BasicAnalysisLab({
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
  const [activeId, setActiveId] = useState<AfdTabId>("skd");
  const [visitedIds, setVisitedIds] = useState<AfdTabId[]>(["skd"]);
  const [telemetryByTab, setTelemetryByTab] = useState<
    Partial<Record<AfdTabId, AfdTelemetry>>
  >({});

  // Tab 0 (balance) states
  const [tared, setTared] = useState(false);
  const [doorClosed, setDoorClosed] = useState(true);
  const [targetMassMg, setTargetMassMg] = useState(50);
  const [actualWeighedMg, setActualWeighedMg] = useState(50.0);
  const [flaskVolMl, setFlaskVolMl] = useState(100);
  const [aliquotMl, setAliquotMl] = useState(5);
  const [finalVolMl, setFinalVolMl] = useState(50);

  const [savedNotice, setSavedNotice] = useState(false);

  const activeIdx = AFD_PRACTICUMS.findIndex((p) => p.id === activeId);
  const activeMeta = AFD_PRACTICUMS[activeIdx] ?? AFD_PRACTICUMS[0];

  const stockPpm = (actualWeighedMg / flaskVolMl) * 1000;
  const dilutedPpm = (stockPpm * aliquotMl) / finalVolMl;
  const weighingDeviationPct =
    Math.abs((actualWeighedMg - targetMassMg) / targetMassMg) * 100;

  const selectTab = (id: AfdTabId) => {
    setActiveId(id);
    setVisitedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setSavedNotice(false);
  };

  const handleTelemetry = (id: AfdTabId, data: AfdTelemetry) => {
    setTelemetryByTab((prev) => ({ ...prev, [id]: data }));
    setSavedNotice(false);
  };

  const activeTelemetry = telemetryByTab[activeId];

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "basic_analysis",
      parameters:
        activeId === "balance"
          ? {
              Praktikum: activeMeta.title,
              "Bobot Tertimbang (mg)": actualWeighedMg,
              "Labu Ukur Stok (mL)": flaskVolMl,
              "Pipet Volume (mL)": aliquotMl,
              "Labu Pengenceran (mL)": finalVolMl,
            }
          : {
              Praktikum: activeMeta.title,
              "Berkas Modul Drive": activeMeta.pdfFileName,
              ...(activeTelemetry?.details ?? {}),
            },
      materialsUsed: [
        activeMeta.pdfFileName,
        ...visitedIds.map(
          (id) => AFD_PRACTICUMS.find((p) => p.id === id)?.shortLabel ?? id
        ),
      ],
      calculationResults:
        activeId === "balance"
          ? {
              "Konsentrasi Stok (ppm)": Number(stockPpm.toFixed(2)),
              "Konsentrasi Akhir (ppm)": Number(dilutedPpm.toFixed(2)),
            }
          : {
              [activeTelemetry?.summaryLabel ?? "Hasil Pengamatan"]:
                activeTelemetry?.summaryValue ?? "Simulasi visual diamati",
              "Praktikum AFD Dibuka": `${visitedIds.length}/${AFD_PRACTICUMS.length} topik`,
            },
      outcomeSummary: `Simulasi Praktikum AFD (${activeMeta.title}) diselesaikan dan tersimpan ke Canvas.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice
        variant="info"
        title="Laboratorium Analisis Farmasi Dasar (AFD) — 6 Modul Praktikum Drive & Teknik Dasar"
      >
        Jelajahi dan simulasikan seluruh 6 topik praktikum AFD sesuai Google Drive (Sifat Kimia Dasar, Analisis Unsur &amp; Gugus Fungsional, Pemisahan Analitik, Destilasi, Tetapan Fisika, dan Kromatografi) beserta simulasi visualnya.
      </ScientificNotice>

      {/* Practicum Switcher Strip */}
      <Card className="p-4 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-brand-primary">
            Pilih Topik Praktikum AFD ({visitedIds.length}/{AFD_PRACTICUMS.length} dibuka):
          </span>
          <Badge variant="mint">{activeMeta.pdfFileName}</Badge>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {AFD_PRACTICUMS.map((pr) => {
            const isActive = pr.id === activeId;
            const hasResult = Boolean(telemetryByTab[pr.id]);
            return (
              <button
                key={pr.id}
                onClick={() => selectTab(pr.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? "border-brand-primary bg-brand-primary text-white shadow-sm"
                    : hasResult
                    ? "border-brand-success/50 bg-brand-success-bg/70 text-brand-primary"
                    : "border-brand-border bg-white text-brand-text hover:bg-brand-bg"
                }`}
              >
                <FlaskConical className="h-3.5 w-3.5" />
                {pr.shortLabel}
                {hasResult && !isActive && <span className="text-[10px]">✓</span>}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Practicum Header + Principle Card */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-brand-border pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="outline">{activeMeta.numberLabel}</Badge>
              <Badge variant="mint" className="gap-1">
                <FileText className="h-3 w-3" /> {activeMeta.pdfFileName}
              </Badge>
            </div>
            <h3 className="mt-1.5 text-base font-bold text-brand-primary">{activeMeta.title}</h3>
          </div>
          {activeTelemetry && (
            <Badge variant="success">
              {activeTelemetry.summaryLabel}: {activeTelemetry.summaryValue}
            </Badge>
          )}
        </div>

        <div className="grid lg:grid-cols-12 gap-4 text-xs">
          <div className="lg:col-span-7 rounded-xl bg-brand-bg p-3.5 space-y-1">
            <p className="font-semibold text-brand-primary">Prinsip Percobaan:</p>
            <p className="text-brand-text leading-relaxed">{activeMeta.principle}</p>
          </div>
          <div className="lg:col-span-5 rounded-xl border border-brand-border bg-white p-3.5 space-y-1">
            <p className="font-semibold text-brand-primary">Poin Pengamatan Kunci:</p>
            <ul className="list-disc pl-4 space-y-1 text-brand-text">
              {activeMeta.keyObservations.map((obs, i) => (
                <li key={i}>{obs}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Dedicated Interactive Visualization & Simulation */}
        {activeId === "skd" && (
          <SkdSimulator onUpdate={(t) => handleTelemetry("skd", t)} />
        )}
        {activeId === "aug" && (
          <AugSimulator onUpdate={(t) => handleTelemetry("aug", t)} />
        )}
        {activeId === "pan" && (
          <PanSimulator onUpdate={(t) => handleTelemetry("pan", t)} />
        )}
        {activeId === "des" && (
          <DesSimulator onUpdate={(t) => handleTelemetry("des", t)} />
        )}
        {activeId === "tfk" && (
          <TfkSimulator onUpdate={(t) => handleTelemetry("tfk", t)} />
        )}
        {activeId === "kro" && (
          <KroSimulator onUpdate={(t) => handleTelemetry("kro", t)} />
        )}

        {activeId === "balance" && (
          <div className="grid lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 space-y-4">
              <h4 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <Scale className="h-4 w-4" />
                1. Neraca Analitik Virtual (0,1 mg)
              </h4>

              <div className="rounded-2xl border border-brand-border bg-brand-bg p-5 text-center space-y-3">
                <div className="mx-auto max-w-xs rounded-xl border-2 border-brand-primary bg-[#E6EFE9] p-3 font-mono">
                  <p className="text-[10px] text-brand-muted uppercase">Layar Digital Neraca</p>
                  <p className="text-2xl font-bold text-brand-primary">
                    {tared ? `${actualWeighedMg.toFixed(4)} mg` : "0.4210 g (Kertas Perkamen)"}
                  </p>
                  {!doorClosed && (
                    <p className="text-[10px] text-brand-error">
                      ⚠ Pembacaan berfluktuasi: tutup pintu kaca!
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap justify-center gap-2">
                  <Button
                    size="sm"
                    variant={tared ? "secondary" : "primary"}
                    onClick={() => setTared(true)}
                  >
                    {tared ? "✓ Sudah Tare (0,0000)" : "Tekan Tare / Zero"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setDoorClosed((d) => !d)}
                  >
                    {doorClosed ? "Pintu Kaca: Tertutup ✓" : "Tutup Pintu Kaca"}
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Target Penimbangan (mg)"
                  type="number"
                  value={targetMassMg}
                  onChange={(e) => setTargetMassMg(Math.max(5, Number(e.target.value) || 50))}
                />
                <Input
                  label="Bobot Sampel Ditimbang (mg)"
                  type="number"
                  step="0.1"
                  disabled={!tared}
                  value={actualWeighedMg}
                  onChange={(e) => setActualWeighedMg(Math.max(0, Number(e.target.value) || 0))}
                />
              </div>
              <Badge variant={weighingDeviationPct <= 10 ? "success" : "warning"}>
                Deviasi terhadap target: {weighingDeviationPct.toFixed(2)}%
              </Badge>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h4 className="text-sm font-bold text-brand-primary">
                2. Pengenceran Kuantitatif Labu Ukur (V₁·C₁ = V₂·C₂)
              </h4>
              <div className="grid grid-cols-3 gap-3">
                <Input
                  label="Labu Stok (mL)"
                  type="number"
                  value={flaskVolMl}
                  onChange={(e) => setFlaskVolMl(Math.max(10, Number(e.target.value) || 100))}
                />
                <Input
                  label="Pipet Volume (mL)"
                  type="number"
                  value={aliquotMl}
                  onChange={(e) => setAliquotMl(Math.max(1, Number(e.target.value) || 5))}
                />
                <Input
                  label="Labu Akhir (mL)"
                  type="number"
                  value={finalVolMl}
                  onChange={(e) => setFinalVolMl(Math.max(10, Number(e.target.value) || 50))}
                />
              </div>

              <div className="rounded-xl bg-brand-bg p-4 font-mono text-xs space-y-1.5">
                <p>
                  1. Konsentrasi Stok = ({actualWeighedMg} mg / {flaskVolMl} mL) × 1.000 ={" "}
                  <strong>{stockPpm.toFixed(2)} ppm</strong>
                </p>
                <p>
                  2. Faktor Pengenceran = {finalVolMl} / {aliquotMl} ={" "}
                  <strong>{(finalVolMl / aliquotMl).toFixed(1)}×</strong>
                </p>
                <p>
                  3. Konsentrasi Akhir ={" "}
                  <strong className="text-brand-primary text-sm">{dilutedPpm.toFixed(2)} ppm</strong>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Footer Navigation & Save */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-brand-border">
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              disabled={activeIdx <= 0}
              onClick={() => selectTab(AFD_PRACTICUMS[activeIdx - 1].id)}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Praktikum Sebelumnya
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={activeIdx >= AFD_PRACTICUMS.length - 1}
              onClick={() => selectTab(AFD_PRACTICUMS[activeIdx + 1].id)}
            >
              Praktikum Berikutnya
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <Button onClick={handleSave}>
            {savedNotice ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Hasil Praktikum AFD Tersimpan
              </>
            ) : (
              <>
                <BookmarkCheck className="h-4 w-4" />
                Simpan Hasil AFD ke Canvas
              </>
            )}
          </Button>
        </div>
      </Card>
    </div>
  );
}
