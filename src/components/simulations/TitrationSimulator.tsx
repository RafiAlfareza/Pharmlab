"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookmarkCheck,
  CheckCircle2,
  Droplet,
  FlaskConical,
  RotateCcw,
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
import { Badge, Button, Card, Input, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

interface SubstanceSpec {
  id: string;
  name: string;
  mode: "raw" | "finished";
  method: string;
  titrantName: string;
  defaultTitrantConc: number; // N or M
  concUnit: "N" | "M";
  defaultSampleWeightMg: number;
  equivalentWeight: number; // BE (mg/mmol or mg/mek)
  truePurityPct: number;
  fiRange: [number, number];
  indicator: string;
  initialColor: string;
  endpointColor: string;
  overshootColor: string;
  yLabel: string;
  tabletAvgWeightMg?: number;
  tabletClaimMg?: number;
  backTitrationBlankMl?: number;
}

const SUBSTANCES: SubstanceSpec[] = [
  {
    id: "asam-salisilat",
    name: "Asam Salisilat (Bahan Baku)",
    mode: "raw",
    method: "Alkalimetri (Etanol Netral)",
    titrantName: "NaOH",
    defaultTitrantConc: 0.1,
    concUnit: "N",
    defaultSampleWeightMg: 250,
    equivalentWeight: 138.12,
    truePurityPct: 99.4,
    fiRange: [99.5, 101.0],
    indicator: "Fenolftalein (PP)",
    initialColor: "rgba(232, 244, 248, 0.72)",
    endpointColor: "rgba(247, 178, 206, 0.75)",
    overshootColor: "rgba(225, 70, 145, 0.85)",
    yLabel: "pH",
  },
  {
    id: "vitamin-c",
    name: "Asam Askorbat / Vitamin C (Bahan Baku)",
    mode: "raw",
    method: "Iodimetri (Redoks)",
    titrantName: "I2",
    defaultTitrantConc: 0.1,
    concUnit: "N",
    defaultSampleWeightMg: 200,
    equivalentWeight: 88.06,
    truePurityPct: 99.6,
    fiRange: [99.0, 100.5],
    indicator: "Amilum (Kanji)",
    initialColor: "rgba(248, 249, 232, 0.75)",
    endpointColor: "rgba(74, 118, 198, 0.78)",
    overshootColor: "rgba(33, 45, 115, 0.9)",
    yLabel: "Potensial (mV/100)",
  },
  {
    id: "nahco3",
    name: "Natrium Bikarbonat (Bahan Baku)",
    mode: "raw",
    method: "Asidimetri",
    titrantName: "HCl",
    defaultTitrantConc: 0.1,
    concUnit: "N",
    defaultSampleWeightMg: 150,
    equivalentWeight: 84.01,
    truePurityPct: 99.3,
    fiRange: [99.0, 100.5],
    indicator: "Metil Jingga (MO)",
    initialColor: "rgba(254, 224, 102, 0.78)",
    endpointColor: "rgba(242, 134, 68, 0.8)",
    overshootColor: "rgba(214, 54, 54, 0.88)",
    yLabel: "pH",
  },
  {
    id: "klorokuin-tba",
    name: "Klorokuin Fosfat (Titrasi Bebas Air)",
    mode: "raw",
    method: "Titrasi Bebas Air (TBA)",
    titrantName: "HClO4",
    defaultTitrantConc: 0.1,
    concUnit: "N",
    defaultSampleWeightMg: 300,
    equivalentWeight: 257.93,
    truePurityPct: 99.1,
    fiRange: [98.0, 102.0],
    indicator: "Kristal Violet",
    initialColor: "rgba(136, 94, 209, 0.78)",
    endpointColor: "rgba(45, 166, 152, 0.8)",
    overshootColor: "rgba(176, 196, 48, 0.85)",
    yLabel: "Potensial (mV/100)",
  },
  {
    id: "tab-vitc-asf",
    name: "Tablet Vitamin C 500 mg (Sediaan Jadi)",
    mode: "finished",
    method: "Assay Iodimetri Sediaan Tablet",
    titrantName: "I2",
    defaultTitrantConc: 0.1,
    concUnit: "N",
    defaultSampleWeightMg: 260,
    tabletAvgWeightMg: 650,
    tabletClaimMg: 500,
    equivalentWeight: 88.06,
    truePurityPct: 99.1,
    fiRange: [90.0, 110.0],
    indicator: "Amilum (Kanji)",
    initialColor: "rgba(250, 248, 220, 0.78)",
    endpointColor: "rgba(74, 118, 198, 0.78)",
    overshootColor: "rgba(30, 44, 110, 0.9)",
    yLabel: "Potensial (mV/100)",
  },
  {
    id: "tab-asetosal-asf",
    name: "Tablet Asam Asetilsalisilat 500 mg (Titrasi Kembali)",
    mode: "finished",
    method: "Alkalimetri Titrasi Kembali (NaOH berlebih → HCl)",
    titrantName: "HCl (Penitar Sisa NaOH)",
    defaultTitrantConc: 0.5,
    concUnit: "N",
    defaultSampleWeightMg: 600,
    tabletAvgWeightMg: 600,
    tabletClaimMg: 500,
    backTitrationBlankMl: 30.0,
    equivalentWeight: 90.08, // BE Asetosal back titration = BM / 2
    truePurityPct: 98.4,
    fiRange: [90.0, 110.0],
    indicator: "Fenolftalein (PP)",
    initialColor: "rgba(235, 120, 175, 0.78)",
    endpointColor: "rgba(236, 245, 248, 0.75)",
    overshootColor: "rgba(244, 248, 250, 0.9)",
    yLabel: "pH",
  },
];

export function TitrationSimulator({
  courseId,
  courseName,
  moduleId,
  moduleTitle,
  preset = "abbf-raw-material",
}: {
  courseId: string;
  courseName: string;
  moduleId: string;
  moduleTitle: string;
  preset?: string;
}) {
  const { saveSimulationResult } = useLabData();
  const isFinishedMode = preset.includes("asf");
  const available = useMemo(
    () =>
      SUBSTANCES.filter((s) =>
        isFinishedMode ? s.mode === "finished" : s.mode === "raw"
      ),
    [isFinishedMode]
  );

  const [substanceId, setSubstanceId] = useState(available[0].id);
  const spec = SUBSTANCES.find((s) => s.id === substanceId) ?? available[0];

  const [sampleWeightMg, setSampleWeightMg] = useState(spec.defaultSampleWeightMg);
  const [titrantConc, setTitrantConc] = useState(spec.defaultTitrantConc);
  const [indicatorAdded, setIndicatorAdded] = useState(true);
  const [addedMl, setAddedMl] = useState(0);
  const [swirling, setSwirling] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSelectSubstance = (id: string) => {
    const next = SUBSTANCES.find((s) => s.id === id) ?? available[0];
    setSubstanceId(id);
    setSampleWeightMg(next.defaultSampleWeightMg);
    setTitrantConc(next.defaultTitrantConc);
    setAddedMl(0);
    setSavedNotice(false);
  };

  // Theoretical equivalence volume (mL)
  const equivalenceMl = useMemo(() => {
    const safeConc = Math.max(0.01, titrantConc);
    if (spec.mode === "finished" && spec.tabletAvgWeightMg && spec.tabletClaimMg) {
      const theoreticalApiMg =
        (sampleWeightMg / spec.tabletAvgWeightMg) *
        spec.tabletClaimMg *
        (spec.truePurityPct / 100);
      if (spec.backTitrationBlankMl) {
        const consumedMl = theoreticalApiMg / (safeConc * spec.equivalentWeight);
        return Math.max(2, Number((spec.backTitrationBlankMl - consumedMl).toFixed(2)));
      }
      return Math.max(1, Number((theoreticalApiMg / (safeConc * spec.equivalentWeight)).toFixed(2)));
    }
    const trueMg = sampleWeightMg * (spec.truePurityPct / 100);
    return Math.max(1, Number((trueMg / (safeConc * spec.equivalentWeight)).toFixed(2)));
  }, [sampleWeightMg, titrantConc, spec]);

  const addTitrant = (delta: number) => {
    setSavedNotice(false);
    setSwirling(true);
    setAddedMl((prev) => Number(Math.min(50, prev + delta).toFixed(2)));
    setTimeout(() => setSwirling(false), 320);
  };

  const resetLab = () => {
    setAddedMl(0);
    setSavedNotice(false);
  };

  // Color state & mistake detection
  const diff = addedMl - equivalenceMl;
  const atEndpoint = indicatorAdded && Math.abs(diff) <= 0.15;
  const overshot = indicatorAdded && diff > 0.15;

  const flaskColor = !indicatorAdded
    ? "rgba(232, 244, 248, 0.72)"
    : overshot
    ? spec.overshootColor
    : atEndpoint
    ? spec.endpointColor
    : spec.initialColor;

  // Compute assay based on current addedMl
  const effectiveVolume = spec.backTitrationBlankMl
    ? Math.max(0, spec.backTitrationBlankMl - addedMl)
    : addedMl;
  const mgMeasured = effectiveVolume * titrantConc * spec.equivalentWeight;
  const assayPercent = useMemo(() => {
    if (spec.mode === "finished" && spec.tabletAvgWeightMg && spec.tabletClaimMg) {
      const theoreticalClaimInSample =
        (sampleWeightMg / spec.tabletAvgWeightMg) * spec.tabletClaimMg;
      return theoreticalClaimInSample > 0
        ? (mgMeasured / theoreticalClaimInSample) * 100
        : 0;
    }
    return sampleWeightMg > 0 ? (mgMeasured / sampleWeightMg) * 100 : 0;
  }, [mgMeasured, sampleWeightMg, spec]);

  // Generate smooth S-curve points around equivalenceMl
  const curveData = useMemo(() => {
    const pts: { vol: number; y: number }[] = [];
    const maxV = Math.max(Math.ceil(equivalenceMl + 10), Math.ceil(addedMl + 2), 25);
    const isBack = Boolean(spec.backTitrationBlankMl) || spec.id === "nahco3";
    for (let v = 0; v <= maxV; v += 0.5) {
      const ratio = (v - equivalenceMl) / 1.1;
      const sig = 1 / (1 + Math.exp(-ratio * 2.4));
      const y = isBack ? 11.2 - sig * 8.4 : 3.2 + sig * 8.3;
      if (v <= addedMl + 0.01) {
        pts.push({ vol: Number(v.toFixed(1)), y: Number(y.toFixed(2)) });
      }
    }
    return pts;
  }, [equivalenceMl, addedMl, spec]);

  const passedRange =
    assayPercent >= spec.fiRange[0] && assayPercent <= spec.fiRange[1];

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "titration",
      parameters: {
        Sampel: spec.name,
        Metode: spec.method,
        "Bobot Sampel (mg)": sampleWeightMg,
        [`Konsentrasi ${spec.titrantName} (${spec.concUnit})`]: titrantConc,
        "Volume Titik Akhir (mL)": addedMl,
        "Volume Ekivalen Teoritis (mL)": equivalenceMl,
      },
      materialsUsed: [spec.name, spec.titrantName, spec.indicator],
      calculationResults: {
        "Massa Zat Terukur (mg)": Number(mgMeasured.toFixed(2)),
        "Kadar (%)": Number(assayPercent.toFixed(2)),
        "Syarat FI VI": `${spec.fiRange[0]}% – ${spec.fiRange[1]}%`,
      },
      outcomeSummary: `Titrasi ${spec.name} selesai pada volume ${addedMl} mL (Kadar terhitung ${assayPercent.toFixed(2)}%).`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice variant="info" title={`Simulator Titrasi Analitik — ${spec.method}`}>
        Semua nilai perubahan warna, volume ekivalen, dan kurva titrasi dihitung menggunakan model stoikiometri edukatif berdasarkan kesetaraan Farmakope Indonesia VI.
      </ScientificNotice>

      <div className="grid lg:grid-cols-12 gap-5">
        {/* Left: Apparatus & Controls */}
        <Card className="lg:col-span-5 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
              <FlaskConical className="h-4 w-4" />
              Konfigurasi & Buret Virtual
            </h3>
            <Button size="sm" variant="ghost" onClick={resetLab}>
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          </div>

          <div className="space-y-3">
            <Select
              label="Pilih Sampel Farmasi"
              value={substanceId}
              onChange={(e) => handleSelectSubstance(e.target.value)}
            >
              {available.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </Select>

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Bobot Sampel (mg)"
                type="number"
                min={50}
                max={1500}
                value={sampleWeightMg}
                onChange={(e) => {
                  setSampleWeightMg(Math.max(10, Number(e.target.value) || 0));
                  setAddedMl(0);
                }}
              />
              <Input
                label={`Konsentrasi ${spec.titrantName} (${spec.concUnit})`}
                type="number"
                step="0.01"
                min={0.05}
                max={1}
                value={titrantConc}
                onChange={(e) => {
                  setTitrantConc(Math.max(0.01, Number(e.target.value) || 0.1));
                  setAddedMl(0);
                }}
              />
            </div>

            <label className="flex items-center justify-between rounded-xl border border-brand-border px-3 py-2 text-xs">
              <span>
                Indikator: <strong>{spec.indicator}</strong>
              </span>
              <input
                type="checkbox"
                checked={indicatorAdded}
                onChange={(e) => setIndicatorAdded(e.target.checked)}
                className="h-4 w-4 accent-brand-primary"
              />
            </label>
          </div>

          {/* Interactive SVG Burette + Erlenmeyer Flask */}
          <div className="rounded-2xl border border-brand-border bg-brand-bg/70 p-4 flex items-center justify-around">
            <svg viewBox="0 0 180 240" className="w-44 h-56">
              {/* Stand */}
              <rect x="20" y="218" width="140" height="8" rx="3" fill="#25332F" />
              <rect x="34" y="16" width="6" height="205" rx="2" fill="#5C6D67" />
              {/* Clamp */}
              <rect x="40" y="54" width="44" height="6" rx="2" fill="#5C6D67" />
              {/* Burette body */}
              <rect x="82" y="14" width="16" height="118" rx="3" fill="#FFFFFF" stroke="#153D35" strokeWidth="2" />
              {/* Burette liquid */}
              <rect
                x="84"
                y={16 + (addedMl / 50) * 110}
                width="12"
                height={Math.max(4, 114 - (addedMl / 50) * 110)}
                fill="#A8C3B0"
                opacity="0.65"
              />
              {/* Stopcock */}
              <rect x="87" y="132" width="6" height="14" fill="#153D35" />
              <rect x="78" y="136" width="24" height="5" rx="2" fill="#153D35" />
              {/* Drop animation when swirling */}
              {swirling && (
                <circle cx="90" cy="154" r="3" fill="#153D35" />
              )}
              {/* Erlenmeyer flask */}
              <path
                d="M78 162 L102 162 L102 174 L126 212 C127 215 124 217 120 217 L60 217 C56 217 53 215 54 212 L78 174 Z"
                fill="#FFFFFF"
                stroke="#153D35"
                strokeWidth="2"
              />
              {/* Flask liquid */}
              <path
                d="M68 190 L112 190 L124 212 C125 214 123 216 119 216 L61 216 C57 216 55 214 56 212 Z"
                fill={flaskColor}
              />
            </svg>

            <div className="space-y-2.5 text-center">
              <div className="rounded-xl bg-white border border-brand-border px-3 py-2">
                <p className="text-[11px] text-brand-muted">Volume Buret</p>
                <p className="text-2xl font-bold font-mono text-brand-primary">
                  {addedMl.toFixed(2)} <span className="text-xs font-normal">mL</span>
                </p>
              </div>
              <div className="text-[11px] text-brand-muted space-y-1">
                <p>Status Labu:</p>
                {!indicatorAdded ? (
                  <Badge variant="error">Indikator Belum Ditambah</Badge>
                ) : atEndpoint ? (
                  <Badge variant="success">Titik Akhir Tercapai!</Badge>
                ) : overshot ? (
                  <Badge variant="warning">Kelebihan Titran (Overshoot)</Badge>
                ) : (
                  <Badge variant="mint">Belum Titik Akhir</Badge>
                )}
              </div>
            </div>
          </div>

          {!indicatorAdded && (
            <div className="rounded-xl border border-brand-error/30 bg-brand-error-bg px-3 py-2 text-xs text-brand-error flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Kesalahan Prosedur: Anda belum menambahkan indikator {spec.indicator} sehingga perubahan warna titik akhir tidak akan terlihat.
            </div>
          )}

          {/* Burette Drop Controls */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-brand-text">Kendali Keran Buret:</p>
            <div className="grid grid-cols-5 gap-1.5">
              {[0.05, 0.1, 0.5, 1, 5].map((step) => (
                <Button
                  key={step}
                  size="sm"
                  variant={step <= 0.1 ? "primary" : "outline"}
                  onClick={() => addTitrant(step)}
                >
                  <Droplet className="h-3 w-3" />+{step}
                </Button>
              ))}
            </div>
          </div>
        </Card>

        {/* Right: Real-time Titration Curve + Stoichiometry Calculation */}
        <div className="lg:col-span-7 space-y-5">
          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-brand-primary">
                  Kurva Titrasi Real-Time
                </h3>
                <p className="text-xs text-brand-muted">
                  Sumbu X: Volume {spec.titrantName} (mL) • Sumbu Y: {spec.yLabel}
                </p>
              </div>
              <Badge variant="outline">Titik Ekivalen ≈ {equivalenceMl.toFixed(2)} mL</Badge>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={curveData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                  <XAxis
                    dataKey="vol"
                    type="number"
                    domain={[0, Math.max(25, Math.ceil(equivalenceMl + 8))]}
                    tick={{ fontSize: 11, fill: "#5C6D67" }}
                  />
                  <YAxis domain={[2, 12]} tick={{ fontSize: 11, fill: "#5C6D67" }} />
                  <Tooltip />
                  <ReferenceLine
                    x={equivalenceMl}
                    stroke="#D99B26"
                    strokeDasharray="4 4"
                    label={{ value: "Ekivalen", fontSize: 10, fill: "#8A5B09" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="y"
                    stroke="#153D35"
                    strokeWidth={2.5}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-brand-primary">
                Perhitungan Stoikiometri & Hasil Kadar
              </h3>
              <Badge variant={passedRange ? "success" : "warning"}>
                Syarat FI VI: {spec.fiRange[0]}% – {spec.fiRange[1]}%
              </Badge>
            </div>

            <div className="rounded-xl bg-brand-bg p-4 font-mono text-xs space-y-1.5 text-brand-text">
              {spec.backTitrationBlankMl ? (
                <>
                  <p>1. Volume NaOH bereaksi = V_blanko ({spec.backTitrationBlankMl} mL) − V_HCl ({addedMl.toFixed(2)} mL) = {effectiveVolume.toFixed(2)} mL</p>
                  <p>2. Massa zat terukur = V_bereaksi × N × BE = {effectiveVolume.toFixed(2)} × {titrantConc} × {spec.equivalentWeight} = {mgMeasured.toFixed(2)} mg</p>
                </>
              ) : (
                <p>1. Massa zat terukur = V_titran × C_titran × BE = {addedMl.toFixed(2)} × {titrantConc} × {spec.equivalentWeight} = {mgMeasured.toFixed(2)} mg</p>
              )}
              {spec.mode === "finished" && spec.tabletAvgWeightMg && spec.tabletClaimMg ? (
                <p>
                  2. Klaim teoritis sampel = ({sampleWeightMg} / {spec.tabletAvgWeightMg}) × {spec.tabletClaimMg} mg = {((sampleWeightMg / spec.tabletAvgWeightMg) * spec.tabletClaimMg).toFixed(2)} mg → Kadar ={" "}
                  <strong className="text-brand-primary">{assayPercent.toFixed(2)}%</strong>
                </p>
              ) : (
                <p>
                  2. Kadar Bahan Baku = ({mgMeasured.toFixed(2)} / {sampleWeightMg}) × 100% ={" "}
                  <strong className="text-brand-primary">{assayPercent.toFixed(2)}%</strong>
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="text-xs text-brand-muted">
                {addedMl === 0
                  ? "Tambahkan titran dari buret untuk memulai analisis."
                  : passedRange
                  ? "Hasil penetapan kadar memenuhi rentang monografi Farmakope Indonesia VI."
                  : "Kadar di luar rentang syarat — periksa apakah titrasi sudah mencapai atau melewati titik ekivalen."}
              </div>
              <Button onClick={handleSave} disabled={addedMl === 0}>
                {savedNotice ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Tersimpan di Canvas
                  </>
                ) : (
                  <>
                    <BookmarkCheck className="h-4 w-4" />
                    Simpan Hasil ke Canvas
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
