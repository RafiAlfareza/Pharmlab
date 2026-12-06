"use client";

import React, { useMemo, useState } from "react";
import { Activity, BookmarkCheck, CheckCircle2, Play, RotateCcw, Square } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge, Button, Card, ScientificNotice } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

type InstrumentTab = "hplc" | "uvvis" | "ftir" | "gc";

interface PeakInfo {
  id: string;
  name: string;
  tr: number;
  width: number;
  height: number;
  area: number;
  note: string;
}

export function InstrumentChromatogramSimulator({
  courseId,
  courseName,
  moduleId,
  moduleTitle,
  preset = "hplc",
}: {
  courseId: string;
  courseName: string;
  moduleId: string;
  moduleTitle: string;
  preset?: string;
}) {
  const { saveSimulationResult } = useLabData();
  const [instrument, setInstrument] = useState<InstrumentTab>(
    preset === "uvvis" ? "uvvis" : "hplc"
  );
  const [isRunning, setIsRunning] = useState(true);
  const [savedNotice, setSavedNotice] = useState(false);

  // HPLC parameters
  const [acnPercent, setAcnPercent] = useState(30); // % Acetonitrile
  const [flowRate, setFlowRate] = useState(1.0); // mL/min
  const [wavelength, setWavelength] = useState(254); // nm
  const [selectedPeakId, setSelectedPeakId] = useState<string>("pct");

  // UV-Vis parameters
  const [uvConcPpm, setUvConcPpm] = useState(12);
  const [uvWavelength, setUvWavelength] = useState(243);

  // GC parameters
  const [gcOvenTemp, setGcOvenTemp] = useState(110);

  // Selected FTIR peak
  const [ftirBand, setFtirBand] = useState("3320");

  // HPLC peak calculations based on organic modifier & flow rate
  const hplcPeaks: PeakInfo[] = useMemo(() => {
    const modifier = (50 - acnPercent) / 20;
    const trPct = Number(((2.6 + modifier * 0.9) / flowRate).toFixed(2));
    const trCaf = Number(((4.2 + modifier * 1.4) / flowRate).toFixed(2));
    const wPct = Number((0.36 / Math.sqrt(flowRate)).toFixed(2));
    const wCaf = Number((0.44 / Math.sqrt(flowRate)).toFixed(2));
    const lamFactorPct = Math.exp(-Math.pow((wavelength - 245) / 24, 2));
    const lamFactorCaf = Math.exp(-Math.pow((wavelength - 273) / 25, 2));
    const hPct = Math.round(680 * lamFactorPct + 80);
    const hCaf = Math.round(540 * lamFactorCaf + 70);
    return [
      {
        id: "pct",
        name: "Parasetamol",
        tr: trPct,
        width: wPct,
        height: hPct,
        area: Math.round(hPct * wPct * 610),
        note: "Lebih polar → terelusi lebih cepat pada kolom fase terbalik C18.",
      },
      {
        id: "caf",
        name: "Kafein",
        tr: trCaf,
        width: wCaf,
        height: hCaf,
        area: Math.round(hCaf * wCaf * 610),
        note: "Retensi lebih panjang pada fase diam nonpolar C18.",
      },
    ];
  }, [acnPercent, flowRate, wavelength]);

  const hplcResolution = useMemo(() => {
    const [p1, p2] = hplcPeaks;
    return Number(((2 * (p2.tr - p1.tr)) / (p1.width + p2.width)).toFixed(2));
  }, [hplcPeaks]);

  const hplcCurve = useMemo(() => {
    if (!isRunning) return [];
    const pts: { time: number; signal: number }[] = [];
    const [p1, p2] = hplcPeaks;
    const maxT = Math.max(8, Math.ceil(p2.tr + 2.5));
    for (let t = 0; t <= maxT; t += 0.08) {
      const s1 = p1.width / 4;
      const s2 = p2.width / 4;
      const g1 = p1.height * Math.exp(-0.5 * Math.pow((t - p1.tr) / s1, 2));
      const g2 = p2.height * Math.exp(-0.5 * Math.pow((t - p2.tr) / s2, 2));
      const noise = Math.sin(t * 27) * 2.5;
      pts.push({
        time: Number(t.toFixed(2)),
        signal: Math.max(0, Number((12 + g1 + g2 + noise).toFixed(1))),
      });
    }
    return pts;
  }, [hplcPeaks, isRunning]);

  // UV-Vis Spectrum
  const uvSpectrum = useMemo(() => {
    const pts: { nm: number; abs: number }[] = [];
    for (let nm = 200; nm <= 320; nm += 4) {
      const a =
        (uvConcPpm / 20) *
        (1.15 * Math.exp(-0.5 * Math.pow((nm - 243) / 14, 2)) +
          0.35 * Math.exp(-0.5 * Math.pow((nm - 210) / 10, 2)));
      pts.push({ nm, abs: Number(a.toFixed(3)) });
    }
    return pts;
  }, [uvConcPpm]);

  const currentUvAbs = useMemo(() => {
    const a =
      (uvConcPpm / 20) *
      (1.15 * Math.exp(-0.5 * Math.pow((uvWavelength - 243) / 14, 2)) +
        0.35 * Math.exp(-0.5 * Math.pow((uvWavelength - 210) / 10, 2)));
    return Number(a.toFixed(3));
  }, [uvConcPpm, uvWavelength]);

  // FTIR Spectrum
  const ftirSpectrum = useMemo(() => {
    const pts: { cm: number; trans: number }[] = [];
    const bands = [
      { pos: 3320, depth: 52, w: 95 },
      { pos: 3160, depth: 36, w: 70 },
      { pos: 1654, depth: 68, w: 32 },
      { pos: 1564, depth: 55, w: 35 },
      { pos: 1506, depth: 48, w: 28 },
      { pos: 1258, depth: 50, w: 36 },
      { pos: 836, depth: 44, w: 26 },
    ];
    for (let cm = 4000; cm >= 600; cm -= 25) {
      let drop = 0;
      for (const b of bands) {
        drop += b.depth * Math.exp(-0.5 * Math.pow((cm - b.pos) / b.w, 2));
      }
      pts.push({ cm, trans: Math.max(8, Number((94 - drop).toFixed(1))) });
    }
    return pts;
  }, []);

  // GC Chromatogram
  const gcCurve = useMemo(() => {
    const pts: { time: number; signal: number }[] = [];
    const factor = 110 / gcOvenTemp;
    const pEth = 2.1 * factor;
    const pEtoac = 3.8 * factor;
    const pTol = 5.9 * factor;
    for (let t = 0; t <= 8; t += 0.08) {
      const y =
        10 +
        520 * Math.exp(-0.5 * Math.pow((t - pEth) / 0.14, 2)) +
        430 * Math.exp(-0.5 * Math.pow((t - pEtoac) / 0.16, 2)) +
        610 * Math.exp(-0.5 * Math.pow((t - pTol) / 0.19, 2));
      pts.push({ time: Number(t.toFixed(2)), signal: Number(y.toFixed(1)) });
    }
    return pts;
  }, [gcOvenTemp]);

  const activePeak = hplcPeaks.find((p) => p.id === selectedPeakId) ?? hplcPeaks[0];

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "instrument",
      parameters:
        instrument === "hplc"
          ? {
              Instrumen: "KCKT (HPLC) C18",
              "Fase Gerak ACN (%)": acnPercent,
              "Laju Alir (mL/min)": flowRate,
              "Detektor (nm)": wavelength,
            }
          : instrument === "uvvis"
          ? {
              Instrumen: "Spektrofotometer UV-Vis",
              "Panjang Gelombang (nm)": uvWavelength,
              "Konsentrasi (ppm)": uvConcPpm,
            }
          : instrument === "ftir"
          ? { Instrumen: "FTIR ATR", "Pita Terpilih (cm-1)": ftirBand }
          : { Instrumen: "Kromatografi Gas (GC-FID)", "Suhu Oven (°C)": gcOvenTemp },
      materialsUsed:
        instrument === "hplc"
          ? ["Baku Parasetamol", "Baku Kafein", "Fase Gerak Asetonitril:Air"]
          : ["Sampel Uji Anfiskim"],
      calculationResults:
        instrument === "hplc"
          ? {
              "tR Parasetamol (min)": hplcPeaks[0].tr,
              "tR Kafein (min)": hplcPeaks[1].tr,
              "Resolusi (Rs)": hplcResolution,
            }
          : instrument === "uvvis"
          ? { Absorbansi: currentUvAbs }
          : { Status: "Spektrum/Kromatogram Dianalisis" },
      outcomeSummary: `Simulasi instrumen ${instrument.toUpperCase()} selesai dan hasil interpretasi tersimpan.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice variant="info" title="Laboratorium Instrumen Analisis Fisikokimia">
        Pilih instrumen di bawah ini untuk mengatur parameter operasi, memulai akuisisi, mengklik puncak spektrum/kromatogram, serta mengevaluasi kesesuaian sistem.
      </ScientificNotice>

      {/* Instrument Selector Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "hplc", label: "KCKT (HPLC) & Kromatogram" },
          { id: "uvvis", label: "Spektrofotometer UV-Vis" },
          { id: "ftir", label: "Spektrofotometer FTIR" },
          { id: "gc", label: "Kromatografi Gas (GC)" },
        ].map((tab) => (
          <Button
            key={tab.id}
            size="sm"
            variant={instrument === tab.id ? "primary" : "outline"}
            onClick={() => {
              setInstrument(tab.id as InstrumentTab);
              setSavedNotice(false);
            }}
          >
            <Activity className="h-3.5 w-3.5" />
            {tab.label}
          </Button>
        ))}
      </div>

      {instrument === "hplc" && (
        <div className="grid lg:grid-cols-12 gap-5">
          {/* Control Panel */}
          <Card className="lg:col-span-4 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-brand-primary">Panel Kontrol KCKT</h3>
              <div className="flex gap-1.5">
                <Button
                  size="sm"
                  variant={isRunning ? "danger" : "primary"}
                  onClick={() => setIsRunning((r) => !r)}
                >
                  {isRunning ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  {isRunning ? "Stop" : "Start"}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setAcnPercent(30);
                    setFlowRate(1.0);
                    setWavelength(254);
                    setIsRunning(true);
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <label className="block space-y-1">
                <div className="flex justify-between font-medium">
                  <span>Komposisi Asetonitril (%)</span>
                  <span className="font-mono text-brand-primary">{acnPercent}% : {100 - acnPercent}% Air</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={65}
                  step={5}
                  value={acnPercent}
                  onChange={(e) => setAcnPercent(Number(e.target.value))}
                  className="w-full accent-brand-primary"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between font-medium">
                  <span>Laju Alir Pompa (mL/menit)</span>
                  <span className="font-mono text-brand-primary">{flowRate.toFixed(1)} mL/min</span>
                </div>
                <input
                  type="range"
                  min={0.6}
                  max={1.8}
                  step={0.1}
                  value={flowRate}
                  onChange={(e) => setFlowRate(Number(e.target.value))}
                  className="w-full accent-brand-primary"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between font-medium">
                  <span>Panjang Gelombang Detektor UV</span>
                  <span className="font-mono text-brand-primary">{wavelength} nm</span>
                </div>
                <input
                  type="range"
                  min={220}
                  max={290}
                  step={1}
                  value={wavelength}
                  onChange={(e) => setWavelength(Number(e.target.value))}
                  className="w-full accent-brand-primary"
                />
              </label>
            </div>

            {/* Interactive Peak Selector */}
            <div className="border-t border-brand-border pt-3 space-y-2">
              <p className="text-xs font-semibold text-brand-primary">
                Klik Puncak Kromatogram untuk Inspeksi:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {hplcPeaks.map((pk) => (
                  <button
                    key={pk.id}
                    onClick={() => setSelectedPeakId(pk.id)}
                    className={`rounded-xl border p-2.5 text-left text-xs transition-all ${
                      selectedPeakId === pk.id
                        ? "border-brand-primary bg-brand-accent/60 font-semibold"
                        : "border-brand-border hover:bg-brand-bg"
                    }`}
                  >
                    <p className="text-brand-primary">{pk.name}</p>
                    <p className="text-[11px] text-brand-muted">tR = {pk.tr} mnt</p>
                  </button>
                ))}
              </div>
              <div className="rounded-xl bg-brand-bg p-3 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-brand-muted">Waktu Retensi (tR):</span>
                  <strong className="font-mono">{activePeak.tr} menit</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Lebar Puncak (W):</span>
                  <strong className="font-mono">{activePeak.width} menit</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Tinggi Puncak (mAU):</span>
                  <strong className="font-mono">{activePeak.height}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-muted">Luas Area (AUC):</span>
                  <strong className="font-mono">{activePeak.area.toLocaleString("id-ID")}</strong>
                </div>
                <p className="pt-1 text-[11px] text-brand-muted">{activePeak.note}</p>
              </div>
            </div>
          </Card>

          {/* Chromatogram Plot */}
          <Card className="lg:col-span-8 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-brand-primary">
                  Kromatogram KCKT — Pemisahan Parasetamol & Kafein
                </h3>
                <p className="text-xs text-brand-muted">
                  Sumbu X: Waktu Retensi (menit) • Sumbu Y: Respons Detektor UV (mAU)
                </p>
              </div>
              <Badge variant={hplcResolution >= 1.5 ? "success" : "warning"}>
                Resolusi Rs = {hplcResolution} {hplcResolution >= 1.5 ? "(Memenuhi Syarat ≥ 1,5)" : "(Kurang Terpisah)"}
              </Badge>
            </div>

            <div className="h-72 w-full">
              {isRunning ? (
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={hplcCurve}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                    <XAxis dataKey="time" tick={{ fontSize: 11, fill: "#5C6D67" }} />
                    <YAxis tick={{ fontSize: 11, fill: "#5C6D67" }} />
                    <Tooltip />
                    <ReferenceLine
                      x={activePeak.tr}
                      stroke="#D99B26"
                      strokeDasharray="4 4"
                      label={{ value: activePeak.name, fontSize: 11, fill: "#153D35" }}
                    />
                    <Area
                      type="monotone"
                      dataKey="signal"
                      name="Respons (mAU)"
                      stroke="#153D35"
                      strokeWidth={2}
                      fill="#DCEDE2"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full rounded-xl border border-dashed border-brand-border flex items-center justify-center text-xs text-brand-muted">
                  Akuisisi dihentikan. Klik tombol Start untuk menjalankan injeksi KCKT.
                </div>
              )}
            </div>

            {/* Component Diagram Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px]">
              {[
                "1. Reservoir Fase Gerak",
                "2. Pompa Tekanan Tinggi",
                "3. Injektor Sampel",
                "4. Kolom Analitik C18",
                "5. Detektor UV / PDA",
              ].map((comp) => (
                <div
                  key={comp}
                  className="rounded-lg border border-brand-border bg-brand-bg/60 px-2.5 py-2 text-center font-medium text-brand-primary"
                >
                  {comp}
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {instrument === "uvvis" && (
        <div className="grid lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-4 p-5 space-y-4">
            <h3 className="text-sm font-bold text-brand-primary">Panel Spektrofotometer UV-Vis</h3>
            <label className="block space-y-1 text-xs">
              <div className="flex justify-between font-medium">
                <span>Konsentrasi Larutan Parasetamol</span>
                <span className="font-mono text-brand-primary">{uvConcPpm} ppm</span>
              </div>
              <input
                type="range"
                min={2}
                max={24}
                step={2}
                value={uvConcPpm}
                onChange={(e) => setUvConcPpm(Number(e.target.value))}
                className="w-full accent-brand-primary"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <div className="flex justify-between font-medium">
                <span>Panjang Gelombang (λ)</span>
                <span className="font-mono text-brand-primary">{uvWavelength} nm</span>
              </div>
              <input
                type="range"
                min={200}
                max={320}
                step={1}
                value={uvWavelength}
                onChange={(e) => setUvWavelength(Number(e.target.value))}
                className="w-full accent-brand-primary"
              />
            </label>
            <div className="rounded-xl bg-brand-bg p-3.5 text-xs space-y-1.5">
              <p className="text-brand-muted">Hukum Lambert-Beer (A = ε·b·c):</p>
              <p className="text-lg font-bold font-mono text-brand-primary">
                Absorbansi = {currentUvAbs}
              </p>
              <p className="text-[11px] text-brand-muted">
                Panjang gelombang serapan maksimum (λ maks) Parasetamol ≈ 243 nm (rentang absorbansi ideal 0,2–0,8).
              </p>
            </div>
          </Card>
          <Card className="lg:col-span-8 p-5 space-y-3">
            <h3 className="text-sm font-bold text-brand-primary">Spektrum Serapan UV (200–320 nm)</h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={uvSpectrum}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                  <XAxis dataKey="nm" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 1.5]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <ReferenceLine x={243} stroke="#5C9476" strokeDasharray="4 4" label="λ maks 243 nm" />
                  <Line type="monotone" dataKey="abs" stroke="#153D35" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {instrument === "ftir" && (
        <div className="grid lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-4 p-5 space-y-3">
            <h3 className="text-sm font-bold text-brand-primary">Identifikasi Pita Gugus Fungsi FTIR</h3>
            <p className="text-xs text-brand-muted">Klik bilangan gelombang untuk menyorot gugus fungsi Parasetamol:</p>
            <div className="space-y-2">
              {[
                { cm: "3320", label: "3320 cm⁻¹ — Regangan O–H fenol & N–H amida" },
                { cm: "1654", label: "1654 cm⁻¹ — Regangan C=O (Amida I)" },
                { cm: "1564", label: "1564 cm⁻¹ — Lenturan N–H (Amida II)" },
                { cm: "1258", label: "1258 cm⁻¹ — Regangan C–O fenol / C–N" },
                { cm: "836", label: "836 cm⁻¹ — Substitusi para-benzena (out-of-plane)" },
              ].map((b) => (
                <button
                  key={b.cm}
                  onClick={() => setFtirBand(b.cm)}
                  className={`w-full rounded-xl border px-3 py-2 text-left text-xs ${
                    ftirBand === b.cm
                      ? "border-brand-primary bg-brand-accent/60 font-semibold text-brand-primary"
                      : "border-brand-border hover:bg-brand-bg"
                  }`}
                >
                  {b.label}
                </button>
              ))}
            </div>
          </Card>
          <Card className="lg:col-span-8 p-5 space-y-3">
            <h3 className="text-sm font-bold text-brand-primary">Spektrum Transmittansi FTIR (%T vs cm⁻¹)</h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={ftirSpectrum}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                  <XAxis dataKey="cm" reversed tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <ReferenceLine x={Number(ftirBand)} stroke="#D99B26" strokeDasharray="3 3" />
                  <Line type="monotone" dataKey="trans" name="% Transmitansi" stroke="#153D35" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {instrument === "gc" && (
        <div className="grid lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-4 p-5 space-y-4">
            <h3 className="text-sm font-bold text-brand-primary">Panel Kromatografi Gas (GC-FID)</h3>
            <label className="block space-y-1 text-xs">
              <div className="flex justify-between font-medium">
                <span>Suhu Oven Kolom Isotermal</span>
                <span className="font-mono text-brand-primary">{gcOvenTemp} °C</span>
              </div>
              <input
                type="range"
                min={70}
                max={160}
                step={5}
                value={gcOvenTemp}
                onChange={(e) => setGcOvenTemp(Number(e.target.value))}
                className="w-full accent-brand-primary"
              />
            </label>
            <p className="text-xs text-brand-muted leading-relaxed">
              Peningkatan suhu oven mempercepat penguapan analit volatil (Etanol, Etil Asetat, Toluena) sehingga waktu retensi menurun, namun berisiko menurunkan resolusi jika terlalu tinggi.
            </p>
          </Card>
          <Card className="lg:col-span-8 p-5 space-y-3">
            <h3 className="text-sm font-bold text-brand-primary">Kromatogram GC — Pelarut Residu Volatil</h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={gcCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                  <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="signal" stroke="#153D35" fill="#DCEDE2" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      <div className="flex justify-end">
        <Button onClick={handleSave}>
          {savedNotice ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Sesi Instrumen Tersimpan ke Canvas
            </>
          ) : (
            <>
              <BookmarkCheck className="h-4 w-4" />
              Simpan Sesi Instrumen ke Canvas
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
