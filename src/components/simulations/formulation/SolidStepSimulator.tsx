"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  Gauge,
  Scale,
  Thermometer,
} from "lucide-react";
import { Badge, Button, Select } from "@/components/ui/Primitives";

export const SOLID_STEPS = [
  {
    id: 0,
    title: "1. Penimbangan & Pengayakan Awal",
    instrument: "Timbangan Analitik/Gram & Pengayak Mesh 30",
    summary:
      "Menimbang zat aktif serta eksipien sesuai skala batch, lalu mengayak bahan baku untuk memecah gumpalan sebelum pencampuran.",
  },
  {
    id: 1,
    title: "2. Pencampuran & Granulasi Basah",
    instrument: "Planetary/High-Shear Mixer & Ayak Basah Mesh 12",
    summary:
      "Mencampur fase dalam dan menambahkan larutan pengikat PVP K-30 hingga terbentuk massa kompak yang lulus uji kepal (*banana breaking test*).",
  },
  {
    id: 2,
    title: "3. Pengeringan Oven & Ayak Kering",
    instrument: "Tray Dryer Oven (50–60°C) & Mesh 16",
    summary:
      "Mengeringkan granul basah hingga kadar air (LOD) 1,5%–3,0% lalu mengayak kering dengan mesh 16 agar ukuran granul seragam.",
  },
  {
    id: 3,
    title: "4. Lubrikasi & Pengempaan Tablet",
    instrument: "Tumbler Mixer & Mesin Kempa Tablet Rotary/Single-Punch",
    summary:
      "Mencampur fase luar (SSG + Mg Stearat ≤ 3 menit) dan mengempa massa granul menjadi tablet dengan gaya kompresi terkontrol.",
  },
  {
    id: 4,
    title: "5. Evaluasi Mutu Fisik Tablet (QC)",
    instrument: "Hardness Tester, Roche Friabilator, Disintegration & Timbangan",
    summary:
      "Menguji kekerasan, kerapuhan (% friabilitas ≤ 1%), keseragaman bobot, dan waktu hancur (< 15 menit) sesuai standar Farmakope Indonesia.",
  },
];

