"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Beaker,
  BookmarkCheck,
  CheckCircle2,
  Droplets,
  Filter,
  Flame,
  FlaskConical,
  Layers,
  Leaf,
  Sparkles,
  Thermometer,
  Wind,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Input,
  ScientificNotice,
  Select,
} from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";
import { PHYTO_PLANTS, PHYTO_STAGES } from "@/data/phytochemistryStages";

interface ImpurityItem {
  id: string;
  label: string;
  weightG: number;
  color: string;
}

const IMPURITIES: ImpurityItem[] = [
  { id: "soil", label: "Tanah & kerikil menempel", weightG: 28, color: "#92400E" },
  { id: "mold", label: "Bagian membusuk / berjamur", weightG: 36, color: "#57534E" },
  { id: "weeds", label: "Gulma & ranting asing", weightG: 20, color: "#65A30D" },
  { id: "sand", label: "Debu organik & serangga", weightG: 16, color: "#B45309" },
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
  const [stageIdx, setStageIdx] = useState<number>(0);

  // Tahap 1: Tanaman & Determinasi
  const [plantId, setPlantId] = useState<string>("psidii");
  const [selectedOrganCheck, setSelectedOrganCheck] = useState<string>("Folium (Daun)");
  const [selectedBiomarkerCheck, setSelectedBiomarkerCheck] = useState<string>("Kuersetin (Flavonoid)");

  // Tahap 2: Sortasi & Pencucian
  const [freshWeightG, setFreshWeightG] = useState<number>(800);
  const [removedImpurities, setRemovedImpurities] = useState<string[]>(["soil", "mold"]);
  const [washedClean, setWashedClean] = useState<boolean>(true);

  // Tahap 3: Pengeringan
  const [dryingTempC, setDryingTempC] = useState<number>(45);
  const [dryingHours, setDryingHours] = useState<number>(24);

  // Tahap 4: Penyerbukan
  const [meshSize, setMeshSize] = useState<10 | 40 | 80>(40);

  // Tahap 5: Ekstraksi
  const [method, setMethod] = useState<"maserasi" | "sokletasi" | "refluks">("maserasi");
  const [solvent, setSolvent] = useState<"Etanol 70%" | "Etil Asetat" | "n-Heksana">("Etanol 70%");
  const [solventRatio, setSolventRatio] = useState<number>(8);
  const [simpliciaWeightG, setSimpliciaWeightG] = useState<number>(200);

  // Tahap 6: Filtrasi Maserat
  const [filterMedia, setFilterMedia] = useState<"flanel" | "whatman">("whatman");
  const [useVacuum, setUseVacuum] = useState<boolean>(true);
  const [remacerationCount, setRemacerationCount] = useState<1 | 2 | 3>(2);

  // Tahap 7: Pemisahan & Pemulihan Pelarut
  const [distillTempC, setDistillTempC] = useState<number>(78);
  const [condenserCoolingOn, setCondenserCoolingOn] = useState<boolean>(true);

  // Tahap 8: Pemekatan Rotavapor
  const [rotavapBathC, setRotavapBathC] = useState<number>(45);
  const [rotavapPressureMbar, setRotavapPressureMbar] = useState<number>(175);
  const [rotavapRpm, setRotavapRpm] = useState<number>(110);
  const [rotavapSpinning, setRotavapSpinning] = useState<boolean>(true);

  // Tahap 9: Fraksinasi Cair-Cair
  const [partitionSolvent, setPartitionSolvent] = useState<"n-Heksana" | "Etil Asetat">("n-Heksana");
  const [funnelShaken, setFunnelShaken] = useState<boolean>(false);
  const [waterDrained, setWaterDrained] = useState<boolean>(false);

  // Tahap 10: Kromatografi Kolom
  const [eluentEtOAcPct, setEluentEtOAcPct] = useState<number>(40);

  // Tahap 11: Identifikasi KLT
  const [tlcMode, setTlcMode] = useState<"254" | "366" | "reagent">("366");
  const [sprayReagent, setSprayReagent] = useState<"AlCl3 5%" | "H2SO4 10%" | "FeCl3">("AlCl3 5%");
  const [spotDistCm, setSpotDistCm] = useState<number>(4.3);
  const [eluentDistCm, setEluentDistCm] = useState<number>(7.0);

  const [visitedStages, setVisitedStages] = useState<number[]>([0]);
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  const plant = useMemo(
    () => PHYTO_PLANTS.find((p) => p.id === plantId) ?? PHYTO_PLANTS[0],
    [plantId]
  );
  const activeStage = PHYTO_STAGES[stageIdx] ?? PHYTO_STAGES[0];

  const goToStage = (idx: number) => {
    const bounded = Math.max(0, Math.min(PHYTO_STAGES.length - 1, idx));
    setStageIdx(bounded);
    setVisitedStages((prev) => (prev.includes(bounded) ? prev : [...prev, bounded]));
  };

  // --- Derived calculations across the 11 stages ---
  // Tahap 1 check
  const organVerified = selectedOrganCheck === plant.organ;
  const biomarkerVerified = selectedBiomarkerCheck === plant.biomarker;

  // Tahap 2 calculations
  const remainingImpurityG = IMPURITIES.filter((imp) => !removedImpurities.includes(imp.id)).reduce(
    (s, imp) => s + imp.weightG,
    0
  );
  const removedImpurityG = 100 - remainingImpurityG;
  const cleanFreshWeightG = Math.max(100, freshWeightG - removedImpurityG);
  const sortationLossPct = Number(((removedImpurityG / freshWeightG) * 100).toFixed(1));

  // Tahap 3 calculations
  const moisturePct = useMemo(() => {
    // Higher temp and longer hours reduce moisture from 75% down to ~5-15%
    const evapFactor = ((dryingTempC - 25) / 55) * 0.65 + (dryingHours / 48) * 0.45;
    const raw = Math.max(4.5, 34 - evapFactor * 26);
    return Number(raw.toFixed(1));
  }, [dryingTempC, dryingHours]);

  const biomarkerIntegrityPct = useMemo(() => {
    if (dryingTempC <= 52) return 98;
    if (dryingTempC <= 60) return 90;
    const penalty = (dryingTempC - 60) * 2.1 + (dryingHours > 24 ? (dryingHours - 24) * 0.3 : 0);
    return Math.max(42, Math.round(90 - penalty));
  }, [dryingTempC, dryingHours]);

  // Dry simplicia ~28% solid + remaining moisture from clean fresh weight
  const driedOutputG = Math.round(cleanFreshWeightG * 0.25 * (1 + moisturePct / 100));

  // Tahap 4 powder specs
  const powderProfile = useMemo(() => {
    if (meshSize === 10) {
      return {
        particleUm: "± 2.000 µm (Kasar)",
        surfaceAreaIndex: "1,0× (Rendah)",
        penetrationPct: 62,
        clogRisk: "Sangat Rendah",
        efficiencyMult: 0.78,
        summary: "Partikel masih besar; inti sel belum terbuka optimal sehingga ekstraksi lambat.",
      };
    }
    if (meshSize === 40) {
      return {
        particleUm: "± 425 µm (Ideal FHI)",
        surfaceAreaIndex: "4,7× (Optimal)",
        penetrationPct: 95,
        clogRisk: "Rendah (Lancar)",
        efficiencyMult: 1.0,
        summary: "Keseimbangan terbaik antara luas kontak pelarut-simplisia dan kelancaran penyaringan.",
      };
    }
    return {
      particleUm: "± 180 µm (Sangat Halus)",
      surfaceAreaIndex: "11,1× (Tinggi)",
      penetrationPct: 76,
      clogRisk: "Tinggi (Berisiko Menyumbat Filter)",
      efficiencyMult: 0.9,
      summary: "Serbuk terlalu halus membentuk massa padat lengket saat dibasahi, menghambat laju filtrasi.",
    };
  }, [meshSize]);

  // Tahap 5 extraction
  const totalSolventMl = simpliciaWeightG * solventRatio;
  const solventPolarityMatch =
    solvent === "Etanol 70%" ? 1.0 : solvent === "Etil Asetat" ? 0.78 : 0.42;
  const methodFactor =
    method === "maserasi" ? 1.0 : method === "sokletasi" ? 1.15 : 1.08;
  const thermalMethodPenalty =
    (method === "sokletasi" || method === "refluks") && plant.id !== "andrographidis" ? 0.92 : 1.0;

  // Tahap 6 filtration
  const remacGain = remacerationCount === 1 ? 0.84 : remacerationCount === 2 ? 0.95 : 0.99;
  const mediaClarity = filterMedia === "whatman" ? "Jernih (Bebas Residu)" : "Agak Keruh (Partikel Mikro Lolos)";
  const filtrateRecoveredMl = Math.round(totalSolventMl * (useVacuum ? 0.91 : 0.79) * (remacerationCount === 1 ? 0.88 : 0.96));

  // Tahap 7 solvent recovery
  const solventBoilingPoint = solvent === "n-Heksana" ? 69 : solvent === "Etil Asetat" ? 77 : 78;
  const solventRecoveryPct = useMemo(() => {
    if (!condenserCoolingOn) return 18;
    const diff = distillTempC - solventBoilingPoint;
    if (diff < -10) return 22;
    if (diff < 0) return Math.round(40 + (diff + 10) * 4);
    if (diff <= 10) return 88;
    return 91;
  }, [condenserCoolingOn, distillTempC, solventBoilingPoint]);

  // Tahap 8 rotavapor & final yield
  const effectiveBoilingPointC = Math.round(
    solventBoilingPoint - ((760 - rotavapPressureMbar) / 760) * 42
  );
  const evapSpeedFactor = rotavapSpinning && rotavapBathC >= effectiveBoilingPointC ? "Cepat & Aman" : "Lambat / Perlu Suhu > Titik Didih Vakum";
  const extractWeightG = Number(
    (
      simpliciaWeightG *
      plant.baseYieldFactor *
      powderProfile.efficiencyMult *
      solventPolarityMatch *
      methodFactor *
      thermalMethodPenalty *
      remacGain *
      (biomarkerIntegrityPct / 100)
    ).toFixed(2)
  );
  const yieldPct = Number(((extractWeightG / Math.max(1, simpliciaWeightG)) * 100).toFixed(2));

  // Tahap 10 column chromatography resolution
  const nonpolarBandPos = Math.min(92, Math.round(25 + (100 - eluentEtOAcPct) * 0.45 + eluentEtOAcPct * 0.65));
  const biomarkerBandPos = Math.min(88, Math.round(12 + eluentEtOAcPct * 0.85));
  const polarBandPos = Math.min(82, Math.round(6 + Math.max(0, eluentEtOAcPct - 35) * 0.72));
  const bandSeparationGap = Math.min(
    Math.abs(nonpolarBandPos - biomarkerBandPos),
    Math.abs(biomarkerBandPos - polarBandPos)
  );
  const columnResolutionOk = bandSeparationGap >= 16 && Math.abs(eluentEtOAcPct - plant.optimalEluentRatioHexEtOAc) <= 15;

  // Tahap 11 TLC Rf
  const rfValue = eluentDistCm > 0 ? Number((spotDistCm / eluentDistCm).toFixed(2)) : 0;
  const rfMatchesTarget = Math.abs(rfValue - plant.standardRf) <= 0.12;

  const handlePlantChange = (newId: string) => {
    setPlantId(newId);
    const nextPlant = PHYTO_PLANTS.find((p) => p.id === newId) ?? PHYTO_PLANTS[0];
    setSelectedOrganCheck(nextPlant.organ);
    setSelectedBiomarkerCheck(nextPlant.biomarker);
    setSpotDistCm(Number((nextPlant.standardRf * eluentDistCm).toFixed(1)));
    setSprayReagent(nextPlant.specificReagent);
    setEluentEtOAcPct(nextPlant.optimalEluentRatioHexEtOAc);
    setSavedNotice(false);
  };

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "phytochemistry",
      parameters: {
        Simplisia: plant.name,
        Biomarker: plant.biomarker,
        "Suhu Pengeringan / Kadar Air": `${dryingTempC}°C / ${dryingHours} jam (${moisturePct}%)`,
        "Kehalusan Serbuk": `Mesh ${meshSize}`,
        "Metode & Pelarut Ekstraksi": `${method.toUpperCase()} — ${solvent} (1:${solventRatio})`,
        "Rotavapor (Bath / Vakum / RPM)": `${rotavapBathC}°C / ${rotavapPressureMbar} mbar / ${rotavapRpm} rpm`,
      },
      materialsUsed: [
        plant.name,
        solvent,
        `Kertas Saring ${filterMedia === "whatman" ? "Whatman No. 1" : "Flanel"}`,
        "Corong Pisah (n-Heksana / Etil Asetat / Air)",
        `Kolom Silika Gel 60 (${100 - eluentEtOAcPct}:${eluentEtOAcPct})`,
        `Plat KLT Silika Gel 60 F254 (${sprayReagent})`,
      ],
      calculationResults: {
        "Bobot Bersih Sortasi (g)": cleanFreshWeightG,
        "Integritas Biomarker (%)": biomarkerIntegrityPct,
        "Bobot Ekstrak Kental (g)": extractWeightG,
        "Rendemen (%)": yieldPct,
        "Pelarut Terpulihkan (%)": solventRecoveryPct,
        "Nilai Rf KLT": rfValue,
        "Tahap Dieksplorasi": `${visitedStages.length}/11 Tahap`,
      },
      outcomeSummary: `Simulasi Fitokimia 11 tahap (${plant.name} — ${method}, ${solvent}) menghasilkan ekstrak kental ${extractWeightG} g (rendemen ${yieldPct}%) dan bercak isolat KLT Rf = ${rfValue}.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice variant="info" title="Laboratorium Fitokimia Interaktif — 11 Tahap Detail & Simulasi Lengkap">
        Setiap tahap dari pemilihan tanaman hingga identifikasi KLT kini dilengkapi teori kritis farmasi bahan alam serta panel simulasi interaktifnya masing-masing. Klik tiap tahap di bawah atau gunakan tombol navigasi Lanjut/Sebelumnya.
      </ScientificNotice>

      {/* 11-Stage Horizontal Stepper */}
      <Card className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-brand-primary">
            Alur Kerja 11 Tahap Praktikum Fitokimia ({visitedStages.length}/11 telah dibuka):
          </p>
          <Badge variant="mint">{activeStage.phase}</Badge>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PHYTO_STAGES.map((st, idx) => {
            const active = idx === stageIdx;
            const visited = visitedStages.includes(idx);
            return (
              <button
                key={st.id}
                onClick={() => goToStage(idx)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-medium border transition-colors ${
                  active
                    ? "border-brand-primary bg-brand-primary text-white shadow-sm"
                    : visited
                    ? "border-brand-secondary bg-brand-accent/60 text-brand-primary hover:bg-brand-accent"
                    : "border-brand-border bg-white text-brand-muted hover:bg-brand-bg"
                }`}
              >
                {st.shortTitle}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Persistent Live Pipeline Telemetry Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5 text-xs">
        <div className="rounded-xl border border-brand-border bg-white px-3 py-2">
          <p className="text-[10px] text-brand-muted">Simplisia Aktif</p>
          <p className="font-bold text-brand-primary truncate">{plant.name.split("(")[0]}</p>
        </div>
        <div className="rounded-xl border border-brand-border bg-white px-3 py-2">
          <p className="text-[10px] text-brand-muted">Sortasi Bersih</p>
          <p className="font-bold text-brand-primary">{cleanFreshWeightG} g</p>
        </div>
        <div className="rounded-xl border border-brand-border bg-white px-3 py-2">
          <p className="text-[10px] text-brand-muted">Kadar Air / Utuh</p>
          <p className={`font-bold ${moisturePct <= 10 ? "text-brand-success" : "text-amber-600"}`}>
            {moisturePct}% / {biomarkerIntegrityPct}%
          </p>
        </div>
        <div className="rounded-xl border border-brand-border bg-white px-3 py-2">
          <p className="text-[10px] text-brand-muted">Ekstraksi / Serbuk</p>
          <p className="font-bold text-brand-primary capitalize">
            {method} • Mesh {meshSize}
          </p>
        </div>
        <div className="rounded-xl border border-brand-border bg-white px-3 py-2">
          <p className="text-[10px] text-brand-muted">Ekstrak / Rendemen</p>
          <p className="font-bold text-brand-primary">
            {extractWeightG} g ({yieldPct}%)
          </p>
        </div>
        <div className="rounded-xl border border-brand-border bg-white px-3 py-2">
          <p className="text-[10px] text-brand-muted">KLT Rf</p>
          <p className="font-bold font-mono text-brand-primary">
            {rfValue.toFixed(2)} (Std {plant.standardRf})
          </p>
        </div>
      </div>

      {/* Main Split Workspace: Left = Stage Theory/Detail, Right = Stage-Specific Interactive Simulation */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* LEFT COLUMN: Stage Scientific Detail */}
        <Card className="lg:col-span-5 p-5 space-y-4">
          <div className="border-b border-brand-border pb-3">
            <Badge variant="outline">
              Tahap {activeStage.id + 1} dari 11 • {activeStage.phase}
            </Badge>
            <h3 className="mt-2 text-base font-bold text-brand-primary">{activeStage.fullTitle}</h3>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-brand-primary">Tujuan Praktikum:</p>
            <p className="text-xs text-brand-text leading-relaxed">{activeStage.objective}</p>
          </div>

          <div className="rounded-xl bg-brand-bg p-3.5 space-y-1.5">
            <p className="text-xs font-semibold text-brand-primary">Prinsip Ilmiah & Mekanisme:</p>
            <p className="text-xs text-brand-text leading-relaxed">{activeStage.scientificPrinciple}</p>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-brand-primary">Parameter Kritis yang Dikontrol:</p>
            <ul className="list-disc pl-4 space-y-1 text-xs text-brand-text">
              {activeStage.criticalParams.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 space-y-1">
            <p className="text-xs font-semibold text-amber-800 flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5" />
              Kesalahan Umum Praktikum:
            </p>
            <ul className="list-disc pl-4 space-y-1 text-[11px] text-amber-900">
              {activeStage.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-brand-secondary bg-brand-accent/40 p-3 text-xs text-brand-primary">
            <strong>Tugas Simulasi Tahap Ini:</strong> {activeStage.simulationTask}
          </div>
        </Card>

        {/* RIGHT COLUMN: Dedicated Interactive Simulation per Stage */}
        <Card className="lg:col-span-7 p-5 space-y-4">
          {/* STAGE 0 (1): Pemilihan Tanaman */}
          {stageIdx === 0 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <Leaf className="h-4 w-4" />
                Simulasi Tahap 1 — Determinasi Simplisia & Profil Biomarker
              </h4>

              <Select
                label="Pilih Simplisia Tanaman Obat"
                value={plantId}
                onChange={(e) => handlePlantChange(e.target.value)}
              >
                {PHYTO_PLANTS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {p.biomarker}
                  </option>
                ))}
              </Select>

              <div className="grid sm:grid-cols-2 gap-3 rounded-xl bg-brand-bg p-4 text-xs">
                <div>
                  <p className="text-[11px] text-brand-muted">Nama Botani & Familia</p>
                  <p className="font-semibold text-brand-primary italic">{plant.latinPart}</p>
                  <p className="text-[11px] text-brand-text">Familia: {plant.family}</p>
                </div>
                <div>
                  <p className="text-[11px] text-brand-muted">Golongan Metabolit & Polaritas</p>
                  <p className="font-semibold text-brand-primary">{plant.metaboliteClass}</p>
                  <p className="text-[11px] text-brand-text">Sifat: {plant.polarity}</p>
                </div>
                <div className="sm:col-span-2 pt-2 border-t border-brand-border">
                  <p className="text-[11px] text-brand-muted">Karakter Stabilitas Termal:</p>
                  <p className="text-brand-primary font-medium">{plant.thermalSensitivity}</p>
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-brand-border p-3.5">
                <p className="text-xs font-semibold text-brand-primary">
                  Uji Konfirmasi Determinasi Botani:
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <Select
                    label="Verifikasi Organ Tanaman"
                    value={selectedOrganCheck}
                    onChange={(e) => setSelectedOrganCheck(e.target.value)}
                  >
                    <option value="Folium (Daun)">Folium (Daun)</option>
                    <option value="Rhizoma (Rimpang)">Rhizoma (Rimpang)</option>
                    <option value="Herba (Seluruh Bagian Atas)">Herba (Seluruh Bagian Atas)</option>
                  </Select>
                  <Select
                    label="Verifikasi Senyawa Biomarker"
                    value={selectedBiomarkerCheck}
                    onChange={(e) => setSelectedBiomarkerCheck(e.target.value)}
                  >
                    <option value="Kuersetin (Flavonoid)">Kuersetin (Flavonoid)</option>
                    <option value="Kurkuminoid (Kurkumin & Xantorizol)">Kurkuminoid (Kurkumin & Xantorizol)</option>
                    <option value="Andrografolid">Andrografolid</option>
                  </Select>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant={organVerified && biomarkerVerified ? "success" : "warning"}>
                    {organVerified && biomarkerVerified
                      ? `Determinasi Valid! Siap masuk Tahap 2 (Sortasi Basah)`
                      : "Cocokkan organ dan biomarker sesuai profil tanaman terpilih"}
                  </Badge>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 1 (2): Sortasi & Pencucian */}
          {stageIdx === 1 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <Droplets className="h-4 w-4" />
                Simulasi Tahap 2 — Meja Sortasi Basah & Pencucian
              </h4>

              <Input
                label="Bobot Panen Awal Kotor (gram)"
                type="number"
                min={200}
                max={5000}
                value={freshWeightG}
                onChange={(e) => setFreshWeightG(Math.max(200, Number(e.target.value) || 500))}
              />

              {/* Visual Sorting Tray */}
              <div className="rounded-xl border border-brand-border bg-[#F4F7F3] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-brand-primary">
                    Nampan Sortasi Basah ({plant.name.split("(")[0].trim()}):
                  </span>
                  <span className="text-[11px] text-brand-muted">
                    Klik item pengotor di bawah untuk membuangnya
                  </span>
                </div>

                <div className="grid sm:grid-cols-2 gap-2">
                  {IMPURITIES.map((imp) => {
                    const removed = removedImpurities.includes(imp.id);
                    return (
                      <button
                        key={imp.id}
                        onClick={() =>
                          setRemovedImpurities((prev) =>
                            prev.includes(imp.id)
                              ? prev.filter((x) => x !== imp.id)
                              : [...prev, imp.id]
                          )
                        }
                        className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs transition-all ${
                          removed
                            ? "border-brand-success bg-brand-success-bg text-brand-success line-through opacity-80"
                            : "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
                        }`}
                      >
                        <span className="flex items-center gap-2 text-left">
                          <span
                            className="h-3 w-3 rounded-full shrink-0"
                            style={{ backgroundColor: imp.color }}
                          />
                          {imp.label} ({imp.weightG} g)
                        </span>
                        <span className="text-[10px] font-bold">
                          {removed ? "Terbuang ✓" : "Buang"}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-brand-border">
                  <button
                    onClick={() => setWashedClean((v) => !v)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      washedClean
                        ? "border-brand-primary bg-brand-primary text-white"
                        : "border-brand-border bg-white text-brand-text"
                    }`}
                  >
                    {washedClean
                      ? "✓ Sudah Dicuci Air Mengalir & Ditiriskan"
                      : "Aktifkan Pencucian Air Mengalir"}
                  </button>
                  <Badge variant={remainingImpurityG === 0 && washedClean ? "success" : "warning"}>
                    {remainingImpurityG === 0 && washedClean
                      ? "Bebas Pengotor (Siap Pengeringan)"
                      : `Sisa pengotor: ${remainingImpurityG} g`}
                  </Badge>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3 text-xs">
                <div className="rounded-xl bg-brand-bg p-3">
                  <p className="text-brand-muted">Pengotor Dibuang</p>
                  <p className="text-base font-bold text-brand-primary">{removedImpurityG} g</p>
                </div>
                <div className="rounded-xl bg-brand-bg p-3">
                  <p className="text-brand-muted">% Susut Sortasi</p>
                  <p className="text-base font-bold text-brand-primary">{sortationLossPct}%</p>
                </div>
                <div className="rounded-xl bg-brand-accent/60 p-3">
                  <p className="text-brand-primary">Bobot Basah Bersih</p>
                  <p className="text-base font-bold text-brand-primary">{cleanFreshWeightG} g</p>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 2 (3): Pengeringan 40–50°C */}
          {stageIdx === 2 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <Thermometer className="h-4 w-4" />
                Simulasi Tahap 3 — Oven Pengeringan & Pengendalian Kadar Air
              </h4>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl border border-brand-border p-3.5 space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span>Suhu Oven Pengering:</span>
                    <strong className="text-brand-primary">{dryingTempC}°C</strong>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={80}
                    step={1}
                    value={dryingTempC}
                    onChange={(e) => setDryingTempC(Number(e.target.value))}
                    className="w-full accent-[#153D35]"
                  />
                  <div className="flex justify-between text-[10px] text-brand-muted">
                    <span>30°C (Terlalu dingin)</span>
                    <span>40–50°C (Ideal)</span>
                    <span>80°C (Degradasi)</span>
                  </div>
                </div>

                <div className="rounded-xl border border-brand-border p-3.5 space-y-2">
                  <div className="flex justify-between text-xs font-medium">
                    <span>Durasi Pengeringan:</span>
                    <strong className="text-brand-primary">{dryingHours} jam</strong>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={48}
                    step={2}
                    value={dryingHours}
                    onChange={(e) => setDryingHours(Number(e.target.value))}
                    className="w-full accent-[#153D35]"
                  />
                  <div className="flex justify-between text-[10px] text-brand-muted">
                    <span>4 jam</span>
                    <span>24 jam</span>
                    <span>48 jam</span>
                  </div>
                </div>
              </div>

              {/* Drying Outcome Gauges */}
              <div className="rounded-xl bg-brand-bg p-4 space-y-3 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold text-brand-primary">
                      Kadar Air Akhir (Target FHI ≤ {plant.standardMoistureMaxPct}%):
                    </span>
                    <strong className={moisturePct <= 10 ? "text-brand-success" : "text-amber-600"}>
                      {moisturePct}%
                    </strong>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-white overflow-hidden border border-brand-border">
                    <div
                      className={`h-full transition-all ${
                        moisturePct <= 10 ? "bg-brand-success" : "bg-amber-500"
                      }`}
                      style={{ width: `${Math.min(100, moisturePct * 3.5)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-1">
                    <span className="font-semibold text-brand-primary">
                      Integritas Senyawa Biomarker ({plant.biomarker}):
                    </span>
                    <strong
                      className={
                        biomarkerIntegrityPct >= 90 ? "text-brand-success" : "text-brand-error"
                      }
                    >
                      {biomarkerIntegrityPct}%
                    </strong>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-white overflow-hidden border border-brand-border">
                    <div
                      className={`h-full transition-all ${
                        biomarkerIntegrityPct >= 90 ? "bg-[#153D35]" : "bg-red-500"
                      }`}
                      style={{ width: `${biomarkerIntegrityPct}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-brand-border">
                  <span>
                    Perkiraan Bobot Simplisia Kering: <strong>{driedOutputG} g</strong>
                  </span>
                  <Badge
                    variant={
                      moisturePct <= 10 && biomarkerIntegrityPct >= 90
                        ? "success"
                        : dryingTempC > 55
                        ? "error"
                        : "warning"
                    }
                  >
                    {dryingTempC > 55
                      ? "Peringatan: Suhu terlalu tinggi merusak senyawa termolabil!"
                      : moisturePct > 10
                      ? "Kadar air masih > 10% (risiko jamur), tingkatkan durasi"
                      : "Pengeringan Optimal! Memenuhi syarat kadar air FHI"}
                  </Badge>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 3 (4): Penyerbukan (Mesh 40) */}
          {stageIdx === 3 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <Wind className="h-4 w-4" />
                Simulasi Tahap 4 — Penyerbukan & Optimasi Ukuran Ayakan Mesh
              </h4>

              <div className="grid grid-cols-3 gap-2.5">
                {([10, 40, 80] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setMeshSize(m)}
                    className={`rounded-xl border p-3 text-left text-xs transition-all ${
                      meshSize === m
                        ? "border-brand-primary bg-brand-primary text-white shadow-sm"
                        : "border-brand-border bg-white hover:bg-brand-bg text-brand-text"
                    }`}
                  >
                    <p className="font-bold text-sm">Mesh {m}</p>
                    <p className={`text-[11px] ${meshSize === m ? "text-white/80" : "text-brand-muted"}`}>
                      {m === 10 ? "Kasar (±2.000 µm)" : m === 40 ? "Optimal (±425 µm)" : "Halus (±180 µm)"}
                    </p>
                  </button>
                ))}
              </div>

              {/* SVG Particle Matrix */}
              <div className="grid sm:grid-cols-12 gap-4 items-center rounded-xl border border-brand-border bg-[#F8FAF7] p-4">
                <div className="sm:col-span-5 flex flex-col items-center">
                  <svg viewBox="0 0 160 120" className="w-40 h-28 rounded-lg bg-white border border-brand-border">
                    {meshSize === 10 &&
                      [
                        [35, 35, 16],
                        [85, 38, 17],
                        [125, 42, 14],
                        [50, 82, 16],
                        [105, 84, 15],
                      ].map(([cx, cy, r], i) => (
                        <circle key={i} cx={cx} cy={cy} r={r} fill="#6B8E6E" opacity="0.85" />
                      ))}
                    {meshSize === 40 &&
                      Array.from({ length: 18 }).map((_, i) => (
                        <circle
                          key={i}
                          cx={22 + (i % 6) * 23}
                          cy={24 + Math.floor(i / 6) * 34}
                          r={6.5}
                          fill="#153D35"
                          opacity="0.85"
                        />
                      ))}
                    {meshSize === 80 &&
                      Array.from({ length: 48 }).map((_, i) => (
                        <circle
                          key={i}
                          cx={16 + (i % 8) * 18}
                          cy={16 + Math.floor(i / 8) * 17}
                          r={2.8}
                          fill="#D97706"
                          opacity="0.8"
                        />
                      ))}
                  </svg>
                  <p className="mt-1.5 text-[11px] font-medium text-brand-primary">
                    Simulasi Mikroskopik Partikel ({powderProfile.particleUm})
                  </p>
                </div>

                <div className="sm:col-span-7 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Luas Permukaan Kontak:</span>
                    <strong className="text-brand-primary">{powderProfile.surfaceAreaIndex}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Efisiensi Difusi Pelarut:</span>
                    <strong className="text-brand-primary">{powderProfile.penetrationPct}%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Risiko Sumbat Filter:</span>
                    <Badge variant={meshSize === 80 ? "warning" : "success"}>
                      {powderProfile.clogRisk}
                    </Badge>
                  </div>
                  <p className="rounded-lg bg-brand-bg p-2.5 text-[11px] text-brand-text">
                    {powderProfile.summary}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 4 (5): Ekstraksi */}
          {stageIdx === 4 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                  <FlaskConical className="h-4 w-4" />
                  Simulasi Tahap 5 — Reaktor Ekstraksi & Pemilihan Pelarut
                </h4>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setSimpliciaWeightG(driedOutputG)}
                >
                  Pakai Hasil Pengeringan ({driedOutputG} g)
                </Button>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <Select
                  label="Metode Ekstraksi"
                  value={method}
                  onChange={(e) => setMethod(e.target.value as typeof method)}
                >
                  <option value="maserasi">Maserasi (Dingin 25°C — Aman Termolabil)</option>
                  <option value="sokletasi">Sokletasi (Panas Kontinu Sirkulasi Sifon)</option>
                  <option value="refluks">Refluks (Pemanasan & Kondensasi Tegak)</option>
                </Select>
                <Select
                  label="Pelarut Pengekstraksi"
                  value={solvent}
                  onChange={(e) => setSolvent(e.target.value as typeof solvent)}
                >
                  <option value="Etanol 70%">Etanol 70% (Polar–Semipolar Universal)</option>
                  <option value="Etil Asetat">Etil Asetat (Semipolar)</option>
                  <option value="n-Heksana">n-Heksana (Nonpolar)</option>
                </Select>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <Input
                  label="Bobot Serbuk Simplisia Kering (gram)"
                  type="number"
                  min={20}
                  max={2000}
                  value={simpliciaWeightG}
                  onChange={(e) => setSimpliciaWeightG(Math.max(20, Number(e.target.value) || 200))}
                />
                <Select
                  label="Rasio Simplisia : Pelarut (b/v)"
                  value={String(solventRatio)}
                  onChange={(e) => setSolventRatio(Number(e.target.value))}
                >
                  <option value="5">1 : 5 ({simpliciaWeightG * 5} mL)</option>
                  <option value="8">1 : 8 ({simpliciaWeightG * 8} mL — Optimal)</option>
                  <option value="10">1 : 10 ({simpliciaWeightG * 10} mL)</option>
                </Select>
              </div>

              {/* Animated SVG Extraction Apparatus */}
              <div className="grid sm:grid-cols-12 gap-4 items-center rounded-xl border border-brand-border bg-[#F7FAF7] p-4">
                <div className="sm:col-span-5 flex justify-center">
                  <svg viewBox="0 0 180 150" className="w-44 h-36">
                    {method === "maserasi" && (
                      <g>
                        {/* Maceration Jar */}
                        <rect x="45" y="30" width="90" height="98" rx="10" fill="#FFFFFF" stroke="#153D35" strokeWidth="2.5" />
                        <rect x="40" y="20" width="100" height="12" rx="4" fill="#153D35" />
                        {/* Solvent liquid */}
                        <rect
                          x="48"
                          y="55"
                          width="84"
                          height="70"
                          rx="6"
                          fill={solvent === "Etanol 70%" ? "#86EFAC" : solvent === "Etil Asetat" ? "#FDE68A" : "#E0F2FE"}
                          opacity="0.7"
                        />
                        {/* Simplicia bed */}
                        <rect x="48" y="103" width="84" height="22" rx="4" fill="#6B4F35" opacity="0.85" />
                        {/* Diffusion bubbles */}
                        <circle cx="72" cy="84" r="3" fill="#153D35" opacity="0.4" />
                        <circle cx="95" cy="74" r="4" fill="#153D35" opacity="0.35" />
                        <circle cx="114" cy="88" r="2.5" fill="#153D35" opacity="0.45" />
                        <text x="90" y="143" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#153D35">
                          Bejana Maserasi (25°C)
                        </text>
                      </g>
                    )}

                    {method === "sokletasi" && (
                      <g>
                        {/* Condenser top */}
                        <rect x="75" y="10" width="30" height="36" rx="4" fill="#E0F2FE" stroke="#153D35" strokeWidth="2" />
                        {/* Extractor chamber + thimble */}
                        <rect x="65" y="48" width="50" height="44" rx="4" fill="#FFFFFF" stroke="#153D35" strokeWidth="2" />
                        <rect x="76" y="56" width="28" height="30" rx="3" fill="#A16207" opacity="0.65" />
                        {/* Siphon loop */}
                        <path d="M115 84 C132 84, 132 58, 118 58 L115 95" fill="none" stroke="#153D35" strokeWidth="2" />
                        {/* Round bottom boiling flask */}
                        <circle cx="90" cy="112" r="22" fill="#FEF3C7" stroke="#153D35" strokeWidth="2.2" />
                        <path d="M74 128 L106 128" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
                        <text x="90" y="146" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#153D35">
                          Alat Soklet + Sifon
                        </text>
                      </g>
                    )}

                    {method === "refluks" && (
                      <g>
                        {/* Vertical condenser */}
                        <rect x="76" y="10" width="28" height="58" rx="4" fill="#E0F2FE" stroke="#153D35" strokeWidth="2" />
                        <line x1="90" y1="10" x2="90" y2="85" stroke="#0284C7" strokeWidth="2" strokeDasharray="3 3" />
                        {/* Round flask */}
                        <circle cx="90" cy="105" r="26" fill="#DCFCE7" stroke="#153D35" strokeWidth="2.2" />
                        <path d="M68 133 L112 133" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
                        <text x="90" y="147" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#153D35">
                          Labu Refluks + Kondensor
                        </text>
                      </g>
                    )}
                  </svg>
                </div>

                <div className="sm:col-span-7 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Total Kebutuhan Pelarut:</span>
                    <strong className="text-brand-primary">{totalSolventMl.toLocaleString("id-ID")} mL</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Kesesuaian Polaritas Biomarker:</span>
                    <Badge variant={solvent === "n-Heksana" ? "error" : "success"}>
                      {solvent === "Etanol 70%"
                        ? "Sangat Tepat (Tinggi)"
                        : solvent === "Etil Asetat"
                        ? "Sedang (Aglikon Semipolar)"
                        : "Tidak Sesuai (Terlalu Nonpolar)"}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Keamanan Termal ({plant.biomarker.split(" ")[0]}):</span>
                    <Badge variant={thermalMethodPenalty < 1 ? "warning" : "success"}>
                      {thermalMethodPenalty < 1
                        ? "Waspada Degradasi Panas (Pertimbangkan Maserasi)"
                        : "Aman terhadap Termolabil"}
                    </Badge>
                  </div>
                  <p className="rounded-lg bg-brand-bg p-2.5 text-[11px] text-brand-primary">
                    Proyeksi Ekstrak Kental dengan konfigurasi ini: <strong>{extractWeightG} g</strong> (Rendemen <strong>{yieldPct}%</strong>).
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 5 (6): Filtrasi Maserat */}
          {stageIdx === 5 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <Filter className="h-4 w-4" />
                Simulasi Tahap 6 — Filtrasi Vakum Buchner & Remaserasi Ampas
              </h4>

              <div className="grid sm:grid-cols-3 gap-3">
                <Select
                  label="Media Penyaring"
                  value={filterMedia}
                  onChange={(e) => setFilterMedia(e.target.value as typeof filterMedia)}
                >
                  <option value="whatman">Kertas Saring Whatman No. 1</option>
                  <option value="flanel">Kain Flanel Kasar</option>
                </Select>
                <Select
                  label="Bantuan Tekanan"
                  value={useVacuum ? "vacuum" : "gravity"}
                  onChange={(e) => setUseVacuum(e.target.value === "vacuum")}
                >
                  <option value="vacuum">Corong Buchner + Pompa Vakum</option>
                  <option value="gravity">Corong Kaca Biasa (Gravitasi)</option>
                </Select>
                <Select
                  label="Siklus Bilas / Remaserasi Ampas"
                  value={String(remacerationCount)}
                  onChange={(e) => setRemacerationCount(Number(e.target.value) as 1 | 2 | 3)}
                >
                  <option value="1">1× (Tanpa pembilasan ampas)</option>
                  <option value="2">2× (Dengan 1× remaserasi)</option>
                  <option value="3">3× (Bilas maksimal hingga jernih)</option>
                </Select>
              </div>

              <div className="rounded-xl border border-brand-border bg-brand-bg p-4 grid sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-4 flex justify-center">
                  <svg viewBox="0 0 130 130" className="w-28 h-28">
                    {/* Buchner funnel */}
                    <polygon points="30,20 100,20 75,55 55,55" fill="#FFFFFF" stroke="#153D35" strokeWidth="2.2" />
                    <rect x="38" y="34" width="54" height="7" fill="#78350F" opacity="0.7" />
                    {/* Vacuum suction line */}
                    {useVacuum && (
                      <path d="M90 78 L118 78" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="3 2" />
                    )}
                    {/* Filter flask */}
                    <polygon points="52,58 78,58 102,115 28,115" fill="#FFFFFF" stroke="#153D35" strokeWidth="2.2" />
                    <polygon
                      points="40,86 90,86 100,113 30,113"
                      fill={filterMedia === "whatman" ? "#FDE047" : "#D97706"}
                      opacity={filterMedia === "whatman" ? "0.65" : "0.85"}
                    />
                  </svg>
                </div>
                <div className="sm:col-span-8 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Volume Maserat Jernih Terkumpul:</span>
                    <strong className="text-brand-primary">{filtrateRecoveredMl} mL</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Kejernihan Filtrat:</span>
                    <Badge variant={filterMedia === "whatman" ? "success" : "warning"}>
                      {mediaClarity}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Efisiensi Pelepasan Zat dari Ampas:</span>
                    <strong className="text-brand-primary">{Math.round(remacGain * 100)}%</strong>
                  </div>
                  <p className="text-[11px] text-brand-text pt-1">
                    {remacerationCount === 1
                      ? "Tanpa remaserasi, ~16% metabolit masih terperangkap di ampas basah."
                      : "Pembilasan ampas dengan pelarut segar meningkatkan perolehan ekstrak secara signifikan."}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 6 (7): Pemisahan & Pemulihan Pelarut */}
          {stageIdx === 6 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <Flame className="h-4 w-4" />
                Simulasi Tahap 7 — Distilasi Pemulihan Pelarut ({solvent})
              </h4>

              <div className="grid sm:grid-cols-2 gap-3 items-center">
                <div className="rounded-xl border border-brand-border p-3.5 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Suhu Mantel Pemanas:</span>
                    <strong className="text-brand-primary">
                      {distillTempC}°C (Titik didih {solvent}: {solventBoilingPoint}°C)
                    </strong>
                  </div>
                  <input
                    type="range"
                    min={45}
                    max={110}
                    step={1}
                    value={distillTempC}
                    onChange={(e) => setDistillTempC(Number(e.target.value))}
                    className="w-full accent-[#153D35]"
                  />
                </div>

                <div className="rounded-xl border border-brand-border p-3.5 space-y-2">
                  <p className="text-xs font-medium text-brand-text">Kontrol Keamanan Kondensor:</p>
                  <button
                    onClick={() => setCondenserCoolingOn((v) => !v)}
                    className={`w-full rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                      condenserCoolingOn
                        ? "border-brand-success bg-brand-success-bg text-brand-success"
                        : "border-brand-error bg-brand-error-bg text-brand-error"
                    }`}
                  >
                    {condenserCoolingOn
                      ? "✓ Aliran Air Pendingin Kondensor: AKTIF"
                      : "⚠ Aliran Air Pendingin MATI (Berbahaya!)"}
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-brand-bg p-4 text-xs space-y-2">
                <div className="flex justify-between">
                  <span>Pelarut Bersih Terpulihkan (Siap Daur Ulang):</span>
                  <strong className="text-sm text-brand-primary">{solventRecoveryPct}% ({Math.round((filtrateRecoveredMl * solventRecoveryPct) / 100)} mL)</strong>
                </div>
                <Badge
                  variant={
                    !condenserCoolingOn
                      ? "error"
                      : distillTempC >= solventBoilingPoint && distillTempC <= solventBoilingPoint + 12
                      ? "success"
                      : "warning"
                  }
                >
                  {!condenserCoolingOn
                    ? "Bahaya Kebakaran: Uap pelarut volatil tidak mengembun!"
                    : distillTempC < solventBoilingPoint
                    ? `Suhu belum mencapai titik didih ${solvent} (${solventBoilingPoint}°C)`
                    : distillTempC > solventBoilingPoint + 15
                    ? "Suhu terlalu tinggi — turunkan agar ekstrak tidak gosong!"
                    : "Pemulihan Pelarut Aman & Efisien"}
                </Badge>
              </div>
            </div>
          )}

          {/* STAGE 7 (8): Pemekatan Rotavapor */}
          {stageIdx === 7 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Simulasi Tahap 8 — Rotary Vacuum Evaporator & Kalkulasi Rendemen
              </h4>

              <div className="grid sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-brand-border p-3 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span>Waterbath:</span>
                    <strong>{rotavapBathC}°C</strong>
                  </div>
                  <input
                    type="range"
                    min={35}
                    max={65}
                    value={rotavapBathC}
                    onChange={(e) => setRotavapBathC(Number(e.target.value))}
                    className="w-full accent-[#153D35]"
                  />
                </div>
                <div className="rounded-xl border border-brand-border p-3 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span>Vakum:</span>
                    <strong>{rotavapPressureMbar} mbar</strong>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={600}
                    step={25}
                    value={rotavapPressureMbar}
                    onChange={(e) => setRotavapPressureMbar(Number(e.target.value))}
                    className="w-full accent-[#153D35]"
                  />
                </div>
                <div className="rounded-xl border border-brand-border p-3 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span>Rotasi Labu:</span>
                    <strong>{rotavapRpm} rpm</strong>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={160}
                    step={10}
                    value={rotavapRpm}
                    onChange={(e) => setRotavapRpm(Number(e.target.value))}
                    className="w-full accent-[#153D35]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-12 gap-4 items-center rounded-xl border border-brand-border bg-[#F6FAF6] p-4">
                <div className="sm:col-span-5 flex flex-col items-center gap-2">
                  <svg viewBox="0 0 180 120" className="w-44 h-28">
                    {/* Waterbath */}
                    <rect x="18" y="75" width="70" height="34" rx="5" fill="#E0F2FE" stroke="#153D35" strokeWidth="2" />
                    <rect x="20" y="84" width="66" height="23" rx="3" fill="#38BDF8" opacity="0.45" />
                    {/* Tilted rotating flask */}
                    <g className={rotavapSpinning ? "animate-pulse" : ""}>
                      <circle cx="54" cy="70" r="19" fill="#92400E" opacity="0.75" stroke="#153D35" strokeWidth="2" />
                      <line x1="68" y1="56" x2="108" y2="26" stroke="#153D35" strokeWidth="6" strokeLinecap="round" />
                    </g>
                    {/* Condenser */}
                    <rect x="108" y="16" width="22" height="50" rx="6" fill="#E0F2FE" stroke="#153D35" strokeWidth="2" />
                    {/* Receiving flask */}
                    <circle cx="119" cy="88" r="16" fill="#DCFCE7" stroke="#153D35" strokeWidth="2" />
                  </svg>
                  <Button
                    size="sm"
                    variant={rotavapSpinning ? "primary" : "outline"}
                    onClick={() => setRotavapSpinning((v) => !v)}
                  >
                    {rotavapSpinning ? "Motor Rotavapor: ON" : "Nyalakan Motor Rotasi"}
                  </Button>
                </div>

                <div className="sm:col-span-7 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Titik Didih Efektif (di Bawah Vakum):</span>
                    <strong className="text-brand-primary">{effectiveBoilingPointC}°C</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-muted">Laju Evaporasi & Keamanan Bumping:</span>
                    <Badge variant={rotavapPressureMbar < 125 && rotavapBathC > 55 ? "warning" : "success"}>
                      {rotavapPressureMbar < 125 && rotavapBathC > 55
                        ? "Risiko Bumping Tinggi!"
                        : evapSpeedFactor}
                    </Badge>
                  </div>
                  <div className="rounded-xl bg-white border border-brand-border p-3 space-y-1">
                    <p>
                      Bobot Ekstrak Kental Akhir = <strong>{extractWeightG} g</strong>
                    </p>
                    <p>
                      Rendemen (%) = ({extractWeightG} / {simpliciaWeightG}) × 100% ={" "}
                      <strong className="text-sm text-brand-primary">{yieldPct}%</strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 8 (9): Fraksinasi Cair-Cair */}
          {stageIdx === 8 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <Beaker className="h-4 w-4" />
                Simulasi Tahap 9 — Corong Pisah (Fraksinasi Cair–Cair Bertingkat)
              </h4>

              <div className="flex flex-wrap gap-2">
                {(["n-Heksana", "Etil Asetat"] as const).map((ps) => (
                  <Button
                    key={ps}
                    size="sm"
                    variant={partitionSolvent === ps ? "primary" : "outline"}
                    onClick={() => {
                      setPartitionSolvent(ps);
                      setFunnelShaken(false);
                      setWaterDrained(false);
                    }}
                  >
                    Partisi {ps} + Air
                  </Button>
                ))}
              </div>

              <div className="grid sm:grid-cols-12 gap-4 items-center rounded-xl border border-brand-border bg-[#F8FAF7] p-4">
                <div className="sm:col-span-5 flex flex-col items-center">
                  {/* Separatory Funnel SVG */}
                  <svg viewBox="0 0 150 180" className="w-36 h-44">
                    {/* Stopper */}
                    <rect x="65" y="6" width="20" height="12" rx="3" fill="#CBD5E1" stroke="#153D35" strokeWidth="1.5" />
                    {/* Funnel glass body */}
                    <path
                      d="M42 26 Q75 18 108 26 L80 112 L80 144 L70 144 L70 112 Z"
                      fill="#FFFFFF"
                      stroke="#153D35"
                      strokeWidth="2.2"
                    />
                    {/* Organic top layer (rho < 1.0) */}
                    {funnelShaken ? (
                      <>
                        <path
                          d="M48 44 L102 44 L92 75 L58 75 Z"
                          fill={partitionSolvent === "n-Heksana" ? "#4ADE80" : "#FBBF24"}
                          opacity="0.82"
                        />
                        {!waterDrained && (
                          <path
                            d="M58 75 L92 75 L80 112 L70 112 Z"
                            fill="#92400E"
                            opacity="0.72"
                          />
                        )}
                        <text x="75" y="63" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#1E293B">
                          {partitionSolvent}
                        </text>
                        {!waterDrained && (
                          <text x="75" y="96" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#FFFFFF">
                            Fase Air
                          </text>
                        )}
                      </>
                    ) : (
                      <path d="M52 58 L98 58 L80 112 L70 112 Z" fill="#94A3B8" opacity="0.45" />
                    )}
                    {/* Stopcock */}
                    <rect x="62" y="122" width="26" height="6" rx="2" fill={waterDrained ? "#16A34A" : "#DC2626"} />
                    {/* Beaker below */}
                    <rect x="52" y="148" width="46" height="26" rx="3" fill="#FFFFFF" stroke="#153D35" strokeWidth="1.8" />
                    {waterDrained && (
                      <rect x="54" y="157" width="42" height="15" fill="#92400E" opacity="0.7" />
                    )}
                  </svg>
                </div>

                <div className="sm:col-span-7 space-y-3 text-xs">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant={funnelShaken ? "secondary" : "primary"}
                      onClick={() => setFunnelShaken(true)}
                    >
                      1. Kocok & Lepas Gas (Venting)
                    </Button>
                    <Button
                      size="sm"
                      disabled={!funnelShaken}
                      variant={waterDrained ? "secondary" : "primary"}
                      onClick={() => setWaterDrained(true)}
                    >
                      2. Buka Keran Bawah (Tampung Air)
                    </Button>
                  </div>

                  <div className="rounded-lg bg-white border border-brand-border p-3 space-y-1.5">
                    <p className="font-semibold text-brand-primary">
                      Massa Jenis (ρ) & Posisi Lapisan:
                    </p>
                    <p>
                      • Lapisan ATAS: <strong>{partitionSolvent}</strong> (ρ ={" "}
                      {partitionSolvent === "n-Heksana" ? "0,66" : "0,90"} g/mL)
                    </p>
                    <p>
                      • Lapisan BAWAH: <strong>Fase Air</strong> (ρ = 1,00 g/mL) — dialirkan pertama lewat keran bawah.
                    </p>
                  </div>

                  <div className="rounded-lg bg-brand-bg p-3 text-[11px] space-y-1">
                    <p className="font-semibold text-brand-primary">Distribusi Metabolit:</p>
                    {partitionSolvent === "n-Heksana" ? (
                      <p>Menarik pengotor nonpolar (klorofil, lipid, malam, terpenoid volatil), memurnikan fase air untuk partisi selanjutnya.</p>
                    ) : (
                      <p>Menarik target utama <strong>{plant.biomarker}</strong> (fraksi semipolar kaya aktivitas farmakologi), sementara tanin/gula tertinggal di fase air.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 9 (10): Isolasi KLT/Kolom */}
          {stageIdx === 9 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <Layers className="h-4 w-4" />
                Simulasi Tahap 10 — Kromatografi Kolom Silika Gel 60
              </h4>

              <div className="rounded-xl border border-brand-border p-3.5 space-y-2 text-xs">
                <div className="flex justify-between font-medium">
                  <span>Komposisi Eluen (n-Heksana : Etil Asetat):</span>
                  <strong className="text-brand-primary">
                    {100 - eluentEtOAcPct} : {eluentEtOAcPct}
                  </strong>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={eluentEtOAcPct}
                  onChange={(e) => setEluentEtOAcPct(Number(e.target.value))}
                  className="w-full accent-[#153D35]"
                />
                <div className="flex justify-between text-[10px] text-brand-muted">
                  <span>100:0 (Sangat Nonpolar)</span>
                  <span>Target Optimal ({100 - plant.optimalEluentRatioHexEtOAc}:{plant.optimalEluentRatioHexEtOAc})</span>
                  <span>0:100 (Sangat Polar)</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-12 gap-4 items-center rounded-xl border border-brand-border bg-[#F8FAF7] p-4">
                <div className="sm:col-span-5 flex justify-center">
                  {/* Silica Gel Column SVG */}
                  <div className="relative w-20 h-52 rounded-b-xl border-2 border-brand-primary bg-white overflow-hidden shadow-inner">
                    <div className="absolute inset-x-0 top-0 h-5 bg-sky-100 border-b border-brand-border text-[8px] flex items-center justify-center text-brand-primary font-semibold">
                      Eluen
                    </div>
                    {/* Polar band (brown) */}
                    <div
                      className="absolute inset-x-1 h-3 rounded bg-amber-900/75 transition-all duration-300"
                      style={{ top: `${polarBandPos}%` }}
                      title="Pita Polar (Tanin/Glikosida)"
                    />
                    {/* Target Biomarker band */}
                    <div
                      className="absolute inset-x-1 h-3.5 rounded bg-yellow-400 border border-amber-600 transition-all duration-300"
                      style={{ top: `${biomarkerBandPos}%` }}
                      title="Pita Biomarker Target"
                    />
                    {/* Nonpolar band (green chlorophyll) */}
                    <div
                      className="absolute inset-x-1 h-3 rounded bg-emerald-600/85 transition-all duration-300"
                      style={{ top: `${nonpolarBandPos}%` }}
                      title="Pita Nonpolar"
                    />
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-2.5 text-xs">
                  <div className="space-y-1">
                    <p className="font-semibold text-brand-primary">Legenda Pita Elusi Kolom:</p>
                    <p className="flex items-center gap-2">
                      <span className="h-2.5 w-4 rounded bg-emerald-600 inline-block" /> Pita Nonpolar (keluar di Fraksi F1)
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="h-2.5 w-4 rounded bg-yellow-400 border border-amber-600 inline-block" /> Target {plant.biomarker.split(" ")[0]} (Fraksi F2–F3)
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="h-2.5 w-4 rounded bg-amber-900 inline-block" /> Pita Polar/Tanin (tertahan paling atas)
                    </p>
                  </div>

                  <Badge variant={columnResolutionOk ? "success" : "warning"}>
                    {columnResolutionOk
                      ? `Resolusi Pemisahan Tajam (Jarak antar pita ${bandSeparationGap}% — Isolat F2–F3 Murni!)`
                      : eluentEtOAcPct < plant.optimalEluentRatioHexEtOAc - 15
                      ? "Eluen terlalu nonpolar: biomarker tertahan di atas kolom"
                      : "Eluen terlalu polar: pita senyawa turun bersamaan (co-eluting)"}
                  </Badge>
                </div>
              </div>
            </div>
          )}

          {/* STAGE 10 (11): Identifikasi Senyawa KLT */}
          {stageIdx === 10 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-brand-primary">
                  Simulasi Tahap 11 — Identifikasi Bercak KLT, UV & Pereaksi Semprot
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  <Button
                    size="sm"
                    variant={tlcMode === "254" ? "primary" : "outline"}
                    onClick={() => setTlcMode("254")}
                  >
                    UV 254 nm
                  </Button>
                  <Button
                    size="sm"
                    variant={tlcMode === "366" ? "primary" : "outline"}
                    onClick={() => setTlcMode("366")}
                  >
                    UV 366 nm
                  </Button>
                  <Button
                    size="sm"
                    variant={tlcMode === "reagent" ? "primary" : "outline"}
                    onClick={() => setTlcMode("reagent")}
                  >
                    Semprot Pereaksi
                  </Button>
                </div>
              </div>

              {tlcMode === "reagent" && (
                <Select
                  label="Pilih Pereaksi Penampak Bercak Spesifik"
                  value={sprayReagent}
                  onChange={(e) => setSprayReagent(e.target.value as typeof sprayReagent)}
                >
                  <option value="AlCl3 5%">AlCl3 5% (Spesifik Flavonoid)</option>
                  <option value="H2SO4 10%">H2SO4 10% + Pemanasan (Universal/Terpenoid/Kurkuminoid)</option>
                  <option value="FeCl3">FeCl3 1% (Senyawa Fenolik / Tanin)</option>
                </Select>
              )}

              <div className="grid sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-5 flex justify-center">
                  {/* Dual-lane TLC Plate: Ekstrak Kasar vs Isolat Target */}
                  <div
                    className="w-44 h-60 rounded-lg border-2 border-brand-border relative flex flex-col justify-between p-3 transition-colors"
                    style={{
                      backgroundColor:
                        tlcMode === "254"
                          ? "#84D99E"
                          : tlcMode === "366"
                          ? "#1D1B44"
                          : "#F8FAFC",
                    }}
                  >
                    <div
                      className={`border-b border-dashed pb-0.5 text-[9px] flex justify-between ${
                        tlcMode === "reagent" ? "border-slate-400 text-slate-600" : "border-white/70 text-white"
                      }`}
                    >
                      <span>Batas Eluen ({eluentDistCm} cm)</span>
                    </div>

                    {/* Lane 1: Ekstrak Kasar (3 spots) */}
                    <div
                      className="absolute left-9 h-3.5 w-3.5 rounded-full opacity-80"
                      style={{
                        bottom: "36px",
                        backgroundColor:
                          tlcMode === "254" ? "#1E293B" : tlcMode === "366" ? "#94A3B8" : "#78350F",
                      }}
                      title="Bercak polar ekstrak kasar"
                    />
                    <div
                      className="absolute left-9 h-4 w-4 rounded-full"
                      style={{
                        bottom: `${24 + rfValue * 136}px`,
                        backgroundColor:
                          tlcMode === "254"
                            ? "#111827"
                            : tlcMode === "366"
                            ? "#FDE047"
                            : sprayReagent === "AlCl3 5%"
                            ? "#EAB308"
                            : sprayReagent === "FeCl3"
                            ? "#1E3A8A"
                            : "#9A3412",
                      }}
                      title="Bercak target dalam ekstrak"
                    />
                    <div
                      className="absolute left-9 h-3.5 w-3.5 rounded-full opacity-75"
                      style={{
                        bottom: "164px",
                        backgroundColor:
                          tlcMode === "254" ? "#1E293B" : tlcMode === "366" ? "#F87171" : "#15803D",
                      }}
                      title="Klorofil / nonpolar"
                    />

                    {/* Lane 2: Isolat Kolom (Single spot!) */}
                    <div
                      className="absolute right-10 h-4.5 w-4.5 rounded-full ring-2 ring-white/40"
                      style={{
                        bottom: `${24 + rfValue * 136}px`,
                        backgroundColor:
                          tlcMode === "254"
                            ? "#0F172A"
                            : tlcMode === "366"
                            ? "#FACC15"
                            : sprayReagent === "AlCl3 5%"
                            ? "#FACC15"
                            : sprayReagent === "FeCl3"
                            ? "#1D4ED8"
                            : "#9A3412",
                      }}
                      title="Bercak Tunggal Isolat"
                    />

                    <div
                      className={`border-t pt-1 text-[9px] flex justify-around font-semibold ${
                        tlcMode === "reagent" ? "border-slate-400 text-slate-700" : "border-white/70 text-white"
                      }`}
                    >
                      <span>Ekstrak</span>
                      <span>Isolat</span>
                    </div>
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-3 text-xs">
                  <Input
                    label="Jarak Tempuh Bercak Isolat (cm)"
                    type="number"
                    step="0.1"
                    min={0.5}
                    max={eluentDistCm}
                    value={spotDistCm}
                    onChange={(e) =>
                      setSpotDistCm(
                        Math.min(eluentDistCm, Math.max(0.1, Number(e.target.value) || 0.5))
                      )
                    }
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
                  <div className="rounded-xl bg-brand-bg p-3 space-y-1.5">
                    <p>Rumus: Rf = Jarak Bercak / Jarak Eluen</p>
                    <p className="text-base font-bold font-mono text-brand-primary">
                      Rf Isolat = {rfValue.toFixed(2)}{" "}
                      <span className="text-xs font-normal text-brand-muted">
                        (Standar FHI: {plant.standardRf})
                      </span>
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      <Badge variant={rfMatchesTarget ? "success" : "warning"}>
                        {rfMatchesTarget ? "Rf Sesuai Biomarker Standar" : "Rf Berbeda dari Standar"}
                      </Badge>
                    </div>
                    <p className="text-[11px] text-brand-text pt-1">
                      <strong>Observasi Deteksi:</strong>{" "}
                      {tlcMode === "254"
                        ? "Terlihat pemadaman fluoresensi gelap pada latar hijau plat F254 (terdapat ikatan rangkap terkonjugasi)."
                        : tlcMode === "366"
                        ? plant.uv366Color
                        : plant.reagentResultDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Stage Footer: Prev / Next + Save to Canvas */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-brand-border">
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={stageIdx === 0}
                onClick={() => goToStage(stageIdx - 1)}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Tahap Sebelumnya
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={stageIdx === PHYTO_STAGES.length - 1}
                onClick={() => goToStage(stageIdx + 1)}
              >
                Tahap Berikutnya
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </div>

            <Button onClick={handleSave}>
              {savedNotice ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Hasil Fitokimia (11 Tahap) Tersimpan
                </>
              ) : (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  Simpan Praktikum Fitokimia ke Canvas
                </>
              )}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
