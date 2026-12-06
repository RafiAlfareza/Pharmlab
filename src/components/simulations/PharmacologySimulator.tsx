"use client";

import React, { useMemo, useState } from "react";
import { BookmarkCheck, CheckCircle2, HeartPulse, Syringe } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge, Button, Card, Input, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

const ANIMAL_SPECIES = [
  { id: "mouse", name: "Mencit (Mus musculus)", km: 3, refWeightKg: 0.02 },
  { id: "rat", name: "Tikus Putih (Rattus norvegicus)", km: 6, refWeightKg: 0.15 },
  { id: "guinea_pig", name: "Marmot (Guinea Pig)", km: 8, refWeightKg: 0.4 },
  { id: "rabbit", name: "Kelinci (Oryctolagus cuniculus)", km: 12, refWeightKg: 1.8 },
  { id: "dog", name: "Anjing (Beagle)", km: 20, refWeightKg: 10.0 },
];

const ROUTES = [
  {
    id: "oral",
    name: "Oral (PO)",
    onset: "30–60 menit",
    bioavailability: "30%–90% (alami First-Pass Metabolism)",
    equipment: "Sonde oral (hewan uji) / Tablet & air minum",
    absorption: "Mukosa usus halus (luas permukaan sangat besar)",
    precaution: "Dipengaruhi makanan, pH lambung, dan metabolisme lintas pertama di hati.",
    ka: 1.1,
    f: 0.72,
  },
  {
    id: "sublingual",
    name: "Sublingual (SL)",
    onset: "2–5 menit",
    bioavailability: "Tinggi (menghindari First-Pass Metabolism)",
    equipment: "Tablet sublingual / Nitrogliserin tablet",
    absorption: "Vena sublingual di bawah lidah langsung ke vena kava superior",
    precaution: "Jangan ditelan/dikunyah; pasien harus menahan tablet hingga larut sempurna.",
    ka: 4.5,
    f: 0.9,
  },
  {
    id: "buccal",
    name: "Bukal",
    onset: "5–15 menit",
    bioavailability: "Sedang–Tinggi (menghindari First-Pass)",
    equipment: "Tablet/film mukoadhesif bukal",
    absorption: "Mukosa pipi bagian dalam",
    precaution: "Iritasi mukosa lokal jika digunakan berulang pada sisi yang sama.",
    ka: 2.8,
    f: 0.85,
  },
  {
    id: "iv",
    name: "Intravena (IV)",
    onset: "< 1 menit (Segera)",
    bioavailability: "100% (F = 1,0)",
    equipment: "Spuit steril 23G–25G / Kateter IV & kapas alkohol 70%",
    absorption: "Tidak ada fase absorpsi; langsung masuk sirkulasi sistemik",
    precaution: "Risiko toksisitas akut, emboli udara, flebitis, dan infeksi bila tidak aseptis.",
    ka: 12,
    f: 1.0,
  },
  {
    id: "im",
    name: "Intramuskular (IM)",
    onset: "10–20 menit",
    bioavailability: "75%–100%",
    equipment: "Spuit 21G–23G (sudut injeksi 90°)",
    absorption: "Kapiler jaringan otot lurik (deltoid/gluteus/vastus lateralis)",
    precaution: "Aspirasi sebelum menyuntik untuk memastikan tidak masuk pembuluh darah; hindari saraf skiatik.",
    ka: 2.6,
    f: 0.92,
  },
  {
    id: "sc",
    name: "Subkutan (SC)",
    onset: "15–30 menit",
    bioavailability: "75%–95%",
    equipment: "Spuit insulin 26G–30G (sudut 45° atau 90° pada lipatan kulit)",
    absorption: "Jaringan lemak subkutan (aliran darah lebih lambat dari IM)",
    precaution: "Rotasi lokasi injeksi (mis. insulin) untuk mencegah lipodistrofi; volume maksimal kecil (~1–2 mL).",
    ka: 1.7,
    f: 0.85,
  },
  {
    id: "ip",
    name: "Intraperitoneal (IP — Uji Praklinik)",
    onset: "5–15 menit",
    bioavailability: "Tinggi (melalui vena porta menuju hati)",
    equipment: "Spuit 1 mL jarum 26G (khusus hewan uji mencit/tikus)",
    absorption: "Rongga peritoneum kaya kapiler mesenterika",
    precaution: "Rute praktikum hewan uji praklinik; cegah tusukan ke organ usus atau kandung kemih.",
    ka: 3.4,
    f: 0.88,
  },
  {
    id: "topical",
    name: "Topikal (Transdermal/Kutan)",
    onset: "30–120 menit (efek lokal atau sistemik lambat)",
    bioavailability: "Rendah–Sedang (bergantung permeasi stratum korneum)",
    equipment: "Krim/Salep/Gel/Patch transdermal",
    absorption: "Stratum korneum → epidermis → dermis",
    precaution: "Hindari aplikasi pada kulit luka terbuka bila ditujukan hanya untuk efek lokal.",
    ka: 0.45,
    f: 0.35,
  },
];