export function SolidStepSimulator({
  activeStepIdx,
  totalPerUnitMg,
  batchSize,
  onMarkStepDone,
}: {
  activeStepIdx: number;
  totalPerUnitMg: number;
  batchSize: number;
  onMarkStepDone: (stepIdx: number) => void;
}) {
  // Step 1
  const [weighedChecked, setWeighedChecked] = useState(false);
  const [preSieved, setPreSieved] = useState(false);

  // Step 2
  const [binderPct, setBinderPct] = useState(14); // 12-18% optimal
  const [squeezeTested, setSqueezeTested] = useState(false);
  const [wetSieved, setWetSieved] = useState(false);

  // Step 3
  const [ovenTempC, setOvenTempC] = useState(55);
  const [dryMinutes, setDryMinutes] = useState(45);
  const [drySieved16, setDrySieved16] = useState(false);

  // Step 4
  const [lubricationMin, setLubricationMin] = useState(3);
  const [compressionKn, setCompressionKn] = useState(14);
  const [tabletsPressed, setTabletsPressed] = useState(false);

  // Step 5
  const [qcRun, setQcRun] = useState<{
    weight: boolean;
    hardness: boolean;
    friability: boolean;
    disintegration: boolean;
  }>({ weight: false, hardness: false, friability: false, disintegration: false });

  // Derived granule & tablet physical quality from previous steps!
  const granuleMoisturePct = useMemo(() => {
    const raw = Math.max(0.6, 8.2 - ((ovenTempC - 35) / 40) * 4.0 - (dryMinutes / 90) * 3.8);
    return Number(raw.toFixed(1));
  }, [ovenTempC, dryMinutes]);

  const wetMassQuality =
    binderPct < 10
      ? "Terlalu Kering (Rapuh, banyak fines)"
      : binderPct <= 18
      ? "Massa Basah Optimal (Kompak & Pecah Rapi saat Uji Kepal)"
      : "Terlalu Basah / Overwetting (Lengket menyumbat mesh 12)";

  const overLubricated = lubricationMin > 5;
  const tabletHardnessKg = useMemo(() => {
    let base = 2.0 + (compressionKn - 5) * 0.36;
    if (overLubricated) base -= 1.3;
    if (granuleMoisturePct < 1.0) base -= 1.1;
    return Number(Math.max(1.5, Math.min(12.0, base)).toFixed(1));
  }, [compressionKn, overLubricated, granuleMoisturePct]);

  const friabilityPct = useMemo(() => {
    const raw = Math.max(0.15, 1.9 - (tabletHardnessKg - 2.5) * 0.35);
    return Number(raw.toFixed(2));
  }, [tabletHardnessKg]);

  const disintegrationMin = useMemo(() => {
    const raw = 2.5 + tabletHardnessKg * 0.72 + (overLubricated ? 7.5 : 0);
    return Number(raw.toFixed(1));
  }, [tabletHardnessKg, overLubricated]);

  const weightRsdPct = granuleMoisturePct > 3.5 || !drySieved16 ? 5.8 : 2.1;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-brand-border bg-white p-3.5 text-xs space-y-1">
        <p className="font-bold text-brand-primary">{SOLID_STEPS[activeStepIdx].title}</p>
        <p className="text-brand-muted">
          <strong>Alat:</strong> {SOLID_STEPS[activeStepIdx].instrument}
        </p>
        <p className="text-brand-text">{SOLID_STEPS[activeStepIdx].summary}</p>
      </div>

      {/* STEP 1: Weighing & Pre-sieving */}
      {activeStepIdx === 0 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="rounded-lg bg-white border border-brand-border p-3 space-y-1">
              <p className="text-brand-muted flex items-center gap-1.5">
                <Scale className="h-3.5 w-3.5 text-brand-primary" /> Target Penimbangan Total Batch:
              </p>
              <p className="text-base font-bold text-brand-primary">
                {((totalPerUnitMg * batchSize) / 1000).toFixed(2)} g ({batchSize} tablet)
              </p>
            </div>
            <div className="rounded-lg bg-white border border-brand-border p-3 space-y-1">
              <p className="text-brand-muted">Status Persiapan Bahan:</p>
              <Badge variant={weighedChecked && preSieved ? "success" : "warning"}>
                {weighedChecked && preSieved
                  ? "Bahan Ditimbang & Lolos Ayak Mesh 30 ✓"
                  : "Lakukan Tara, Timbang & Ayak Awal"}
              </Badge>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={weighedChecked ? "secondary" : "primary"}
              onClick={() => setWeighedChecked(true)}
            >
              1. Nolkan Timbangan &amp; Timbang Fase Dalam
            </Button>
            <Button
              size="sm"
              variant={preSieved ? "secondary" : "primary"}
              disabled={!weighedChecked}
              onClick={() => {
                setPreSieved(true);
                onMarkStepDone(0);
              }}
            >
              2. Ayak Bahan Melalui Mesh 30
            </Button>
          </div>
        </div>
      )}

      {/* STEP 2: Mixing & Wet Granulation */}
      {activeStepIdx === 1 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="space-y-1.5">
            <div className="flex justify-between font-medium">
              <span>Volume Larutan Pengikat PVP K-30 (% b/b terhadap serbuk):</span>
              <strong className="text-brand-primary">{binderPct}%</strong>
            </div>
            <input
              type="range"
              min={6}
              max={24}
              step={2}
              value={binderPct}
              onChange={(e) => {
                setBinderPct(Number(e.target.value));
                setSqueezeTested(false);
                setWetSieved(false);
              }}
              className="w-full accent-[#153D35]"
            />
            <div className="flex justify-between text-[10px] text-brand-muted">
              <span>6% (Kering/Rapuh)</span>
              <span>12–18% (Optimal)</span>
              <span>24% (Terlalu Basah)</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setSqueezeTested(true)}>
              1. Lakukan Uji Kepal (Banana Breaking Test)
            </Button>
            <Button
              size="sm"
              variant={wetSieved ? "secondary" : "primary"}
              disabled={!squeezeTested || binderPct > 18 || binderPct < 10}
              onClick={() => {
                setWetSieved(true);
                onMarkStepDone(1);
              }}
            >
              2. Granulasi Ayakan Basah Mesh 12
            </Button>
          </div>

          {squeezeTested && (
            <div className="rounded-lg bg-white border border-brand-border p-3 space-y-1">
              <p className="font-semibold text-brand-primary">Hasil Uji Massa Granul Basah:</p>
              <Badge variant={binderPct >= 10 && binderPct <= 18 ? "success" : "warning"}>
                {wetMassQuality}
              </Badge>
            </div>
          )}
        </div>
      )}

      {/* STEP 3: Oven Drying & Dry Sieving */}
      {activeStepIdx === 2 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between font-medium">
                <span>Suhu Tray Dryer Oven:</span>
                <strong className="text-brand-primary">{ovenTempC}°C</strong>
              </div>
              <input
                type="range"
                min={35}
                max={75}
                step={5}
                value={ovenTempC}
                onChange={(e) => {
                  setOvenTempC(Number(e.target.value));
                  setDrySieved16(false);
                }}
                className="w-full accent-[#153D35]"
              />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between font-medium">
                <span>Durasi Pengeringan:</span>
                <strong className="text-brand-primary">{dryMinutes} menit</strong>
              </div>
              <input
                type="range"
                min={15}
                max={90}
                step={15}
                value={dryMinutes}
                onChange={(e) => {
                  setDryMinutes(Number(e.target.value));
                  setDrySieved16(false);
                }}
                className="w-full accent-[#153D35]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-white border border-brand-border p-3">
            <div>
              <p className="text-brand-muted">Kadar Air Granul (LOD — Target 1,5%–3,0%):</p>
              <p className="text-base font-bold text-brand-primary">{granuleMoisturePct}%</p>
            </div>
            <Badge
              variant={
                granuleMoisturePct >= 1.5 && granuleMoisturePct <= 3.0 ? "success" : "warning"
              }
            >
              {granuleMoisturePct > 3.0
                ? "Masih lembap (risiko sticking/lengket pada punch)"
                : granuleMoisturePct < 1.5
                ? "Terlalu kering (banyak fines, berisiko capping)"
                : "Kadar Air Granul Optimal ✓"}
            </Badge>
          </div>

          <Button
            size="sm"
            variant={drySieved16 ? "secondary" : "primary"}
            onClick={() => {
              setDrySieved16(true);
              onMarkStepDone(2);
            }}
          >
            {drySieved16 ? "✓ Sudah Diayak Kering Mesh 16" : "Ayak Kering Granul dengan Mesh 16"}
          </Button>
        </div>
      )}

      {/* STEP 4: Lubrication & Tablet Compression */}
      {activeStepIdx === 3 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between font-medium">
                <span>Durasi Tumbling Lubrikan (Mg Stearat):</span>
                <strong className="text-brand-primary">{lubricationMin} menit</strong>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                step={1}
                value={lubricationMin}
                onChange={(e) => {
                  setLubricationMin(Number(e.target.value));
                  setTabletsPressed(false);
                }}
                className="w-full accent-[#153D35]"
              />
              <p className="text-[10px] text-brand-muted">Ideal 2–3 menit agar tidak over-lubrication</p>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between font-medium">
                <span>Gaya Kompresi Punch Atas–Bawah:</span>
                <strong className="text-brand-primary">{compressionKn} kN</strong>
              </div>
              <input
                type="range"
                min={5}
                max={25}
                step={1}
                value={compressionKn}
                onChange={(e) => {
                  setCompressionKn(Number(e.target.value));
                  setTabletsPressed(false);
                }}
                className="w-full accent-[#153D35]"
              />
              <p className="text-[10px] text-brand-muted">Rentang lazim: 10–18 kN</p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-lg bg-white border border-brand-border p-3">
            <svg viewBox="0 0 110 85" className="w-24 h-20 shrink-0">
              {/* Die cavity */}
              <rect x="30" y="34" width="50" height="22" fill="#E2E8F0" stroke="#153D35" strokeWidth="1.8" />
              {/* Upper punch */}
              <rect x="40" y={tabletsPressed ? 18 : 6} width="30" height="22" rx="2" fill="#334155" />
              {/* Tablet disc */}
              <ellipse cx="55" cy="45" rx="14" ry="6" fill={compressionKn > 22 ? "#FCA5A5" : "#FFFFFF"} stroke="#153D35" strokeWidth="1.5" />
              {/* Lower punch */}
              <rect x="40" y="54" width="30" height="22" rx="2" fill="#475569" />
            </svg>
            <div className="space-y-2">
              <Button
                size="sm"
                onClick={() => {
                  setTabletsPressed(true);
                  onMarkStepDone(3);
                }}
              >
                {tabletsPressed ? "Kempa Selesai ✓ (Tekan Ulang)" : "Jalankan Mesin Kempa Tablet"}
              </Button>
              {overLubricated && (
                <p className="text-[11px] text-amber-700 font-medium">
                  Peringatan: Lubrikasi &gt; 5 menit melapisi granul secara hidrofobik sehingga menurunkan kekerasan &amp; memperlambat waktu hancur!
                </p>
              )}
              {tabletsPressed && (
                <p className="text-[11px] text-brand-primary font-semibold">
                  {compressionKn > 22
                    ? "Peringatan Capping: Gaya kompresi ekstrem (> 22 kN) berisiko membelah mahkota tablet!"
                    : `${batchSize} tablet selesai dikempa — lanjut ke Tahap 5 untuk uji QC.`}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: QC Physical Evaluation */}
      {activeStepIdx === 4 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-2 gap-2.5">
            <button
              onClick={() => {
                setQcRun((q) => ({ ...q, weight: true }));
                onMarkStepDone(4);
              }}
              className="rounded-xl border border-brand-border bg-white p-3 text-left hover:bg-brand-bg"
            >
              <p className="font-bold text-brand-primary">A. Uji Keseragaman Bobot (20 Tab)</p>
              {qcRun.weight ? (
                <p className="mt-1 font-semibold text-brand-success">
                  RSD Terukur: ±{weightRsdPct}% ({weightRsdPct <= 5 ? "Memenuhi FI VI ≤5%" : "Simpangan Tinggi!"})
                </p>
              ) : (
                <p className="mt-1 text-brand-muted">Klik untuk menimbang 20 tablet acak</p>
              )}
            </button>

            <button
              onClick={() => {
                setQcRun((q) => ({ ...q, hardness: true }));
                onMarkStepDone(4);
              }}
              className="rounded-xl border border-brand-border bg-white p-3 text-left hover:bg-brand-bg"
            >
              <p className="font-bold text-brand-primary">B. Uji Kekerasan (Hardness Tester)</p>
              {qcRun.hardness ? (
                <p
                  className={`mt-1 font-semibold ${
                    tabletHardnessKg >= 4 && tabletHardnessKg <= 8 ? "text-brand-success" : "text-amber-600"
                  }`}
                >
                  {tabletHardnessKg} kg/cm² (Target 4–8 kg/cm²)
                </p>
              ) : (
                <p className="mt-1 text-brand-muted">Klik untuk mematahkan 10 tablet</p>
              )}
            </button>

            <button
              onClick={() => {
                setQcRun((q) => ({ ...q, friability: true }));
                onMarkStepDone(4);
              }}
              className="rounded-xl border border-brand-border bg-white p-3 text-left hover:bg-brand-bg"
            >
              <p className="font-bold text-brand-primary">C. Uji Kerapuhan (Roche Friabilator)</p>
              {qcRun.friability ? (
                <p
                  className={`mt-1 font-semibold ${
                    friabilityPct <= 1.0 ? "text-brand-success" : "text-red-600"
                  }`}
                >
                  {friabilityPct}% ({friabilityPct <= 1.0 ? "Memenuhi Syarat ≤ 1,0%" : "Rapuh! Naikkan kompresi"})
                </p>
              ) : (
                <p className="mt-1 text-brand-muted">Klik untuk putar 100× (25 rpm, 4 mnt)</p>
              )}
            </button>

            <button
              onClick={() => {
                setQcRun((q) => ({ ...q, disintegration: true }));
                onMarkStepDone(4);
              }}
              className="rounded-xl border border-brand-border bg-white p-3 text-left hover:bg-brand-bg"
            >
              <p className="font-bold text-brand-primary">D. Uji Waktu Hancur (37 ± 2°C)</p>
              {qcRun.disintegration ? (
                <p
                  className={`mt-1 font-semibold ${
                    disintegrationMin < 15 ? "text-brand-success" : "text-red-600"
                  }`}
                >
                  {disintegrationMin} menit ({disintegrationMin < 15 ? "Memenuhi FI < 15 mnt" : "Terlalu Lama!"})
                </p>
              ) : (
                <p className="mt-1 text-brand-muted">Klik untuk menguji 6 tablet dalam keranjang</p>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
