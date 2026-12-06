"use client";

import React, { useState } from "react";
import { BookmarkCheck, CheckCircle2, FileText, MessageSquareHeart, ShieldAlert } from "lucide-react";
import { Badge, Button, Card, Input, ScientificNotice } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

interface RxCase {
  id: string;
  level: "Dasar" | "Menengah" | "Lanjut (PIO)";
  title: string;
  patientInfo: string;
  rxLines: string[];
  abbreviations: { abbr: string; meaning: string }[];
  screeningIssue: string;
  screeningOptions: string[];
  correctScreeningIdx: number;
  targetDosageForm: string;
  targetEquipment: string[];
  expectedTotalParacetamolMg?: number;
  pioPrompt?: {
    patientQuestion: string;
    choices: { text: string; score: number; feedback: string }[];
  };
}

const RX_CASES: RxCase[] = [
  {
    id: "rx-1",
    level: "Dasar",
    title: "Resep 1 — Serbuk Bagi Pediatrik (d.t.d.)",
    patientInfo: "An. Raka (6 tahun, 20 kg)",
    rxLines: [
      "R/ Parasetamol 250 mg",
      "   Klorfeniramin Maleat (CTM) 1 mg",
      "   Saccharum Lactis q.s.",
      "   m.f. pulv. d.t.d. No. X",
      "   S.t.d.d. pulv. I p.c.",
    ],
    abbreviations: [
      { abbr: "m.f. pulv. d.t.d. No. X", meaning: "Campur dan buatlah serbuk bagi masing-masing takaran sejumlah 10 bungkus" },
      { abbr: "S.t.d.d. pulv. I p.c.", meaning: "Tandai tiga kali sehari satu bungkus sesudah makan" },
      { abbr: "q.s.", meaning: "Quantum satis (secukupnya)" },
    ],
    screeningIssue: "Pemeriksaan jenis penimbangan d.t.d. dan kelayakan etiket",
    screeningOptions: [
      "Karena ada d.t.d. No. X, bobot Parasetamol ditimbang 250 mg × 10 = 2.500 mg (2,5 g) dengan etiket putih.",
      "Parasetamol cukup ditimbang 250 mg untuk seluruh 10 bungkus.",
      "Sediaan diserahkan dengan etiket biru karena termasuk obat luar.",
    ],
    correctScreeningIdx: 0,
    targetDosageForm: "Pulveres (Serbuk Bagi)",
    targetEquipment: ["Mortir & Stamper", "Timbangan Miligram", "Kertas Perkamen & Sudip"],
    expectedTotalParacetamolMg: 2500,
  },
  {
    id: "rx-2",
    level: "Menengah",
    title: "Resep 2 — Kapsul Antinyeri tanpa d.t.d.",
    patientInfo: "Ny. Sinta (34 tahun, 55 kg)",
    rxLines: [
      "R/ Asam Mefenamat 2.500 mg",
      "   Vitamin B1 100 mg",
      "   m.f. caps. No. X",
      "   S.p.r.n. caps. I p.c. (max 3 dd)",
    ],
    abbreviations: [
      { abbr: "m.f. caps. No. X", meaning: "Campur dan buatlah 10 kapsul (total bahan tertera untuk 10 kapsul)" },
      { abbr: "S.p.r.n.", meaning: "Signa pro re nata (bila perlu)" },
    ],
    screeningIssue: "Dosis Asam Mefenamat per kapsul (250 mg) tanpa tanda d.t.d.",
    screeningOptions: [
      "Tanpa d.t.d., penimbangan total tetap 2.500 mg untuk 10 kapsul (250 mg/kapsul), etiket putih.",
      "Harus dikalikan 10 menjadi 25.000 mg.",
      "Tidak boleh dimasukkan ke dalam cangkang kapsul.",
    ],
    correctScreeningIdx: 0,
    targetDosageForm: "Kapsul",
    targetEquipment: ["Mortir & Stamper", "Cangkang Kapsul", "Sudip"],
    expectedTotalParacetamolMg: 2500,
  },
  {
    id: "rx-3",
    level: "Lanjut (PIO)",
    title: "Resep 3 — Skrining Interaksi Obat & Konseling PIO",
    patientInfo: "Tn. Hendra (58 tahun, Hipertensi & Dislipidemia)",
    rxLines: [
      "R/ Simvastatin 20 mg No. XXX",
      "   S.1.d.d. tab I o.n.",
      "R/ Gemfibrozil 600 mg No. LX",
      "   S.2.d.d. tab I a.c.",
    ],
    abbreviations: [
      { abbr: "o.n.", meaning: "Omni nocte (setiap malam sebelum tidur)" },
      { abbr: "a.c.", meaning: "Ante coenam (sebelum makan)" },
    ],
    screeningIssue: "Deteksi interaksi obat mayor pada skrining klinis resep",
    screeningOptions: [
      "Interaksi mayor Simvastatin + Gemfibrozil meningkatkan risiko miopati/rhabdomiolisis — wajib klarifikasi ke dokter penulis resep.",
      "Tidak ada interaksi bermakna; kedua obat langsung diserahkan tanpa catatan.",
      "Simvastatin sebaiknya diminum pagi hari bersama antasida.",
    ],
    correctScreeningIdx: 0,
    targetDosageForm: "Tablet Konvensional",
    targetEquipment: ["Lembar Skrining Resep", "Referensi PIONAS/DIH"],
    pioPrompt: {
      patientQuestion:
        "Pasien bertanya: 'Bu/Pak Apoteker, kenapa dokter meresepkan obat kolesterol ini diminum malam hari, dan apakah aman diminum bersamaan?'",
      choices: [
        {
          text: "Jelaskan bahwa sintesis kolesterol hati puncak terjadi malam hari sehingga Simvastatin optimal malam hari, namun karena ada potensi interaksi otot dengan Gemfibrozil, Anda menghubungi dokter untuk konfirmasi alternatif (mis. fenofibrat/penyesuaian terapi) serta mengedukasi tanda nyeri otot.",
          score: 100,
          feedback:
            "Sangat tepat! Menjawab mekanisme waktu minum, melakukan klarifikasi DRP ke dokter, dan memberi edukasi monitoring efek samping.",
        },
        {
          text: "Sampaikan minum saja keduanya malam hari berbarengan agar praktis.",
          score: 30,
          feedback:
            "Kurang tepat: kombinasi langsung tanpa klarifikasi mengabaikan risiko interaksi mayor miopati.",
        },
      ],
    },
  },
];

