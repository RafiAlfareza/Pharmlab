"use client";

import React, { useState } from "react";
import { BookmarkCheck, CheckCircle2, Dna, RotateCcw } from "lucide-react";
import { Badge, Button, Card, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

const GRAM_STEPS = [
  { id: "cv", label: "1. Kristal Violet (1 menit)" },
  { id: "lugol", label: "2. Larutan Iodin Lugol (1 menit)" },
  { id: "alc", label: "3. Alkohol 96% (10–15 detik)" },
  { id: "saf", label: "4. Safranin (45 detik)" },
];

export function MicrobiologyLabSimulator({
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
  const [tab, setTab] = useState<"gram" | "media" | "mic">("gram");
  const [gramType, setGramType] = useState<"gram-pos" | "gram-neg">("gram-pos");
  const [appliedSteps, setAppliedSteps] = useState<string[]>([]);
  const [selectedMedia, setSelectedMedia] = useState("Nutrient Agar (NA)");
  const [antibioticConc, setAntibioticConc] = useState(16);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleApplyGramStep = (id: string) => {
    if (!appliedSteps.includes(id)) {
      setAppliedSteps((prev) => [...prev, id]);
    }
  };

  const gramOrderCorrect =
    appliedSteps.length === 4 &&
    appliedSteps.every((s, idx) => s === GRAM_STEPS[idx].id);

  // Illustrative MIC threshold = 8 ug/mL
  const isInhibited = antibioticConc >= 8;
  const inhibitionZoneMm = isInhibited
    ? Math.round(14 + Math.log2(antibioticConc / 4) * 5)
    : 6;

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "microbiology",
      parameters: {
        Topik: tab === "gram" ? "Pewarnaan Gram" : tab === "media" ? "Media & Aseptis" : "Uji KHM / Difusi",
        Media: selectedMedia,
        "Konsentrasi Uji (µg/mL)": antibioticConc,
      },
      materialsUsed: ["Laminar Air Flow (Simulasi)", selectedMedia, "Reagen Pewarnaan Gram"],
      calculationResults: {
        "Urutan Pewarnaan Gram": gramOrderCorrect ? "Sesuai Prosedur" : "Belum Lengkap",
        "Diameter Zona Bening (mm)": inhibitionZoneMm,
      },
      outcomeSummary: `Simulasi Mikrobiologi (${tab}) selesai dengan batas keamanan edukatif.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice variant="warning" title="Batasan Keamanan Edukatif Mikrobiologi">
        Simulasi ini bersifat ilustratif untuk mempelajari prinsip pewarnaan Gram, pemilihan media, teknik aseptis, dan pembacaan KHM sesuai Farmakope Indonesia VI. Tidak menyediakan protokol penumbuhan patogen berisiko tinggi.
      </ScientificNotice>

      <div className="flex flex-wrap gap-2">
        {[
          { id: "gram", label: "Pewarnaan Gram" },
          { id: "media", label: "Media Kultur & Teknik Aseptis" },
          { id: "mic", label: "Uji KHM & Zona Hambat" },
        ].map((t) => (
          <Button
            key={t.id}
            size="sm"
            variant={tab === t.id ? "primary" : "outline"}
            onClick={() => {
              setTab(t.id as typeof tab);
              setSavedNotice(false);
            }}
          >
            <Dna className="h-3.5 w-3.5" />
            {t.label}
          </Button>
        ))}
      </div>

      {tab === "gram" && (
        <div className="grid lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-5 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-brand-primary">Prosedur Pewarnaan Gram</h3>
              <Button size="sm" variant="ghost" onClick={() => setAppliedSteps([])}>
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </Button>
            </div>

            <Select
              label="Preparat Ilustratif"
              value={gramType}
              onChange={(e) => setGramType(e.target.value as typeof gramType)}
            >
              <option value="gram-pos">Bakteri Gram Positif (Kokus berkoloni)</option>
              <option value="gram-neg">Bakteri Gram Negatif (Basil / Batang)</option>
            </Select>

            <div className="space-y-2">
              <p className="text-xs font-medium">Klik Reagen Secara Berurutan (1 → 4):</p>
              <div className="grid grid-cols-1 gap-2">
                {GRAM_STEPS.map((st) => {
                  const done = appliedSteps.includes(st.id);
                  return (
                    <Button
                      key={st.id}
                      size="sm"
                      variant={done ? "secondary" : "outline"}
                      className="justify-start"
                      onClick={() => handleApplyGramStep(st.id)}
                    >
                      {done ? "✓ " : ""}{st.label}
                    </Button>
                  );
                })}
              </div>
            </div>
          </Card>

          <Card className="lg:col-span-7 p-5 flex flex-col items-center justify-center space-y-4">
            <div className="w-56 h-56 rounded-full border-4 border-[#25332F] bg-[#F4F6F0] flex items-center justify-center">
              <svg viewBox="0 0 180 180" className="w-44 h-44">
                {appliedSteps.length === 0 ? (
                  <text x="90" y="95" textAnchor="middle" fontSize="11" fill="#5C6D67">
                    Belum diwarnai
                  </text>
                ) : gramType === "gram-pos" ? (
                  <g
                    fill={
                      appliedSteps.includes("cv") ? "#5E35B1" : "#9E9E9E"
                    }
                  >
                    <circle cx="65" cy="70" r="9" />
                    <circle cx="80" cy="64" r="9" />
                    <circle cx="74" cy="82" r="9" />
                    <circle cx="110" cy="105" r="9" />
                    <circle cx="122" cy="96" r="9" />
                    <circle cx="116" cy="116" r="9" />
                  </g>
                ) : (
                  <g
                    fill={
                      appliedSteps.includes("saf")
                        ? "#D84B7A"
                        : appliedSteps.includes("alc")
                        ? "#CFD8DC"
                        : "#5E35B1"
                    }
                  >
                    <rect x="52" y="65" width="26" height="9" rx="4.5" transform="rotate(-15 52 65)" />
                    <rect x="96" y="80" width="26" height="9" rx="4.5" transform="rotate(20 96 80)" />
                    <rect x="70" y="114" width="26" height="9" rx="4.5" transform="rotate(-8 70 114)" />
                  </g>
                )}
              </svg>
            </div>
            <div className="text-center text-xs space-y-1">
              {gramOrderCorrect ? (
                <Badge variant="success">
                  {gramType === "gram-pos"
                    ? "Gram Positif (Ungu) — Dinding peptidoglikan tebal mempertahankan kompleks Kristal Violet-Iodin."
                    : "Gram Negatif (Merah Muda) — Lapisan lipid terlarut alkohol lalu menyerap Safranin."}
                </Badge>
              ) : (
                <p className="text-brand-muted">
                  Selesaikan seluruh 4 langkah pewarnaan berurutan untuk melihat interpretasi akhir.
                </p>
              )}
            </div>
          </Card>
        </div>
      )}

      {tab === "media" && (
        <Card className="p-5 space-y-4">
          <h3 className="text-sm font-bold text-brand-primary">
            Pemilihan Media Kultur & Prinsip Ruang Aseptis
          </h3>
          <Select
            label="Pilih Media Pertumbuhan"
            value={selectedMedia}
            onChange={(e) => setSelectedMedia(e.target.value)}
          >
            <option value="Nutrient Agar (NA)">Nutrient Agar (NA) — Media Umum Bakteri</option>
            <option value="Potato Dextrose Agar (PDA)">Potato Dextrose Agar (PDA) — Media Kapang & Khamir</option>
            <option value="Tryptic Soy Broth (TSB) / FTM">TSB & Fluid Thioglycollate Medium — Uji Sterilitas FI VI</option>
            <option value="MacConkey Agar">MacConkey Agar — Selektif & Diferensial Bakteri Gram Negatif</option>
          </Select>
          <div className="rounded-xl bg-brand-bg p-4 text-xs space-y-2">
            <p>
              <strong>Fungsi {selectedMedia}:</strong>{" "}
              {selectedMedia.includes("PDA")
                ? "Digunakan dalam Uji Batas Mikroba (Angka Kapang Khamir / AKK) pada suhu inkubasi 20–25°C selama 5 hari."
                : selectedMedia.includes("TSB")
                ? "Sesuai Farmakope Indonesia VI untuk Uji Sterilitas sediaan parenteral guna mendeteksi bakteri aerob/anaerob dan fungi."
                : selectedMedia.includes("MacConkey")
                ? "Mengandung garam empedu & kristal violet untuk menghambat Gram positif serta memfermentasi laktosa."
                : "Media umum untuk perhitungan Angka Lempeng Total (ALT) bakteri aerob pada suhu 30–35°C."}
            </p>
            <p className="text-brand-muted">
              Pengerjaan di Laminar Air Flow (LAF) wajib menyalakan blower minimal 15 menit sebelum kerja dan mensterilkan permukaan kerja dengan etanol 70%.
            </p>
          </div>
        </Card>
      )}

      {tab === "mic" && (
        <div className="grid lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-5 p-5 space-y-4">
            <h3 className="text-sm font-bold text-brand-primary">
              Simulasi Uji KHM & Difusi Cakram (Ilustratif)
            </h3>
            <Select
              label="Konsentrasi Antibiotik Uji (µg/mL)"
              value={antibioticConc}
              onChange={(e) => setAntibioticConc(Number(e.target.value))}
            >
              {[2, 4, 8, 16, 32, 64].map((c) => (
                <option key={c} value={c}>
                  {c} µg/mL
                </option>
              ))}
            </Select>
            <div className="rounded-xl bg-brand-bg p-3 text-xs space-y-1">
              <p>
                Status Tabung Dilusi:{" "}
                <Badge variant={isInhibited ? "success" : "warning"}>
                  {isInhibited ? "Jernih (Pertumbuhan Terhambat)" : "Keruh (Masih Ada Pertumbuhan)"}
                </Badge>
              </p>
              <p className="pt-1 text-brand-muted">
                Diameter Zona Bening Difusi Cakram: <strong>{inhibitionZoneMm} mm</strong>
              </p>
            </div>
          </Card>

          <Card className="lg:col-span-7 p-5 flex items-center justify-center">
            <svg viewBox="0 0 220 220" className="w-52 h-52">
              <circle cx="110" cy="110" r="95" fill="#EDE3B8" stroke="#153D35" strokeWidth="3" />
              <circle
                cx="110"
                cy="110"
                r={inhibitionZoneMm * 1.8}
                fill="#F7F8F5"
                stroke="#A8C3B0"
                strokeDasharray="3 3"
              />
              <circle cx="110" cy="110" r="10" fill="#FFFFFF" stroke="#153D35" strokeWidth="1.5" />
              <text x="110" y="113" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#153D35">
                {antibioticConc}
              </text>
            </svg>
          </Card>
        </div>
      )}

      <div className="flex justify-end">
        <Button onClick={handleSave}>
          {savedNotice ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Hasil Mikrobiologi Tersimpan
            </>
          ) : (
            <>
              <BookmarkCheck className="h-4 w-4" />
              Simpan Pengamatan ke Canvas
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
