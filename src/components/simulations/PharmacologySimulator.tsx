"use client";

import React, { useState } from "react";
import { BookmarkCheck, CheckCircle2, HeartPulse, Syringe } from "lucide-react";
import { Badge, Button, Card, Input, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";
import { AnimalDrugAdministrationSimulator } from "./animal-simulator/AnimalDrugAdministrationSimulator";

const ANIMAL_SPECIES = [
  { id: "mouse", name: "Mencit (Mus musculus)", km: 3, refWeightKg: 0.02 },
  { id: "rat", name: "Tikus Putih (Rattus norvegicus)", km: 6, refWeightKg: 0.15 },
  { id: "guinea_pig", name: "Marmot (Guinea Pig)", km: 8, refWeightKg: 0.4 },
  { id: "rabbit", name: "Kelinci (Oryctolagus cuniculus)", km: 12, refWeightKg: 1.8 },
  { id: "dog", name: "Anjing (Beagle)", km: 20, refWeightKg: 10.0 },
];

export function PharmacologySimulator({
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
  const [tab, setTab] = useState<"routes" | "dose">("routes");
  const [speciesId, setSpeciesId] = useState("rat");
  const [animalWeightKg, setAnimalWeightKg] = useState(0.15);
  const [humanWeightKg, setHumanWeightKg] = useState(60);
  const [animalDoseMgKg, setAnimalDoseMgKg] = useState(50);
  const [savedNotice, setSavedNotice] = useState(false);

  const species = ANIMAL_SPECIES.find((s) => s.id === speciesId) ?? ANIMAL_SPECIES[1];
  const humanKm = 37;
  const kmRatio = species.km / humanKm;
  const hedMgKg = animalDoseMgKg * kmRatio;
  const hedTotalMg = hedMgKg * humanWeightKg;
  const mrsdSafety10 = hedTotalMg / 10;

  const handleSaveDose = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "pharmacology",
      parameters: {
        Spesies: species.name,
        "Dosis Hewan (mg/kg)": animalDoseMgKg,
        "Bobot Manusia (kg)": humanWeightKg,
        "Faktor Km Hewan/Manusia": `${species.km}/${humanKm}`,
      },
      materialsUsed: ["Tabel Km FDA 2005 / Reagan-Shaw 2008"],
      calculationResults: {
        "HED (mg/kg)": Number(hedMgKg.toFixed(3)),
        "Estimasi Total HED (mg)": Number(hedTotalMg.toFixed(2)),
        "Catatan MRSD (÷10)": Number(mrsdSafety10.toFixed(2)),
      },
      outcomeSummary: `Konversi dosis ${species.name} (${animalDoseMgKg} mg/kg) → HED = ${hedMgKg.toFixed(2)} mg/kg (${hedTotalMg.toFixed(1)} mg untuk ${humanWeightKg} kg).`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={tab === "routes" ? "primary" : "outline"}
          onClick={() => setTab("routes")}
        >
          <Syringe className="h-3.5 w-3.5" />
          Simulator Rute Pemberian Obat (Tikus &amp; Mencit)
        </Button>
        <Button
          size="sm"
          variant={tab === "dose" ? "primary" : "outline"}
          onClick={() => {
            setTab("dose");
            setSavedNotice(false);
          }}
        >
          <HeartPulse className="h-3.5 w-3.5" />
          Kalkulator Konversi Dosis Hewan–Manusia (BSA Km)
        </Button>
      </div>

      {tab === "routes" ? (
        <AnimalDrugAdministrationSimulator
          courseId={courseId}
          courseName={courseName}
          moduleId={moduleId}
          moduleTitle={moduleTitle}
        />
      ) : (
        <div className="space-y-5">
          <ScientificNotice variant="warning" title="Peringatan Ilmiah & Batasan Klinis">
            Konversi dosis hewan ke manusia menggunakan metode Body Surface Area (FDA 2005 / Reagan-Shaw Km) menghasilkan estimasi <strong>Human Equivalent Dose (HED)</strong> untuk pembelajaran praklinik dan <strong>BUKAN</strong> rekomendasi dosis klinis pasien.
          </ScientificNotice>

          <div className="grid lg:grid-cols-12 gap-5">
            <Card className="lg:col-span-5 p-5 space-y-3.5">
              <h3 className="text-sm font-bold text-brand-primary">Parameter Konversi BSA (FDA Km)</h3>
              <Select
                label="Pilih Spesies Hewan Uji"
                value={speciesId}
                onChange={(e) => {
                  const sp = ANIMAL_SPECIES.find((x) => x.id === e.target.value)!;
                  setSpeciesId(e.target.value);
                  setAnimalWeightKg(sp.refWeightKg);
                }}
              >
                {ANIMAL_SPECIES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} (Km = {s.km})
                  </option>
                ))}
              </Select>
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Bobot Hewan (kg)"
                  type="number"
                  step="0.01"
                  value={animalWeightKg}
                  onChange={(e) => setAnimalWeightKg(Math.max(0.005, Number(e.target.value) || 0.02))}
                />
                <Input
                  label="Bobot Manusia Acuan (kg)"
                  type="number"
                  value={humanWeightKg}
                  onChange={(e) => setHumanWeightKg(Math.max(10, Number(e.target.value) || 60))}
                />
              </div>
              <Input
                label="Dosis Eksperimental Hewan (mg/kg BB)"
                type="number"
                value={animalDoseMgKg}
                onChange={(e) => setAnimalDoseMgKg(Math.max(0, Number(e.target.value) || 0))}
              />
            </Card>

            <Card className="lg:col-span-7 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-brand-primary">Langkah Perhitungan &amp; Hasil HED</h3>
                <Badge variant="mint">Faktor Konversi = {kmRatio.toFixed(3)}</Badge>
              </div>
              <div className="rounded-xl bg-brand-bg p-4 font-mono text-xs space-y-1.5">
                <p>Rumus: HED (mg/kg) = Dosis Hewan × (Km Hewan / Km Manusia)</p>
                <p>
                  1. HED = {animalDoseMgKg} mg/kg × ({species.km} / {humanKm}) ={" "}
                  <strong className="text-brand-primary">{hedMgKg.toFixed(3)} mg/kg</strong>
                </p>
                <p>
                  2. Total Dosis Ekivalen untuk {humanWeightKg} kg = {hedMgKg.toFixed(3)} × {humanWeightKg} ={" "}
                  <strong className="text-brand-primary">{hedTotalMg.toFixed(2)} mg</strong>
                </p>
                <p className="text-brand-muted">
                  3. Ilustrasi Faktor Keamanan Awal Uji Klinis (÷ 10): {mrsdSafety10.toFixed(2)} mg (Edukasi MRSD, bukan dosis terapi).
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-brand-muted">
                  Referensi: U.S. FDA Guidance (2005) &amp; Reagan-Shaw et al. (FASEB J, 2008).
                </p>
                <Button onClick={handleSaveDose}>
                  {savedNotice ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      Simulasi Konversi Tersimpan
                    </>
                  ) : (
                    <>
                      <BookmarkCheck className="h-4 w-4" />
                      Simpan ke Personal Canvas
                    </>
                  )}
                </Button>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
