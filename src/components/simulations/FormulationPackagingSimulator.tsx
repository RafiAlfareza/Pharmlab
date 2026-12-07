"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Package,
  Pill,
  Plus,
  Trash2,
} from "lucide-react";
import { Badge, Button, Card, Input, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";
import { SOLID_STEPS, SolidStepSimulator } from "./formulation/SolidStepSimulator";
import { SEMISOLID_STEPS, SemisolidStepSimulator } from "./formulation/SemisolidStepSimulator";
import { STERILE_STEPS, SterileStepSimulator } from "./formulation/SterileStepSimulator";

interface FormulaIngredient {
  id: string;
  name: string;
  role: string;
  amountPerUnit: number; // mg for solid, g for semisolid/sterile
}

const PRESET_FORMULAS: Record<
  "solid" | "semisolid-liquid" | "sterile",
  {
    productName: string;
    dosageForm: string;
    strength: string;
    unitLabel: "mg" | "g";
    defaultBatch: number;
    ingredients: FormulaIngredient[];
    processSteps: { id: number; title: string }[];
    evalSummary: string[];
  }
> = {
  solid: {
    productName: "METAMPHARM-500",
    dosageForm: "Tablet",
    strength: "500 mg",
    unitLabel: "mg",
    defaultBatch: 100,
    ingredients: [
      { id: "1", name: "Metampiron (Antalgin)", role: "Zat Aktif (API)", amountPerUnit: 500 },
      { id: "2", name: "Laktosa / Avicel PH 102", role: "Pengisi (Filler)", amountPerUnit: 120 },
      { id: "3", name: "PVP K-30", role: "Pengikat (Binder)", amountPerUnit: 25 },
      { id: "4", name: "Sodium Starch Glycolate", role: "Penghancur (Disintegrant)", amountPerUnit: 35 },
      { id: "5", name: "Magnesium Stearat & Talk", role: "Lubrikan & Glidan", amountPerUnit: 20 },
    ],
    processSteps: SOLID_STEPS,
    evalSummary: [
      "Keseragaman Bobot: Syarat FI VI ±5% untuk tablet > 300 mg",
      "Kekerasan Tablet: Target 4–8 kg/cm²",
      "Kerapuhan (Friabilitas): Syarat ≤ 1,0%",
      "Waktu Hancur: Syarat < 15 menit (37 ± 2°C)",
    ],
  },
  "semisolid-liquid": {
    productName: "SOOTHEGEL PRO",
    dosageForm: "Gel Topikal",
    strength: "1% b/b (Tube 20 g)",
    unitLabel: "g",
    defaultBatch: 25,
    ingredients: [
      { id: "1", name: "Natrium Diklofenak / Ekstrak Uji", role: "Zat Aktif", amountPerUnit: 0.2 },
      { id: "2", name: "Carbopol 940", role: "Gelling Agent", amountPerUnit: 0.3 },
      { id: "3", name: "Trietanolamin (TEA)", role: "Alkalizing Agent", amountPerUnit: 0.25 },
      { id: "4", name: "Propilen Glikol", role: "Humektan & Kosolven", amountPerUnit: 2.5 },
      { id: "5", name: "Metilparaben + Akuades ad", role: "Pengawet & Pembawa", amountPerUnit: 16.75 },
    ],
    processSteps: SEMISOLID_STEPS,
    evalSummary: [
      "Organoleptis: Gel jernih homogen tanpa gelembung udara berlebih",
      "pH Sediaan: Rentang fisiologis kulit 4,5–6,8",
      "Daya Sebar: Target 5–7 cm di atas kaca ekstensometer",
    ],
  },
  sterile: {
    productName: "STERIVIT-C INJ",
    dosageForm: "Injeksi Vial Steril",
    strength: "100 mg/mL (10 mL)",
    unitLabel: "g",
    defaultBatch: 50,
    ingredients: [
      { id: "1", name: "Asam Askorbat (Pro Injeksi)", role: "Zat Aktif", amountPerUnit: 1.0 },
      { id: "2", name: "Natrium Bikarbonat / NaOH", role: "Pengatur pH", amountPerUnit: 0.45 },
      { id: "3", name: "Natrium Metabisulfit", role: "Antioksidan", amountPerUnit: 0.01 },
      { id: "4", name: "NaCl Pro Injeksi", role: "Pengisotonis", amountPerUnit: 0.04 },
      { id: "5", name: "Aqua Pro Injectione (API) ad", role: "Pelarut Steril Bebas Pirogen", amountPerUnit: 8.5 },
    ],
    processSteps: STERILE_STEPS,
    evalSummary: [
      "Kejernihan: Jernih bebas partikulat melayang di latar hitam-putih",
      "pH Sediaan: Syarat FI VI 5,5–7,0",
      "Kebocoran Wadah: Tidak ada rembesan biru metilen",
    ],
  },
};

export function FormulationPackagingSimulator({
  courseId,
  courseName,
  moduleId,
  moduleTitle,
  preset = "solid",
}: {
  courseId: string;
  courseName: string;
  moduleId: string;
  moduleTitle: string;
  preset?: string;
}) {
  const { saveSimulationResult } = useLabData();
  const key =
    preset === "sterile"
      ? "sterile"
      : preset.includes("semisolid")
      ? "semisolid-liquid"
      : "solid";
  const cfg = PRESET_FORMULAS[key];

  const [ingredients, setIngredients] = useState<FormulaIngredient[]>(cfg.ingredients);
  const [batchSize, setBatchSize] = useState(cfg.defaultBatch);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [savedNotice, setSavedNotice] = useState(false);

  // Packaging Mockup State
  const [brandName, setBrandName] = useState(cfg.productName);
  const [dosageForm, setDosageForm] = useState(cfg.dosageForm);
  const [strength, setStrength] = useState(cfg.strength);
  const [packColor, setPackColor] = useState("#153D35");
  const [regCode, setRegCode] = useState("DKL2610100110A1 (SIMULASI)");

  // Sterile cleanroom class selector
  const [cleanroomClass, setCleanroomClass] = useState<"A" | "B" | "C" | "D">("A");

  const totalPerUnit = useMemo(
    () => ingredients.reduce((s, item) => s + (Number(item.amountPerUnit) || 0), 0),
    [ingredients]
  );

  const markStepDone = (idx: number) => {
    setCompletedSteps((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
    setSavedNotice(false);
  };

  const updateIngredient = (id: string, amount: number) => {
    setIngredients((prev) =>
      prev.map((it) => (it.id === id ? { ...it, amountPerUnit: Math.max(0, amount) } : it))
    );
  };

  const addIngredient = () => {
    setIngredients((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: "Eksipien Tambahan",
        role: "Bahan Pembantu",
        amountPerUnit: cfg.unitLabel === "mg" ? 10 : 0.1,
      },
    ]);
  };

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "formulation",
      parameters: {
        Produk: `${brandName} (${dosageForm} ${strength})`,
        "Jumlah Batch": `${batchSize} unit`,
        "Bobot Per Unit": `${totalPerUnit.toFixed(2)} ${cfg.unitLabel}`,
        ...(key === "sterile" ? { "Zona CPOB Aktif": `Kelas ${cleanroomClass}` } : {}),
      },
      materialsUsed: ingredients.map((i) => i.name),
      calculationResults: {
        "Total Bobot Batch": `${(totalPerUnit * batchSize).toFixed(2)} ${cfg.unitLabel}`,
        "Tahap Dikerjakan": `${completedSteps.length}/${cfg.processSteps.length} langkah selesai`,
      },
      outcomeSummary: `Formulasi ${brandName} (${batchSize} unit), ${completedSteps.length}/${cfg.processSteps.length} tahap produksi interaktif, & mockup kemasan tersimpan.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice
        variant="info"
        title={`Laboratorium Formulasi & Simulasi Pengerjaan Tiap Tahap — ${cfg.dosageForm}`}
      >
        Susun komposisi bahan aktif dan eksipien per unit &amp; batch, jalankan simulasi pengerjaan di setiap tahapan manufaktur hingga evaluasi QC, lalu rancang mockup label kemasan.
      </ScientificNotice>

      {/* 1. Formula Builder & Auto Batch Calculator */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
              <Pill className="h-4 w-4" />
              1. Kalkulator Formulasi &amp; Komposisi Batch
            </h3>
            <p className="text-xs text-brand-muted">
              Total bobot per unit: <strong>{totalPerUnit.toFixed(2)} {cfg.unitLabel}</strong> • Total 1 Batch ({batchSize} unit):{" "}
              <strong>{(totalPerUnit * batchSize).toFixed(2)} {cfg.unitLabel}</strong>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Input
              label="Ukuran Batch (unit)"
              type="number"
              min={1}
              max={10000}
              value={batchSize}
              onChange={(e) => setBatchSize(Math.max(1, Number(e.target.value) || 1))}
              className="w-28 py-1.5"
            />
            <Button size="sm" variant="outline" onClick={addIngredient} className="mt-5">
              <Plus className="h-3.5 w-3.5" /> Tambah Bahan
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-brand-border text-left text-brand-muted">
                <th className="py-2 pr-3">Nama Bahan</th>
                <th className="py-2 pr-3">Fungsi</th>
                <th className="py-2 pr-3">Per Unit ({cfg.unitLabel})</th>
                <th className="py-2 pr-3">Komposisi (%)</th>
                <th className="py-2 pr-3">Total Batch ({cfg.unitLabel})</th>
                <th className="py-2">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/60">
              {ingredients.map((ing) => {
                const pct = totalPerUnit > 0 ? (ing.amountPerUnit / totalPerUnit) * 100 : 0;
                return (
                  <tr key={ing.id}>
                    <td className="py-2 pr-3">
                      <input
                        value={ing.name}
                        onChange={(e) =>
                          setIngredients((prev) =>
                            prev.map((x) => (x.id === ing.id ? { ...x, name: e.target.value } : x))
                          )
                        }
                        className="w-full rounded-lg border border-brand-border px-2 py-1 font-medium"
                      />
                    </td>
                    <td className="py-2 pr-3">
                      <Badge variant="mint">{ing.role}</Badge>
                    </td>
                    <td className="py-2 pr-3">
                      <input
                        type="number"
                        step="0.01"
                        value={ing.amountPerUnit}
                        onChange={(e) => updateIngredient(ing.id, Number(e.target.value))}
                        className="w-24 rounded-lg border border-brand-border px-2 py-1 font-mono"
                      />
                    </td>
                    <td className="py-2 pr-3 font-mono font-semibold text-brand-primary">
                      {pct.toFixed(1)}%
                    </td>
                    <td className="py-2 pr-3 font-mono">
                      {(ing.amountPerUnit * batchSize).toFixed(2)}
                    </td>
                    <td className="py-2">
                      <button
                        onClick={() =>
                          setIngredients((prev) => prev.filter((x) => x.id !== ing.id))
                        }
                        className="text-brand-error hover:opacity-75"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* 2 & 3 Split Workspace */}
      <div className="grid lg:grid-cols-12 gap-5 items-start">
        {/* 2. Interactive Step-by-Step Production & QC Simulation */}
        <Card className="lg:col-span-7 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-brand-primary">
              2. Simulasi Pengerjaan Tiap Tahap Manufaktur &amp; Evaluasi Mutu
            </h3>
            <Badge variant={completedSteps.length === cfg.processSteps.length ? "success" : "mint"}>
              {completedSteps.length}/{cfg.processSteps.length} tahap dikerjakan
            </Badge>
          </div>

          {/* Interactive Step Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {cfg.processSteps.map((st, idx) => {
              const isActive = idx === activeStepIdx;
              const isDone = completedSteps.includes(idx);
              return (
                <button
                  key={st.id}
                  onClick={() => setActiveStepIdx(idx)}
                  className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                    isActive
                      ? "border-brand-primary bg-brand-primary text-white shadow-sm"
                      : isDone
                      ? "border-brand-success/50 bg-brand-success-bg/70 text-brand-primary"
                      : "border-brand-border bg-white text-brand-text hover:bg-brand-bg"
                  }`}
                >
                  {isDone && !isActive ? "✓ " : ""}
                  {st.title}
                </button>
              );
            })}
          </div>

          {/* Dedicated Step Simulation Component */}
          {key === "solid" && (
            <SolidStepSimulator
              activeStepIdx={activeStepIdx}
              totalPerUnitMg={totalPerUnit}
              batchSize={batchSize}
              onMarkStepDone={markStepDone}
            />
          )}
          {key === "semisolid-liquid" && (
            <SemisolidStepSimulator
              activeStepIdx={activeStepIdx}
              totalPerUnitG={totalPerUnit}
              batchSize={batchSize}
              onMarkStepDone={markStepDone}
            />
          )}
          {key === "sterile" && (
            <SterileStepSimulator
              activeStepIdx={activeStepIdx}
              cleanroomClass={cleanroomClass}
              setCleanroomClass={setCleanroomClass}
              batchSize={batchSize}
              onMarkStepDone={markStepDone}
            />
          )}

          {/* Step Prev / Next Bar */}
          <div className="flex items-center justify-between pt-2 border-t border-brand-border">
            <Button
              size="sm"
              variant="outline"
              disabled={activeStepIdx === 0}
              onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Tahap Sebelumnya
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={activeStepIdx === cfg.processSteps.length - 1}
              onClick={() =>
                setActiveStepIdx((i) => Math.min(cfg.processSteps.length - 1, i + 1))
              }
            >
              Tahap Berikutnya
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="rounded-xl bg-brand-bg p-3 text-xs space-y-1">
            <p className="font-semibold text-brand-primary">Acuan Syarat Mutu Sediaan ({cfg.dosageForm}):</p>
            {cfg.evalSummary.map((ev, i) => (
              <p key={i} className="text-brand-text">• {ev}</p>
            ))}
          </div>
        </Card>

        {/* 3. Packaging Mockup Designer */}
        <Card className="lg:col-span-5 p-5 space-y-4">
          <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
            <Package className="h-4 w-4" />
            3. Desainer Mockup Kemasan &amp; Etiket
          </h3>

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Nama Merek Produk"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
            />
            <Input
              label="Kekuatan Sediaan"
              value={strength}
              onChange={(e) => setStrength(e.target.value)}
            />
            <Input
              label="Bentuk Sediaan"
              value={dosageForm}
              onChange={(e) => setDosageForm(e.target.value)}
            />
            <Select
              label="Tema Warna Kemasan"
              value={packColor}
              onChange={(e) => setPackColor(e.target.value)}
            >
              <option value="#153D35">Deep Forest Green (#153D35)</option>
              <option value="#1E4B7A">Medical Navy (#1E4B7A)</option>
              <option value="#6E3B6E">Pharmaceutical Plum (#6E3B6E)</option>
              <option value="#8A5B09">Amber Gold (#8A5B09)</option>
            </Select>
          </div>

          <Input
            label="Nomor Registrasi / Batch (Simulasi)"
            value={regCode}
            onChange={(e) => setRegCode(e.target.value)}
          />

          {/* Front & Back Realistic Box Preview */}
          <div className="grid sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-2xl border-2 border-brand-border bg-white overflow-hidden shadow-sm">
              <div className="p-3 text-white" style={{ backgroundColor: packColor }}>
                <p className="text-[10px] uppercase tracking-widest opacity-80">
                  PHARMLAB EDU-PHARMA
                </p>
                <p className="text-base font-bold leading-tight mt-0.5">{brandName}</p>
                <p className="text-xs opacity-90">{strength}</p>
              </div>
              <div className="p-3 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-brand-primary">{dosageForm}</span>
                  <span
                    className="h-4 w-4 rounded-full bg-red-600 border border-black inline-block"
                    title="Logo Obat Keras (Simulasi)"
                  />
                </div>
                <p className="text-[11px] text-brand-muted">
                  Zat Aktif: {ingredients[0]?.name}
                </p>
                <p className="text-[10px] font-mono text-brand-muted pt-1 border-t border-brand-border">
                  Batch: {batchSize} unit • EDU-MOCKUP
                </p>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-brand-border bg-brand-bg/50 p-3 text-[11px] space-y-1.5">
              <p className="font-bold text-brand-primary border-b border-brand-border pb-1">
                KOMPOSISI &amp; PENYIMPANAN (SISI BELAKANG)
              </p>
              <p className="text-brand-text">
                Tiap unit mengandung {ingredients[0]?.name} {ingredients[0]?.amountPerUnit} {cfg.unitLabel}.
              </p>
              <p className="text-brand-muted">
                Simpan pada suhu sejuk (15–25°C) terlindung dari cahaya dan kelembapan.
              </p>
              <p className="font-mono text-[10px] text-brand-primary pt-1">
                No. Reg: {regCode}
              </p>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <Button onClick={handleSave}>
              {savedNotice ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Formulasi &amp; Tahap Produksi Tersimpan
                </>
              ) : (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  Simpan Formulasi ke Canvas
                </>
              )}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
