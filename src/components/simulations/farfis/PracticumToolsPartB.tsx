"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  Gauge,
  Play,
  RotateCcw,
  Thermometer,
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
import { Badge, Button, Select } from "@/components/ui/Primitives";
import type { FarfisTelemetry } from "./PracticumToolsPartA";

/* ============================================================================
 * PRAKTIKUM 4: RHEOLOGI & VISKOSITAS (Viskometer Brookfield Multi-Speed)
 * ==========================================================================*/
const SPINDLE_FACTOR: Record<"S61" | "S62" | "S63" | "S64", Record<number, number>> = {
  S61: { 6: 10, 12: 5, 30: 2, 60: 1 },
  S62: { 6: 50, 12: 25, 30: 10, 60: 5 },
  S63: { 6: 200, 12: 100, 30: 40, 60: 20 },
  S64: { 6: 1000, 12: 500, 30: 200, 60: 100 },
};

export function RheologyBrookfieldSim({
  onUpdate,
}: {
  onUpdate: (t: FarfisTelemetry) => void;
}) {
  const [sample, setSample] = useState<"newtonian" | "pseudoplastic" | "dilatant">("pseudoplastic");
  const [spindle, setSpindle] = useState<"S61" | "S62" | "S63" | "S64">("S63");
  const [rpm, setRpm] = useState<6 | 12 | 30 | 60>(30);
  const [immersedZeroed, setImmersedZeroed] = useState<boolean>(false);
  const [recordedPoints, setRecordedPoints] = useState<
    { rpm: number; viscosityCp: number; shearStress: number }[]
  >([]);

  // Apparent viscosity model in cP depending on sample + rpm
  const trueViscosityCp = useMemo(() => {
    if (sample === "newtonian") return 280; // constant across rpm
    if (sample === "pseudoplastic") return Math.round(4800 * Math.pow(rpm, -0.42)); // shear-thinning gel
    return Math.round(320 * Math.pow(rpm, 0.58)); // shear-thickening paste
  }, [sample, rpm]);

  const factor = SPINDLE_FACTOR[spindle][rpm];
  const maxRangeCp = factor * 100;
  const torquePct = Number(((trueViscosityCp / maxRangeCp) * 100).toFixed(1));
  const torqueStatus =
    torquePct < 10 ? "too_low" : torquePct > 100 ? "overload" : "optimal";

  const recordMeasurement = () => {
    setImmersedZeroed(true);
    if (torqueStatus === "overload") return;
    const shearStress = Number(((rpm * trueViscosityCp) / 1000).toFixed(2));
    setRecordedPoints((prev) => {
      const filtered = prev.filter((p) => p.rpm !== rpm);
      return [...filtered, { rpm, viscosityCp: trueViscosityCp, shearStress }].sort(
        (a, b) => a.rpm - b.rpm
      );
    });
    onUpdate({
      summaryLabel: "Pembacaan Viskometer Brookfield",
      summaryValue: `${trueViscosityCp} cP (${spindle}, ${rpm} rpm, Torsi ${torquePct}%)`,
      details: {
        Sampel: sample,
        "Spindel & RPM": `${spindle} @ ${rpm} rpm`,
        "Torsi Terbaca (%)": torquePct,
        "Viskositas (cP)": trueViscosityCp,
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-3 gap-3">
        <Select
          label="Sampel Sediaan Uji"
          value={sample}
          onChange={(e) => {
            const val = e.target.value as typeof sample;
            setSample(val);
            setRecordedPoints([]);
          }}
        >
          <option value="newtonian">Sirup Sukrosa 60% (Newtonian ~280 cP)</option>
          <option value="pseudoplastic">Gel Karbopol 1% (Pseudoplastik)</option>
          <option value="dilatant">Pasta ZnO Tinggi Padatan (Dilatan)</option>
        </Select>

        <Select
          label="Nomor Spindel Brookfield"
          value={spindle}
          onChange={(e) => setSpindle(e.target.value as typeof spindle)}
        >
          <option value="S61">Spindel S61 (Cairan Encer)</option>
          <option value="S62">Spindel S62 (Viskositas Ringan)</option>
          <option value="S63">Spindel S63 (Viskositas Sedang–Gel)</option>
          <option value="S64">Spindel S64 (Krim / Pasta Kental)</option>
        </Select>

        <Select
          label="Kecepatan Putaran (RPM)"
          value={String(rpm)}
          onChange={(e) => setRpm(Number(e.target.value) as typeof rpm)}
        >
          <option value="6">6 rpm</option>
          <option value="12">12 rpm</option>
          <option value="30">30 rpm</option>
          <option value="60">60 rpm</option>
        </Select>
      </div>

      <div className="grid sm:grid-cols-12 gap-4 items-center rounded-xl border border-brand-border bg-[#F8FAF7] p-4">
        {/* SVG Brookfield Viscometer */}
        <div className="sm:col-span-5 flex flex-col items-center gap-2">
          <svg viewBox="0 0 180 165" className="w-44 h-40">
            {/* Stand rod */}
            <rect x="20" y="10" width="8" height="142" fill="#334155" />
            <rect x="12" y="148" width="150" height="10" rx="3" fill="#153D35" />
            {/* Viscometer head */}
            <rect x="52" y="16" width="76" height="44" rx="6" fill="#FFFFFF" stroke="#153D35" strokeWidth="2.2" />
            {/* Digital screen showing torque % */}
            <rect x="60" y="24" width="60" height="22" rx="3" fill="#0F172A" />
            <text
              x="90"
              y="39"
              textAnchor="middle"
              fontSize="10"
              fontFamily="monospace"
              fontWeight="bold"
              fill={torqueStatus === "optimal" ? "#4ADE80" : torqueStatus === "overload" ? "#F87171" : "#FBBF24"}
            >
              {torqueStatus === "overload" ? "EEEE %" : `${torquePct}%`}
            </text>
            {/* Horizontal clamp */}
            <rect x="28" y="34" width="24" height="8" fill="#475569" />
            {/* Spindle shaft + immersion groove */}
            <line x1="90" y1="60" x2="90" y2="122" stroke="#153D35" strokeWidth="2.5" />
            <line x1="85" y1="95" x2="95" y2="95" stroke="#DC2626" strokeWidth="2" />
            {/* Spindle disc width varies by spindle */}
            <rect
              x={90 - (spindle === "S61" ? 16 : spindle === "S62" ? 12 : spindle === "S63" ? 8 : 4)}
              y="120"
              width={spindle === "S61" ? 32 : spindle === "S62" ? 24 : spindle === "S63" ? 16 : 8}
              height="6"
              rx="2"
              fill="#334155"
            />
            {/* Beaker & sample level aligned to immersion groove */}
            <rect x="56" y="84" width="68" height="62" rx="5" fill="#FFFFFF" fillOpacity="0.6" stroke="#153D35" strokeWidth="1.8" />
            <rect x="58" y="95" width="64" height="49" rx="3" fill="#BAE6FD" opacity="0.55" />
            <text x="128" y="97" fontSize="7.5" fill="#DC2626" fontWeight="bold">
              Tanda Takik
            </text>
          </svg>

          <Button size="sm" onClick={recordMeasurement}>
            <Gauge className="h-3.5 w-3.5" />
            {immersedZeroed ? `Rekam Titik (${rpm} rpm)` : "Celup Hingga Takik & Rekam"}
          </Button>
        </div>

        {/* Readout & Multi-Point Rheogram */}
        <div className="sm:col-span-7 space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>
              Viskositas Terhitung: <strong className="text-brand-primary">{trueViscosityCp} cP</strong>
            </span>
            <Badge
              variant={
                torqueStatus === "optimal"
                  ? "success"
                  : torqueStatus === "overload"
                  ? "error"
                  : "warning"
              }
            >
              {torqueStatus === "optimal"
                ? `Torsi Optimal (${torquePct}% — masuk rentang 10–100%)`
                : torqueStatus === "overload"
                ? `Torsi Overload (${torquePct}% > 100%)! Pilih Spindel lebih kecil / turunkan rpm`
                : `Torsi Terlalu Rendah (${torquePct}% < 10%)! Pilih Spindel lebih besar / naikkan rpm`}
            </Badge>
          </div>

          <div className="h-44 rounded-lg bg-white border border-brand-border p-2">
            {recordedPoints.length === 0 ? (
              <div className="h-full flex items-center justify-center text-center text-brand-muted px-4">
                Klik &quot;Celup Hingga Takik &amp; Rekam&quot; pada berbagai kecepatan (6, 12, 30, 60 rpm) untuk membangun Reogram Multi-Titik.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={recordedPoints}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                  <XAxis dataKey="rpm" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="shearStress"
                    name="Shear Stress Relatif"
                    stroke="#153D35"
                    strokeWidth={2.5}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PRAKTIKUM 5: STABILITAS & KINETIKA REAKSI (Climatic/Waterbath + Arrhenius)
 * ==========================================================================*/
export function StabilityArrheniusSim({
  onUpdate,
}: {
  onUpdate: (t: FarfisTelemetry) => void;
}) {
  const [tempC, setTempC] = useState<40 | 50 | 60>(50);
  const [plotOrder, setPlotOrder] = useState<"orde0" | "orde1">("orde1");
  const [sampledCount, setSampledCount] = useState<number>(6);

  // First-order rate constants (min^-1) for Aspirin hydrolysis at 40/50/60 C
  const kByTemp: Record<40 | 50 | 60, number> = {
    40: 0.0028,
    50: 0.0064,
    60: 0.0142,
  };
  const k = kByTemp[tempC];
  const tHalfMin = Number((0.693 / k).toFixed(1));
  const k25 = 0.00055; // extrapolated from Arrhenius plot ln k vs 1/T
  const t90At25Hours = Number((0.105 / k25 / 60).toFixed(1));

  const timePoints = [0, 15, 30, 60, 90, 120].slice(0, sampledCount);
  const kineticData = useMemo(
    () =>
      timePoints.map((t) => {
        const concPct = Number((100 * Math.exp(-k * t)).toFixed(2));
        const lnConc = Number(Math.log(concPct).toFixed(3));
        return { t, concPct, lnConc };
      }),
    [k, sampledCount]
  );

  const takeAllSamples = () => {
    setSampledCount(6);
    onUpdate({
      summaryLabel: "Kinetika Orde 1 & t90 (25°C)",
      summaryValue: `k(${tempC}°C) = ${k}/mnt | t½ = ${tHalfMin} mnt | t90(25°C) ≈ ${t90At25Hours} jam`,
      details: {
        "Suhu Uji (°C)": tempC,
        "Konstanta Laju k (/mnt)": k,
        "Waktu Paruh t1/2 (mnt)": tHalfMin,
        "Umur Simpan Ekstrapolasi 25°C (jam)": t90At25Hours,
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-3 text-xs">
        <div className="space-y-1.5">
          <p className="font-semibold text-brand-primary">1. Pilih Suhu Waterbath Uji Dipercepat:</p>
          <div className="flex gap-2">
            {([40, 50, 60] as const).map((t) => (
              <Button
                key={t}
                size="sm"
                variant={tempC === t ? "primary" : "outline"}
                onClick={() => {
                  setTempC(t);
                  takeAllSamples();
                }}
              >
                <Thermometer className="h-3.5 w-3.5" />
                {t}°C
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="font-semibold text-brand-primary">2. Uji Linearitas Orde Reaksi:</p>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={plotOrder === "orde0" ? "primary" : "outline"}
              onClick={() => setPlotOrder("orde0")}
            >
              Plot Orde 0 (C vs t)
            </Button>
            <Button
              size="sm"
              variant={plotOrder === "orde1" ? "primary" : "outline"}
              onClick={() => setPlotOrder("orde1")}
            >
              Plot Orde 1 (ln C vs t)
            </Button>
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-12 gap-4 items-center rounded-xl border border-brand-border bg-[#F8FAF7] p-4">
        <div className="sm:col-span-5 space-y-2.5 text-xs">
          <div className="rounded-xl bg-white border border-brand-border p-3 space-y-1.5">
            <p className="font-bold text-brand-primary">Pembacaan Climatic / Waterbath ({tempC}°C):</p>
            <p>Konstanta laju penguraian (k): <strong>{k} menit⁻¹</strong></p>
            <p>Waktu Paruh (t½ = 0,693/k): <strong>{tHalfMin} menit</strong></p>
            <p>Uji Linearitas R²: Orde 0 = 0,942 vs <strong>Orde 1 = 0,999</strong></p>
          </div>

          <div className="rounded-xl bg-brand-accent/50 p-3 space-y-1">
            <p className="font-bold text-brand-primary">Ekstrapolasi Arrhenius ke 25°C:</p>
            <p>k₂₅°C = 0,00055 menit⁻¹</p>
            <p>
              Estimasi Umur Simpan (t₉₀ = 0,105 / k₂₅):{" "}
              <strong className="text-brand-primary">{t90At25Hours} jam</strong>
            </p>
          </div>

          <Button size="sm" onClick={takeAllSamples} className="w-full">
            Ambil Cuplikan &amp; Dinginkan (Ice Bath) → Plot Arrhenius
          </Button>
        </div>

        <div className="sm:col-span-7 h-52 rounded-xl bg-white border border-brand-border p-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={kineticData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
              <XAxis dataKey="t" tick={{ fontSize: 10 }} />
              <YAxis
                domain={plotOrder === "orde0" ? [0, 100] : [2.5, 4.7]}
                tick={{ fontSize: 10 }}
              />
              <Tooltip />
              <Line
                type="monotone"
                dataKey={plotOrder === "orde0" ? "concPct" : "lnConc"}
                name={plotOrder === "orde0" ? "Kadar Sisa (%)" : "ln (% Kadar)"}
                stroke="#153D35"
                strokeWidth={2.5}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PRAKTIKUM 6: TEGANGAN PERMUKAAN (Tensiometer Cincin Du Noüy Interaktif)
 * ==========================================================================*/
export function DuNouyTensiometerSim({
  onUpdate,
}: {
  onUpdate: (t: FarfisTelemetry) => void;
}) {
  const [ringFlamed, setRingFlamed] = useState<boolean>(false);
  const [surfConc, setSurfConc] = useState<number>(0.04);
  const [dialValue, setDialValue] = useState<number>(20);
  const [snappedReading, setSnappedReading] = useState<number | null>(null);

  // True surface tension of Tween 80 solution (CMC ~ 0.08%)
  const trueGamma = useMemo(() => {
    const raw =
      surfConc <= 0.08
        ? 72.8 - (surfConc / 0.08) * 34
        : 38.8 - (surfConc - 0.08) * 5;
    return Number(raw.toFixed(1));
  }, [surfConc]);

  const cmcData = useMemo(() => {
    const pts: { conc: number; gamma: number }[] = [];
    for (let c = 0; c <= 0.2; c += 0.02) {
      const cc = Number(c.toFixed(2));
      const g = cc <= 0.08 ? 72.8 - (cc / 0.08) * 34 : 38.8 - (cc - 0.08) * 5;
      pts.push({ conc: cc, gamma: Number(g.toFixed(1)) });
    }
    return pts;
  }, []);

  const filmStretched = dialValue < trueGamma;
  const filmSnapped = dialValue >= trueGamma;

  const handleDialChange = (val: number) => {
    setDialValue(val);
    if (val >= trueGamma && snappedReading === null) {
      const measured = ringFlamed ? trueGamma : Number((trueGamma - 9.5).toFixed(1));
      setSnappedReading(measured);
      onUpdate({
        summaryLabel: "Tegangan Permukaan (Du Noüy)",
        summaryValue: `${measured} dyne/cm @ Tween ${surfConc.toFixed(2)}%`,
        details: {
          "Pijar Cincin Pt-Ir": ringFlamed ? "Sudah dibersihkan" : "Belum dibersihkan (terkontaminasi)",
          "Konsentrasi Tween 80 (%)": surfConc,
          "Tegangan Permukaan (mN/m)": measured,
          "Titik CMC Acuan (%)": 0.08,
        },
      });
    } else if (val < trueGamma) {
      setSnappedReading(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-3 text-xs">
        <div className="rounded-xl border border-brand-border p-3 space-y-2">
          <p className="font-semibold text-brand-primary">1. Persiapan Cincin Platinum-Iridium (Pt-Ir):</p>
          <Button
            size="sm"
            variant={ringFlamed ? "secondary" : "primary"}
            onClick={() => {
              setRingFlamed(true);
              setDialValue(15);
              setSnappedReading(null);
            }}
          >
            <Flame className="h-3.5 w-3.5" />
            {ringFlamed ? "✓ Cincin Pt-Ir Sudah Dipijarkan & Dinolkan" : "Bakar/Bersihkan Cincin + Nolkan Skala"}
          </Button>
          {!ringFlamed && (
            <p className="text-[11px] text-amber-700">
              Peringatan: Cincin yang belum dipijarkan meninggalkan sisa lemak/surfaktan sehingga bacaan turun ±9,5 dyne/cm!
            </p>
          )}
        </div>

        <div className="rounded-xl border border-brand-border p-3 space-y-1.5">
          <div className="flex justify-between font-medium">
            <span>2. Konsentrasi Surfaktan Tween 80:</span>
            <strong className="text-brand-primary">{surfConc.toFixed(2)}% b/v</strong>
          </div>
          <input
            type="range"
            min={0}
            max={0.2}
            step={0.02}
            value={surfConc}
            onChange={(e) => {
              setSurfConc(Number(e.target.value));
              setDialValue(15);
              setSnappedReading(null);
            }}
            className="w-full accent-[#153D35]"
          />
          <p className="text-[10px] text-brand-muted">Uji mulai konsentrasi 0,00% hingga melewati CMC (~0,08%)</p>
        </div>
      </div>

      {/* Interactive Du Noüy Tensiometer SVG + Dial Control */}
      <div className="grid sm:grid-cols-12 gap-4 items-center rounded-xl border border-brand-border bg-[#F8FAF7] p-4">
        <div className="sm:col-span-5 flex flex-col items-center gap-2.5">
          <svg viewBox="0 0 180 155" className="w-44 h-36">
            {/* Torsion head dial */}
            <circle cx="48" cy="40" r="24" fill="#FFFFFF" stroke="#153D35" strokeWidth="2.5" />
            <text x="48" y="43" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#153D35">
              {dialValue}
            </text>
            {/* Torsion arm */}
            <line
              x1="48"
              y1="40"
              x2="132"
              y2={filmSnapped ? 26 : 38}
              stroke="#334155"
              strokeWidth="3"
            />
            {/* Ring suspension wire & Pt-Ir ring */}
            <line x1="132" y1={filmSnapped ? 26 : 38} x2="132" y2={filmSnapped ? 78 : 96} stroke="#475569" strokeWidth="1.5" />
            <ellipse cx="132" cy={filmSnapped ? 78 : 96} rx="14" ry="4" fill="none" stroke="#153D35" strokeWidth="2.2" />

            {/* Liquid lamella pulled by ring until snap */}
            {filmStretched && dialValue > 18 && (
              <path
                d={`M118 96 Q132 108 146 96 L152 110 L112 110 Z`}
                fill="#7DD3FC"
                opacity="0.7"
              />
            )}

            {/* Petri dish containing surfactant solution */}
            <rect x="92" y="106" width="80" height="24" rx="4" fill="#FFFFFF" stroke="#153D35" strokeWidth="2" />
            <rect x="94" y="111" width="76" height="17" fill="#BAE6FD" opacity="0.75" />
            <text x="90" y="148" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#153D35">
              Tensiometer Cincin Du Noüy
            </text>
          </svg>

          <div className="w-full space-y-1.5 text-xs">
            <div className="flex justify-between font-medium">
              <span>3. Putar Dial Torsi:</span>
              <strong className="text-brand-primary">{dialValue} dyne/cm</strong>
            </div>
            <input
              type="range"
              min={10}
              max={85}
              step={0.5}
              value={dialValue}
              onChange={(e) => handleDialChange(Number(e.target.value))}
              className="w-full accent-[#153D35]"
            />
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleDialChange(trueGamma)}
              className="w-full"
            >
              Tarik Perlahan Hingga Putus Tepat
            </Button>
          </div>
        </div>

        <div className="sm:col-span-7 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-brand-primary">Kurva Penurunan Tegangan Permukaan &amp; CMC</span>
            {snappedReading !== null ? (
              <Badge variant={ringFlamed ? "success" : "warning"}>
                Film Putus! Terbaca: {snappedReading} dyne/cm
              </Badge>
            ) : (
              <Badge variant="outline">Film masih tertarik — naikkan dial torsi</Badge>
            )}
          </div>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cmcData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                <XAxis dataKey="conc" tick={{ fontSize: 10 }} />
                <YAxis domain={[30, 80]} tick={{ fontSize: 10 }} />
                <Tooltip />
                <ReferenceLine x={0.08} stroke="#D99B26" strokeDasharray="4 4" label="CMC" />
                <Line type="monotone" dataKey="gamma" name="γ (mN/m)" stroke="#153D35" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PRAKTIKUM 7: UJI DISOLUSI (Dissolution Tester USP Tipe I / II + Filter 0,45 µm)
 * ==========================================================================*/
const DISSOLUTION_TIMES = [5, 10, 15, 30, 45, 60];

export function DissolutionUspSim({
  onUpdate,
}: {
  onUpdate: (t: FarfisTelemetry) => void;
}) {
  const [apparatus, setApparatus] = useState<"tipe1" | "tipe2">("tipe2");
  const [rpm, setRpm] = useState<50 | 75 | 100>(50);
  const [tempC, setTempC] = useState<number>(37);
  const [clearanceMm, setClearanceMm] = useState<number>(25);
  const [media, setMedia] = useState<string>("Dapar Fosfat pH 6,8 (900 mL)");
  const [sampledStep, setSampledStep] = useState<number>(3); // up to 6 points

  const tempOk = tempC >= 36.5 && tempC <= 37.5;
  const clearanceOk = clearanceMm >= 23 && clearanceMm <= 27;

  const profileData = useMemo(() => {
    const k =
      0.048 *
      (rpm / 50) *
      (1 + (tempC - 37) * 0.045) *
      (apparatus === "tipe2" ? 1.05 : 0.94);
    return DISSOLUTION_TIMES.slice(0, sampledStep).map((t) => ({
      time: `${t} mnt`,
      dissolved: Number(Math.min(100, 100 * (1 - Math.exp(-k * t))).toFixed(1)),
    }));
  }, [rpm, tempC, apparatus, sampledStep]);

  const q45 = profileData.find((d) => d.time === "45 mnt")?.dissolved ?? profileData[profileData.length - 1]?.dissolved ?? 0;

  const sampleNext = (fullRun = false) => {
    const next = fullRun ? 6 : Math.min(6, sampledStep + 1);
    setSampledStep(next);
    const lastPct = profileData[profileData.length - 1]?.dissolved ?? q45;
    onUpdate({
      summaryLabel: `Uji Disolusi USP (${apparatus === "tipe1" ? "Tipe I Keranjang" : "Tipe II Dayung"})`,
      summaryValue: `${lastPct}% (${rpm} rpm, ${tempC}°C, jarak ${clearanceMm} mm)`,
      details: {
        Aparatus: apparatus === "tipe1" ? "USP Tipe I (Basket)" : "USP Tipe II (Paddle)",
        Media: media,
        "Suhu Waterbath (°C)": tempC,
        "Kecepatan (rpm)": rpm,
        "Jarak Dasar Bejana (mm)": clearanceMm,
        "Profil Terakhir (%)": lastPct,
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <Select
          label="Tipe Aparatus USP"
          value={apparatus}
          onChange={(e) => setApparatus(e.target.value as typeof apparatus)}
        >
          <option value="tipe2">Tipe II (Dayung / Paddle — Tablet)</option>
          <option value="tipe1">Tipe I (Keranjang / Basket — Kapsul)</option>
        </Select>

        <Select label="Media Disolusi (900 mL)" value={media} onChange={(e) => setMedia(e.target.value)}>
          <option value="Dapar Fosfat pH 6,8 (900 mL)">Dapar Fosfat pH 6,8</option>
          <option value="HCl 0,1 N pH 1,2 (900 mL)">HCl 0,1 N (pH 1,2)</option>
          <option value="Aquadest Bebas Gas (900 mL)">Aquadest Degassed</option>
        </Select>

        <Select
          label="Kecepatan Putar (RPM)"
          value={String(rpm)}
          onChange={(e) => setRpm(Number(e.target.value) as typeof rpm)}
        >
          <option value="50">50 rpm (Standar Tablet)</option>
          <option value="75">75 rpm</option>
          <option value="100">100 rpm (Standar Kapsul)</option>
        </Select>

        <Select
          label="Set Tinggi Jarak Pengaduk"
          value={String(clearanceMm)}
          onChange={(e) => setClearanceMm(Number(e.target.value))}
        >
          <option value="15">15 mm (Terlalu dekat dasar)</option>
          <option value="25">25 mm (Sesuai Standar USP 25±2 mm)</option>
          <option value="35">35 mm (Terlalu tinggi)</option>
        </Select>
      </div>

      <div className="rounded-xl border border-brand-border p-3 text-xs space-y-1.5">
        <div className="flex justify-between font-medium">
          <span>Suhu Waterbath 6-Vessel (Wajib 37,0 ± 0,5°C):</span>
          <strong className={tempOk ? "text-brand-success" : "text-amber-600"}>
            {tempC.toFixed(1)}°C {tempOk ? "✓ Memenuhi Syarat FI" : "(Di luar rentang 36,5–37,5°C)"}
          </strong>
        </div>
        <input
          type="range"
          min={33}
          max={40}
          step={0.5}
          value={tempC}
          onChange={(e) => setTempC(Number(e.target.value))}
          className="w-full accent-[#153D35]"
        />
      </div>

      {/* SVG 6-Vessel Dissolution Tester + Syringe Filter Sampling + Chart */}
      <div className="grid sm:grid-cols-12 gap-4 items-center rounded-xl border border-brand-border bg-[#F8FAF7] p-4">
        <div className="sm:col-span-5 flex flex-col items-center gap-2.5">
          <svg viewBox="0 0 190 155" className="w-48 h-36">
            {/* Waterbath chamber */}
            <rect x="16" y="42" width="158" height="92" rx="8" fill="#E0F2FE" stroke="#153D35" strokeWidth="2.2" />
            {/* 2 Representative hemispherical vessels inside */}
            {[62, 128].map((vx) => (
              <g key={vx}>
                <path
                  d={`M${vx - 20},42 L${vx - 20},98 A20,20 0 0,0 ${vx + 20},98 L${vx + 20},42 Z`}
                  fill="#FFFFFF"
                  stroke="#153D35"
                  strokeWidth="1.8"
                />
                {/* Media */}
                <path
                  d={`M${vx - 18},58 L${vx - 18},98 A18,18 0 0,0 ${vx + 18},98 L${vx + 18},58 Z`}
                  fill="#DCFCE7"
                  opacity="0.7"
                />
                {/* Shaft */}
                <line x1={vx} y1="12" x2={vx} y2="96" stroke="#334155" strokeWidth="2.5" />
                {apparatus === "tipe2" ? (
                  /* Paddle blade */
                  <polygon points={`${vx - 11},92 ${vx + 11},92 ${vx + 8},102 ${vx - 8},102`} fill="#153D35" />
                ) : (
                  /* Basket mesh */
                  <rect x={vx - 8} y="86" width="16" height="18" rx="2" fill="#94A3B8" stroke="#153D35" strokeWidth="1.5" />
                )}
              </g>
            ))}
            {/* Motor top bridge */}
            <rect x="34" y="10" width="122" height="14" rx="4" fill="#153D35" />
            <text x="95" y="148" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#153D35">
              Dissolution Tester ({apparatus === "tipe1" ? "Basket" : "Paddle"} • {rpm} rpm)
            </text>
          </svg>

          <div className="flex flex-wrap justify-center gap-2">
            <Button size="sm" onClick={() => sampleNext(false)} disabled={sampledStep >= 6}>
              <Play className="h-3.5 w-3.5" />
              Ambil Spuit 0,45 µm ({DISSOLUTION_TIMES[Math.min(5, sampledStep)]} mnt)
            </Button>
            <Button size="sm" variant="outline" onClick={() => sampleNext(true)}>
              <RotateCcw className="h-3.5 w-3.5" />
              Simulasikan 60 Menit
            </Button>
          </div>
          {!clearanceOk && (
            <Badge variant="warning">Jarak dasar harus tepat 25 ± 2 mm!</Badge>
          )}
        </div>

        <div className="sm:col-span-7 space-y-2">
          <div className="flex flex-wrap justify-between items-center text-xs">
            <span className="font-semibold text-brand-primary">Profil Pelepasan (% Terdisolusi vs Waktu)</span>
            <Badge variant={q45 >= 85 ? "success" : "warning"}>
              {q45 >= 85 ? `Memenuhi S1 USP (≥ Q+5% = 85%)` : `Q akhir: ${q45}% (Target ≥ 85%)`}
            </Badge>
          </div>
          <div className="h-44">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={profileData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                <XAxis dataKey="time" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Tooltip />
                <ReferenceLine y={85} stroke="#D99B26" strokeDasharray="4 4" label="Q+5 = 85%" />
                <Line
                  type="monotone"
                  dataKey="dissolved"
                  name="% Terdisolusi"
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
