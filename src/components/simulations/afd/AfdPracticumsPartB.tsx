"use client";

import React, { useMemo, useState } from "react";
import { Flame, Play } from "lucide-react";
import { Badge, Button, Input, Select } from "@/components/ui/Primitives";
import type { AfdTelemetry } from "./AfdPracticumsPartA";

/* ============================================================================
 * PRAKTIKUM 4: DESTILASI SEDERHANA + PIKNOMETER + UJI IODOFORM (B_DES_8.pdf)
 * ==========================================================================*/
export function DesSimulator({ onUpdate }: { onUpdate: (t: AfdTelemetry) => void }) {
  const [heaterTempC, setHeaterTempC] = useState<number>(78);
  const [condenserWater, setCondenserWater] = useState<boolean>(true);
  const [distilledCollected, setDistilledCollected] = useState<boolean>(false);
  const [pycnometerMeasured, setPycnometerMeasured] = useState<boolean>(false);
  const [iodoformTested, setIodoformTested] = useState<boolean>(false);

  // Authentic values from B_DES_8.pdf report: empty pycnometer 7.2276 g, + distillate 9.1042 g -> 1.8766 g / 2 mL = 0.9383 g/mL (~40% ethanol)
  const emptyPycG = 7.2276;
  const fullPycG = heaterTempC >= 76 && heaterTempC <= 82 ? 9.1042 : 9.188;
  const distillateMassG = Number((fullPycG - emptyPycG).toFixed(4));
  const specificGravity = Number((distillateMassG / 2.0).toFixed(4));
  const ethanolPct = specificGravity <= 0.94 ? "~40,2% v/v" : "~34,5% v/v";

  return (
    <div className="space-y-4 text-xs">
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-brand-border p-3 space-y-1.5">
          <div className="flex justify-between font-medium">
            <span>Suhu Pemanas / Adaptor 3-Way:</span>
            <strong className="text-brand-primary">{heaterTempC}°C (Titik Didih Etanol 78°C)</strong>
          </div>
          <input
            type="range"
            min={50}
            max={105}
            value={heaterTempC}
            onChange={(e) => setHeaterTempC(Number(e.target.value))}
            className="w-full accent-[#153D35]"
          />
        </div>

        <div className="rounded-xl border border-brand-border p-3 flex items-center justify-between">
          <span>Air Pendingin Kondensor Liebig:</span>
          <Button
            size="sm"
            variant={condenserWater ? "secondary" : "danger"}
            onClick={() => setCondenserWater((v) => !v)}
          >
            {condenserWater ? "Mengalir Kontinu ✓" : "MATI (Uap Lolos!)"}
          </Button>
        </div>
      </div>

      {/* SVG Simple Distillation Apparatus + Iodoform Tube */}
      <div className="grid sm:grid-cols-12 gap-4 items-center rounded-xl border border-brand-border bg-[#F8FAF7] p-4">
        <div className="sm:col-span-6 flex justify-center">
          <svg viewBox="0 0 260 150" className="w-full max-w-[260px] h-36 rounded-lg bg-white border border-brand-border">
            {/* Heating mantle + Round bottom flask */}
            <circle cx="52" cy="96" r="24" fill="#FEF3C7" stroke="#153D35" strokeWidth="2" />
            <path d="M32 122 L72 122" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
            {/* Vertical neck + Thermometer */}
            <rect x="46" y="34" width="12" height="40" fill="#FFFFFF" stroke="#153D35" strokeWidth="1.8" />
            <line x1="52" y1="14" x2="52" y2="52" stroke="#DC2626" strokeWidth="2" />
            <text x="64" y="28" fontSize="8" fontWeight="bold" fill="#153D35">
              {heaterTempC}°C
            </text>
            {/* Tilted Liebig Condenser */}
            <line x1="58" y1="42" x2="155" y2="82" stroke="#153D35" strokeWidth="10" strokeLinecap="round" opacity="0.25" />
            <line x1="58" y1="42" x2="155" y2="82" stroke="#153D35" strokeWidth="2" />
            {condenserWater && (
              <line x1="62" y1="44" x2="150" y2="80" stroke="#38BDF8" strokeWidth="4" opacity="0.45" />
            )}
            {/* Receiving Erlenmeyer */}
            <polygon points="150,86 168,86 180,126 138,126" fill="#FFFFFF" stroke="#153D35" strokeWidth="1.8" />
            {distilledCollected && (
              <polygon points="144,106 174,106 178,124 140,124" fill="#BAE6FD" opacity="0.8" />
            )}
            {/* Iodoform test tube right */}
            <path d="M210 56 L236 56 L236 112 A13,13 0 0,1 210,112 Z" fill="#FFFFFF" stroke="#153D35" strokeWidth="1.8" />
            <path
              d="M212 80 L234 80 L234 112 A11,11 0 0,1 212,112 Z"
              fill={iodoformTested ? "#FEF08A" : "#F1F5F9"}
            />
            {iodoformTested && (
              <circle cx="223" cy="116" r="5" fill="#EAB308" />
            )}
            <text x="223" y="138" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#153D35">
              Iodoform
            </text>
          </svg>
        </div>

        <div className="sm:col-span-6 space-y-2.5">
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              disabled={!condenserWater || heaterTempC < 74}
              variant={distilledCollected ? "secondary" : "primary"}
              onClick={() => setDistilledCollected(true)}
            >
              1. Tampung Destilat Etanol
            </Button>
            <Button
              size="sm"
              disabled={!distilledCollected}
              variant={pycnometerMeasured ? "secondary" : "primary"}
              onClick={() => setPycnometerMeasured(true)}
            >
              2. Ukur Piknometer
            </Button>
            <Button
              size="sm"
              disabled={!distilledCollected}
              variant={iodoformTested ? "secondary" : "primary"}
              onClick={() => {
                setIodoformTested(true);
                onUpdate({
                  summaryLabel: "Destilasi & Kadar Etanol (DES)",
                  summaryValue: `BJ = ${specificGravity} g/mL (${ethanolPct}) • Iodoform Positif`,
                  details: {
                    "Suhu Destilasi (°C)": heaterTempC,
                    "Berat Destilat (2 mL)": `${distillateMassG} g`,
                    "Berat Jenis (g/mL)": specificGravity,
                    "Kadar Etanol Tabel": ethanolPct,
                    "Uji Iodoform": "Bau iodoform & endapan kuning positif",
                  },
                });
              }}
            >
              3. Uji Iodoform + KMnO₄
            </Button>
          </div>

          {pycnometerMeasured && (
            <div className="rounded-lg bg-white border border-brand-border p-2.5 space-y-0.5">
              <p>Berat Pikno Kosong: {emptyPycG} g → + Destilat: {fullPycG} g</p>
              <p className="font-bold text-brand-primary">
                BJ Rata-rata = {specificGravity} g/mL → Kadar Etanol {ethanolPct}
              </p>
            </div>
          )}
          {iodoformTested && (
            <Badge variant="success">
              Positif Etanol: Endapan Kuning Iodoform &amp; Reduksi Ungu KMnO₄ ✓
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PRAKTIKUM 5: TETAPAN FISIKA (5 Uji Baku Mutu Farmakope — B_TFK_8.pdf)
 * ==========================================================================*/
type TfkTool = "lod" | "rotasi" | "indeks" | "lebur" | "bj";

export function TfkSimulator({ onUpdate }: { onUpdate: (t: AfdTelemetry) => void }) {
  const [tool, setTool] = useState<TfkTool>("rotasi");

  // 1. Susut Pengeringan (LOD)
  const [beforeDryG, setBeforeDryG] = useState(1.52);
  const [afterDryG, setAfterDryG] = useState(1.46);
  const lodPct = Number((((beforeDryG - afterDryG) / Math.max(0.1, beforeDryG)) * 100).toFixed(2));

  // 2. Rotasi Optik
  const [alphaDeg, setAlphaDeg] = useState(17.75);
  const [tubeLenDm, setTubeLenDm] = useState(1.0);
  const [concG100Ml, setConcG100Ml] = useState(10.0);
  const specificRotation = Number(((100 * alphaDeg) / (tubeLenDm * concG100Ml)).toFixed(2));

  // 3. Indeks Bias (Refraktometer Abbe 25C)
  const [abbeSample, setAbbeSample] = useState<"aquadest" | "etanol" | "gliserin">("etanol");
  const abbeMap = {
    aquadest: { label: "Aquadest (25°C)", nD: "1,3325" },
    etanol: { label: "Etanol 96% (25°C)", nD: "1,3614" },
    gliserin: { label: "Gliserin (25°C)", nD: "1,4730" },
  };

  // 4. Suhu Lebur
  const [meltTempC, setMeltTempC] = useState(121);
  const meltStatus =
    meltTempC < 121
      ? "Padat Kristalin (Belum Melebur)"
      : meltTempC <= 123
      ? "Jarak Lebur 121–123°C (Asam Benzoat Murni ✓)"
      : "Melebur Sempurna Cair";

  // 5. Bobot Jenis (B_TFK_8.pdf value: 7.4163 / 9.4425 = 0.7854 g/mL)
  const [sampleFluidG, setSampleFluidG] = useState(7.4163);
  const waterFluidG = 9.4425;
  const tfkDensity = Number((sampleFluidG / waterFluidG).toFixed(4));

  const saveToolMetric = (label: string, val: string) => {
    onUpdate({
      summaryLabel: `Tetapan Fisika: ${label}`,
      summaryValue: val,
      details: { Parameter: label, Hasil: val },
    });
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-1.5">
        {[
          { id: "lod", label: "5.1 Susut Pengeringan" },
          { id: "rotasi", label: "5.2 Rotasi Optik (589 nm)" },
          { id: "indeks", label: "5.3 Indeks Bias (Abbe)" },
          { id: "lebur", label: "5.4 Suhu Lebur Kapiler" },
          { id: "bj", label: "5.5 Bobot Jenis Piknometer" },
        ].map((t) => (
          <Button
            key={t.id}
            size="sm"
            variant={tool === t.id ? "primary" : "outline"}
            onClick={() => setTool(t.id as TfkTool)}
          >
            {t.label}
          </Button>
        ))}
      </div>

      <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4">
        {tool === "lod" && (
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <div className="space-y-2">
              <Input
                label="Bobot Sampel Sebelum Pengeringan 105°C (g)"
                type="number"
                step="0.01"
                value={beforeDryG}
                onChange={(e) => setBeforeDryG(Math.max(0.1, Number(e.target.value) || 1))}
              />
              <Input
                label="Bobot Sampel Tetap Pasca Desikator (g)"
                type="number"
                step="0.01"
                value={afterDryG}
                onChange={(e) => setAfterDryG(Math.max(0.1, Number(e.target.value) || 1))}
              />
            </div>
            <div className="rounded-xl bg-white border border-brand-border p-3 space-y-2">
              <p className="font-bold text-brand-primary">Susut Pengeringan (105°C → Desikator):</p>
              <p className="text-lg font-bold font-mono text-brand-primary">{lodPct}% b/b</p>
              <Button size="sm" onClick={() => saveToolMetric("Susut Pengeringan", `${lodPct}% b/b`)}>
                Catat Nilai LOD
              </Button>
            </div>
          </div>
        )}

        {tool === "rotasi" && (
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <svg viewBox="0 0 180 120" className="w-44 h-28 rounded-lg bg-white border border-brand-border">
                {/* Polarizer -> Sample Tube -> Analyzer Dial */}
                <rect x="18" y="42" width="14" height="36" fill="#334155" />
                <rect x="44" y="48" width="76" height="24" rx="4" fill="#BAE6FD" stroke="#153D35" strokeWidth="1.8" />
                <circle cx="148" cy="60" r="22" fill="#0F172A" stroke="#153D35" strokeWidth="2" />
                <line
                  x1="148"
                  y1="60"
                  x2={148 + Math.cos((alphaDeg * Math.PI) / 180) * 16}
                  y2={60 - Math.sin((alphaDeg * Math.PI) / 180) * 16}
                  stroke="#FACC15"
                  strokeWidth="2.5"
                />
                <text x="82" y="102" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                  Lampu Na 589 nm • [α] = +{specificRotation}°
                </text>
              </svg>
            </div>
            <div className="sm:col-span-7 space-y-2">
              <div className="grid grid-cols-3 gap-2">
                <Input label="α (°)" type="number" step="0.25" value={alphaDeg} onChange={(e) => setAlphaDeg(Number(e.target.value) || 0)} />
                <Input label="l (dm)" type="number" step="0.5" value={tubeLenDm} onChange={(e) => setTubeLenDm(Math.max(0.5, Number(e.target.value) || 1))} />
                <Input label="c (g/100mL)" type="number" value={concG100Ml} onChange={(e) => setConcG100Ml(Math.max(1, Number(e.target.value) || 10))} />
              </div>
              <p className="font-mono font-bold text-brand-primary">
                [α]²⁵_589nm = (100 × {alphaDeg}) / ({tubeLenDm} × {concG100Ml}) = +{specificRotation}°
              </p>
              <Button size="sm" onClick={() => saveToolMetric("Rotasi Jenis", `+${specificRotation}°`)}>
                Catat Rotasi Jenis
              </Button>
            </div>
          </div>
        )}

        {tool === "indeks" && (
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <svg viewBox="0 0 120 120" className="w-28 h-28 rounded-full bg-white border-4 border-brand-primary">
                {/* Split bright/dark refractometer eyepiece view */}
                <path d="M10 60 A50,50 0 0,1 110,60 Z" fill="#FDE68A" />
                <path d="M10 60 A50,50 0 0,0 110,60 Z" fill="#334155" />
                <line x1="25" y1="25" x2="95" y2="95" stroke="#DC2626" strokeWidth="1.5" />
                <line x1="95" y1="25" x2="25" y2="95" stroke="#DC2626" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="sm:col-span-7 space-y-2">
              <Select
                label="Sampel di Prisma Refraktometer Abbe"
                value={abbeSample}
                onChange={(e) => setAbbeSample(e.target.value as typeof abbeSample)}
              >
                <option value="etanol">Etanol 96%</option>
                <option value="aquadest">Aquadest</option>
                <option value="gliserin">Gliserin</option>
              </Select>
              <p className="text-base font-bold font-mono text-brand-primary">
                Indeks Bias (nD²⁵): {abbeMap[abbeSample].nD}
              </p>
              <Button
                size="sm"
                onClick={() => saveToolMetric(`Indeks Bias (${abbeMap[abbeSample].label})`, abbeMap[abbeSample].nD)}
              >
                Catat Indeks Bias
              </Button>
            </div>
          </div>
        )}

        {tool === "lebur" && (
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <svg viewBox="0 0 120 120" className="w-28 h-28 rounded-lg bg-white border border-brand-border">
                <rect x="48" y="14" width="18" height="90" rx="8" fill="#F8FAFC" stroke="#153D35" strokeWidth="2" />
                <rect
                  x="51"
                  y="72"
                  width="12"
                  height="28"
                  fill={meltTempC < 121 ? "#E2E8F0" : "#BAE6FD"}
                />
                <text x="60" y="114" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#153D35">
                  Kapiler {meltTempC}°C
                </text>
              </svg>
            </div>
            <div className="sm:col-span-7 space-y-2">
              <div className="flex justify-between font-medium">
                <span>Naikkan Suhu Blok Melting Point:</span>
                <strong>{meltTempC}°C</strong>
              </div>
              <input
                type="range"
                min={110}
                max={130}
                value={meltTempC}
                onChange={(e) => setMeltTempC(Number(e.target.value))}
                className="w-full accent-[#153D35]"
              />
              <Badge variant={meltTempC >= 121 && meltTempC <= 123 ? "success" : "warning"}>
                {meltStatus}
              </Badge>
              <div>
                <Button size="sm" onClick={() => saveToolMetric("Suhu Lebur Kapiler", `${meltTempC}°C`)}>
                  Catat Jarak Lebur
                </Button>
              </div>
            </div>
          </div>
        )}

        {tool === "bj" && (
          <div className="grid sm:grid-cols-2 gap-4 items-center">
            <Input
              label="Bobot Cairan Sampel dalam Pikno 25°C (g)"
              type="number"
              step="0.01"
              value={sampleFluidG}
              onChange={(e) => setSampleFluidG(Math.max(1, Number(e.target.value) || 7.4))}
            />
            <div className="rounded-xl bg-white border border-brand-border p-3 space-y-1.5">
              <p>Bobot Air pada Pikno yang Sama = {waterFluidG} g</p>
              <p className="text-base font-bold font-mono text-brand-primary">
                Bobot Jenis = {tfkDensity} g/mL
              </p>
              <Button size="sm" onClick={() => saveToolMetric("Bobot Jenis 25°C", `${tfkDensity} g/mL`)}>
                Catat Bobot Jenis
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * PRAKTIKUM 6: KROMATOGRAFI (Kolom Zat Warna & KLT Sulfonamida — B_KRO_8.pdf)
 * ==========================================================================*/
const COLUMN_FRACTIONS = [
  { frac: 1, label: "F1", color: "#FB923C", desc: "Orange" },
  { frac: 2, label: "F2", color: "#EA580C", desc: "Orange kemerahan" },
  { frac: 3, label: "F3", color: "#DC2626", desc: "Merah" },
  { frac: 4, label: "F4", color: "#B91C1C", desc: "Merah pekat" },
  { frac: 5, label: "F5", color: "#EC4899", desc: "Merah muda" },
  { frac: 6, label: "F6", color: "#F9A8D4", desc: "Pink muda" },
  { frac: 7, label: "F7", color: "#F1F5F9", desc: "Bening" },
];

export function KroSimulator({ onUpdate }: { onUpdate: (t: AfdTelemetry) => void }) {
  const [elutedCount, setElutedCount] = useState<number>(0);
  const [spotA, setSpotA] = useState<number>(2.5); // Sulfasetamid Na
  const [spotB, setSpotB] = useState<number>(3.5); // Sulfadimidin
  const eluentCm = 6.0;
  const rfA = Number((spotA / eluentCm).toFixed(2));
  const rfB = Number((spotB / eluentCm).toFixed(2));

  return (
    <div className="grid lg:grid-cols-2 gap-4 text-xs">
      {/* A. Kromatografi Kolom Zat Warna */}
      <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3">
        <p className="font-bold text-brand-primary">
          A. Kromatografi Kolom (Metil Jingga &amp; Fenolftalein)
        </p>
        <div className="flex items-center gap-4">
          <div className="relative w-12 h-40 rounded-b-xl border-2 border-brand-primary bg-white overflow-hidden shrink-0">
            <div className="h-5 bg-sky-100 border-b border-brand-border text-[8px] flex items-center justify-center font-bold">
              Eluen
            </div>
            <div
              className="absolute inset-x-1 h-4 rounded bg-pink-600 transition-all"
              style={{ top: `${Math.min(82, 22 + elutedCount * 9)}%` }}
            />
            <div
              className="absolute inset-x-1 h-4 rounded bg-orange-500 transition-all"
              style={{ top: `${Math.min(90, 32 + elutedCount * 11)}%` }}
            />
          </div>

          <div className="space-y-2.5 flex-1">
            <Button
              size="sm"
              onClick={() => {
                const next = elutedCount >= 7 ? 0 : elutedCount + 1;
                setElutedCount(next);
                onUpdate({
                  summaryLabel: "Kromatografi Kolom & KLT (KRO)",
                  summaryValue: `Fraksi ke-${next}/7 | KLT Rf Sulfasetamid=${rfA}, Sulfadimidin=${rfB}`,
                  details: {
                    "Fraksi Kolom Ditampung": `${next}/7 tabung`,
                    "Rf Sulfasetamid Na": rfA,
                    "Rf Sulfadimidin": rfB,
                  },
                });
              }}
            >
              <Play className="h-3.5 w-3.5" />
              {elutedCount >= 7 ? "Reset Kolom" : `Tampung Fraksi Berikutnya (${elutedCount}/7)`}
            </Button>

            {/* Test tube rack of 7 eluted fractions */}
            <div className="flex gap-1.5 pt-1">
              {COLUMN_FRACTIONS.map((f, idx) => {
                const filled = idx < elutedCount;
                return (
                  <div key={f.frac} className="flex flex-col items-center gap-1">
                    <div className="w-5 h-12 rounded-b-full border border-brand-primary bg-white overflow-hidden flex items-end">
                      {filled && (
                        <div className="w-full h-8" style={{ backgroundColor: f.color }} />
                      )}
                    </div>
                    <span className="text-[9px] font-mono">{f.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* B. Plat KLT UV 254 nm Sulfonamida */}
      <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3">
        <p className="font-bold text-brand-primary">
          B. KLT UV 254 nm (Sulfasetamid Na &amp; Sulfadimidin)
        </p>
        <div className="flex items-center gap-4">
          <div className="w-32 h-44 rounded-lg border-2 border-brand-border bg-[#84D99E] relative flex flex-col justify-between p-2 shrink-0">
            <div className="border-b border-dashed border-white text-[8px] text-white">
              Batas Eluen (6 cm)
            </div>
            {/* Spot A Sulfasetamid */}
            <div
              className="absolute left-7 h-3.5 w-3.5 rounded-full bg-slate-900"
              style={{ bottom: `${16 + rfA * 112}px` }}
            />
            {/* Spot B Sulfadimidin */}
            <div
              className="absolute right-7 h-3.5 w-3.5 rounded-full bg-slate-900"
              style={{ bottom: `${16 + rfB * 112}px` }}
            />
            <div className="border-t border-white text-[8px] text-white flex justify-around pt-0.5 font-semibold">
              <span>Sulfas.</span>
              <span>Sulfad.</span>
            </div>
          </div>

          <div className="space-y-2 flex-1">
            <Input
              label="Jarak Sulfasetamid Na (cm)"
              type="number"
              step="0.1"
              min={0.5}
              max={6}
              value={spotA}
              onChange={(e) => setSpotA(Math.min(6, Math.max(0.5, Number(e.target.value) || 2.5)))}
            />
            <Input
              label="Jarak Sulfadimidin (cm)"
              type="number"
              step="0.1"
              min={0.5}
              max={6}
              value={spotB}
              onChange={(e) => setSpotB(Math.min(6, Math.max(0.5, Number(e.target.value) || 3.5)))}
            />
            <div className="rounded-lg bg-white border border-brand-border p-2 font-mono text-[11px]">
              <p>Rf Sulfasetamid Na = <strong>{rfA}</strong> (Std ~0,42)</p>
              <p>Rf Sulfadimidin = <strong>{rfB}</strong> (Std ~0,58)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
