"use client";

import React, { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Flame, ShieldCheck } from "lucide-react";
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
      "Menentukan metode sterilisasi berdasarkan kestabilan termal zat aktif dan melakukan uji integritas filter (*Bubble Point Test*).",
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
  // Step 1: Tonicity calculation (per 100 mL formula: Vit C 10g*E=0.18 + NaHCO3 4.5g*E=0.65 etc -> simplified controlled example)
  // Using practical student lab case: Lidocaine / Active API 1.0% (E=0.22) + Metabisulfite 0.1% (E=0.67) + Buffer -> NaCl equiv contribution = 0.50% -> needs 0.40% NaCl (0.04 g per 10 mL)
  const [naclPer10MlG, setNaclPer10MlG] = useState<string>("0.04");
  const baseEquivPct = 0.5;
  const addedNaclPct = (Number(naclPer10MlG) || 0) * 10; // per 100 mL (%)
  const totalTonicityPct = Number((baseEquivPct + addedNaclPct).toFixed(2));
  const tonicityStatus =
    totalTonicityPct < 0.85
      ? "Hipotonis (Risiko Hemolisis Sel Darah Merah)"
      : totalTonicityPct <= 0.95
      ? "Isotonis Optimal (Setara 0,90% NaCl ✓)"
      : "Hipertonis (Menimbulkan Rasa Nyeri / Krenasi)";

  // Step 2: Depyrogenation oven
  const [depyroTempC, setDepyroTempC] = useState(250);
  const [apiMixedClassC, setApiMixedClassC] = useState(false);

  // Step 3: Sterilization choice for thermolabile Vitamin C
  const [sterilMethod, setSterilMethod] = useState<"autoclave" | "filtration022">("filtration022");
  const [bubblePointTested, setBubblePointTested] = useState(false);

  // Step 4: Aseptic Filling
  const [nitrogenPurged, setNitrogenPurged] = useState(false);
  const [vialFilledAndCrimped, setVialFilledAndCrimped] = useState(false);

  // Step 5: Sterile QC
  const [clarityChecked, setClarityChecked] = useState(false);
  const [leakTested, setLeakTested] = useState(false);

  const isIsotonic = totalTonicityPct >= 0.85 && totalTonicityPct <= 0.95;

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

      {/* STEP 1: Tonicity Calculation */}
      {activeStepIdx === 0 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <p className="text-brand-text">
            Kontribusi tonisitas zat aktif &amp; eksipien dasar = <strong>0,50% ekivalensi NaCl</strong>. Sesuaikan bobot <strong>NaCl Pro Injeksi per vial 10 mL</strong> agar larutan mencapai tepat <strong>0,90% NaCl</strong>:
          </p>
          <div className="grid sm:grid-cols-2 gap-3 items-end">
            <Input
              label="Jumlah NaCl Pro Injeksi (g per 10 mL vial)"
              type="number"
              step="0.01"
              value={naclPer10MlG}
              onChange={(e) => setNaclPer10MlG(e.target.value)}
            />
            <div className="rounded-lg bg-white border border-brand-border p-3 space-y-1">
              <p>Total Tonisitas Larutan: <strong>{totalTonicityPct}% b/v</strong></p>
              <Badge variant={isIsotonic ? "success" : "warning"}>{tonicityStatus}</Badge>
            </div>
          </div>
          <Button
            size="sm"
            disabled={!isIsotonic}
            onClick={() => onMarkStepDone(0)}
          >
            {isIsotonic ? "Konfirmasi Formula Isotonis ✓" : "Sesuaikan NaCl ke 0,04 g (0,40%)"}
          </Button>
        </div>
      )}

      {/* STEP 2: Depyrogenation & Mixing */}
      {activeStepIdx === 1 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between font-medium">
              <span>Suhu Oven Depirogenasi Kaca Vial (Kelas D → C):</span>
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
              Syarat destruksi pirogen/endotoksin bakteri: minimal 250°C (30 menit) atau 200°C (&gt; 2 jam).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={depyroTempC >= 250 ? "success" : "warning"}>
              {depyroTempC >= 250
                ? "Endotoksin Terdegradasi (Bebas Pirogen ✓)"
                : "Suhu belum cukup menghancurkan lipopolisakarida pirogen!"}
            </Badge>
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
      )}

      {/* STEP 3: Sterilization Method & 0.22 um Membrane Filtration */}
      {activeStepIdx === 2 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <p className="font-semibold text-brand-primary">
            Pilih Metode Sterilisasi untuk Injeksi Asam Askorbat (Termolabil &amp; Mudah Teroksidasi):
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
              Filtrasi Membran 0,22 µm (Aseptis Kelas A)
            </Button>
            <Button
              size="sm"
              variant={sterilMethod === "autoclave" ? "danger" : "outline"}
              onClick={() => setSterilMethod("autoclave")}
            >
              Autoklaf Panas Basah 121°C (15 mnt)
            </Button>
          </div>

          {sterilMethod === "autoclave" ? (
            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-800 space-y-1">
              <p className="font-bold flex items-center gap-1.5">
                <AlertTriangle className="h-4 w-4" /> Tidak Direkomendasikan!
              </p>
              <p>
                Asam Askorbat bersifat termolabil: pemanasan autoklaf 121°C menyebabkan degradasi zat aktif &amp; warna larutan menjadi kuning kecokelatan! Pilih <strong>Filtrasi 0,22 µm</strong>.
              </p>
            </div>
          ) : (
            <div className="rounded-lg bg-white border border-brand-border p-3 space-y-2">
              <p className="text-brand-primary font-medium">
                Membran 0,22 µm menyaring bakteri steril tanpa panas masuk ke ruang LAF Kelas A berlatar Kelas B.
              </p>
              <Button
                size="sm"
                variant={bubblePointTested ? "secondary" : "primary"}
                onClick={() => {
                  setBubblePointTested(true);
                  onMarkStepDone(2);
                }}
              >
                {bubblePointTested
                  ? "Uji Bubble Point Filter 0,22 µm Lulus (≥ 3,4 bar) ✓"
                  : "Jalankan Filtrasi & Uji Bubble Point Filter"}
              </Button>
            </div>
          )}
        </div>
      )}

      {/* STEP 4: Aseptic Filling, N2 Purge & Crimping */}
      {activeStepIdx === 3 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-4 flex justify-center">
              <svg viewBox="0 0 110 120" className="w-24 h-28">
                {/* Vial body */}
                <path d="M35 38 L75 38 L75 106 Q75 112 68 112 L42 112 Q35 112 35 106 Z" fill="#FFFFFF" stroke="#153D35" strokeWidth="2.2" />
                <rect x="42" y="24" width="26" height="14" fill="#FFFFFF" stroke="#153D35" strokeWidth="2" />
                {/* Sterile solution inside */}
                <rect x="37" y="58" width="36" height="52" rx="3" fill="#BAE6FD" opacity="0.7" />
                {/* Stopper & Alu Cap */}
                {vialFilledAndCrimped && (
                  <>
                    <rect x="40" y="18" width="30" height="8" rx="2" fill="#94A3B8" stroke="#153D35" />
                    <rect x="44" y="14" width="22" height="5" rx="1" fill="#153D35" />
                  </>
                )}
                {/* Nitrogen purge arrow */}
                {nitrogenPurged && (
                  <text x="55" y="50" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0284C7">
                    N₂ Gas
                  </text>
                )}
              </svg>
            </div>
            <div className="sm:col-span-8 space-y-2.5">
              <p>
                Volume isi tiap vial 10 mL ditambah kelebihan volume anjuran FI (<strong>+0,50 mL = 10,5 mL</strong>) untuk menjamin volume terambil penuh.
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

      {/* STEP 5: Sterile QC */}
      {activeStepIdx === 4 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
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
