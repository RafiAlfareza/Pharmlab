"use client";

import React, { useMemo, useState } from "react";
import { Scale } from "lucide-react";
import { Badge, Button } from "@/components/ui/Primitives";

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
      "Mencampur fase dalam dan menambahkan larutan pengikat PVP K-30 hingga terbentuk massa kompak yang lulus uji kepal (banana breaking test).",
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
  const [binderPct, setBinderPct] = useState(14);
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

  const totalBatchG = ((totalPerUnitMg * batchSize) / 1000).toFixed(2);

  const granuleMoisturePct = useMemo(() => {
    const raw = Math.max(
      0.6,
      8.2 - ((ovenTempC - 35) / 40) * 4.0 - (dryMinutes / 90) * 3.8
    );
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

      {/* STEP 1: Analytical Balance + Mesh 30 Pre-Sieving */}
      {activeStepIdx === 0 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <svg viewBox="0 0 180 140" className="w-44 h-36">
                {/* Analytical Balance Base */}
                <rect x="16" y="96" width="76" height="28" rx="4" fill="#153D35" />
                <rect x="24" y="102" width="60" height="14" rx="2" fill="#0F172A" />
                <text x="54" y="112" textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#4ADE80">
                  {weighedChecked ? `${totalBatchG} g` : "0.00 g"}
                </text>
                {/* Balance Pan + Powder Mound */}
                <line x1="54" y1="88" x2="54" y2="96" stroke="#475569" strokeWidth="4" />
                <rect x="26" y="84" width="56" height="5" rx="2" fill="#94A3B8" />
                {weighedChecked && (
                  <path d="M34 84 Q54 62 74 84 Z" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
                )}

                {/* Mesh 30 Sieve Right Side */}
                <rect x="112" y="28" width="54" height="26" rx="3" fill="#FFFFFF" stroke="#153D35" strokeWidth="2" />
                <line x1="112" y1="48" x2="166" y2="48" stroke="#64748B" strokeDasharray="3 2" strokeWidth="2" />
                <text x="139" y="42" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                  Mesh 30
                </text>
                {/* Powder falling through sieve */}
                {preSieved && (
                  <g fill="#475569" opacity="0.65">
                    <circle cx="126" cy="64" r="1.5" />
                    <circle cx="136" cy="70" r="1.5" />
                    <circle cx="146" cy="62" r="1.5" />
                    <circle cx="154" cy="72" r="1.5" />
                    <circle cx="132" cy="82" r="1.5" />
                    <circle cx="144" cy="86" r="1.5" />
                  </g>
                )}
                {/* Receiving vessel */}
                <rect x="116" y="92" width="46" height="32" rx="4" fill="#FFFFFF" stroke="#153D35" strokeWidth="1.8" />
                {preSieved && (
                  <path d="M120 122 Q139 102 158 122 Z" fill="#E2E8F0" />
                )}
              </svg>
            </div>

            <div className="sm:col-span-7 space-y-2.5">
              <div className="rounded-lg bg-white border border-brand-border p-3 space-y-1">
                <p className="text-brand-muted flex items-center gap-1.5">
                  <Scale className="h-3.5 w-3.5 text-brand-primary" /> Target Penimbangan Total Batch:
                </p>
                <p className="text-base font-bold text-brand-primary">
                  {totalBatchG} g ({batchSize} tablet)
                </p>
                <Badge variant={weighedChecked && preSieved ? "success" : "warning"}>
                  {weighedChecked && preSieved
                    ? "Bahan Ditimbang & Lolos Ayak Mesh 30 ✓"
                    : "Lakukan Tara, Timbang & Ayak Awal"}
                </Badge>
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
          </div>
        </div>
      )}

      {/* STEP 2: High-Shear Granulation + Banana Breaking Test + Mesh 12 */}
      {activeStepIdx === 1 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex flex-col items-center">
              <svg viewBox="0 0 180 140" className="w-44 h-36">
                {/* Mixing Bowl + Impeller */}
                <path d="M18 32 L86 32 L78 92 Q52 104 26 92 Z" fill="#FFFFFF" stroke="#153D35" strokeWidth="2" />
                <line x1="52" y1="12" x2="52" y2="82" stroke="#334155" strokeWidth="3" />
                <line x1="34" y1="74" x2="70" y2="74" stroke="#153D35" strokeWidth="4" />
                {/* Binder droplets */}
                <circle cx="42" cy="44" r="3" fill="#38BDF8" />
                <circle cx="62" cy="40" r="3.5" fill="#38BDF8" />
                {/* Powder bed */}
                <path
                  d="M25 68 L79 68 L76 90 Q52 100 28 90 Z"
                  fill={binderPct < 10 ? "#E2E8F0" : binderPct <= 18 ? "#CBD5E1" : "#94A3B8"}
                />
                <text x="52" y="114" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                  Mixer ({binderPct}% PVP)
                </text>

                {/* Banana Breaking / Wet Sieve Result Box */}
                <rect x="98" y="24" width="70" height="72" rx="6" fill="#FFFFFF" stroke="#153D35" strokeWidth="1.8" />
                <text x="133" y="38" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#153D35">
                  Uji Kepal
                </text>
                {squeezeTested ? (
                  binderPct < 10 ? (
                    /* Crumbles into dust */
                    <g fill="#94A3B8">
                      <circle cx="118" cy="68" r="4" />
                      <circle cx="132" cy="72" r="3.5" />
                      <circle cx="146" cy="66" r="4" />
                      <circle cx="126" cy="58" r="3" />
                      <circle cx="140" cy="78" r="3" />
                    </g>
                  ) : binderPct <= 18 ? (
                    /* Neat two broken halves = Banana break! */
                    <g fill="#CBD5E1" stroke="#153D35" strokeWidth="1.4">
                      <path d="M110 68 Q120 48 131 58 L128 74 Z" />
                      <path d="M135 58 Q148 48 156 68 L138 74 Z" />
                    </g>
                  ) : (
                    /* Overwet sticky mud */
                    <ellipse cx="133" cy="66" rx="22" ry="11" fill="#64748B" />
                  )
                ) : (
                  <text x="133" y="66" textAnchor="middle" fontSize="8" fill="#94A3B8">
                    Belum diuji
                  </text>
                )}
                {wetSieved && (
                  <text x="133" y="114" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#15803D">
                    Mesh 12 OK ✓
                  </text>
                )}
              </svg>
            </div>

            <div className="sm:col-span-7 space-y-3">
              <div className="space-y-1.5">
                <div className="flex justify-between font-medium">
                  <span>Volume Larutan Pengikat PVP K-30 (%):</span>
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
                  <span>6% (Kering)</span>
                  <span>12–18% (Optimal)</span>
                  <span>24% (Basah)</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button size="sm" onClick={() => setSqueezeTested(true)}>
                  1. Lakukan Uji Kepal (Banana Break)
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
                <Badge variant={binderPct >= 10 && binderPct <= 18 ? "success" : "warning"}>
                  {wetMassQuality}
                </Badge>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: Tray Dryer Oven + Moisture Gauge + Mesh 16 */}
      {activeStepIdx === 2 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex justify-center">
              <svg viewBox="0 0 180 140" className="w-44 h-36">
                {/* Tray Dryer Oven */}
                <rect x="18" y="16" width="102" height="102" rx="6" fill="#FFFFFF" stroke="#153D35" strokeWidth="2.2" />
                <rect x="24" y="22" width="90" height="72" rx="4" fill={ovenTempC > 60 ? "#FEE2E2" : "#FEF3C7"} opacity="0.7" />
                {/* 3 Drying Trays with Granules */}
                {[40, 60, 80].map((ty) => (
                  <g key={ty}>
                    <line x1="30" y1={ty} x2="108" y2={ty} stroke="#475569" strokeWidth="2.5" />
                    <rect x="36" y={ty - 5} width="66" height="5" rx="2" fill="#D97706" opacity="0.65" />
                  </g>
                ))}
                {/* Hot air waves */}
                <path d="M26 30 Q34 26 42 30" fill="none" stroke="#EA580C" strokeWidth="1.5" />
                <path d="M90 50 Q98 46 106 50" fill="none" stroke="#EA580C" strokeWidth="1.5" />
                <text x="69" y="110" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#153D35">
                  Oven {ovenTempC}°C ({dryMinutes} mnt)
                </text>

                {/* Moisture Bar Gauge Right Side */}
                <rect x="134" y="24" width="22" height="84" rx="4" fill="#FFFFFF" stroke="#153D35" strokeWidth="1.8" />
                <rect
                  x="136"
                  y={106 - Math.min(78, granuleMoisturePct * 9)}
                  width="18"
                  height={Math.min(78, granuleMoisturePct * 9)}
                  fill={granuleMoisturePct >= 1.5 && granuleMoisturePct <= 3.0 ? "#16A34A" : "#D97706"}
                />
                <text x="145" y="122" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                  LOD {granuleMoisturePct}%
                </text>
              </svg>
            </div>

            <div className="sm:col-span-7 space-y-3">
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

              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge
                  variant={
                    granuleMoisturePct >= 1.5 && granuleMoisturePct <= 3.0 ? "success" : "warning"
                  }
                >
                  {granuleMoisturePct > 3.0
                    ? "Terlalu lembap (risiko sticking)"
                    : granuleMoisturePct < 1.5
                    ? "Terlalu kering (banyak fines / capping)"
                    : "Kadar Air Granul Optimal (1,5–3,0%) ✓"}
                </Badge>
                <Button
                  size="sm"
                  variant={drySieved16 ? "secondary" : "primary"}
                  onClick={() => {
                    setDrySieved16(true);
                    onMarkStepDone(2);
                  }}
                >
                  {drySieved16 ? "✓ Sudah Diayak Mesh 16" : "Ayak Kering Mesh 16"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: Tumbler Lubrication & Tablet Press */}
      {activeStepIdx === 3 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <div className="flex justify-between font-medium">
                <span>Durasi Lubrikasi Mg Stearat:</span>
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

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-4 rounded-lg bg-white border border-brand-border p-3">
            <svg viewBox="0 0 180 110" className="w-44 h-28 shrink-0">
              {/* Tumbler mixer left */}
              <polygon points="18,35 48,18 68,52 38,68" fill="#E2E8F0" stroke="#153D35" strokeWidth="1.8" />
              <text x="42" y="84" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                Tumbler {lubricationMin}m
              </text>
              <path d="M72 48 L92 48" stroke="#153D35" strokeWidth="1.8" markerEnd="url(#arrow)" />
              {/* Die cavity + Punches right */}
              <rect x="96" y="42" width="66" height="24" fill="#E2E8F0" stroke="#153D35" strokeWidth="1.8" />
              <rect x="114" y={tabletsPressed ? 22 : 10} width="30" height="24" rx="2" fill="#334155" />
              <ellipse
                cx="129"
                cy="54"
                rx="15"
                ry="6"
                fill={compressionKn > 22 ? "#FCA5A5" : "#FFFFFF"}
                stroke="#153D35"
                strokeWidth="1.5"
              />
              <rect x="114" y="64" width="30" height="22" rx="2" fill="#475569" />
              <text x="129" y="100" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                Kempa ({compressionKn} kN)
              </text>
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
                  Peringatan: Lubrikasi &gt; 5 menit menurunkan kekerasan &amp; memperlama waktu hancur!
                </p>
              )}
              {tabletsPressed && (
                <p className="text-[11px] text-brand-primary font-semibold">
                  {compressionKn > 22
                    ? "Peringatan Capping: Gaya kompresi > 22 kN berisiko membelah mahkota tablet!"
                    : `${batchSize} tablet selesai dikempa — lanjut ke Tahap 5 untuk uji QC.`}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: QC Physical Evaluation Bench Visual */}
      {activeStepIdx === 4 && (
        <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3 text-xs">
          {/* QC Bench SVG */}
          <div className="rounded-lg bg-white border border-brand-border p-3 flex justify-center">
            <svg viewBox="0 0 380 85" className="w-full max-w-md h-24">
              {/* 1. Balance */}
              <g opacity={qcRun.weight ? 1 : 0.45}>
                <rect x="10" y="45" width="70" height="22" rx="3" fill="#153D35" />
                <rect x="20" y="38" width="50" height="5" fill="#94A3B8" />
                <circle cx="35" cy="34" r="3.5" fill="#E2E8F0" stroke="#153D35" />
                <circle cx="45" cy="34" r="3.5" fill="#E2E8F0" stroke="#153D35" />
                <circle cx="55" cy="34" r="3.5" fill="#E2E8F0" stroke="#153D35" />
                <text x="45" y="80" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                  Bobot ±{weightRsdPct}%
                </text>
              </g>
              {/* 2. Hardness Tester */}
              <g opacity={qcRun.hardness ? 1 : 0.45}>
                <rect x="106" y="28" width="16" height="36" fill="#475569" />
                <rect x="150" y="28" width="16" height="36" fill="#475569" />
                <ellipse cx="136" cy="46" rx="10" ry="7" fill="#F8FAFC" stroke="#153D35" strokeWidth="1.5" />
                <text x="136" y="80" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                  {tabletHardnessKg} kg/cm²
                </text>
              </g>
              {/* 3. Roche Friabilator */}
              <g opacity={qcRun.friability ? 1 : 0.45}>
                <circle cx="230" cy="42" r="24" fill="#E0F2FE" stroke="#153D35" strokeWidth="2" />
                <path d="M230 42 Q245 25 250 42" fill="none" stroke="#153D35" strokeWidth="2" />
                <circle cx="222" cy="54" r="3" fill="#FFFFFF" stroke="#153D35" />
                <circle cx="236" cy="56" r="3" fill="#FFFFFF" stroke="#153D35" />
                <text x="230" y="80" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                  Friabilitas {friabilityPct}%
                </text>
              </g>
              {/* 4. Disintegration Tester */}
              <g opacity={qcRun.disintegration ? 1 : 0.45}>
                <rect x="294" y="20" width="60" height="46" rx="4" fill="#E0F2FE" stroke="#153D35" strokeWidth="1.8" />
                <rect x="306" y="26" width="14" height="30" fill="#FFFFFF" stroke="#475569" />
                <rect x="328" y="26" width="14" height="30" fill="#FFFFFF" stroke="#475569" />
                <text x="324" y="80" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                  Hancur {disintegrationMin} mnt
                </text>
              </g>
            </svg>
          </div>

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
