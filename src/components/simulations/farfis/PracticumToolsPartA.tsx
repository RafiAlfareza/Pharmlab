"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Beaker,
  CheckCircle2,
  Droplets,
  Gauge,
  Play,
  RotateCcw,
  Thermometer,
  Zap,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge, Button, Select } from "@/components/ui/Primitives";

export interface FarfisTelemetry {
  summaryLabel: string;
  summaryValue: string;
  details: Record<string, string | number>;
}

/* ============================================================================
 * PRAKTIKUM 1: KELARUTAN (Thermostatic Waterbath Shaker + Buret/UV-Vis)
 * ==========================================================================*/
export function SolubilityInstrumentSim({
  onUpdate,
}: {
  onUpdate: (t: FarfisTelemetry) => void;
}) {
  const [cosolventPct, setCosolventPct] = useState<number>(20);
  const [bathTempC, setBathTempC] = useState<number>(30);
  const [shakerRpm, setShakerRpm] = useState<number>(140);
  const [shakerActive, setShakerActive] = useState<boolean>(false);
  const [filteredSampled, setFilteredSampled] = useState<boolean>(false);

  // Salicylic acid solubility model (mg/mL) in water-ethanol cosolvent at given temp
  const calcSolubilityMgMl = (ethPct: number, tC: number) => {
    const baseWater = 2.2 * Math.exp(0.032 * (tC - 25));
    return Number((baseWater * Math.exp(0.068 * ethPct)).toFixed(2));
  };

  const currentSolubility = calcSolubilityMgMl(cosolventPct, bathTempC);

  const chartData = useMemo(
    () =>
      [0, 10, 20, 30, 40, 50].map((pct) => ({
        etanol: `${pct}%`,
        solubility: calcSolubilityMgMl(pct, bathTempC),
      })),
    [bathTempC]
  );

  const handleSample = () => {
    setFilteredSampled(true);
    onUpdate({
      summaryLabel: "Kelarutan Jenuh Asam Salisilat",
      summaryValue: `${currentSolubility} mg/mL (Etanol ${cosolventPct}%, ${bathTempC}°C)`,
      details: {
        "Kosolven Etanol (%)": cosolventPct,
        "Suhu Waterbath (°C)": bathTempC,
        "Kecepatan Shaker (rpm)": shakerRpm,
        "Kelarutan Jenuh (mg/mL)": currentSolubility,
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="rounded-xl border border-brand-border p-3 space-y-1.5 text-xs">
          <div className="flex justify-between font-medium">
            <span>Kosolven Etanol 96%:</span>
            <strong className="text-brand-primary">{cosolventPct}% v/v</strong>
          </div>
          <input
            type="range"
            min={0}
            max={50}
            step={5}
            value={cosolventPct}
            onChange={(e) => {
              setCosolventPct(Number(e.target.value));
              setFilteredSampled(false);
            }}
            className="w-full accent-[#153D35]"
          />
        </div>
        <div className="rounded-xl border border-brand-border p-3 space-y-1.5 text-xs">
          <div className="flex justify-between font-medium">
            <span>Termostat Waterbath:</span>
            <strong className="text-brand-primary">{bathTempC}°C</strong>
          </div>
          <input
            type="range"
            min={25}
            max={45}
            step={5}
            value={bathTempC}
            onChange={(e) => {
              setBathTempC(Number(e.target.value));
              setFilteredSampled(false);
            }}
            className="w-full accent-[#153D35]"
          />
        </div>
        <div className="rounded-xl border border-brand-border p-3 space-y-1.5 text-xs">
          <div className="flex justify-between font-medium">
            <span>Kecepatan Shaker:</span>
            <strong className="text-brand-primary">{shakerRpm} rpm</strong>
          </div>
          <input
            type="range"
            min={60}
            max={180}
            step={20}
            value={shakerRpm}
            onChange={(e) => setShakerRpm(Number(e.target.value))}
            className="w-full accent-[#153D35]"
          />
        </div>
      </div>

      {/* SVG Waterbath Shaker + Controls */}
      <div className="grid sm:grid-cols-12 gap-4 items-center rounded-xl border border-brand-border bg-[#F8FAF7] p-4">
        <div className="sm:col-span-5 flex flex-col items-center gap-2">
          <svg viewBox="0 0 210 130" className="w-full max-w-[210px] h-32">
            {/* Outer bath */}
            <rect x="12" y="25" width="186" height="90" rx="8" fill="#E0F2FE" stroke="#153D35" strokeWidth="2.2" />
            <rect x="16" y="42" width="178" height="69" rx="5" fill="#7DD3FC" opacity="0.35" />
            {/* Shaker tray */}
            <line
              x1="24"
              y1="96"
              x2="186"
              y2="96"
              stroke="#153D35"
              strokeWidth="4"
              className={shakerActive ? "animate-pulse" : ""}
            />
            {/* 3 Erlenmeyer flasks */}
            {[48, 105, 162].map((cx, idx) => (
              <g key={cx} transform={shakerActive ? `translate(${idx % 2 === 0 ? 2 : -2},0)` : undefined}>
                <polygon
                  points={`${cx - 8},20 ${cx + 8},20 ${cx + 22},92 ${cx - 22},92`}
                  fill="#FFFFFF"
                  stroke="#153D35"
                  strokeWidth="1.8"
                />
                <polygon
                  points={`${cx - 14},55 ${cx + 14},55 ${cx + 20},90 ${cx - 20},90`}
                  fill={idx === 0 ? "#BAE6FD" : idx === 1 ? "#A7F3D0" : "#D9F99D"}
                  opacity="0.7"
                />
                {/* Excess solid crystals at bottom */}
                <circle cx={cx - 4} cy="86" r="2.2" fill="#475569" />
                <circle cx={cx + 3} cy="87" r="2" fill="#475569" />
                <rect x={cx - 9} y="14" width="18" height="6" rx="2" fill="#153D35" />
              </g>
            ))}
            <text x="105" y="125" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#153D35">
              Waterbath Shaker ({bathTempC}°C • {shakerRpm} rpm)
            </text>
          </svg>

          <div className="flex flex-wrap justify-center gap-2">
            <Button
              size="sm"
              variant={shakerActive ? "secondary" : "primary"}
              onClick={() => setShakerActive((v) => !v)}
            >
              <Play className="h-3.5 w-3.5" />
              {shakerActive ? "Hentikan Shaker (Endapkan)" : "1. Nyalakan Shaker"}
            </Button>
            <Button size="sm" variant="primary" onClick={handleSample}>
              <Beaker className="h-3.5 w-3.5" />
              2. Saring & Baca Kadar
            </Button>
          </div>
        </div>

        <div className="sm:col-span-7 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-brand-primary">
              Kurva Kelarutan Asam Salisilat vs % Kosolven ({bathTempC}°C)
            </span>
            {filteredSampled ? (
              <Badge variant="success">Terukur: {currentSolubility} mg/mL</Badge>
            ) : (
              <Badge variant="outline">Klik &quot;Saring &amp; Baca Kadar&quot;</Badge>
            )}
          </div>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                <XAxis dataKey="etanol" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="solubility"
                  name="Kelarutan (mg/mL)"
                  stroke="#153D35"
                  strokeWidth={2.5}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PRAKTIKUM 2: EMULSIFIKASI (Homogenizer Ultra-Turrax + Uji Tipe Emulsi)
 * ==========================================================================*/
export function EmulsificationInstrumentSim({
  onUpdate,
}: {
  onUpdate: (t: FarfisTelemetry) => void;
}) {
  const [tweenPct, setTweenPct] = useState<number>(60); // Tween 80 (HLB 15.0), Span 80 (HLB 4.3)
  const [rpm, setRpm] = useState<number>(6000);
  const [homogenized, setHomogenized] = useState<boolean>(false);
  const [testedType, setTestedType] = useState<boolean>(false);

  const targetHlb = 10.7; // Parafin Cair / Minyak Nabati tipe M/A
  const hlbMix = Number(((tweenPct / 100) * 15.0 + ((100 - tweenPct) / 100) * 4.3).toFixed(2));
  const hlbDiff = Math.abs(hlbMix - targetHlb);
  const emulsionType: "M/A (Minyak dalam Air)" | "A/M (Air dalam Minyak)" =
    hlbMix >= 8.0 ? "M/A (Minyak dalam Air)" : "A/M (Air dalam Minyak)";

  // Stability & creaming
  const dropletUm = Number(Math.max(1.2, 2.0 + hlbDiff * 2.1 + (10000 - rpm) / 1200).toFixed(1));
  const creamingIdxPct = Math.min(48, Math.round(hlbDiff * 6.5 + (rpm < 4000 ? 12 : 2)));
  const isStable = hlbDiff <= 1.2 && rpm >= 4000;

  const runHomogenizer = () => {
    setHomogenized(true);
    setTestedType(false);
    onUpdate({
      summaryLabel: "HLB Campuran & Stabilitas Emulsi",
      summaryValue: `HLB ${hlbMix} (${emulsionType.split(" ")[0]}) • Creaming ${creamingIdxPct}%`,
      details: {
        "Rasio Tween 80 : Span 80": `${tweenPct}% : ${100 - tweenPct}%`,
        "HLB Campuran (Target 10,7)": hlbMix,
        "Kecepatan Homogenizer (rpm)": rpm,
        "Diameter Tetesan (µm)": dropletUm,
        "Indeks Creaming (%)": creamingIdxPct,
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl border border-brand-border p-3 space-y-1.5">
          <div className="flex justify-between font-medium">
            <span>Fraksi Surfaktan Tween 80 (Sisa Span 80):</span>
            <strong className="text-brand-primary">
              {tweenPct}% Tween : {100 - tweenPct}% Span (HLB = {hlbMix})
            </strong>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={tweenPct}
            onChange={(e) => {
              setTweenPct(Number(e.target.value));
              setHomogenized(false);
              setTestedType(false);
            }}
            className="w-full accent-[#153D35]"
          />
          <p className="text-[10px] text-brand-muted">Target HLB Butuh Fase Minyak = {targetHlb}</p>
        </div>

        <div className="rounded-xl border border-brand-border p-3 space-y-1.5">
          <div className="flex justify-between font-medium">
            <span>Kecepatan Rotor-Stator Homogenizer:</span>
            <strong className="text-brand-primary">{rpm.toLocaleString("id-ID")} rpm</strong>
          </div>
          <input
            type="range"
            min={1000}
            max={10000}
            step={1000}
            value={rpm}
            onChange={(e) => {
              setRpm(Number(e.target.value));
              setHomogenized(false);
            }}
            className="w-full accent-[#153D35]"
          />
          <p className="text-[10px] text-brand-muted">Rekomendasi pencampuran halus: ≥ 5.000 rpm</p>
        </div>
      </div>

      {/* SVG Homogenizer + Creaming + Conductivity */}
      <div className="grid sm:grid-cols-12 gap-4 items-center rounded-xl border border-brand-border bg-[#F8FAF7] p-4">
        <div className="sm:col-span-5 flex flex-col items-center gap-2">
          <svg viewBox="0 0 190 155" className="w-full max-w-[190px] h-36">
            {/* Homogenizer motor stand */}
            <rect x="65" y="6" width="60" height="28" rx="6" fill="#153D35" />
            <rect x="91" y="34" width="8" height="72" fill="#475569" />
            {/* Rotor-stator slots */}
            <rect x="86" y="96" width="18" height="16" rx="2" fill="#334155" />
            {/* Beaker */}
            <rect x="48" y="64" width="94" height="74" rx="8" fill="#FFFFFF" fillOpacity="0.85" stroke="#153D35" strokeWidth="2.2" />
            {/* Emulsion inside beaker */}
            {homogenized ? (
              <>
                <rect x="51" y="76" width="88" height="59" rx="5" fill="#FEF9C3" opacity="0.9" />
                {creamingIdxPct > 12 && (
                  <rect
                    x="51"
                    y="76"
                    width="88"
                    height={Math.min(26, creamingIdxPct * 0.55)}
                    rx="4"
                    fill="#FDE047"
                    opacity="0.9"
                  />
                )}
              </>
            ) : (
              <>
                <rect x="51" y="76" width="88" height="26" fill="#FDE047" opacity="0.85" />
                <rect x="51" y="102" width="88" height="33" fill="#E0F2FE" opacity="0.85" />
              </>
            )}
            <text x="95" y="150" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#153D35">
              Homogenizer Rotor-Stator
            </text>
          </svg>

          <div className="flex flex-wrap justify-center gap-2">
            <Button size="sm" onClick={runHomogenizer}>
              <Play className="h-3.5 w-3.5" />
              1. Homogenisasi
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={!homogenized}
              onClick={() => setTestedType(true)}
            >
              <Zap className="h-3.5 w-3.5" />
              2. Uji Konduktometer & Warna
            </Button>
          </div>
        </div>

        <div className="sm:col-span-7 space-y-2.5 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-brand-muted">Kesesuaian HLB Butuh ({targetHlb}):</span>
            <Badge variant={hlbDiff <= 0.8 ? "success" : "warning"}>
              {hlbDiff <= 0.8
                ? `Cocok (HLB ${hlbMix})`
                : `Selisih ${hlbDiff.toFixed(1)} — geser rasio Tween/Span`}
            </Badge>
          </div>

          <div className="flex justify-between">
            <span className="text-brand-muted">Ukuran Globul Rata-rata:</span>
            <strong className="text-brand-primary">{dropletUm} µm</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-brand-muted">Proyeksi Indeks Creaming (24 jam):</span>
            <strong className={isStable ? "text-brand-success" : "text-amber-600"}>
              {creamingIdxPct}% {isStable ? "(Stabil)" : "(Cepat Memisah)"}
            </strong>
          </div>

          {testedType && (
            <div className="rounded-xl bg-white border border-brand-border p-3 space-y-1">
              <p className="font-bold text-brand-primary">Hasil Konduktometer &amp; Metilen Biru:</p>
              <p>
                Tipe Emulsi Terdeteksi: <strong>{emulsionType}</strong>
              </p>
              <p className="text-[11px] text-brand-text">
                {hlbMix >= 8
                  ? "Lampu konduktometer MENYALA terang & tetesan Metilen Biru menyebar rata (fase luar air kontinyu)."
                  : "Lampu konduktometer MATI & Metilen Biru menggumpal sebagai bintik biru (fase luar minyak non-konduktif)."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PRAKTIKUM 3: MIKROMERITIK (Tapped Density + Corong Sudut Diam + Sieve Shaker)
 * ==========================================================================*/
interface PowderPreset {
  id: string;
  label: string;
  massG: number;
  v0Ml: number;
  vtMl: number;
  coneHeightCm: number;
  coneDiamCm: number;
  meshDist: { mesh: string; pct: number }[];
}

const POWDER_PRESETS: PowderPreset[] = [
  {
    id: "granul-baik",
    label: "Granul Parasetamol + Pengikat PVP (Alir Sangat Baik)",
    massG: 50,
    v0Ml: 92,
    vtMl: 83,
    coneHeightCm: 2.3,
    coneDiamCm: 9.0,
    meshDist: [
      { mesh: "Mesh 20", pct: 34 },
      { mesh: "Mesh 40", pct: 42 },
      { mesh: "Mesh 60", pct: 16 },
      { mesh: "Mesh 80", pct: 6 },
      { mesh: "Pan", pct: 2 },
    ],
  },
  {
    id: "laktosa",
    label: "Serbuk Campuran Laktosa Monohidrat (Cukup)",
    massG: 50,
    v0Ml: 105,
    vtMl: 86,
    coneHeightCm: 3.1,
    coneDiamCm: 8.2,
    meshDist: [
      { mesh: "Mesh 20", pct: 10 },
      { mesh: "Mesh 40", pct: 24 },
      { mesh: "Mesh 60", pct: 38 },
      { mesh: "Mesh 80", pct: 18 },
      { mesh: "Pan", pct: 10 },
    ],
  },
  {
    id: "kohesif",
    label: "Serbuk Halus Kohesif Tanpa Glidan (Buruk)",
    massG: 50,
    v0Ml: 128,
    vtMl: 90,
    coneHeightCm: 4.3,
    coneDiamCm: 7.4,
    meshDist: [
      { mesh: "Mesh 20", pct: 3 },
      { mesh: "Mesh 40", pct: 9 },
      { mesh: "Mesh 60", pct: 22 },
      { mesh: "Mesh 80", pct: 36 },
      { mesh: "Pan", pct: 30 },
    ],
  },
];

export function MicromeriticsInstrumentSim({
  onUpdate,
}: {
  onUpdate: (t: FarfisTelemetry) => void;
}) {
  const [presetId, setPresetId] = useState<string>("granul-baik");
  const [tappedDone, setTappedDone] = useState<boolean>(false);
  const [funnelOpened, setFunnelOpened] = useState<boolean>(false);
  const [sievedDone, setSievedDone] = useState<boolean>(false);

  const preset = POWDER_PRESETS.find((p) => p.id === presetId) ?? POWDER_PRESETS[0];
  const bulkDensity = Number((preset.massG / preset.v0Ml).toFixed(3));
  const tappedDensity = Number((preset.massG / preset.vtMl).toFixed(3));
  const carrIndex = Number((((tappedDensity - bulkDensity) / tappedDensity) * 100).toFixed(1));
  const hausner = Number((tappedDensity / bulkDensity).toFixed(2));
  const angleRad = Math.atan((2 * preset.coneHeightCm) / preset.coneDiamCm);
  const angleDeg = Number(((angleRad * 180) / Math.PI).toFixed(1));

  const flowLabel =
    carrIndex <= 10
      ? "Sangat Baik (Ideal Cetak Tablet)"
      : carrIndex <= 18
      ? "Baik – Cukup"
      : "Buruk (Perlu Penambahan Glidan 1–2%)";

  const emitTelemetry = (cIdx: number, aDeg: number, hRatio: number) => {
    onUpdate({
      summaryLabel: "Carr Index & Sudut Diam",
      summaryValue: `Carr ${cIdx}% | Hausner ${hRatio} | α = ${aDeg}°`,
      details: {
        Sampel: preset.label,
        "Indeks Carr (%)": cIdx,
        "Rasio Hausner": hRatio,
        "Sudut Diam (°)": aDeg,
        Kategori: flowLabel,
      },
    });
  };

  return (
    <div className="space-y-4">
      <Select
        label="Pilih Sampel Serbuk / Granul Uji"
        value={presetId}
        onChange={(e) => {
          setPresetId(e.target.value);
          setTappedDone(false);
          setFunnelOpened(false);
          setSievedDone(false);
        }}
      >
        {POWDER_PRESETS.map((p) => (
          <option key={p.id} value={p.id}>
            {p.label}
          </option>
        ))}
      </Select>

      {/* Dual Instrument Bench: Tapped Density Tester & Flow Funnel */}
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Instrument A: Tapped Density Tester */}
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-brand-primary">
            <span>1. Tapped Density Tester</span>
            <Badge variant={tappedDone ? "success" : "outline"}>
              {tappedDone ? `Vt = ${preset.vtMl} mL` : `V0 = ${preset.v0Ml} mL`}
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 80 120" className="w-20 h-28 shrink-0">
              {/* Measuring cylinder */}
              <rect x="22" y="10" width="36" height="96" rx="3" fill="#FFFFFF" stroke="#153D35" strokeWidth="2" />
              <rect x="16" y="106" width="48" height="8" rx="2" fill="#153D35" />
              {/* Powder height animates down when tapped */}
              <rect
                x="24"
                y={tappedDone ? 106 - preset.vtMl * 0.72 : 106 - preset.v0Ml * 0.72}
                width="32"
                height={tappedDone ? preset.vtMl * 0.72 : preset.v0Ml * 0.72}
                fill="#D6D3D1"
              />
            </svg>
            <div className="space-y-2 text-xs">
              <Button
                size="sm"
                onClick={() => {
                  setTappedDone(true);
                  emitTelemetry(carrIndex, angleDeg, hausner);
                }}
              >
                Ketuk 100× Mekanis
              </Button>
              <p>ρ_bulk: <strong>{bulkDensity} g/mL</strong></p>
              {tappedDone && (
                <>
                  <p>ρ_tapped: <strong>{tappedDensity} g/mL</strong></p>
                  <p className="text-brand-primary font-semibold">
                    Carr = {carrIndex}% | Hausner = {hausner}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Instrument B: Corong Sudut Diam */}
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3">
          <div className="flex items-center justify-between text-xs font-bold text-brand-primary">
            <span>2. Corong Uji Sudut Diam (α)</span>
            <Badge variant={funnelOpened ? (angleDeg <= 35 ? "success" : "warning") : "outline"}>
              {funnelOpened ? `α = ${angleDeg}°` : "Katup Tertutup"}
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <svg viewBox="0 0 110 115" className="w-24 h-28 shrink-0">
              {/* Funnel */}
              <polygon points="25,10 85,10 61,48 49,48" fill="#FFFFFF" stroke="#153D35" strokeWidth="2" />
              {!funnelOpened && <line x1="45" y1="50" x2="65" y2="50" stroke="#DC2626" strokeWidth="3" />}
              {/* Powder cone after opening */}
              {funnelOpened && (
                <polygon
                  points={`55,${100 - preset.coneHeightCm * 10} ${55 - preset.coneDiamCm * 4},100 ${55 + preset.coneDiamCm * 4},100`}
                  fill="#A8A29E"
                  stroke="#57534E"
                />
              )}
              <line x1="10" y1="100" x2="100" y2="100" stroke="#153D35" strokeWidth="2" />
            </svg>
            <div className="space-y-2 text-xs">
              <Button
                size="sm"
                onClick={() => {
                  setFunnelOpened(true);
                  emitTelemetry(carrIndex, angleDeg, hausner);
                }}
              >
                Buka Katup Corong
              </Button>
              {funnelOpened ? (
                <>
                  <p>Tinggi (h): <strong>{preset.coneHeightCm} cm</strong></p>
                  <p>Diameter (d): <strong>{preset.coneDiamCm} cm</strong></p>
                  <p className="text-[11px] font-semibold text-brand-primary">{flowLabel}</p>
                </>
              ) : (
                <p className="text-[11px] text-brand-muted">Klik tombol untuk menjatuhkan granul ke kertas milimeter.</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Instrument C: Sieve Shaker */}
      <div className="rounded-xl border border-brand-border p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold text-brand-primary">3. Sieve Shaker (Distribusi Ukuran Partikel)</span>
          <Button
            size="sm"
            variant={sievedDone ? "secondary" : "primary"}
            onClick={() => {
              setSievedDone(true);
              emitTelemetry(carrIndex, angleDeg, hausner);
            }}
          >
            {sievedDone ? "Ayakan Selesai ✓" : "Getarkan Ayakan Bertingkat (10 Menit)"}
          </Button>
        </div>
        {sievedDone && (
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={preset.meshDist}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                <XAxis dataKey="mesh" tick={{ fontSize: 10 }} />
                <YAxis unit="%" tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="pct" name="% Tertahan" fill="#153D35" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
}
