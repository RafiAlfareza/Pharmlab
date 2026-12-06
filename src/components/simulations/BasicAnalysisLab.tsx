"use client";

import React, { useState } from "react";
import { BookmarkCheck, CheckCircle2, Scale } from "lucide-react";
import { Badge, Button, Card, Input, ScientificNotice } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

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
  const [tared, setTared] = useState(false);
  const [doorClosed, setDoorClosed] = useState(true);
  const [targetMassMg, setTargetMassMg] = useState(50);
  const [actualWeighedMg, setActualWeighedMg] = useState(50.0);
  const [flaskVolMl, setFlaskVolMl] = useState(100);
  const [aliquotMl, setAliquotMl] = useState(5);
  const [finalVolMl, setFinalVolMl] = useState(50);
  const [savedNotice, setSavedNotice] = useState(false);

  const stockPpm = (actualWeighedMg / flaskVolMl) * 1000;
  const dilutedPpm = (stockPpm * aliquotMl) / finalVolMl;
  const weighingDeviationPct = Math.abs((actualWeighedMg - targetMassMg) / targetMassMg) * 100;

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "basic_analysis",
      parameters: {
        "Bobot Tertimbang (mg)": actualWeighedMg,
        "Labu Ukur Stok (mL)": flaskVolMl,
        "Pipet Volume (mL)": aliquotMl,
        "Labu Pengenceran (mL)": finalVolMl,
      },
      materialsUsed: ["Neraca Analitik 0,1 mg", "Labu Ukur Kelas A", "Pipet Volume"],
      calculationResults: {
        "Konsentrasi Stok (ppm)": Number(stockPpm.toFixed(2)),
        "Konsentrasi Akhir (ppm)": Number(dilutedPpm.toFixed(2)),
      },
      outcomeSummary: `Penimbangan saksama ${actualWeighedMg.toFixed(1)} mg dan pengenceran hingga ${dilutedPpm.toFixed(2)} ppm tersimpan.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice variant="info" title="Simulator Analisis Farmasi Dasar — Penimbangan Saksama & Pengenceran">
        Praktikkan prosedur tare neraca analitik (ketelitian 0,1 mg), penimbangan dengan pintu kaca tertutup, dan pengenceran kuantitatif labu ukur.
      </ScientificNotice>

      <div className="grid lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-6 p-5 space-y-4">
          <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
            <Scale className="h-4 w-4" />
            1. Neraca Analitik Virtual (0,1 mg)
          </h3>

          <div className="rounded-2xl border border-brand-border bg-brand-bg p-5 text-center space-y-3">
            <div className="mx-auto max-w-xs rounded-xl border-2 border-brand-primary bg-[#E6EFE9] p-3 font-mono">
              <p className="text-[10px] text-brand-muted uppercase">Layar Digital Neraca</p>
              <p className="text-2xl font-bold text-brand-primary">
                {tared ? `${actualWeighedMg.toFixed(4)} mg` : "0.4210 g (Kertas Perkamen)"}
              </p>
              {!doorClosed && (
                <p className="text-[10px] text-brand-error">⚠ Pembacaan berfluktuasi: tutup pintu kaca!</p>
              )}
            </div>

            <div className="flex flex-wrap justify-center gap-2">
              <Button size="sm" variant={tared ? "secondary" : "primary"} onClick={() => setTared(true)}>
                {tared ? "✓ Sudah Tare (0,0000)" : "Tekan Tare / Zero"}
              </Button>
              <Button size="sm" variant="outline" onClick={() => setDoorClosed((d) => !d)}>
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
        </Card>

        <Card className="lg:col-span-6 p-5 space-y-4">
          <h3 className="text-sm font-bold text-brand-primary">
            2. Pengenceran Kuantitatif Labu Ukur (V₁·C₁ = V₂·C₂)
          </h3>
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
            <p>1. Konsentrasi Stok = ({actualWeighedMg} mg / {flaskVolMl} mL) × 1.000 = <strong>{stockPpm.toFixed(2)} ppm</strong></p>
            <p>2. Faktor Pengenceran = {finalVolMl} / {aliquotMl} = <strong>{(finalVolMl / aliquotMl).toFixed(1)}×</strong></p>
            <p>
              3. Konsentrasi Akhir = <strong className="text-brand-primary text-sm">{dilutedPpm.toFixed(2)} ppm</strong>
            </p>
          </div>

          <div className="flex justify-end">
            <Button onClick={handleSave} disabled={!tared || !doorClosed}>
              {savedNotice ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Tersimpan di Personal Canvas
                </>
              ) : (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  Simpan Eksperimen ke Canvas
                </>
              )}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
