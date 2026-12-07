"use client";

import React, { useState } from "react";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import { Badge, Button, Input } from "@/components/ui/Primitives";

export const STERILE_STEPS = [
  {
    id: 0,
    title: "1. Perhitungan Tonisitas & Dapar (Praformulasi)",
    instrument: "Kalkulator Ekivalensi NaCl (E) / Penurunan Titik Beku (ΔTf)",
    summary:
      "Menghitung tambahan NaCl pro injeksi agar larutan parenteral tepat isotonis (setara 0,9% NaCl; ΔTf = -0,52°C) dan tidak melisiskan eritrosit.",
  },
  {
    id: 1,
    title: "2. Cuci Vial, Depirogenasi & Ruang Kelas D→C",
    instrument: "Ultrasonic Washer, Oven Depirogenasi (250°C) & Ruang Kelas C",
    summary:
      "Mencuci ampul/vial di Kelas D, mendepirogenasi kaca di oven 250°C (menghancurkan endotoksin), lalu mencampur larutan API bebas pirogen di Kelas C.",
  },
  {
    id: 2,
    title: "3. Pemilihan Metode Sterilisasi & Filtrasi 0,22 µm",
    instrument: "Filter Membran Steril 0,22 µm (LAF Kelas A) vs Autoklaf 121°C",
    summary:
      "Menentukan metode sterilisasi berdasarkan kestabilan termal zat aktif dan melakukan uji integritas filter (Bubble Point Test).",
  },
  {
    id: 3,
    title: "4. Filling Aseptis (Kelas A), N2 & Crimping",
    instrument: "Laminar Air Flow (LAF 0,45 m/s), Purger Nitrogen & Vial Crimper",
    summary:
      "Mengisi larutan ke vial steril (+ volume berlebih FI), mengaliri gas N2 untuk zat oksidatif (Vitamin C), dan menutup segel alumunium.",
  },
  {
    id: 4,
    title: "5. Evaluasi Mutu Fisik Sediaan Steril (QC)",
    instrument: "Kotak Kejernihan Hitam-Putih, Vakum Metilen Biru & pH Meter",
    summary:
      "Memeriksa bebas partikel melayang (latar hitam-putih), uji kebocoran dengan metilen biru vakum, pH sediaan, serta kesiapan uji sterilitas/LAL.",
  },
];

