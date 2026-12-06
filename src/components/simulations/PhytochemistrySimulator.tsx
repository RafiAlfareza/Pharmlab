"use client";

import React, { useState } from "react";
import { BookmarkCheck, CheckCircle2, Leaf } from "lucide-react";
import { Badge, Button, Card, Input, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

const PHYTO_PIPELINE = [
  "1. Pemilihan Tanaman",
  "2. Sortasi & Pencucian",
  "3. Pengeringan (40–50°C)",
  "4. Penyerbukan (Mesh 40)",
  "5. Ekstraksi",
  "6. Filtrasi Maserat",
  "7. Pemisahan Pelarut",
  "8. Pemekatan Rotavapor",
  "9. Fraksinasi Cair-Cair",
  "10. Isolasi KLT/Kolom",
  "11. Identifikasi Senyawa",
];

export function PhytochemistrySimulator({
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
  const [stageIdx, setStageIdx] = useState(4);
  const [plant, setPlant] = useState("Daun Jambu Biji (Psidii Folium)");
  const [method, setMethod] = useState<"maserasi" | "sokletasi" | "refluks">("maserasi");
  const [solvent, setSolvent] = useState("Etanol 70%");
  const [simpliciaWeightG, setSimpliciaWeightG] = useState(200);
  const [uvMode, setUvMode] = useState<"254" | "366">("254");
  const [spotDistCm, setSpotDistCm] = useState(4.2);
  const [eluentDistCm, setEluentDistCm] = useState(7.0);
  const [savedNotice, setSavedNotice] = useState(false);

  const yieldMultiplier =
    method === "maserasi" ? 0.12 : method === "sokletasi" ? 0.165 : 0.145;
  const extractWeightG = Number((simpliciaWeightG * yieldMultiplier).toFixed(2));
  const yieldPct = Number(((extractWeightG / simpliciaWeightG) * 100).toFixed(2));
  const rfValue = eluentDistCm > 0 ? Number((spotDistCm / eluentDistCm).toFixed(2)) : 0;

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "phytochemistry",
      parameters: {
        Simplisia: plant,
        "Metode Ekstraksi": method,
        Pelarut: solvent,
        "Bobot Simplisia (g)": simpliciaWeightG,
      },
      materialsUsed: [plant, solvent, "Plat KLT Silika Gel 60 F254"],
      calculationResults: {
        "Bobot Ekstrak Kental (g)": extractWeightG,
        "Rendemen (%)": yieldPct,
        "Nilai Rf KLT": rfValue,
      },
      outcomeSummary: `Simulasi Fitokimia ${plant} (${method}, ${solvent}) menghasilkan rendemen ${yieldPct}% dengan bercak KLT Rf = ${rfValue}.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice variant="info" title="Laboratorium Fitokimia — Preparasi hingga Isolasi KLT">
        Telusuri 11 tahapan proses fitokimia, konfigurasikan teknik ekstraksi & pelarut, hitung persentase rendemen, dan amati profil KLT di bawah lampu UV.
      </ScientificNotice>

      {/* 11 Stage Horizontal Stepper */}
      <Card className="p-4">
        <p className="text-xs font-semibold text-brand-primary mb-2.5">
          Alur Kerja 11 Tahap Fitokimia (Klik tahap untuk meninjau):
        </p>
        <div className="flex flex-wrap gap-1.5">
          {PHYTO_PIPELINE.map((st, idx) => (
            <button
              key={st}
              onClick={() => setStageIdx(idx)}
              className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium border transition-colors ${
                idx === stageIdx
                  ? "border-brand-primary bg-brand-primary text-white"
                  : idx < stageIdx
                  ? "border-brand-secondary bg-brand-accent/60 text-brand-primary"
                  : "border-brand-border bg-white text-brand-muted"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </Card>

      <div className="grid lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-6 p-5 space-y-4">
          <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
            <Leaf className="h-4 w-4" />
            Konfigurasi Ekstraksi & Rendemen
          </h3>
          <Select label="Simplisia Tanaman Obat" value={plant} onChange={(e) => setPlant(e.target.value)}>
            <option value="Daun Jambu Biji (Psidii Folium)">Daun Jambu Biji (Psidii Folium — Flavonoid/Kuersetin)</option>
            <option value="Rimpang Temulawak (Curcumae Rhizoma)">Rimpang Temulawak (Curcumae Rhizoma — Kurkuminoid)</option>
            <option value="Daun Sambiloto (Andrographidis Herba)">Sambiloto (Andrographidis Herba — Andrografolid)</option>
          </Select>
          <div className="grid sm:grid-cols-2 gap-3">
            <Select
              label="Metode Ekstraksi"
              value={method}
              onChange={(e) => setMethod(e.target.value as typeof method)}
            >
              <option value="maserasi">Maserasi (Ekstraksi Dingin — Aman Termolabil)</option>
              <option value="sokletasi">Sokletasi (Ekstraksi Panas Kontinu)</option>
              <option value="refluks">Refluks (Pemanasan Pelarut)</option>
            </Select>
            <Select label="Pelarut Pengekstraksi" value={solvent} onChange={(e) => setSolvent(e.target.value)}>
              <option value="Etanol 70%">Etanol 70% (Polar)</option>
              <option value="Etil Asetat">Etil Asetat (Semipolar)</option>
              <option value="n-Heksana">n-Heksana (Nonpolar)</option>
            </Select>
          </div>
          <Input
            label="Bobot Serbuk Simplisia Kering (gram)"
            type="number"
            min={20}
            max={2000}
            value={simpliciaWeightG}
            onChange={(e) => setSimpliciaWeightG(Math.max(10, Number(e.target.value) || 100))}
          />

          <div className="rounded-xl bg-brand-bg p-4 text-xs space-y-1.5">
            <p className="font-semibold text-brand-primary">Hasil Pemekatan Rotavapor (Simulasi):</p>
            <p>Bobot Ekstrak Kental = <strong>{extractWeightG} g</strong></p>
            <p>
              Rendemen (%) = ({extractWeightG} / {simpliciaWeightG}) × 100% ={" "}
              <strong className="text-brand-primary text-sm">{yieldPct}%</strong>
            </p>
          </div>
        </Card>

        {/* Interactive TLC Plate */}
        <Card className="lg:col-span-6 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-brand-primary">
              Identifikasi KLT (Kromatografi Lapis Tipis)
            </h3>
            <div className="flex gap-1.5">
              <Button
                size="sm"
                variant={uvMode === "254" ? "primary" : "outline"}
                onClick={() => setUvMode("254")}
              >
                UV 254 nm
              </Button>
              <Button
                size="sm"
                variant={uvMode === "366" ? "primary" : "outline"}
                onClick={() => setUvMode("366")}
              >
                UV 366 nm
              </Button>
            </div>
          </div>

          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <div
                className="w-36 h-56 rounded-lg border-2 border-brand-border relative flex flex-col justify-between p-3"
                style={{
                  backgroundColor: uvMode === "254" ? "#84D99E" : "#1D1B44",
                }}
              >
                <div className="border-t border-dashed border-white/70 text-[9px] text-white pt-0.5">
                  Batas Eluen ({eluentDistCm} cm)
                </div>
                <div
                  className="absolute left-1/2 -translate-x-1/2 h-4 w-4 rounded-full"
                  style={{
                    bottom: `${22 + rfValue * 130}px`,
                    backgroundColor: uvMode === "254" ? "#1E2A24" : "#FDE047",
                  }}
                />
                <div className="border-t border-white/70 text-[9px] text-white pt-0.5">
                  Garis Awal Penotolan
                </div>
              </div>
            </div>

            <div className="sm:col-span-7 space-y-3 text-xs">
              <Input
                label="Jarak Tempuh Bercak (cm)"
                type="number"
                step="0.1"
                min={0.5}
                max={eluentDistCm}
                value={spotDistCm}
                onChange={(e) => setSpotDistCm(Math.min(eluentDistCm, Math.max(0.1, Number(e.target.value) || 0.5)))}
              />
              <Input
                label="Jarak Tempuh Fase Gerak (cm)"
                type="number"
                step="0.5"
                min={3}
                max={12}
                value={eluentDistCm}
                onChange={(e) => setEluentDistCm(Math.max(1, Number(e.target.value) || 7))}
              />
              <div className="rounded-xl bg-brand-bg p-3 space-y-1">
                <p>Rumus: Rf = Jarak Bercak / Jarak Eluen</p>
                <p className="text-base font-bold font-mono text-brand-primary">
                  Rf = {rfValue.toFixed(2)}
                </p>
                <Badge variant={rfValue >= 0.2 && rfValue <= 0.8 ? "success" : "warning"}>
                  {rfValue >= 0.2 && rfValue <= 0.8 ? "Rentang Rf Optimal (0,2–0,8)" : "Sesuaikan Polaritas Eluen"}
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button onClick={handleSave}>
              {savedNotice ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Hasil Fitokimia Tersimpan
                </>
              ) : (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  Simpan Ekstraksi & KLT ke Canvas
                </>
              )}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