export function PrescriptionCompoundingSimulator({
  courseId,
  courseName,
  moduleId,
  moduleTitle,
  preset = "farset-1",
}: {
  courseId: string;
  courseName: string;
  moduleId: string;
  moduleTitle: string;
  preset?: string;
}) {
  const { saveSimulationResult } = useLabData();
  const isFarset2 = preset.includes("farset-2");
  const [caseId, setCaseId] = useState(isFarset2 ? "rx-3" : "rx-1");
  const activeCase = RX_CASES.find((c) => c.id === caseId) ?? RX_CASES[0];

  const [selectedScreenIdx, setSelectedScreenIdx] = useState<number | null>(null);
  const [calcInputMg, setCalcInputMg] = useState("2500");
  const [selectedEquipment, setSelectedEquipment] = useState<string[]>([]);
  const [pioChoiceIdx, setPioChoiceIdx] = useState<number | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const toggleEquip = (eq: string) => {
    setSelectedEquipment((prev) =>
      prev.includes(eq) ? prev.filter((x) => x !== eq) : [...prev, eq]
    );
  };

  const screeningCorrect = selectedScreenIdx === activeCase.correctScreeningIdx;
  const calcCorrect = activeCase.expectedTotalParacetamolMg
    ? Math.abs(Number(calcInputMg) - activeCase.expectedTotalParacetamolMg) <= 10
    : true;

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "prescription",
      parameters: {
        Kasus: activeCase.title,
        Pasien: activeCase.patientInfo,
        Sediaan: activeCase.targetDosageForm,
      },
      materialsUsed: selectedEquipment.length ? selectedEquipment : activeCase.targetEquipment,
      calculationResults: {
        "Skrining Resep": screeningCorrect ? "Tepat" : "Perlu Tinjauan",
        "Total Penimbangan (mg)": activeCase.expectedTotalParacetamolMg ?? "Verifikasi Klinis",
        "Skor PIO":
          activeCase.pioPrompt && pioChoiceIdx !== null
            ? `${activeCase.pioPrompt.choices[pioChoiceIdx].score}/100`
            : "N/A",
      },
      outcomeSummary: `Simulasi resep ${activeCase.title} diselesaikan (${screeningCorrect ? "Skrining Benar" : "Perlu Koreksi"}).`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice variant="info" title="Laboratorium Resep Virtual & PIO">
        Pelajari resep dokter, terjemahkan singkatan Latin, lakukan skrining administratif-farmasetis-klinis, hitung kebutuhan bahan, dan latih Pelayanan Informasi Obat (PIO).
      </ScientificNotice>

      <div className="flex flex-wrap gap-2">
        {RX_CASES.map((rc) => (
          <Button
            key={rc.id}
            size="sm"
            variant={caseId === rc.id ? "primary" : "outline"}
            onClick={() => {
              setCaseId(rc.id);
              setSelectedScreenIdx(null);
              setPioChoiceIdx(null);
              setSavedNotice(false);
            }}
          >
            <FileText className="h-3.5 w-3.5" />
            {rc.level}: {rc.title.split("—")[0]}
          </Button>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-5">
        {/* Prescription Sheet */}
        <Card className="lg:col-span-5 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-brand-border pb-3">
            <div>
              <Badge variant="mint">{activeCase.level}</Badge>
              <h3 className="mt-1.5 text-sm font-bold text-brand-primary">
                {activeCase.title}
              </h3>
              <p className="text-xs text-brand-muted">Pro: {activeCase.patientInfo}</p>
            </div>
          </div>

          <div className="rounded-xl border border-brand-secondary/70 bg-[#FCFDFB] p-4 font-mono text-xs space-y-1.5 text-brand-primary">
            {activeCase.rxLines.map((line, i) => (
              <p key={i} className="whitespace-pre-wrap">
                {line}
              </p>
            ))}
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-brand-primary">
              Dekoder Singkatan Resep Latin:
            </p>
            <div className="space-y-1.5">
              {activeCase.abbreviations.map((ab) => (
                <div key={ab.abbr} className="rounded-lg bg-brand-bg px-3 py-2 text-xs">
                  <strong className="text-brand-primary">{ab.abbr}</strong>: {ab.meaning}
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Screening, Calculation, Compounding, PIO */}
        <div className="lg:col-span-7 space-y-4">
          <Card className="p-5 space-y-3">
            <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
              <ShieldAlert className="h-4 w-4" />
              1. Skrining Resep & Identifikasi Permasalahan
            </h3>
            <p className="text-xs text-brand-muted">{activeCase.screeningIssue}</p>
            <div className="space-y-2">
              {activeCase.screeningOptions.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedScreenIdx(idx)}
                  className={`w-full rounded-xl border p-3 text-left text-xs transition-all ${
                    selectedScreenIdx === idx
                      ? idx === activeCase.correctScreeningIdx
                        ? "border-brand-success bg-brand-success-bg text-brand-success font-medium"
                        : "border-brand-error bg-brand-error-bg text-brand-error"
                      : "border-brand-border hover:bg-brand-bg"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </Card>

          {activeCase.expectedTotalParacetamolMg && (
            <Card className="p-5 space-y-3">
              <h3 className="text-sm font-bold text-brand-primary">
                2. Verifikasi Perhitungan Penimbangan Zat Utama (mg) & Alat Peracikan
              </h3>
              <div className="grid sm:grid-cols-2 gap-3 items-end">
                <Input
                  label="Total Zat Utama yang Ditimbang (mg)"
                  type="number"
                  value={calcInputMg}
                  onChange={(e) => setCalcInputMg(e.target.value)}
                />
                <div className="text-xs">
                  {calcCorrect ? (
                    <Badge variant="success">Perhitungan Penimbangan Tepat ({activeCase.expectedTotalParacetamolMg} mg)</Badge>
                  ) : (
                    <Badge variant="warning">Periksa kembali faktor d.t.d. / jumlah sediaan</Badge>
                  )}
                </div>
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-brand-text">Pilih Alat yang Dibutuhkan:</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Mortir & Stamper",
                    "Timbangan Miligram",
                    "Kertas Perkamen & Sudip",
                    "Cangkang Kapsul",
                    "Buret Titrasi",
                  ].map((eq) => {
                    const active = selectedEquipment.includes(eq);
                    return (
                      <button
                        key={eq}
                        onClick={() => toggleEquip(eq)}
                        className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                          active
                            ? "border-brand-primary bg-brand-primary text-white"
                            : "border-brand-border bg-white text-brand-text"
                        }`}
                      >
                        {eq}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Card>
          )}

          {activeCase.pioPrompt && (
            <Card className="p-5 space-y-3">
              <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <MessageSquareHeart className="h-4 w-4" />
                2. Simulasi Role-Play Pelayanan Informasi Obat (PIO)
              </h3>
              <div className="rounded-xl bg-brand-bg p-3 text-xs italic text-brand-primary">
                {activeCase.pioPrompt.patientQuestion}
              </div>
              <div className="space-y-2">
                {activeCase.pioPrompt.choices.map((ch, idx) => (
                  <button
                    key={idx}
                    onClick={() => setPioChoiceIdx(idx)}
                    className={`w-full rounded-xl border p-3 text-left text-xs ${
                      pioChoiceIdx === idx
                        ? ch.score >= 80
                          ? "border-brand-success bg-brand-success-bg"
                          : "border-brand-warning bg-brand-warning-bg"
                        : "border-brand-border hover:bg-brand-bg"
                    }`}
                  >
                    <p className="font-medium text-brand-text">{ch.text}</p>
                    {pioChoiceIdx === idx && (
                      <p className="mt-1.5 text-[11px] font-semibold text-brand-primary">
                        Skor Rubrik: {ch.score}/100 — {ch.feedback}
                      </p>
                    )}
                  </button>
                ))}
              </div>
            </Card>
          )}

          <div className="flex justify-end">
            <Button onClick={handleSave}>
              {savedNotice ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Hasil Resep Tersimpan di Canvas
                </>
              ) : (
                <>
                  <BookmarkCheck className="h-4 w-4" />
                  Simpan Laporan Resep ke Canvas
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
