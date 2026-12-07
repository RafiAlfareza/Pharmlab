"use client";

import React, { useMemo, useState } from "react";
import { Droplets, Gauge, Scale, Sparkles } from "lucide-react";
import { Badge, Button } from "@/components/ui/Primitives";

export const SEMISOLID_STEPS = [
  {
    id: 0,
    title: "1. Penimbangan & Praformulasi Pelarut",
    instrument: "Timbangan Gram/Miligram, Beaker Fase Air & Pelarut Propilen Glikol",
    summary:
      "Menimbang Carbopol 940/emulgator, zat aktif, pengawet metilparaben, humektan propilen glikol, dan akuades sesuai kebutuhan batch.",
  },
  {
    id: 1,
    title: "2. Dispersi Basis Gel / Pemanasan Fase",
    instrument: "Magnetic Stirrer / Overhead Stirrer & Waterbath (65–70°C)",
    summary:
      "Mendispersikan Carbopol 940 perlahan di atas akuades (tanpa aerasi berlebih) atau memanaskan fase minyak–air untuk basis krim/emulsi.",
  },
  {
    id: 2,
    title: "3. Netralisasi TEA (Gel) / Homogenisasi",
    instrument: "pH Meter Digital, Pipet Tetes TEA & Homogenizer",
    summary:
      "Menambahkan Trietanolamin (TEA) tetes demi tetes hingga pH 6,0–6,8 agar rantai polimer mengembang sempurna membentuk matriks gel jernih.",
  },
  {
    id: 3,
    title: "4. Inkorporasi Zat Aktif & Pengisian Tube",
    instrument: "Mortir/Beaker Pencampuran & Alat Pengisi Tube/Botol",
    summary:
      "Melarutkan zat aktif + pengawet ke dalam Propilen Glikol, mencampurkannya merata ke basis, lalu mengisi kemasan bebas rongga udara.",
  },
  {
    id: 4,
    title: "5. Evaluasi Mutu Fisik Semisolid & Cair",
    instrument: "Ekstensometer Daya Sebar (50–150 g), Viskometer Brookfield & Kaca Objek",
    summary:
      "Menguji pH akhir, homogenitas lapisan tipis kaca objek, serta diameter daya sebar (target 5–7 cm).",
  },
];

