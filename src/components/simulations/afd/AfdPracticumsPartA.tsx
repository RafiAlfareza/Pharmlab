"use client";

import React, { useState } from "react";
import { Droplets, Flame, FlaskConical } from "lucide-react";
import { Badge, Button, Select } from "@/components/ui/Primitives";

export interface AfdTelemetry {
  summaryLabel: string;
  summaryValue: string;
  details: Record<string, string | number>;
}

/* ============================================================================
 * PRAKTIKUM 1: SIFAT KIMIA DASAR (Kelarutan Polaritas & Uji pH Universal)
 * ==========================================================================*/
const SKD_SOLUBILITY: Record<
  string,
  Record<
    "air" | "n-heksana",
    { color: string; status: string; precipitate: boolean; explain: string }
  >
> = {
  "Iodium (I₂)": {
    air: {
      color: "#FEF3C7",
      status: "Sukar Larut / Mengendap di Air",
      precipitate: true,
      explain: "I₂ bersifat nonpolar (dipol nol) sehingga tidak larut baik dalam air polar; tampak butiran gelap mengendap.",
    },
    "n-heksana": {
      color: "#A855F7",
      status: "Larut Sempurna (Ungu Jernih)",
      precipitate: false,
      explain: "Sesuai like dissolves like, I₂ nonpolar berinteraksi van der Waals dengan n-heksana nonpolar membentuk larutan ungu jernih.",
    },
  },
  "Asam Benzoat": {
    air: {
      color: "#F8FAFC",
      status: "Mengendap pada Suhu Kamar",
      precipitate: true,
      explain: "Cincin benzena hidrofobik mendominasi pada air dingin sehingga kelarutan air sangat rendah.",
    },
    "n-heksana": {
      color: "#F1F5F9",
      status: "Larut Sebagian / Sedikit Mengendap",
      precipitate: true,
      explain: "Masih terdapat gugus –COOH polar pembentuk ikatan hidrogen dimer sehingga tidak bebas larut penuh.",
    },
  },
  Sukrosa: {
    air: {
      color: "#E0F2FE",
      status: "Larut Sempurna Jernih",
      precipitate: false,
      explain: "Banyak gugus –OH membentuk ikatan hidrogen kuat dengan molekul air polar.",
    },
    "n-heksana": {
      color: "#FFFFFF",
      status: "Tidak Larut (Kristal Mengendap)",
      precipitate: true,
      explain: "Molekul sangat polar tidak dapat berbaur dengan n-heksana nonpolar.",
    },
  },
};

const SKD_ACIDS = [
  { id: "benz-001", label: "Asam Benzoat 0,01 M", pka: 4.2, ph: 3.0, stripColor: "#FB923C" },
  { id: "acet-01", label: "Asam Asetat 0,1 M", pka: 4.76, ph: 3.0, stripColor: "#FB923C" },
  { id: "acet-1", label: "Asam Asetat 1,0 M", pka: 4.76, ph: 2.0, stripColor: "#F87171" },
  { id: "ask-1", label: "Asam Askorbat 1,0 M", pka: 4.1, ph: 2.05, stripColor: "#EF4444" },
];