export function PharmacologySimulator({
  courseId,
  courseName,
  moduleId,
  moduleTitle,
}: {
  courseId: string;
  courseName: string;
  moduleId: string;
  moduleTitle: string;
}) {
  const { saveSimulationResult } = useLabData();
  const [tab, setTab] = useState<"dose" | "routes">("dose");
  const [speciesId, setSpeciesId] = useState("rat");
  const [animalWeightKg, setAnimalWeightKg] = useState(0.15);
  const [humanWeightKg, setHumanWeightKg] = useState(60);
  const [animalDoseMgKg, setAnimalDoseMgKg] = useState(50);
  const [routeId, setRouteId] = useState("oral");
  const [savedNotice, setSavedNotice] = useState(false);

  const species = ANIMAL_SPECIES.find((s) => s.id === speciesId) ?? ANIMAL_SPECIES[1];
  const humanKm = 37;
  const kmRatio = species.km / humanKm;
  const hedMgKg = animalDoseMgKg * kmRatio;
  const hedTotalMg = hedMgKg * humanWeightKg;
  const mrsdSafety10 = hedTotalMg / 10;

  const activeRoute = ROUTES.find((r) => r.id === routeId) ?? ROUTES[0];

  const routeCurve = useMemo(() => {
    const pts: { hr: number; cp: number }[] = [];
    const ke = 0.25;
    for (let t = 0; t <= 8; t += 0.25) {
      const cp =
        activeRoute.id === "iv"
          ? 100 * Math.exp(-ke * t)
          : ((100 * activeRoute.f * activeRoute.ka) / (activeRoute.ka - ke)) *
            (Math.exp(-ke * t) - Math.exp(-activeRoute.ka * t));
      pts.push({ hr: Number(t.toFixed(2)), cp: Math.max(0, Number(cp.toFixed(1))) });
    }
    return pts;
  }, [activeRoute]);

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "pharmacology",
      parameters:
        tab === "dose"
          ? {
              Spesies: species.name,
              "Dosis Hewan (mg/kg)": animalDoseMgKg,
              "Bobot Manusia (kg)": humanWeightKg,
              "Faktor Km Hewan/Manusia": `${species.km}/${humanKm}`,
            }
          : {
              "Rute Pemberian": activeRoute.name,
              Onset: activeRoute.onset,
              Bioavailabilitas: activeRoute.bioavailability,
            },
      materialsUsed: ["Tabel Km FDA 2005 / Reagan-Shaw 2008", activeRoute.equipment],
      calculationResults:
        tab === "dose"
          ? {
              "HED (mg/kg)": Number(hedMgKg.toFixed(3)),
              "Estimasi Total HED (mg)": Number(hedTotalMg.toFixed(2)),
              "Catatan MRSD (÷10)": Number(mrsdSafety10.toFixed(2)),
            }
          : { "Rute Terpilih": activeRoute.name },
      outcomeSummary:
        tab === "dose"
          ? `Konversi dosis ${species.name} (${animalDoseMgKg} mg/kg) → HED = ${hedMgKg.toFixed(2)} mg/kg (${hedTotalMg.toFixed(1)} mg untuk ${humanWeightKg} kg).`
          : `Simulasi rute pemberian ${activeRoute.name} selesai dipelajari.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice variant="warning" title="Peringatan Ilmiah & Batasan Klinis">
        Konversi dosis hewan ke manusia menggunakan metode Body Surface Area (FDA 2005 / Reagan-Shaw Km) menghasilkan estimasi <strong>Human Equivalent Dose (HED)</strong> untuk pembelajaran praklinik dan <strong>BUKAN</strong> rekomendasi dosis klinis pasien.
      </ScientificNotice>

      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={tab === "dose" ? "primary" : "outline"}
          onClick={() => {
            setTab("dose");
            setSavedNotice(false);
          }}
        >
          <HeartPulse className="h-3.5 w-3.5" />
          Kalkulator Konversi Dosis Hewan–Manusia (BSA Km)
        </Button>
        <Button
          size="sm"
          variant={tab === "routes" ? "primary" : "outline"}
          onClick={() => {
            setTab("routes");
            setSavedNotice(false);
          }}
        >
          <Syringe className="h-3.5 w-3.5" />
          Simulator 8 Rute Pemberian Obat
        </Button>
      </div>

      {tab === "dose" && (
        <div className="grid lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-5 p-5 space-y-3.5">
            <h3 className="text-sm font-bold text-brand-primary">Parameter Konversi BSA (FDA Km)</h3>
            <Select
              label="Pilih Spesies Hewan Uji"
              value={speciesId}
              onChange={(e) => {
                const sp = ANIMAL_SPECIES.find((x) => x.id === e.target.value)!;
                setSpeciesId(e.target.value);
                setAnimalWeightKg(sp.refWeightKg);
              }}
            >
              {ANIMAL_SPECIES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} (Km = {s.km})
                </option>
              ))}
            </Select>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Bobot Hewan (kg)"
                type="number"
                step="0.01"
                value={animalWeightKg}
                onChange={(e) => setAnimalWeightKg(Math.max(0.005, Number(e.target.value) || 0.02))}
              />
              <Input
                label="Bobot Manusia Acuan (kg)"
                type="number"
                value={humanWeightKg}
                onChange={(e) => setHumanWeightKg(Math.max(10, Number(e.target.value) || 60))}
              />
            </div>
            <Input
              label="Dosis Eksperimental Hewan (mg/kg BB)"
              type="number"
              value={animalDoseMgKg}
              onChange={(e) => setAnimalDoseMgKg(Math.max(0, Number(e.target.value) || 0))}
            />
          </Card>

          <Card className="lg:col-span-7 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-brand-primary">Langkah Perhitungan & Hasil HED</h3>
              <Badge variant="mint">Faktor Konversi = {kmRatio.toFixed(3)}</Badge>
            </div>
            <div className="rounded-xl bg-brand-bg p-4 font-mono text-xs space-y-1.5">
              <p>Rumus: HED (mg/kg) = Dosis Hewan × (Km Hewan / Km Manusia)</p>
              <p>
                1. HED = {animalDoseMgKg} mg/kg × ({species.km} / {humanKm}) ={" "}
                <strong className="text-brand-primary">{hedMgKg.toFixed(3)} mg/kg</strong>
              </p>
              <p>
                2. Total Dosis Ekivalen untuk {humanWeightKg} kg = {hedMgKg.toFixed(3)} × {humanWeightKg} ={" "}
                <strong className="text-brand-primary">{hedTotalMg.toFixed(2)} mg</strong>
              </p>
              <p className="text-brand-muted">
                3. Ilustrasi Faktor Keamanan Awal Uji Klinis (÷ 10): {mrsdSafety10.toFixed(2)} mg (Edukasi MRSD, bukan dosis terapi).
              </p>
            </div>
            <p className="text-xs text-brand-muted">
              Referensi: U.S. FDA Guidance (2005) & Reagan-Shaw et al. (FASEB J, 2008) — Nilai Km manusia dewasa = 37 (60 kg, BSA 1,6 m²).
            </p>
          </Card>
        </div>
      )}

      {tab === "routes" && (
        <div className="grid lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-5 p-5 space-y-3">
            <h3 className="text-sm font-bold text-brand-primary">Pilih Rute Pemberian Obat</h3>
            <div className="grid grid-cols-2 gap-2">
              {ROUTES.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setRouteId(r.id)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                    routeId === r.id
                      ? "border-brand-primary bg-brand-primary text-white font-semibold"
                      : "border-brand-border hover:bg-brand-bg"
                  }`}
                >
                  {r.name}
                </button>
              ))}
            </div>
            <div className="rounded-xl bg-brand-bg p-3.5 text-xs space-y-1.5">
              <p><strong>Onset:</strong> {activeRoute.onset}</p>
              <p><strong>Bioavailabilitas:</strong> {activeRoute.bioavailability}</p>
              <p><strong>Alat:</strong> {activeRoute.equipment}</p>
              <p><strong>Lokasi Absorpsi:</strong> {activeRoute.absorption}</p>
              <p className="text-[#8A5B09]"><strong>Kewaspadaan:</strong> {activeRoute.precaution}</p>
            </div>
          </Card>
          <Card className="lg:col-span-7 p-5 space-y-3">
            <h3 className="text-sm font-bold text-brand-primary">
              Profil Simulasi Konsentrasi Plasma ({activeRoute.name})
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={routeCurve}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                  <XAxis dataKey="hr" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 110]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="cp" name="Kadar Relatif (%)" stroke="#153D35" strokeWidth={2.5} dot={false} />
                </LineChart>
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
              Simulasi Farmakologi Tersimpan
            </>
          ) : (
            <>
              <BookmarkCheck className="h-4 w-4" />
              Simpan ke Personal Canvas
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