export function SterileStepSimulator({
  activeStepIdx,
  cleanroomClass,
  setCleanroomClass,
  batchSize,
  onMarkStepDone,
}: {
  activeStepIdx: number;
  cleanroomClass: "A" | "B" | "C" | "D";
  setCleanroomClass: (cls: "A" | "B" | "C" | "D") => void;
  batchSize: number;
  onMarkStepDone: (stepIdx: number) => void;
}) {
  // Step 1
  const [naclPer10MlG, setNaclPer10MlG] = useState<string>("0.04");
  const baseEquivPct = 0.5;
  const addedNaclPct = (Number(naclPer10MlG) || 0) * 10;
  const totalTonicityPct = Number((baseEquivPct + addedNaclPct).toFixed(2));
  const tonicityState: "hypo" | "iso" | "hyper" =
    totalTonicityPct < 0.85 ? "hypo" : totalTonicityPct <= 0.95 ? "iso" : "hyper";
  const tonicityStatus =
    tonicityState === "hypo"
      ? "Hipotonis (Risiko Hemolisis Sel Darah Merah)"
      : tonicityState === "iso"
      ? "Isotonis Optimal (Setara 0,90% NaCl ✓)"
      : "Hipertonis (Menimbulkan Rasa Nyeri / Krenasi)";

  // Step 2
  const [depyroTempC, setDepyroTempC] = useState(250);
  const [apiMixedClassC, setApiMixedClassC] = useState(false);

  // Step 3
  const [sterilMethod, setSterilMethod] = useState<"autoclave" | "filtration022">("filtration022");
  const [bubblePointTested, setBubblePointTested] = useState(false);

  // Step 4
  const [nitrogenPurged, setNitrogenPurged] = useState(false);
  const [vialFilledAndCrimped, setVialFilledAndCrimped] = useState(false);

  // Step 5
  const [clarityChecked, setClarityChecked] = useState(false);
  const [leakTested, setLeakTested] = useState(false);

  const isIsotonic = tonicityState === "iso";

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-brand-border bg-white p-3.5 text-xs space-y-1">
        <p className="font-bold text-brand-primary">{STERILE_STEPS[activeStepIdx].title}</p>
        <p className="text-brand-muted">
          <strong>Alat &amp; Ruang:</strong> {STERILE_STEPS[activeStepIdx].instrument}
        </p>
        <p className="text-brand-text">{STERILE_STEPS[activeStepIdx].summary}</p>
      </div>

      {/* Persistent Cleanroom Zone Banner */}
      <div className="rounded-xl border border-brand-secondary bg-brand-accent/40 p-3 space-y-2 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold text-brand-primary flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" /> Monitor Zona Ruang Bersih CPOB
          </span>
          <div className="flex gap-1">
            {(["D", "C", "B", "A"] as const).map((cls) => (
              <Button
                key={cls}
                size="sm"
                variant={cleanroomClass === cls ? "primary" : "outline"}
                onClick={() => setCleanroomClass(cls)}
              >
                Kelas {cls}
              </Button>
            ))}
          </div>
        </div>
        <p className="text-[11px] text-brand-text">
          {cleanroomClass === "A"
            ? "Kelas A (LAF 0,36–0,54 m/s): Zona kritis pengisian aseptis & filtrasi 0,22 µm (≤ 3.520 partikel ≥0,5 µm/m³)."
            : cleanroomClass === "B"
            ? "Kelas B: Zona latar belakang penyangga Kelas A (≤ 352.000 partikel operasional)."
            : cleanroomClass === "C"
            ? "Kelas C: Area pembuatan larutan steril sebelum filtrasi (≤ 3.520.000 partikel operasional)."
            : "Kelas D: Pencucian wadah vial/ampul sebelum depirogenasi."}
        </p>
      </div>

      {/* STEP 1: Osmosis & RBC Visual + Tonicity Input */}
      {activeStepIdx === 0 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <svg viewBox="0 0 180 130" className="w-44 h-32 rounded-xl bg-white border border-brand-border">
                <text x="90" y="16" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#153D35">
                  Respon Eritrosit ({totalTonicityPct}% NaCl)
                </text>
                {tonicityState === "hypo" && (
                  /* Swollen & lysing cells */
                  <g>
                    <circle cx="58" cy="64" r="24" fill="#FCA5A5" stroke="#DC2626" strokeWidth="2" strokeDasharray="4 2" />
                    <circle cx="122" cy="64" r="22" fill="#FECACA" stroke="#DC2626" strokeWidth="1.8" />
                    <text x="90" y="114" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#DC2626">
                      Membengkak &amp; Pecah (Hemolisis!)
                    </text>
                  </g>
                )}
                {tonicityState === "iso" && (
                  /* Healthy biconcave discs */
                  <g>
                    <ellipse cx="58" cy="64" rx="20" ry="13" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
                    <ellipse cx="58" cy="64" rx="9" ry="5" fill="#FCA5A5" opacity="0.65" />
                    <ellipse cx="122" cy="64" rx="20" ry="13" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
                    <ellipse cx="122" cy="64" rx="9" ry="5" fill="#FCA5A5" opacity="0.65" />
                    <text x="90" y="114" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#15803D">
                      Bikonkaf Normal (Isotonis ✓)
                    </text>
                  </g>
                )}
                {tonicityState === "hyper" && (
                  /* Crenated spiky cells */
                  <g>
                    <polygon
                      points="58,46 66,54 74,50 70,62 76,72 64,74 58,82 50,74 40,72 46,62 42,50 50,54"
                      fill="#DC2626"
                      stroke="#7F1D1D"
                      strokeWidth="1.5"
                    />
                    <polygon
                      points="122,46 130,54 138,50 134,62 140,72 128,74 122,82 114,74 104,72 110,62 106,50 114,54"
                      fill="#DC2626"
                      stroke="#7F1D1D"
                      strokeWidth="1.5"
                    />
                    <text x="90" y="114" textAnchor="middle" fontSize="8.5" fontWeight="bold" fill="#B45309">
                      Mengerut (Krenasi / Nyeri Suntik!)
                    </text>
                  </g>
                )}
              </svg>
            </div>

            <div className="sm:col-span-7 space-y-2.5">
              <p className="text-brand-text">
                Kontribusi zat aktif &amp; dapar = <strong>0,50% ekivalensi NaCl</strong>. Atur tambahan <strong>NaCl Pro Injeksi</strong> agar tepat <strong>0,90%</strong>:
              </p>
              <Input
                label="Jumlah NaCl Pro Injeksi (g per 10 mL vial)"
                type="number"
                step="0.01"
                value={naclPer10MlG}
                onChange={(e) => setNaclPer10MlG(e.target.value)}
              />
              <Badge variant={isIsotonic ? "success" : "warning"}>{tonicityStatus}</Badge>
              <div>
                <Button size="sm" disabled={!isIsotonic} onClick={() => onMarkStepDone(0)}>
                  {isIsotonic ? "Konfirmasi Formula Isotonis ✓" : "Sesuaikan NaCl ke 0,04 g (0,40%)"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: Depyrogenation Oven Visual (250°C) + Transfer to Class C */}
      {activeStepIdx === 1 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <svg viewBox="0 0 180 130" className="w-44 h-32">
                {/* Depyrogenation Oven */}
                <rect x="14" y="14" width="96" height="96" rx="6" fill={depyroTempC >= 250 ? "#FEE2E2" : "#FEF3C7"} stroke="#153D35" strokeWidth="2.2" />
                {/* Heating coils */}
                <line x1="22" y1="24" x2="102" y2="24" stroke="#DC2626" strokeWidth="3" strokeDasharray="5 3" />
                <line x1="22" y1="100" x2="102" y2="100" stroke="#DC2626" strokeWidth="3" strokeDasharray="5 3" />
                {/* Vials inside oven */}
                {[42, 62, 82].map((vx) => (
                  <g key={vx}>
                    <rect x={vx - 6} y="54" width="12" height="28" rx="2" fill="#FFFFFF" stroke="#153D35" strokeWidth="1.5" />
                    {/* Endotoxin marker when temp < 250 */}
                    {depyroTempC < 250 && (
                      <circle cx={vx} cy="48" r="3.5" fill="#DC2626" />
                    )}
                  </g>
                ))}
                <text x="62" y="122" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                  Oven {depyroTempC}°C
                </text>

                {/* Arrow to Class C Mixing Vessel */}
                <path d="M114 60 L128 60" stroke="#153D35" strokeWidth="2" />
                <rect x="130" y="34" width="38" height="58" rx="4" fill={apiMixedClassC ? "#BAE6FD" : "#FFFFFF"} stroke="#153D35" strokeWidth="1.8" />
                <text x="149" y="65" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#153D35">
                  Kelas C
                </text>
                <text x="149" y="106" textAnchor="middle" fontSize="7.5" fill="#153D35">
                  {apiMixedClassC ? "API OK ✓" : "Kosong"}
                </text>
              </svg>
            </div>

            <div className="sm:col-span-7 space-y-2.5">
              <div className="space-y-1">
                <div className="flex justify-between font-medium">
                  <span>Suhu Oven Depirogenasi Kaca Vial:</span>
                  <strong className="text-brand-primary">{depyroTempC}°C</strong>
                </div>
                <input
                  type="range"
                  min={150}
                  max={280}
                  step={10}
                  value={depyroTempC}
                  onChange={(e) => setDepyroTempC(Number(e.target.value))}
                  className="w-full accent-[#153D35]"
                />
                <p className="text-[10px] text-brand-muted">
                  Syarat destruksi endotoksin/pirogen: minimal 250°C selama ≥ 30 menit.
                </p>
              </div>
              <Badge variant={depyroTempC >= 250 ? "success" : "warning"}>
                {depyroTempC >= 250
                  ? "Pirogen Terdestruksi (Bebas Endotoksin ✓)"
                  : "Titik merah = endotoksin aktif! Naikkan ke ≥ 250°C"}
              </Badge>
              <div>
                <Button
                  size="sm"
                  disabled={depyroTempC < 250}
                  onClick={() => {
                    setCleanroomClass("C");
                    setApiMixedClassC(true);
                    onMarkStepDone(1);
                  }}
                >
                  {apiMixedClassC ? "Larutan Dicampur di Kelas C ✓" : "Pindah Kelas C & Larutkan dgn API"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: Membrane 0.22 um Filtration (LAF) vs Autoclave Visual */}
      {activeStepIdx === 2 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <svg viewBox="0 0 180 135" className="w-44 h-32 rounded-xl bg-white border border-brand-border">
                {sterilMethod === "filtration022" ? (
                  <g>
                    {/* LAF airflow arrows */}
                    <path d="M35 12 L35 28 M90 12 L90 28 M145 12 L145 28" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 2" />
                    {/* Syringe / Filter Housing */}
                    <rect x="65" y="28" width="50" height="32" rx="4" fill="#E0F2FE" stroke="#153D35" strokeWidth="1.8" />
                    {/* Bacteria trapped above 0.22 um membrane */}
                    <circle cx="78" cy="48" r="2.5" fill="#DC2626" />
                    <circle cx="92" cy="50" r="2.5" fill="#DC2626" />
                    <circle cx="102" cy="47" r="2.5" fill="#DC2626" />
                    {/* 0.22 um Membrane Line */}
                    <line x1="65" y1="56" x2="115" y2="56" stroke="#0F172A" strokeWidth="3.5" strokeDasharray="4 2" />
                    {/* Sterile Filtrate drops & Bottle */}
                    <circle cx="90" cy="68" r="2.5" fill="#0284C7" />
                    <rect x="62" y="76" width="56" height="42" rx="5" fill="#E0F2FE" stroke="#153D35" strokeWidth="2" />
                    <text x="90" y="100" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                      Steril 0,22 µm
                    </text>
                    <text x="90" y="128" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#15803D">
                      {bubblePointTested ? "Bubble Point ≥3,4 bar ✓" : "LAF Kelas A (0,45 m/s)"}
                    </text>
                  </g>
                ) : (
                  <g>
                    {/* Autoclave Chamber 121C overheating Vit C */}
                    <rect x="44" y="24" width="92" height="82" rx="10" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.2" />
                    <rect x="74" y="48" width="32" height="44" rx="4" fill="#92400E" stroke="#153D35" strokeWidth="1.8" />
                    <text x="90" y="40" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#DC2626">
                      Autoklaf 121°C
                    </text>
                    <text x="90" y="122" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#DC2626">
                      Zat Termolabil Terdegradasi!
                    </text>
                  </g>
                )}
              </svg>
            </div>

            <div className="sm:col-span-7 space-y-2.5">
              <p className="font-semibold text-brand-primary">
                Pilih Metode Sterilisasi untuk Asam Askorbat (Termolabil):
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant={sterilMethod === "filtration022" ? "primary" : "outline"}
                  onClick={() => {
                    setSterilMethod("filtration022");
                    setCleanroomClass("A");
                  }}
                >
                  Filtrasi Membran 0,22 µm (Kelas A)
                </Button>
                <Button
                  size="sm"
                  variant={sterilMethod === "autoclave" ? "danger" : "outline"}
                  onClick={() => setSterilMethod("autoclave")}
                >
                  Autoklaf 121°C (15 mnt)
                </Button>
              </div>

              {sterilMethod === "autoclave" ? (
                <div className="rounded-lg border border-red-200 bg-red-50 p-2.5 text-red-800 space-y-1">
                  <p className="font-bold flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5" /> Tidak Direkomendasikan!
                  </p>
                  <p>
                    Asam Askorbat rusak &amp; berubah cokelat bila diautoklaf 121°C. Pilih <strong>Filtrasi 0,22 µm</strong>.
                  </p>
                </div>
              ) : (
                <Button
                  size="sm"
                  variant={bubblePointTested ? "secondary" : "primary"}
                  onClick={() => {
                    setBubblePointTested(true);
                    onMarkStepDone(2);
                  }}
                >
                  {bubblePointTested
                    ? "Uji Bubble Point Lulus (≥ 3,4 bar) ✓"
                    : "Jalankan Filtrasi & Uji Bubble Point Filter"}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: Aseptic Filling, N2 Purge & Crimping */}
      {activeStepIdx === 3 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-4 flex justify-center">
              <svg viewBox="0 0 120 130" className="w-28 h-32">
                {/* LAF top airflow arrows */}
                <path d="M25 6 L25 18 M95 6 L95 18" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 2" />
                {/* Vial body */}
                <path
                  d="M35 38 L85 38 L85 110 Q85 116 78 116 L42 116 Q35 116 35 110 Z"
                  fill="#FFFFFF"
                  stroke="#153D35"
                  strokeWidth="2.2"
                />
                <rect x="44" y="24" width="32" height="14" fill="#FFFFFF" stroke="#153D35" strokeWidth="2" />
                {/* Sterile solution inside */}
                <rect x="37" y="58" width="46" height="55" rx="3" fill="#BAE6FD" opacity="0.7" />
                {/* Stopper & Alu Cap */}
                {vialFilledAndCrimped && (
                  <>
                    <rect x="42" y="18" width="36" height="8" rx="2" fill="#94A3B8" stroke="#153D35" />
                    <rect x="46" y="13" width="28" height="5" rx="1" fill="#153D35" />
                  </>
                )}
                {nitrogenPurged && (
                  <text x="60" y="50" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0284C7">
                    N₂ Purge
                  </text>
                )}
              </svg>
            </div>
            <div className="sm:col-span-8 space-y-2.5">
              <p>
                Volume isi tiap vial 10 mL ditambah kelebihan volume FI (<strong>10,5 mL</strong>), dialiri gas N₂ agar terhindar dari oksidasi, lalu dipasang tutup karet &amp; segel aluminium.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant={nitrogenPurged ? "secondary" : "primary"}
                  onClick={() => setNitrogenPurged(true)}
                >
                  1. Aliri Gas N₂ (Usir O₂)
                </Button>
                <Button
                  size="sm"
                  variant={vialFilledAndCrimped ? "secondary" : "primary"}
                  disabled={!nitrogenPurged}
                  onClick={() => {
                    setVialFilledAndCrimped(true);
                    onMarkStepDone(3);
                  }}
                >
                  2. Filling 10,5 mL &amp; Crimping ({batchSize} vial)
                </Button>
              </div>
              {vialFilledAndCrimped && (
                <Badge variant="success">
                  {batchSize} vial tersegel steril + headspace N₂ siap evaluasi Step 5 ✓
                </Badge>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: Black/White Clarity Box & Vacuum Methylene Blue Chamber Visual */}
      {activeStepIdx === 4 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="rounded-lg bg-white border border-brand-border p-3 flex justify-center">
            <svg viewBox="0 0 340 95" className="w-full max-w-md h-24">
              {/* Left: Black & White Clarity Box */}
              <g opacity={clarityChecked ? 1 : 0.45}>
                <rect x="14" y="14" width="66" height="56" fill="#0F172A" stroke="#153D35" strokeWidth="1.5" />
                <rect x="80" y="14" width="66" height="56" fill="#F8FAFC" stroke="#153D35" strokeWidth="1.5" />
                {/* Inspected Vial */}
                <rect x="70" y="26" width="20" height="34" rx="3" fill="#E0F2FE" stroke="#64748B" strokeWidth="1.5" />
                <text x="80" y="84" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                  Latar Hitam-Putih {clarityChecked ? "Jernih ✓" : ""}
                </text>
              </g>

              {/* Right: Vacuum Methylene Blue Leak Chamber */}
              <g opacity={leakTested ? 1 : 0.45}>
                <rect x="190" y="14" width="134" height="56" rx="6" fill="#3B82F6" fillOpacity="0.28" stroke="#153D35" strokeWidth="1.8" />
                {[222, 256, 290].map((vx) => (
                  <g key={vx}>
                    <rect x={vx - 8} y="28" width="16" height="32" rx="2" fill="#FFFFFF" stroke="#153D35" strokeWidth="1.5" />
                    <rect x={vx - 6} y="38" width="12" height="20" fill="#E0F2FE" />
                  </g>
                ))}
                <text x="257" y="84" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                  Vakum Metilen Biru {leakTested ? "0% Bocor ✓" : ""}
                </text>
              </g>
            </svg>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <button
              onClick={() => {
                setClarityChecked(true);
                onMarkStepDone(4);
              }}
              className="rounded-xl border border-brand-border bg-white p-3 text-left hover:bg-brand-bg space-y-1"
            >
              <p className="font-bold text-brand-primary">A. Uji Kejernihan (Latar Hitam–Putih)</p>
              {clarityChecked ? (
                <p className="text-brand-success font-semibold">
                  Jernih bebas serat &amp; partikulat melayang (Memenuhi FI VI ✓)
                </p>
              ) : (
                <p className="text-brand-muted">Klik untuk memeriksa vial di kotak lampu hitam-putih</p>
              )}
            </button>

            <button
              onClick={() => {
                setLeakTested(true);
                onMarkStepDone(4);
              }}
              className="rounded-xl border border-brand-border bg-white p-3 text-left hover:bg-brand-bg space-y-1"
            >
              <p className="font-bold text-brand-primary">B. Uji Kebocoran (Vakum Metilen Biru)</p>
              {leakTested ? (
                <p className="text-brand-success font-semibold">
                  Tidak ada vial berubah biru — segel kedap udara 100% ✓
                </p>
              ) : (
                <p className="text-brand-muted">Klik untuk rendam &amp; vakum di larutan Metilen Biru 0,1%</p>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