export function SkdSimulator({ onUpdate }: { onUpdate: (t: AfdTelemetry) => void }) {
  const [solute, setSolute] = useState<string>("Iodium (I₂)");
  const [solvent, setSolvent] = useState<"air" | "n-heksana">("n-heksana");
  const [shaken, setShaken] = useState<boolean>(false);

  const [acidId, setAcidId] = useState<string>("ask-1");
  const [stripDipped, setStripDipped] = useState<boolean>(false);

  const solResult = SKD_SOLUBILITY[solute][solvent];
  const acidSpec = SKD_ACIDS.find((a) => a.id === acidId) ?? SKD_ACIDS[0];

  return (
    <div className="grid lg:grid-cols-2 gap-4 text-xs">
      {/* Uji Kelarutan Polaritas */}
      <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3">
        <p className="font-bold text-brand-primary">A. Uji Kelarutan &amp; Polaritas (Tabung Reaksi)</p>
        <div className="grid grid-cols-2 gap-2">
          <Select
            label="Zat Uji (Solut)"
            value={solute}
            onChange={(e) => {
              setSolute(e.target.value);
              setShaken(false);
            }}
          >
            {Object.keys(SKD_SOLUBILITY).map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </Select>
          <Select
            label="Pelarut (Solven)"
            value={solvent}
            onChange={(e) => {
              setSolvent(e.target.value as typeof solvent);
              setShaken(false);
            }}
          >
            <option value="air">Air (Polar)</option>
            <option value="n-heksana">n-Heksana (Nonpolar)</option>
          </Select>
        </div>

        <div className="flex items-center gap-4">
          <svg viewBox="0 0 90 120" className="w-24 h-32 shrink-0 rounded-lg bg-white border border-brand-border">
            <path d="M28 16 L62 16 L62 92 A17,17 0 0,1 28,92 Z" fill="#FFFFFF" stroke="#153D35" strokeWidth="2" />
            <path
              d="M30 46 L60 46 L60 92 A15,15 0 0,1 30,92 Z"
              fill={shaken ? solResult.color : "#E0F2FE"}
              opacity="0.82"
            />
            {(!shaken || solResult.precipitate) && (
              <g fill={solute.includes("Iodium") ? "#4338CA" : "#94A3B8"}>
                <circle cx="40" cy="99" r="3" />
                <circle cx="46" cy="102" r="3.5" />
                <circle cx="51" cy="98" r="2.8" />
              </g>
            )}
          </svg>
          <div className="space-y-2">
            <Button
              size="sm"
              onClick={() => {
                setShaken(true);
                onUpdate({
                  summaryLabel: "Hasil Kelarutan & pH SKD",
                  summaryValue: `${solute} + ${solvent}: ${solResult.status}`,
                  details: {
                    "Zat Uji": solute,
                    Pelarut: solvent,
                    Kelarutan: solResult.status,
                  },
                });
              }}
            >
              Kocok &amp; Amati Tabung
            </Button>
            {shaken && (
              <>
                <Badge variant={solResult.precipitate ? "warning" : "success"}>
                  {solResult.status}
                </Badge>
                <p className="text-[11px] text-brand-text">{solResult.explain}</p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Uji pH vs pKa */}
      <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3">
        <p className="font-bold text-brand-primary">B. Uji Keasaman (Indikator pH Universal &amp; pKa)</p>
        <Select
          label="Larutan Asam Uji"
          value={acidId}
          onChange={(e) => {
            setAcidId(e.target.value);
            setStripDipped(false);
          }}
        >
          {SKD_ACIDS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label} (pKa {a.pka})
            </option>
          ))}
        </Select>

        <div className="flex items-center gap-4">
          <svg viewBox="0 0 110 120" className="w-28 h-32 shrink-0 rounded-lg bg-white border border-brand-border">
            {/* Beaker */}
            <rect x="20" y="45" width="70" height="60" rx="5" fill="#FFFFFF" stroke="#153D35" strokeWidth="1.8" />
            <rect x="22" y="64" width="66" height="39" fill="#E0F2FE" opacity="0.6" />
            {/* Universal pH paper strip */}
            <rect x="49" y={stripDipped ? 26 : 10} width="12" height="58" rx="1.5" fill="#FEF3C7" stroke="#64748B" />
            {stripDipped && (
              <rect x="49" y="62" width="12" height="22" fill={acidSpec.stripColor} />
            )}
          </svg>
          <div className="space-y-2">
            <Button
              size="sm"
              onClick={() => {
                setStripDipped(true);
                onUpdate({
                  summaryLabel: "Pengukuran pH vs pKa",
                  summaryValue: `${acidSpec.label}: pH ${acidSpec.ph} (pKa ${acidSpec.pka})`,
                  details: {
                    Larutan: acidSpec.label,
                    "Nilai pKa (Tetap)": acidSpec.pka,
                    "pH Terukur": acidSpec.ph,
                  },
                });
              }}
            >
              Celupkan Strip pH Universal
            </Button>
            {stripDipped && (
              <div className="space-y-1">
                <Badge variant="mint">pH Terbaca ≈ {acidSpec.ph} (pKa = {acidSpec.pka})</Badge>
                <p className="text-[11px] text-brand-text">
                  Konsentrasi lebih pekat (1,0 M vs 0,1 M) menurunkan pH larutan meskipun pKa molekul tetap konstan.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PRAKTIKUM 2: ANALISIS UNSUR & GUGUS FUNGSIONAL (B_AUG_8.pdf)
 * ==========================================================================*/
interface AugReaction {
  id: string;
  title: string;
  target: string;
  reagent: string;
  needsHeat: boolean;
  liquidBefore: string;
  liquidAfter: string;
  precipitateColor?: string;
  positiveSign: string;
}

const AUG_TESTS: AugReaction[] = [
  {
    id: "ca",
    title: "1. Identifikasi Unsur Kalsium (Ca²⁺)",
    target: "Unsur Kalsium",
    reagent: "Amonium Oksalat LP",
    needsHeat: false,
    liquidBefore: "#E0F2FE",
    liquidAfter: "#F8FAFC",
    precipitateColor: "#FFFFFF",
    positiveSign: "Terbentuk endapan putih halus Kalsium Oksalat (CaC₂O₄).",
  },
  {
    id: "halogen",
    title: "2. Identifikasi Unsur Halogen (Cl⁻/Br⁻)",
    target: "Unsur Halogen",
    reagent: "Perak Nitrat (AgNO₃) + HNO₃",
    needsHeat: false,
    liquidBefore: "#F1F5F9",
    liquidAfter: "#E2E8F0",
    precipitateColor: "#F8FAFC",
    positiveSign: "Terbentuk endapan putih susu / kuning pucat garam Perak Halida (AgX).",
  },
  {
    id: "fenol",
    title: "3. Identifikasi Gugus Fenol (–OH Aromatik)",
    target: "Fenol / Asam Salisilat",
    reagent: "Besi (III) Klorida (FeCl₃)",
    needsHeat: false,
    liquidBefore: "#F8FAFC",
    liquidAfter: "#6D28D9",
    positiveSign: "Larutan berubah warna menjadi UNGU pekat (kompleks Fe³⁺–fenolat).",
  },
  {
    id: "karbonil",
    title: "4. Identifikasi Gugus Karbonil (C=O)",
    target: "Aldehida / Keton",
    reagent: "2,4-Dinitrofenilhidrazin (2,4-DNP)",
    needsHeat: false,
    liquidBefore: "#FEF3C7",
    liquidAfter: "#EA580C",
    precipitateColor: "#C2410C",
    positiveSign: "Terbentuk endapan hidrazon berwarna JINGGA–COKELAT khas.",
  },
  {
    id: "fehling",
    title: "5. Identifikasi Gugus Aldehida (Uji Fehling)",
    target: "Aldehida (Gugus Reduktor)",
    reagent: "Pereaksi Fehling A + Fehling B",
    needsHeat: true,
    liquidBefore: "#1D4ED8",
    liquidAfter: "#38BDF8",
    precipitateColor: "#B91C1C",
    positiveSign: "Setelah dipanaskan terbentuk endapan MERAH BATA (Cu₂O).",
  },
  {
    id: "schiff",
    title: "6. Identifikasi Gugus Aldehida (Uji Schiff)",
    target: "Aldehida Alifatis",
    reagent: "Pereaksi Schiff",
    needsHeat: false,
    liquidBefore: "#FDF2F8",
    liquidAfter: "#9333EA",
    positiveSign: "Larutan berubah menjadi UNGU PEKAT dalam beberapa menit.",
  },
];

export function AugSimulator({ onUpdate }: { onUpdate: (t: AfdTelemetry) => void }) {
  const [testId, setTestId] = useState<string>("fehling");
  const [reagentAdded, setReagentAdded] = useState<boolean>(false);
  const [heated, setHeated] = useState<boolean>(false);

  const reaction = AUG_TESTS.find((t) => t.id === testId) ?? AUG_TESTS[0];
  const reactionComplete = reagentAdded && (!reaction.needsHeat || heated);

  return (
    <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-4 text-xs">
      <Select
        label="Pilih Uji Unsur / Gugus Fungsional (B_AUG_8.pdf)"
        value={testId}
        onChange={(e) => {
          setTestId(e.target.value);
          setReagentAdded(false);
          setHeated(false);
        }}
      >
        {AUG_TESTS.map((t) => (
          <option key={t.id} value={t.id}>
            {t.title} — Pereaksi: {t.reagent}
          </option>
        ))}
      </Select>

      <div className="grid sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-5 flex justify-center">
          <svg viewBox="0 0 150 140" className="w-40 h-36 rounded-xl bg-white border border-brand-border">
            {/* Test tube */}
            <path d="M56 22 L94 22 L94 92 A19,19 0 0,1 56,92 Z" fill="#FFFFFF" stroke="#153D35" strokeWidth="2.2" />
            {/* Liquid inside */}
            <path
              d="M58 52 L92 52 L92 92 A17,17 0 0,1 58,92 Z"
              fill={reactionComplete ? reaction.liquidAfter : reagentAdded ? reaction.liquidBefore : "#F8FAFC"}
              opacity="0.88"
            />
            {/* Precipitate */}
            {reactionComplete && reaction.precipitateColor && (
              <path
                d="M60 95 L90 95 A15,15 0 0,1 60,95 Z"
                fill={reaction.precipitateColor}
                stroke="#475569"
                strokeWidth="1"
              />
            )}
            {/* Bunsen burner if heated */}
            {reaction.needsHeat && (
              <g>
                <rect x="65" y="122" width="20" height="10" fill="#334155" />
                {heated && (
                  <path d="M75 110 Q82 117 75 122 Q68 117 75 110 Z" fill="#F97316" />
                )}
              </g>
            )}
          </svg>
        </div>

        <div className="sm:col-span-7 space-y-2.5">
          <p>
            <strong>Target Identifikasi:</strong> {reaction.target}
          </p>
          <p>
            <strong>Pereaksi Spesifik:</strong> {reaction.reagent}
          </p>

          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant={reagentAdded ? "secondary" : "primary"}
              onClick={() => {
                setReagentAdded(true);
                if (!reaction.needsHeat) {
                  onUpdate({
                    summaryLabel: "Hasil Analisis Gugus (AUG)",
                    summaryValue: `${reaction.target}: Positif (${reaction.reagent})`,
                    details: {
                      Uji: reaction.title,
                      Pereaksi: reaction.reagent,
                      Pengamatan: reaction.positiveSign,
                    },
                  });
                }
              }}
            >
              1. Teteskan {reaction.reagent}
            </Button>

            {reaction.needsHeat && (
              <Button
                size="sm"
                disabled={!reagentAdded}
                variant={heated ? "secondary" : "primary"}
                onClick={() => {
                  setHeated(true);
                  onUpdate({
                    summaryLabel: "Hasil Analisis Gugus (AUG)",
                    summaryValue: `${reaction.target}: Positif Merah Bata`,
                    details: {
                      Uji: reaction.title,
                      Pereaksi: reaction.reagent,
                      Pengamatan: reaction.positiveSign,
                    },
                  });
                }}
              >
                <Flame className="h-3.5 w-3.5" />
                2. Panaskan Waterbath
              </Button>
            )}
          </div>

          {reactionComplete && (
            <div className="rounded-lg bg-brand-success-bg border border-brand-success/40 p-2.5 text-brand-success font-medium">
              Hasil Positif: {reaction.positiveSign}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * PRAKTIKUM 3: PEMISAHAN ANALITIK I & II (B_PAN_8.pdf)
 * ==========================================================================*/
export function PanSimulator({ onUpdate }: { onUpdate: (t: AfdTelemetry) => void }) {
  // Extraction I2 with Chloroform (bottom layer, rho=1.49) + Na2SO4 anhydrous
  const [extractedChcl3, setExtractedChcl3] = useState(false);
  const [driedNa2so4, setDriedNa2so4] = useState(false);

  // Recrystallization Benzoic Acid (blue impurity vs pure white crystals)
  const [recrystStep, setRecrystStep] = useState<"initial" | "hot" | "ice">("initial");
  const [filterChoice, setFilterChoice] = useState<"buchner" | "sintered">("buchner");

  return (
    <div className="grid lg:grid-cols-2 gap-4 text-xs">
      {/* Ekstraksi I2 dalam Kloroform (Lapisan Bawah!) */}
      <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3">
        <p className="font-bold text-brand-primary">
          A. Ekstraksi Cair–Cair (I₂ dalam Air + Kloroform CHCl₃)
        </p>
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 120 155" className="w-28 h-36 shrink-0 rounded-lg bg-white border border-brand-border">
            <path d="M30 22 Q60 15 90 22 L66 104 L54 104 Z" fill="#FFFFFF" stroke="#153D35" strokeWidth="2" />
            {/* Top layer: Water (rho = 1.00) */}
            <path
              d="M36 42 L84 42 L76 68 L44 68 Z"
              fill={extractedChcl3 ? "#FEF9C3" : "#F59E0B"}
              opacity="0.75"
            />
            {/* Bottom layer: Chloroform (rho = 1.49 > 1.00!) */}
            <path
              d="M44 68 L76 68 L66 104 L54 104 Z"
              fill={extractedChcl3 ? "#7E22CE" : "#F8FAFC"}
              opacity={driedNa2so4 ? "0.9" : "0.78"}
            />
            <text x="60" y="57" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#1E293B">
              Air
            </text>
            <text x="60" y="88" textAnchor="middle" fontSize="7" fontWeight="bold" fill={extractedChcl3 ? "#FFFFFF" : "#475569"}>
              CHCl₃
            </text>
            <rect x="48" y="112" width="24" height="5" fill="#DC2626" />
            {driedNa2so4 && (
              <text x="60" y="142" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="#15803D">
                Na₂SO₄ Jernih ✓
              </text>
            )}
          </svg>

          <div className="space-y-2">
            <p className="text-[11px] text-brand-text">
              Massa jenis Kloroform <strong>1,49 g/mL (&gt; air)</strong> sehingga fasa organik berada di <strong>LAPISAN BAWAH</strong>.
            </p>
            <Button
              size="sm"
              variant={extractedChcl3 ? "secondary" : "primary"}
              onClick={() => setExtractedChcl3(true)}
            >
              1. Ekstrak I₂ ke CHCl₃ (Kocok)
            </Button>
            <Button
              size="sm"
              disabled={!extractedChcl3}
              variant={driedNa2so4 ? "secondary" : "primary"}
              onClick={() => {
                setDriedNa2so4(true);
                onUpdate({
                  summaryLabel: "Pemisahan Analitik (PAN)",
                  summaryValue: "Ekstraksi CHCl₃ (bawah) Ungu Tua + Bebas Air Na₂SO₄",
                  details: {
                    "Ekstraksi I₂": "Terpartisi ke CHCl₃ lapisan bawah (ungu gelap)",
                    "Pengering Organik": "Na₂SO₄ anhidrat mengikat sisa air",
                    "Alat Filtrasi": filterChoice === "buchner" ? "Corong Buchner" : "Sintered Glass",
                  },
                });
              }}
            >
              2. Tambah Na₂SO₄ Anhidrat
            </Button>
          </div>
        </div>
      </div>

      {/* Rekristalisasi Asam Benzoat + Filtrasi */}
      <div className="rounded-xl border border-brand-border bg-[#F8FAF7] p-4 space-y-3">
        <p className="font-bold text-brand-primary">
          B. Rekristalisasi Asam Benzoat &amp; Uji Alat Filtrasi
        </p>
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 110 130" className="w-28 h-32 shrink-0 rounded-lg bg-white border border-brand-border">
            <polygon points="40,18 70,18 90,104 20,104" fill="#FFFFFF" stroke="#153D35" strokeWidth="2" />
            <polygon
              points="28,68 82,68 88,102 22,102"
              fill={recrystStep === "ice" ? "#BFDBFE" : "#93C5FD"}
              opacity="0.7"
            />
            {recrystStep === "initial" && (
              <circle cx="55" cy="92" r="9" fill="#2563EB" opacity="0.8" />
            )}
            {recrystStep === "ice" && (
              /* Clean white needle crystals separated from blue soluble impurity */
              <g stroke="#FFFFFF" strokeWidth="2.5">
                <line x1="36" y1="96" x2="52" y2="88" />
                <line x1="56" y1="96" x2="72" y2="90" />
                <line x1="44" y1="86" x2="64" y2="98" />
              </g>
            )}
            <text x="55" y="120" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
              {recrystStep === "initial" ? "Kotor (Biru)" : recrystStep === "hot" ? "Larut Panas" : "Kristal Putih ✓"}
            </text>
          </svg>

          <div className="space-y-2">
            <div className="flex flex-wrap gap-1.5">
              <Button
                size="sm"
                variant={recrystStep === "hot" ? "primary" : "outline"}
                onClick={() => setRecrystStep("hot")}
              >
                1. Panaskan (Larutkan)
              </Button>
              <Button
                size="sm"
                variant={recrystStep === "ice" ? "primary" : "outline"}
                onClick={() => setRecrystStep("ice")}
              >
                2. Dinginkan (Kristalisasi)
              </Button>
            </div>
            <Select
              label="Pilih Media Filtrasi"
              value={filterChoice}
              onChange={(e) => setFilterChoice(e.target.value as typeof filterChoice)}
            >
              <option value="buchner">Corong Buchner + Kertas Saring</option>
              <option value="sintered">Sintered Glass Funnel (Tanpa Kertas)</option>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
