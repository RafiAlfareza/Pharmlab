"use client";

import React, { useMemo, useState } from "react";
import { BookmarkCheck, CheckCircle2, TrendingUp } from "lucide-react";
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
import { Badge, Button, Card, Input, ScientificNotice } from "@/components/ui/Primitives";
import { useLabData } from "@/context/LabDataContext";

const PREP_STEPS = [
  "1. Pengambilan sampel darah vena ke tabung antikoagulan EDTA",
  "2. Sentrifugasi (3.000 rpm, 10 menit) untuk memisahkan fraksi plasma",
  "3. Ekstraksi / pengendapan protein plasma dengan asetonitril dingin + vortex",
  "4. Pengambilan supernatan dan filtrasi membran PTFE 0,22 µm",
  "5. Injeksi ke sistem KCKT-UV untuk penentuan kurva Cp vs waktu",
];

export function PharmacokineticsSimulator({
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
  const [prepDone, setPrepDone] = useState<number[]>([0, 1]);
  const [doseMg, setDoseMg] = useState(500);
  const [fBio, setFBio] = useState(0.85);
  const [ka, setKa] = useState(1.4); // /h
  const [ke, setKe] = useState(0.22); // /h
  const [vdL, setVdL] = useState(28); // L
  const [savedNotice, setSavedNotice] = useState(false);

  const togglePrep = (idx: number) => {
    setPrepDone((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
    );
  };

  // Analytical 1-compartment oral equations
  const pk = useMemo(() => {
    const safeKa = Math.abs(ka - ke) < 0.05 ? ke + 0.1 : ka;
    const tmax = Math.log(safeKa / ke) / (safeKa - ke);
    const cmax =
      ((fBio * doseMg * safeKa) / (vdL * (safeKa - ke))) *
      (Math.exp(-ke * tmax) - Math.exp(-safeKa * tmax));
    const tHalf = 0.693 / ke;
    const cl = ke * vdL;
    const auc = (fBio * doseMg) / cl;
    return {
      tmax: Number(tmax.toFixed(2)),
      cmax: Number(cmax.toFixed(2)),
      tHalf: Number(tHalf.toFixed(2)),
      cl: Number(cl.toFixed(2)),
      auc: Number(auc.toFixed(2)),
      safeKa,
    };
  }, [doseMg, fBio, ka, ke, vdL]);

  const curveData = useMemo(() => {
    const pts: { t: number; cp: number }[] = [];
    for (let t = 0; t <= 24; t += 0.5) {
      const cp =
        ((fBio * doseMg * pk.safeKa) / (vdL * (pk.safeKa - ke))) *
        (Math.exp(-ke * t) - Math.exp(-pk.safeKa * t));
      pts.push({ t, cp: Math.max(0, Number(cp.toFixed(2))) });
    }
    return pts;
  }, [doseMg, fBio, ke, vdL, pk.safeKa]);

  const handleSave = () => {
    saveSimulationResult({
      courseId,
      courseName,
      moduleId,
      moduleTitle,
      simulationType: "pharmacokinetics",
      parameters: {
        "Dosis (mg)": doseMg,
        "Bioavailabilitas (F)": fBio,
        "ka (jam⁻¹)": ka,
        "ke (jam⁻¹)": ke,
        "Vd (L)": vdL,
      },
      materialsUsed: ["Plasma Uji (Simulasi)", "KCKT-UV Bioanalisis"],
      calculationResults: {
        "Cmax (mg/L)": pk.cmax,
        "Tmax (jam)": pk.tmax,
        "AUC0-inf (mg·jam/L)": pk.auc,
        "t1/2 (jam)": pk.tHalf,
        "Klirens Cl (L/jam)": pk.cl,
      },
      outcomeSummary: `Pemodelan ADME 1-kompartemen: Cmax=${pk.cmax} mg/L pada Tmax=${pk.tmax} jam, t1/2=${pk.tHalf} jam.`,
    });
    setSavedNotice(true);
  };

  return (
    <div className="space-y-5">
      <ScientificNotice variant="info" title="Simulator Bioanalisis & ADME Farmakokinetika">
        Selesaikan urutan preparasi sampel plasma di sebelah kiri, lalu eksplorasi parameter ADME untuk menghitung Cmax, Tmax, AUC, t1/2, dan Klirens secara otomatis.
      </ScientificNotice>

      <div className="grid lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-5 p-5 space-y-4">
          <h3 className="text-sm font-bold text-brand-primary">
            1. Alur Preparasi Sampel Bioanalisis
          </h3>
          <div className="space-y-1.5">
            {PREP_STEPS.map((st, idx) => {
              const checked = prepDone.includes(idx);
              return (
                <button
                  key={idx}
                  onClick={() => togglePrep(idx)}
                  className={`w-full rounded-xl border px-3 py-2 text-left text-xs ${
                    checked
                      ? "border-brand-primary bg-brand-accent/55 font-medium text-brand-primary"
                      : "border-brand-border text-brand-muted"
                  }`}
                >
                  {checked ? "✓ " : ""}{st}
                </button>
              );
            })}
          </div>

          <div className="border-t border-brand-border pt-3 space-y-3">
            <h3 className="text-sm font-bold text-brand-primary">
              2. Parameter Model 1-Kompartemen (ADME)
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Dosis Obat D (mg)"
                type="number"
                value={doseMg}
                onChange={(e) => setDoseMg(Math.max(10, Number(e.target.value) || 100))}
              />
              <Input
                label="Bioavailabilitas F (0–1)"
                type="number"
                step="0.05"
                min={0.1}
                max={1}
                value={fBio}
                onChange={(e) => setFBio(Math.min(1, Math.max(0.05, Number(e.target.value) || 0.8)))}
              />
              <Input
                label="Konstanta Absorpsi ka (/jam)"
                type="number"
                step="0.1"
                value={ka}
                onChange={(e) => setKa(Math.max(0.2, Number(e.target.value) || 1))}
              />
              <Input
                label="Konstanta Eliminasi ke (/jam)"
                type="number"
                step="0.02"
                value={ke}
                onChange={(e) => setKe(Math.max(0.05, Number(e.target.value) || 0.2))}
              />
            </div>
            <Input
              label="Volume Distribusi Vd (Liter)"
              type="number"
              value={vdL}
              onChange={(e) => setVdL(Math.max(1, Number(e.target.value) || 20))}
            />
          </div>
        </Card>

        <div className="lg:col-span-7 space-y-5">
          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-brand-primary flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Kurva Konsentrasi Plasma vs Waktu (0–24 Jam)
              </h3>
              <Badge variant="mint">Preparasi: {prepDone.length}/5</Badge>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={curveData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E1E8E4" />
                  <XAxis dataKey="t" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <ReferenceLine y={5} stroke="#5C9476" strokeDasharray="4 4" label="MEC (5 mg/L)" />
                  <ReferenceLine y={20} stroke="#C24E4E" strokeDasharray="4 4" label="MTC (20 mg/L)" />
                  <Line type="monotone" dataKey="cp" name="Cp (mg/L)" stroke="#153D35" strokeWidth={2.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-5 space-y-3">
            <h3 className="text-sm font-bold text-brand-primary">Hasil Parameter Farmakokinetik</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-center">
              {[
                { label: "Cmax", val: `${pk.cmax} mg/L` },
                { label: "Tmax", val: `${pk.tmax} jam` },
                { label: "AUC₀₋∞", val: `${pk.auc} mg·j/L` },
                { label: "t₁/₂", val: `${pk.tHalf} jam` },
                { label: "Klirens (Cl)", val: `${pk.cl} L/jam` },
              ].map((m) => (
                <div key={m.label} className="rounded-xl border border-brand-border bg-brand-bg p-3">
                  <p className="text-[11px] text-brand-muted">{m.label}</p>
                  <p className="text-sm font-bold text-brand-primary font-mono mt-0.5">{m.val}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-2">
              <Button onClick={handleSave}>
                {savedNotice ? (
                  <>
                    <CheckCircle2 className="h-4 w-4" />
                    Data PK Tersimpan di Canvas
                  </>
                ) : (
                  <>
                    <BookmarkCheck className="h-4 w-4" />
                    Simpan Hasil PK ke Canvas
                  </>
                )}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
