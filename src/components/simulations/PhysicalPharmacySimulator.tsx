"use client";

import React, { useMemo, useState } from "react";
import { BookmarkCheck, CheckCircle2, Gauge } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge, Button, Card, Input, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

type TopicTab = "dissolution" | "rheology" | "surface_tension" | "micromeritics";

export function PhysicalPharmacySimulator({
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
  const [topic, setTopic] = useState<TopicTab>("dissolution");
  const [savedNotice, setSavedNotice] = useState(false);

  // Dissolution vars
  const [rpm, setRpm] = useState(50);
  const [tempC, setTempC] = useState(37);

  // Rheology vars
  const [flowModel, setFlowModel] = useState<"newtonian" | "pseudoplastic" | "dilatant">(
    "pseudoplastic"
  );

  // Surface tension (surfactant Tween 80 concentration % b/v)
  const [surfConc, setSurfConc] = useState(0.05);

  // Micromeritics
  const [bulkDensity, setBulkDensity] = useState(0.48);
  const [tappedDensity, setTappedDensity] = useState(0.58);

  const dissolutionData = useMemo(() => {
    const k = 0.045 * (rpm / 50) * (1 + (tempC - 37) * 0.04);
    return [0, 5, 10, 15, 20, 30, 45, 60].map((t) => ({
      time: t,
      dissolved: Number(Math.min(100, 100 * (1 - Math.exp(-k * t))).toFixed(1)),
    }));
  }, [rpm, tempC]);

  const rheologyData = useMemo(() => {
    return [10, 20, 40, 60, 80, 100, 120].map((shearRate) => {
      let shearStress = shearRate * 0.45;
      if (flowModel === "pseudoplastic") {
        shearStress = Math.pow(shearRate, 0.62) * 3.1;
      } else if (flowModel === "dilatant") {
        shearStress = Math.pow(shearRate, 1.32) * 0.14;
      }
      return {
        rate: shearRate,
        stress: Number(shearStress.toFixed(1)),
      };
    });
  }, [flowModel]);

  const surfaceData = useMemo(() => {
    // CMC around 0.08%
    const pts: { conc: number; gamma: number }[] = [];
    for (let c = 0; c <= 0.2; c += 0.02) {
      const cc = Number(c.toFixed(2));
      const g = cc <= 0.08 ? 72.8 - (cc / 0.08) * 34 : 38.8 - (cc - 0.08) * 5;
      pts.push({ conc: cc, gamma: Number(g.toFixed(1)) });
    }
    return pts;
  }, []);

  const currentGamma = useMemo(() => {
    return surfConc <= 0.08
      ? Number((72.8 - (surfConc / 0.08) * 34).toFixed(1))
      : Number((38.8 - (surfConc - 0.08) * 5).toFixed(1));
  }, [surfConc]);

  const carrIndex = useMemo(() => {
    if (tappedDensity <= 0) return 0;
    return Number((((tappedDensity - bulkDensity) / tappedDensity) * 100).toFixed(2));
  }, [bulkDensity, tappedDensity]);

  const hausner = useMemo(() => {
    if (bulkDensity <= 0) return 0;
    return Number((tappedDensity / bulkDensity).toFixed(2));
  }, [bulkDensity, tappedDensity]);

  const flowCategory =
    carrIndex <= 10
      ? "Sangat Baik (Excellent)"
      : carrIndex <= 15
      ? "Baik (Good)"
      : carrIndex <= 20
      ? "Cukup (Fair)"
      : carrIndex <= 25
      ? "Kurang (Passable)"
      : "Buruk (Poor — butuh glidan)";

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "physical_pharmacy",
      parameters:
        topic === "dissolution"
          ? { Topik: "Uji Disolusi", "Kecepatan (rpm)": rpm, "Suhu (°C)": tempC }
          : topic === "rheology"
          ? { Topik: "Rheologi", "Model Aliran": flowModel }
          : topic === "surface_tension"
          ? { Topik: "Tegangan Permukaan", "Konsentrasi Surfaktan (%)": surfConc }
          : {
              Topik: "Mikromeritik",
              "Bobot Jenis Ruah (g/mL)": bulkDensity,
              "Bobot Jenis Mampat (g/mL)": tappedDensity,
            },
      materialsUsed: ["Modul Simulasi Farmasi Fisika"],
      calculationResults:
        topic === "dissolution"
          ? { "Q30 (%)": dissolutionData.find((d) => d.time === 30)?.dissolved ?? 0 }
          : topic === "surface_tension"
          ? { "Tegangan Permukaan (mN/m)": currentGamma }
          : topic === "micromeritics"
          ? { "Indeks Carr (%)": carrIndex, "Rasio Hausner": hausner }
          : { Model: flowModel },
      outcomeSummary: `Eksperimen Farmasi Fisika (${topic}) selesai dan tersimpan.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice variant="info" title="Simulator Farmasi Fisika Multi-Topik">
        Ubah variabel eksperimen di bawah ini untuk mengamati perubahan kurva fisikokimia secara real-time beserta hasil perhitungan dan interpretasinya.
      </ScientificNotice>

      <div className="flex flex-wrap gap-2">
        {[
          { id: "dissolution", label: "Uji Disolusi (USP II)" },
          { id: "rheology", label: "Viskositas & Rheologi" },
          { id: "surface_tension", label: "Tegangan Permukaan (CMC)" },
          { id: "micromeritics", label: "Mikromeritik (Aliran Serbuk)" },
        ].map((t) => (
          <Button
            key={t.id}
            size="sm"
            variant={topic === t.id ? "primary" : "outline"}
            onClick={() => {
              setTopic(t.id as TopicTab);
              setSavedNotice(false);
            }}
          >
            <Gauge className="h-3.5 w-3.5" />
            {t.label}
          </Button>
        ))}
      </div>

      {topic === "dissolution" && (
        <div className="grid lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-4 p-5 space-y-4">
            <h3 className="text-sm font-bold text-brand-primary">Variabel Uji Disolusi</h3>
            <label className="block space-y-1 text-xs">
              <div className="flex justify-between font-medium">
                <span>Kecepatan Dayung (rpm)</span>
                <span className="font-mono">{rpm} rpm</span>
              </div>
              <input
                type="range"
                min={25}
                max={100}
                step={5}
                value={rpm}
                onChange={(e) => setRpm(Number(e.target.value))}
                className="w-full accent-brand-primary"
              />
            </label>
            <label className="block space-y-1 text-xs">
              <div className="flex justify-between font-medium">
                <span>Suhu Media Disolusi (°C)</span>
                <span className="font-mono">{tempC} °C</span>
              </div>
              <input
                type="range"
                min={25}
                max={42}
                step={1}
                value={tempC}
                onChange={(e) => setTempC(Number(e.target.value))}
                className="w-full accent-brand-primary"
              />
            </label>
            <div className="rounded-xl bg-brand-bg p-3 text-xs space-y-1">
              <p>
                % Terdisolusi pada t = 30 mnt (Q30):{" "}
                <strong className="text-brand-primary">
                  {dissolutionData.find((d) => d.time === 30)?.dissolved}%
                </strong>
              </p>
              <p className="text-brand-muted">
                Sesuai hukum Noyes-Whitney, peningkatan rpm menipiskan lapisan difusi stagnan sehingga laju disolusi meningkat.
              </p>
            </div>
          </Card>
          <Card className="lg:col-span-8 p-5">
            <h3 className="text-sm font-bold text-brand-primary mb-3">
              Profil Pelepasan Obat (% Terdisolusi vs Menit)
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dissolutionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                  <XAxis dataKey="time" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <ReferenceLine y={80} stroke="#D99B26" strokeDasharray="4 4" label="Q = 80%" />
                  <Line type="monotone" dataKey="dissolved" name="% Terdisolusi" stroke="#153D35" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {topic === "rheology" && (
        <div className="grid lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-4 p-5 space-y-4">
            <h3 className="text-sm font-bold text-brand-primary">Pilih Tipe Aliran</h3>
            <Select
              label="Perilaku Rheologi Sediaan"
              value={flowModel}
              onChange={(e) => setFlowModel(e.target.value as typeof flowModel)}
            >
              <option value="newtonian">Newtonian (Larutan Sejati)</option>
              <option value="pseudoplastic">Pseudoplastik / Shear-Thinning (Gel & Suspensi)</option>
              <option value="dilatant">Dilatan / Shear-Thickening (Pasta Tinggi Padatan)</option>
            </Select>
            <p className="text-xs text-brand-muted leading-relaxed">
              {flowModel === "newtonian"
                ? "Viskositas konstan tidak bergantung laju geser (hubungan linear)."
                : flowModel === "pseudoplastic"
                ? "Viskositas menurun saat laju geser meningkat (mudah dituang/dioleskan)."
                : "Viskositas meningkat saat diberikan gaya geser tinggi."}
            </p>
          </Card>
          <Card className="lg:col-span-8 p-5">
            <h3 className="text-sm font-bold text-brand-primary mb-3">
              Reogram (Shear Stress vs Shear Rate)
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={rheologyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                  <XAxis dataKey="rate" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="stress" name="Shear Stress (Pa)" stroke="#153D35" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {topic === "surface_tension" && (
        <div className="grid lg:grid-cols-12 gap-5">
          <Card className="lg:col-span-4 p-5 space-y-4">
            <h3 className="text-sm font-bold text-brand-primary">Penambahan Surfaktan (Tween 80)</h3>
            <label className="block space-y-1 text-xs">
              <div className="flex justify-between font-medium">
                <span>Konsentrasi Surfaktan (% b/v)</span>
                <span className="font-mono">{surfConc.toFixed(2)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={0.2}
                step={0.01}
                value={surfConc}
                onChange={(e) => setSurfConc(Number(e.target.value))}
                className="w-full accent-brand-primary"
              />
            </label>
            <div className="rounded-xl bg-brand-bg p-3 text-xs space-y-1">
              <p>
                Tegangan Permukaan Terukur:{" "}
                <strong className="text-brand-primary">{currentGamma} mN/m</strong>
              </p>
              <p className="text-brand-muted">
                Titik CMC (Critical Micelle Concentration) ≈ 0,08%: setelah CMC tercapai, penurunan tegangan permukaan melandai.
              </p>
            </div>
          </Card>
          <Card className="lg:col-span-8 p-5">
            <h3 className="text-sm font-bold text-brand-primary mb-3">
              Kurva Penurunan Tegangan Permukaan vs Konsentrasi Surfaktan
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={surfaceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                  <XAxis dataKey="conc" tick={{ fontSize: 11 }} />
                  <YAxis domain={[30, 80]} tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <ReferenceLine x={0.08} stroke="#D99B26" strokeDasharray="4 4" label="CMC" />
                  <Line type="monotone" dataKey="gamma" name="γ (mN/m)" stroke="#153D35" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      )}

      {topic === "micromeritics" && (
        <Card className="p-5 space-y-4">
          <h3 className="text-sm font-bold text-brand-primary">
            Evaluasi Sifat Alir Serbuk (Indeks Kompresibilitas Carr & Rasio Hausner)
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input
              label="Bobot Jenis Ruah / Bulk Density (g/mL)"
              type="number"
              step="0.01"
              value={bulkDensity}
              onChange={(e) => setBulkDensity(Math.max(0.1, Number(e.target.value) || 0.1))}
            />
            <Input
              label="Bobot Jenis Mampat / Tapped Density (g/mL)"
              type="number"
              step="0.01"
              value={tappedDensity}
              onChange={(e) => setTappedDensity(Math.max(0.1, Number(e.target.value) || 0.1))}
            />
          </div>
          <div className="grid sm:grid-cols-3 gap-4 rounded-xl bg-brand-bg p-4 text-xs">
            <div>
              <p className="text-brand-muted">Indeks Kompresibilitas Carr</p>
              <p className="text-xl font-bold text-brand-primary">{carrIndex}%</p>
            </div>
            <div>
              <p className="text-brand-muted">Rasio Hausner (ρ_tapped / ρ_bulk)</p>
              <p className="text-xl font-bold text-brand-primary">{hausner}</p>
            </div>
            <div>
              <p className="text-brand-muted">Interpretasi Sifat Alir</p>
              <Badge variant={carrIndex <= 20 ? "success" : "warning"} className="mt-1">
                {flowCategory}
              </Badge>
            </div>
          </div>
        </Card>
      )}

      <div className="flex justify-end">
        <Button onClick={handleSave}>
          {savedNotice ? (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Hasil Farmasi Fisika Tersimpan
            </>
          ) : (
            <>
              <BookmarkCheck className="h-4 w-4" />
              Simpan Eksperimen ke Canvas
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
