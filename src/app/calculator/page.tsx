"use client";

import React, { useMemo, useState } from "react";
import { BookmarkCheck, Calculator, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, Input, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

type CalcId =
  | "dilution"
  | "molarity"
  | "normality"
  | "percent"
  | "pediatric_dose"
  | "animal_human"
  | "titration"
  | "formulation_batch"
  | "yield"
  | "adme_cmax"
  | "half_life"
  | "clearance";

const CALCULATORS: { id: CalcId; name: string; cat: string }[] = [
  { id: "dilution", name: "1. Pengenceran (V₁·C₁ = V₂·C₂)", cat: "Kimia Dasar" },
  { id: "molarity", name: "2. Molaritas (M)", cat: "Kimia Dasar" },
  { id: "normality", name: "3. Normalitas (N)", cat: "Kimia Dasar" },
  { id: "percent", name: "4. Persen Konsentrasi (% b/v)", cat: "Kimia Dasar" },
  { id: "pediatric_dose", name: "5. Dosis Anak (Young / Clark)", cat: "Farmasetika" },
  { id: "animal_human", name: "6. Konversi Hewan–Manusia (FDA Km)", cat: "Farmakologi" },
  { id: "titration", name: "7. Penetapan Kadar Titrasi (%)", cat: "Analisis" },
  { id: "formulation_batch", name: "8. Skala Batch Formulasi", cat: "Teknologi" },
  { id: "yield", name: "9. Rendemen Ekstraksi (% Yield)", cat: "Fitokimia" },
  { id: "adme_cmax", name: "10. ADME (Tmax & Cmax 1-Kompartemen)", cat: "Farmakokinetika" },
  { id: "half_life", name: "11. Waktu Paruh Eliminasi (t₁/₂)", cat: "Farmakokinetika" },
  { id: "clearance", name: "12. Klirens Total (Cl)", cat: "Farmakokinetika" },
];

export default function CalculatorPage() {
  const { saveCalculation } = useLabData();
  const [activeId, setActiveId] = useState<CalcId>("dilution");
  const [savedNotice, setSavedNotice] = useState(false);

  // Generic numeric inputs
  const [a, setA] = useState("250");
  const [b, setB] = useState("100");
  const [c, setC] = useState("10");
  const [d, setD] = useState("1");
  const [eVal, setEVal] = useState("0.22");
  const [mode, setMode] = useState("young");

  const selectCalc = (id: CalcId) => {
    setActiveId(id);
    setSavedNotice(false);
    if (id === "dilution") {
      setA("250"); setB("100"); setC("10");
    } else if (id === "molarity") {
      setA("5.85"); setB("58.44"); setC("500");
    } else if (id === "normality") {
      setA("4.9"); setB("98.08"); setC("2"); setD("500");
    } else if (id === "percent") {
      setA("2.5"); setB("50");
    } else if (id === "pediatric_dose") {
      setA("500"); setB("6"); setC("20"); setMode("young");
    } else if (id === "animal_human") {
      setA("50"); setB("6"); setC("37"); setD("60");
    } else if (id === "titration") {
      setA("18.0"); setB("0.1"); setC("138.12"); setD("250");
    } else if (id === "formulation_batch") {
      setA("500"); setB("1000");
    } else if (id === "yield") {
      setA("24"); setB("200");
    } else if (id === "adme_cmax") {
      setA("500"); setB("0.85"); setC("1.4"); setD("28"); setEVal("0.22");
    } else if (id === "half_life") {
      setA("0.231");
    } else if (id === "clearance") {
      setA("0.22"); setB("28");
    }
  };

  const nA = Number(a);
  const nB = Number(b);
  const nC = Number(c);
  const nD = Number(d);
  const nE = Number(eVal);

  const computed = useMemo(() => {
    const err = (msg: string) => ({
      valid: false,
      error: msg,
      formula: "",
      steps: [] as string[],
      resultValue: "—",
      resultUnit: "",
      reference: "",
      inputs: {} as Record<string, string | number>,
    });

    switch (activeId) {
      case "dilution": {
        if (nA <= 0 || nB <= 0 || nC <= 0) return err("Semua nilai konsentrasi & volume harus > 0.");
        if (nC > nA) return err("Konsentrasi target (C₂) tidak boleh lebih besar daripada stok (C₁).");
        const v1 = (nB * nC) / nA;
        return {
          valid: true,
          error: "",
          formula: "V₁ × C₁ = V₂ × C₂  →  V₁ = (V₂ × C₂) / C₁",
          steps: [
            `C₁ = ${nA}, V₂ = ${nB} mL, C₂ = ${nC}`,
            `V₁ = (${nB} × ${nC}) / ${nA} = ${v1.toFixed(3)} mL`,
          ],
          resultValue: v1.toFixed(3),
          resultUnit: "mL larutan stok",
          reference: "Prinsip konservasi massa pelarutan analitik; pastikan satuan C₁ dan C₂ identik.",
          inputs: { C1: nA, "V2 (mL)": nB, C2: nC },
        };
      }
      case "molarity": {
        if (nA < 0 || nB <= 0 || nC <= 0) return err("Massa ≥ 0, BM > 0, dan Volume > 0 wajib diisi.");
        const volL = nC / 1000;
        const mol = nA / nB;
        const m = mol / volL;
        return {
          valid: true,
          error: "",
          formula: "M = (massa / BM) / V(Liter)",
          steps: [
            `Mol zat = ${nA} g / ${nB} g/mol = ${mol.toFixed(5)} mol`,
            `Volume = ${nC} mL = ${volL.toFixed(4)} L`,
            `M = ${mol.toFixed(5)} / ${volL.toFixed(4)} = ${m.toFixed(4)} M`,
          ],
          resultValue: m.toFixed(4),
          resultUnit: "mol/L (M)",
          reference: "Stoikiometri larutan standar analitik.",
          inputs: { "Massa (g)": nA, "BM (g/mol)": nB, "Volume (mL)": nC },
        };
      }
      case "normality": {
        if (nA < 0 || nB <= 0 || nC <= 0 || nD <= 0) return err("Pastikan BM, valensi, dan volume > 0.");
        const be = nB / nC;
        const volL = nD / 1000;
        const norm = nA / be / volL;
        return {
          valid: true,
          error: "",
          formula: "N = (massa / BE) / V(L), dengan BE = BM / valensi(ek)",
          steps: [
            `Bobot Ekivalen (BE) = ${nB} / ${nC} = ${be.toFixed(3)} g/ek`,
            `Ekivalen = ${nA} / ${be.toFixed(3)} = ${(nA / be).toFixed(5)} ek`,
            `N = ${(nA / be).toFixed(5)} / ${volL.toFixed(4)} L = ${norm.toFixed(4)} N`,
          ],
          resultValue: norm.toFixed(4),
          resultUnit: "ek/L (N)",
          reference: "Valensi bergantung pada reaksi spesifik (asam-basa vs redoks).",
          inputs: { "Massa (g)": nA, BM: nB, Valensi: nC, "Volume (mL)": nD },
        };
      }
      case "percent": {
        if (nA < 0 || nB <= 0) return err("Volume larutan harus > 0.");
        const pct = (nA / nB) * 100;
        const ppm = pct * 10000;
        return {
          valid: true,
          error: "",
          formula: "% b/v = (massa zat (g) / volume larutan (mL)) × 100%",
          steps: [
            `% b/v = (${nA} / ${nB}) × 100% = ${pct.toFixed(3)}%`,
            `Ekivalen ppm = ${pct.toFixed(3)} × 10.000 = ${ppm.toFixed(1)} ppm`,
          ],
          resultValue: pct.toFixed(3),
          resultUnit: "% b/v",
          reference: "Farmakope Indonesia VI Ketentuan Umum Persentase.",
          inputs: { "Massa Zat (g)": nA, "Volume Larutan (mL)": nB },
        };
      }
      case "pediatric_dose": {
        if (nA <= 0 || nB <= 0) return err("Dosis dewasa dan usia/bobot anak harus > 0.");
        const dose =
          mode === "young"
            ? (nB / (nB + 12)) * nA
            : (nC / 70) * nA;
        return {
          valid: true,
          error: "",
          formula:
            mode === "young"
              ? "Rumus Young (1–12 tahun): Dosis Anak = [Usia / (Usia + 12)] × Dosis Dewasa"
              : "Rumus Clark: Dosis Anak = [BB Anak (kg) / 70 kg] × Dosis Dewasa",
          steps: [
            mode === "young"
              ? `Dosis = [${nB} / (${nB} + 12)] × ${nA} mg = ${dose.toFixed(2)} mg`
              : `Dosis = [${nC} / 70] × ${nA} mg = ${dose.toFixed(2)} mg`,
          ],
          resultValue: dose.toFixed(2),
          resultUnit: "mg (Estimasi Edukatif)",
          reference:
            "Peringatan: Dosis pediatrik klinis aktual harus merujuk monografi mg/kg BB/hari spesifik tiap obat.",
          inputs: { "Dosis Dewasa (mg)": nA, "Usia (th)": nB, "BB Anak (kg)": nC, Metode: mode },
        };
      }
      case "animal_human": {
        if (nA <= 0 || nB <= 0 || nC <= 0 || nD <= 0) return err("Semua nilai input harus > 0.");
        const hedKg = nA * (nB / nC);
        const hedTotal = hedKg * nD;
        return {
          valid: true,
          error: "",
          formula: "HED (mg/kg) = Dosis Hewan × (Km Hewan / Km Manusia)",
          steps: [
            `HED = ${nA} × (${nB} / ${nC}) = ${hedKg.toFixed(3)} mg/kg`,
            `Untuk manusia ${nD} kg = ${hedTotal.toFixed(2)} mg`,
          ],
          resultValue: `${hedKg.toFixed(3)} mg/kg (${hedTotal.toFixed(1)} mg)`,
          resultUnit: "HED",
          reference: "FDA Guidance 2005 / Reagan-Shaw 2008. Bukan dosis klinis langsung.",
          inputs: { "Dosis Hewan": nA, "Km Hewan": nB, "Km Manusia": nC, "BB Manusia": nD },
        };
      }
      case "titration": {
        if (nA < 0 || nB <= 0 || nC <= 0 || nD <= 0) return err("Normalitas, BE, dan bobot sampel harus > 0.");
        const mgFound = nA * nB * nC;
        const pct = (mgFound / nD) * 100;
        return {
          valid: true,
          error: "",
          formula: "% Kadar = [(V_titran × N_titran × BE) / Bobot Sampel (mg)] × 100%",
          steps: [
            `Massa terukur = ${nA} × ${nB} × ${nC} = ${mgFound.toFixed(2)} mg`,
            `% Kadar = (${mgFound.toFixed(2)} / ${nD}) × 100% = ${pct.toFixed(2)}%`,
          ],
          resultValue: pct.toFixed(2),
          resultUnit: "% b/b",
          reference: "Berlaku untuk titrasi langsung 1:1 sesuai kesetaraan monografi.",
          inputs: { "V (mL)": nA, "N (ek/L)": nB, "BE (mg/mek)": nC, "Sampel (mg)": nD },
        };
      }
      case "formulation_batch": {
        if (nA < 0 || nB <= 0) return err("Jumlah unit batch harus > 0.");
        const totalG = (nA * nB) / 1000;
        return {
          valid: true,
          error: "",
          formula: "Massa Batch (g) = [Dosis per Unit (mg) × Jumlah Batch] / 1.000",
          steps: [
            `(${nA} mg × ${nB} unit) / 1.000 = ${totalG.toFixed(2)} gram`,
          ],
          resultValue: totalG.toFixed(2),
          resultUnit: "gram per batch",
          reference: "Perencanaan skala batch formulasi farmasi.",
          inputs: { "Per Unit (mg)": nA, "Unit Batch": nB },
        };
      }
      case "yield": {
        if (nA < 0 || nB <= 0) return err("Bobot simplisia awal harus > 0.");
        const y = (nA / nB) * 100;
        return {
          valid: true,
          error: "",
          formula: "% Rendemen = (Bobot Ekstrak Kental / Bobot Simplisia Kering) × 100%",
          steps: [`(${nA} / ${nB}) × 100% = ${y.toFixed(2)}%`],
          resultValue: y.toFixed(2),
          resultUnit: "%",
          reference: "Farmakope Herbal Indonesia — Parameter Nonspesifik Ekstrak.",
          inputs: { "Ekstrak (g)": nA, "Simplisia (g)": nB },
        };
      }
      case "adme_cmax": {
        if (nA <= 0 || nB <= 0 || nB > 1 || nC <= 0 || nD <= 0 || nE <= 0 || Math.abs(nC - nE) < 0.01) {
          return err("Pastikan Dosis, Vd, ka, ke > 0; 0 < F ≤ 1; dan ka ≠ ke.");
        }
        const tmax = Math.log(nC / nE) / (nC - nE);
        const cmax = ((nB * nA * nC) / (nD * (nC - nE))) * (Math.exp(-nE * tmax) - Math.exp(-nC * tmax));
        return {
          valid: true,
          error: "",
          formula: "Tmax = ln(ka/ke) / (ka − ke);  Cmax = [F·D·ka / (Vd·(ka−ke))]·(e^(−ke·Tmax) − e^(−ka·Tmax))",
          steps: [
            `Tmax = ln(${nC}/${nE}) / (${nC} − ${nE}) = ${tmax.toFixed(2)} jam`,
            `Cmax = ${cmax.toFixed(2)} mg/L`,
          ],
          resultValue: `${cmax.toFixed(2)} mg/L @ ${tmax.toFixed(2)} jam`,
          resultUnit: "",
          reference: "Model 1-kompartemen ekstravaskular orde pertama (Shargel).",
          inputs: { D: nA, F: nB, ka: nC, Vd: nD, ke: nE },
        };
      }
      case "half_life": {
        if (nA <= 0) return err("Konstanta eliminasi (ke) harus > 0.");
        const tHalf = 0.693 / nA;
        return {
          valid: true,
          error: "",
          formula: "t₁/₂ = ln(2) / ke ≈ 0,693 / ke",
          steps: [`t₁/₂ = 0,693 / ${nA} = ${tHalf.toFixed(2)} jam`],
          resultValue: tHalf.toFixed(2),
          resultUnit: "jam",
          reference: "Kinetika eliminasi orde pertama.",
          inputs: { "ke (jam⁻¹)": nA },
        };
      }
      case "clearance": {
        if (nA <= 0 || nB <= 0) return err("ke dan Vd harus > 0.");
        const cl = nA * nB;
        return {
          valid: true,
          error: "",
          formula: "Cl = ke × Vd",
          steps: [`Cl = ${nA} jam⁻¹ × ${nB} L = ${cl.toFixed(2)} L/jam`],
          resultValue: cl.toFixed(2),
          resultUnit: "L/jam",
          reference: "Hubungan parameter farmakokinetik primer.",
          inputs: { "ke (jam⁻¹)": nA, "Vd (L)": nB },
        };
      }
    }
  }, [activeId, nA, nB, nC, nD, nE, mode]);

  const currentMeta = CALCULATORS.find((x) => x.id === activeId)!;

  const handleSaveToCanvas = () => {
    if (!computed.valid) return;
    saveCalculation({
      calculatorType: activeId,
      title: currentMeta.name,
      inputs: computed.inputs,
      steps: computed.steps,
      resultValue: computed.resultValue,
      resultUnit: computed.resultUnit,
      formulaUsed: computed.formula,
      referenceNote: computed.reference,
    });
    setSavedNotice(true);
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <Badge variant="mint">Pusat Perhitungan Farmasi</Badge>
            <h1 className="mt-1 text-2xl font-bold text-brand-primary">
              Pharmaceutical Calculator Center
            </h1>
            <p className="text-sm text-brand-muted">
              12 kalkulator ilmiah tervalidasi dengan tampilan rumus, langkah perhitungan, batasan asumsi, dan penyimpanan ke Personal Canvas.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* Calculator Selector List */}
          <Card className="lg:col-span-4 p-4 space-y-2 h-fit">
            <p className="px-2 text-xs font-bold uppercase tracking-wider text-brand-muted">
              Pilih Kalkulator
            </p>
            <div className="space-y-1">
              {CALCULATORS.map((calc) => (
                <button
                  key={calc.id}
                  onClick={() => selectCalc(calc.id)}
                  className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition-colors ${
                    activeId === calc.id
                      ? "bg-brand-primary text-white font-semibold"
                      : "hover:bg-brand-accent/50 text-brand-text"
                  }`}
                >
                  <span>{calc.name}</span>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full ${
                      activeId === calc.id
                        ? "bg-white/20 text-white"
                        : "bg-brand-bg text-brand-muted"
                    }`}
                  >
                    {calc.cat}
                  </span>
                </button>
              ))}
            </div>
          </Card>

          {/* Active Calculator Workspace */}
          <Card className="lg:col-span-8 p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-brand-border pb-3">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-brand-accent text-brand-primary flex items-center justify-center">
                  <Calculator className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-brand-primary">{currentMeta.name}</h2>
                  <p className="text-xs text-brand-muted">Kategori: {currentMeta.cat}</p>
                </div>
              </div>
            </div>

            {/* Dynamic Inputs */}
            <div className="grid sm:grid-cols-2 gap-4">
              {activeId === "dilution" && (
                <>
                  <Input label="Konsentrasi Stok C₁ (ppm atau M)" type="number" value={a} onChange={(e) => setA(e.target.value)} />
                  <Input label="Volume Target V₂ (mL)" type="number" value={b} onChange={(e) => setB(e.target.value)} />
                  <Input label="Konsentrasi Target C₂ (satuan sama)" type="number" value={c} onChange={(e) => setC(e.target.value)} />
                </>
              )}
              {activeId === "molarity" && (
                <>
                  <Input label="Massa Zat Terlarut (gram)" type="number" step="0.01" value={a} onChange={(e) => setA(e.target.value)} />
                  <Input label="Bobot Molekul BM (g/mol)" type="number" step="0.01" value={b} onChange={(e) => setB(e.target.value)} />
                  <Input label="Volume Larutan (mL)" type="number" value={c} onChange={(e) => setC(e.target.value)} />
                </>
              )}
              {activeId === "normality" && (
                <>
                  <Input label="Massa Zat (gram)" type="number" step="0.01" value={a} onChange={(e) => setA(e.target.value)} />
                  <Input label="Bobot Molekul BM (g/mol)" type="number" step="0.01" value={b} onChange={(e) => setB(e.target.value)} />
                  <Input label="Valensi / Faktor Ekivalen" type="number" value={c} onChange={(e) => setC(e.target.value)} />
                  <Input label="Volume Larutan (mL)" type="number" value={d} onChange={(e) => setD(e.target.value)} />
                </>
              )}
              {activeId === "percent" && (
                <>
                  <Input label="Massa Zat Terlarut (gram)" type="number" step="0.01" value={a} onChange={(e) => setA(e.target.value)} />
                  <Input label="Volume Total Larutan (mL)" type="number" value={b} onChange={(e) => setB(e.target.value)} />
                </>
              )}
              {activeId === "pediatric_dose" && (
                <>
                  <Select label="Metode Estimasi" value={mode} onChange={(e) => setMode(e.target.value)}>
                    <option value="young">Rumus Young (Usia 1–12 tahun)</option>
                    <option value="clark">Rumus Clark (Berat Badan kg)</option>
                  </Select>
                  <Input label="Dosis Lazim Dewasa (mg)" type="number" value={a} onChange={(e) => setA(e.target.value)} />
                  {mode === "young" ? (
                    <Input label="Usia Anak (tahun)" type="number" value={b} onChange={(e) => setB(e.target.value)} />
                  ) : (
                    <Input label="Berat Badan Anak (kg)" type="number" value={c} onChange={(e) => setC(e.target.value)} />
                  )}
                </>
              )}
              {activeId === "animal_human" && (
                <>
                  <Input label="Dosis Hewan Uji (mg/kg)" type="number" value={a} onChange={(e) => setA(e.target.value)} />
                  <Input label="Km Hewan (Mencit=3, Tikus=6, Kelinci=12)" type="number" value={b} onChange={(e) => setB(e.target.value)} />
                  <Input label="Km Manusia Dewasa (Standar = 37)" type="number" value={c} onChange={(e) => setC(e.target.value)} />
                  <Input label="Bobot Manusia (kg)" type="number" value={d} onChange={(e) => setD(e.target.value)} />
                </>
              )}
              {activeId === "titration" && (
                <>
                  <Input label="Volume Titran Terpakai (mL)" type="number" step="0.05" value={a} onChange={(e) => setA(e.target.value)} />
                  <Input label="Normalitas Titran (N)" type="number" step="0.001" value={b} onChange={(e) => setB(e.target.value)} />
                  <Input label="Bobot Ekivalen BE (mg/mek)" type="number" step="0.01" value={c} onChange={(e) => setC(e.target.value)} />
                  <Input label="Bobot Sampel Ditimbang (mg)" type="number" step="0.1" value={d} onChange={(e) => setD(e.target.value)} />
                </>
              )}
              {activeId === "formulation_batch" && (
                <>
                  <Input label="Bobot Bahan per Unit Sediaan (mg)" type="number" value={a} onChange={(e) => setA(e.target.value)} />
                  <Input label="Jumlah Unit dalam 1 Batch" type="number" value={b} onChange={(e) => setB(e.target.value)} />
                </>
              )}
              {activeId === "yield" && (
                <>
                  <Input label="Bobot Ekstrak Kental Diperoleh (gram)" type="number" step="0.1" value={a} onChange={(e) => setA(e.target.value)} />
                  <Input label="Bobot Serbuk Simplisia Awal (gram)" type="number" step="0.1" value={b} onChange={(e) => setB(e.target.value)} />
                </>
              )}
              {activeId === "adme_cmax" && (
                <>
                  <Input label="Dosis D (mg)" type="number" value={a} onChange={(e) => setA(e.target.value)} />
                  <Input label="Bioavailabilitas F (0–1)" type="number" step="0.05" value={b} onChange={(e) => setB(e.target.value)} />
                  <Input label="ka (/jam)" type="number" step="0.1" value={c} onChange={(e) => setC(e.target.value)} />
                  <Input label="Volume Distribusi Vd (L)" type="number" value={d} onChange={(e) => setD(e.target.value)} />
                  <Input label="ke (/jam)" type="number" step="0.02" value={eVal} onChange={(e) => setEVal(e.target.value)} />
                </>
              )}
              {activeId === "half_life" && (
                <Input label="Konstanta Laju Eliminasi ke (jam⁻¹)" type="number" step="0.01" value={a} onChange={(e) => setA(e.target.value)} />
              )}
              {activeId === "clearance" && (
                <>
                  <Input label="Konstanta Laju Eliminasi ke (jam⁻¹)" type="number" step="0.01" value={a} onChange={(e) => setA(e.target.value)} />
                  <Input label="Volume Distribusi Vd (Liter)" type="number" step="0.5" value={b} onChange={(e) => setB(e.target.value)} />
                </>
              )}
            </div>

            {!computed.valid ? (
              <ScientificNotice variant="warning" title="Validasi Input">
                {computed.error}
              </ScientificNotice>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl border border-brand-secondary bg-brand-accent/45 p-4">
                  <p className="text-xs font-medium text-brand-muted">Hasil Akhir:</p>
                  <p className="text-2xl font-bold font-mono text-brand-primary mt-0.5">
                    {computed.resultValue}{" "}
                    <span className="text-sm font-normal">{computed.resultUnit}</span>
                  </p>
                </div>

                <div className="rounded-xl bg-brand-bg p-4 font-mono text-xs space-y-1.5">
                  <p className="font-semibold text-brand-primary">Rumus: {computed.formula}</p>
                  {computed.steps.map((s, idx) => (
                    <p key={idx} className="text-brand-text">
                      Langkah {idx + 1}: {s}
                    </p>
                  ))}
                </div>

                <ScientificNotice variant="info" title="Catatan Metode & Batasan">
                  {computed.reference}
                </ScientificNotice>

                <div className="flex justify-end">
                  <Button onClick={handleSaveToCanvas}>
                    {savedNotice ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Perhitungan Tersimpan di Personal Canvas
                      </>
                    ) : (
                      <>
                        <BookmarkCheck className="h-4 w-4" />
                        Simpan ke Personal Canvas
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