export function SemisolidStepSimulator({
  activeStepIdx,
  totalPerUnitG,
  batchSize,
  onMarkStepDone,
}: {
  activeStepIdx: number;
  totalPerUnitG: number;
  batchSize: number;
  onMarkStepDone: (stepIdx: number) => void;
}) {
  // Step 1
  const [weighedPhases, setWeighedPhases] = useState(false);
  const [dissolvedApi, setDissolvedApi] = useState(false);

  // Step 2
  const [stirrerRpm, setStirrerRpm] = useState(350);
  const [hydratedComplete, setHydratedComplete] = useState(false);

  // Step 3
  const [teaDrops, setTeaDrops] = useState(14); // 10-18 drops hits pH 6.0-6.8
  const [phTested, setPhTested] = useState(false);

  // Step 4
  const [mixedIntoBase, setMixedIntoBase] = useState(false);
  const [filledTube, setFilledTube] = useState(false);

  // Step 5
  const [spreadLoadG, setSpreadLoadG] = useState<50 | 100 | 150>(100);
  const [homogeneityChecked, setHomogeneityChecked] = useState(false);

  const gelPh = useMemo(() => Number((3.6 + teaDrops * 0.21).toFixed(1)), [teaDrops]);
  const gelClarity =
    gelPh < 5.2
      ? "Cair Asam & Keruh (Belum Menggel)"
      : gelPh <= 7.2
      ? "Gel Jernih Transparan Optimal"
      : "Gel Kental Berlebihan / Terlalu Basa (Iritasi Kulit)";
  const gelViscosityCp =
    gelPh < 5.2 ? 320 : gelPh <= 7.2 ? 18500 : 12400;

  const airBubblesRisk = stirrerRpm > 700;
  const spreadDiameterCm = useMemo(() => {
    const base = gelPh < 5.2 ? 8.6 : 4.5 + (spreadLoadG / 50) * 0.72;
    return Number(base.toFixed(1));
  }, [gelPh, spreadLoadG]);

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-brand-border bg-white p-3.5 text-xs space-y-1">
        <p className="font-bold text-brand-primary">{SEMISOLID_STEPS[activeStepIdx].title}</p>
        <p className="text-brand-muted">
          <strong>Alat:</strong> {SEMISOLID_STEPS[activeStepIdx].instrument}
        </p>
        <p className="text-brand-text">{SEMISOLID_STEPS[activeStepIdx].summary}</p>
      </div>

      {/* STEP 1 */}
      {activeStepIdx === 0 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="rounded-lg bg-white border border-brand-border p-3 flex flex-wrap justify-between gap-2">
            <span>
              Kebutuhan 1 Batch ({batchSize} kemasan):{" "}
              <strong className="text-brand-primary">
                {(totalPerUnitG * batchSize).toFixed(1)} g
              </strong>
            </span>
            <Badge variant={weighedPhases && dissolvedApi ? "success" : "warning"}>
              {weighedPhases && dissolvedApi
                ? "Semua Fase Ditimbang & Terlarut Jernih ✓"
                : "Siapkan Fase Basis & Larutkan Fase Aktif"}
            </Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={weighedPhases ? "secondary" : "primary"}
              onClick={() => setWeighedPhases(true)}
            >
              1. Timbang Polimer/Basis &amp; Akuades
            </Button>
            <Button
              size="sm"
              variant={dissolvedApi ? "secondary" : "primary"}
              disabled={!weighedPhases}
              onClick={() => {
                setDissolvedApi(true);
                onMarkStepDone(0);
              }}
            >
              2. Larutkan Zat Aktif + Metilparaben di Propilen Glikol
            </Button>
          </div>
        </div>
      )}

      {/* STEP 2 */}
      {activeStepIdx === 1 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="space-y-1.5">
            <div className="flex justify-between font-medium">
              <span>Kecepatan Overhead/Magnetic Stirrer saat Dispersi:</span>
              <strong className="text-brand-primary">{stirrerRpm} rpm</strong>
            </div>
            <input
              type="range"
              min={150}
              max={1200}
              step={50}
              value={stirrerRpm}
              onChange={(e) => setStirrerRpm(Number(e.target.value))}
              className="w-full accent-[#153D35]"
            />
            <div className="flex justify-between text-[10px] text-brand-muted">
              <span>150 rpm (Menggumpal/fisheye)</span>
              <span>300–500 rpm (Optimal minim gelembung)</span>
              <span>1200 rpm (Terjebak busa udara)</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              size="sm"
              variant={hydratedComplete ? "secondary" : "primary"}
              onClick={() => {
                setHydratedComplete(true);
                onMarkStepDone(1);
              }}
            >
              {hydratedComplete
                ? "✓ Basis Terdispersi & Mengembang 30 Menit"
                : "Jalankan Pengadukan & Diamkan Hingga Mengembang"}
            </Button>
            <Badge variant={airBubblesRisk ? "warning" : stirrerRpm < 250 ? "warning" : "success"}>
              {airBubblesRisk
                ? "Peringatan: RPM > 700 menjebak gelembung udara dalam gel!"
                : stirrerRpm < 250
                ? "Terlalu pelan — risiko aglomerat (fisheye)"
                : "Dispersi Halus Bebas Gumpalan ✓"}
            </Badge>
          </div>
        </div>
      )}

      {/* STEP 3: TEA Neutralization & pH Meter */}
      {activeStepIdx === 2 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <svg viewBox="0 0 150 130" className="w-36 h-32">
                {/* Beaker */}
                <rect x="35" y="25" width="80" height="86" rx="8" fill="#FFFFFF" stroke="#153D35" strokeWidth="2.2" />
                <rect
                  x="38"
                  y="48"
                  width="74"
                  height="60"
                  rx="5"
                  fill={gelPh < 5.2 ? "#E2E8F0" : gelPh <= 7.2 ? "#A7F3D0" : "#FDE68A"}
                  opacity={gelPh <= 7.2 ? "0.7" : "0.85"}
                />
                {/* pH probe */}
                <line x1="95" y1="8" x2="95" y2="85" stroke="#0F172A" strokeWidth="4" />
                <circle cx="95" cy="86" r="4" fill="#0284C7" />
                <text x="75" y="124" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#153D35">
                  pH Meter: {gelPh}
                </text>
              </svg>
            </div>
            <div className="sm:col-span-7 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>Tambahan Trietanolamin (TEA):</span>
                  <strong className="text-brand-primary">{teaDrops} tetes</strong>
                </div>
                <input
                  type="range"
                  min={2}
                  max={24}
                  step={1}
                  value={teaDrops}
                  onChange={(e) => {
                    setTeaDrops(Number(e.target.value));
                    setPhTested(false);
                  }}
                  className="w-full accent-[#153D35]"
                />
              </div>
              <Button
                size="sm"
                onClick={() => {
                  setPhTested(true);
                  onMarkStepDone(2);
                }}
              >
                {phTested ? `Terbaca pH ${gelPh} (${gelViscosityCp} cP)` : "Ukur pH & Viskositas Basis"}
              </Button>
              <Badge variant={gelPh >= 6.0 && gelPh <= 6.8 ? "success" : "warning"}>
                {gelClarity}
              </Badge>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: Incorporate & Fill Tube */}
      {activeStepIdx === 3 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <p className="text-brand-text">
            Gabungkan larutan zat aktif + pengawet (dalam Propilen Glikol) ke basis gel pH <strong>{gelPh}</strong> secara bertahap lalu isikan ke <strong>{batchSize} tube/botol</strong>.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={mixedIntoBase ? "secondary" : "primary"}
              onClick={() => setMixedIntoBase(true)}
            >
              1. Campur Fase Aktif Perlahan Hingga Homogen
            </Button>
            <Button
              size="sm"
              variant={filledTube ? "secondary" : "primary"}
              disabled={!mixedIntoBase}
              onClick={() => {
                setFilledTube(true);
                onMarkStepDone(3);
              }}
            >
              2. Isi ke {batchSize} Kemasan Tube &amp; Lipat Segel Ekor
            </Button>
          </div>
          {filledTube && (
            <Badge variant="success">
              {batchSize} unit sediaan siap uji evaluasi mutu (Step 5) ✓
            </Badge>
          )}
        </div>
      )}

      {/* STEP 5: QC Spreadability & Homogeneity */}
      {activeStepIdx === 4 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex flex-col items-center gap-1.5">
              <div className="w-32 h-32 rounded-xl border-2 border-brand-border bg-white flex items-center justify-center relative">
                <div
                  className="rounded-full bg-emerald-400/50 border-2 border-[#153D35] transition-all duration-300 flex items-center justify-center text-[10px] font-bold text-[#153D35]"
                  style={{
                    width: `${Math.min(110, spreadDiameterCm * 13)}px`,
                    height: `${Math.min(110, spreadDiameterCm * 13)}px`,
                  }}
                >
                  {spreadDiameterCm} cm
                </div>
              </div>
              <p className="text-[10px] text-brand-muted">Kaca Ekstensometer (Target 5–7 cm)</p>
            </div>
            <div className="sm:col-span-7 space-y-2.5">
              <p className="font-semibold text-brand-primary">Uji Daya Sebar dengan Beban:</p>
              <div className="flex gap-2">
                {([50, 100, 150] as const).map((w) => (
                  <Button
                    key={w}
                    size="sm"
                    variant={spreadLoadG === w ? "primary" : "outline"}
                    onClick={() => {
                      setSpreadLoadG(w);
                      onMarkStepDone(4);
                    }}
                  >
                    Beban {w} g
                  </Button>
                ))}
              </div>
              <Badge variant={spreadDiameterCm >= 5.0 && spreadDiameterCm <= 7.0 ? "success" : "warning"}>
                Diameter Sebar: {spreadDiameterCm} cm ({spreadDiameterCm >= 5 && spreadDiameterCm <= 7 ? "Memenuhi Syarat 5–7 cm" : "Sesuaikan viskositas/TEA"})
              </Badge>
              <div>
                <Button
                  size="sm"
                  variant={homogeneityChecked ? "secondary" : "outline"}
                  onClick={() => {
                    setHomogeneityChecked(true);
                    onMarkStepDone(4);
                  }}
                >
                  {homogeneityChecked ? "Kaca Objek: Homogen Bebas Butir Kasar ✓" : "Cek Homogenitas Kaca Objek"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
