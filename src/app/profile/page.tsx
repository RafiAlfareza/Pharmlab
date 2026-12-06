"use client";

import React, { useState } from "react";
import { CheckCircle2, Settings, User } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { Badge, Button, Card, Input, ScientificNotice, Select } from "@/components/ui/Primitives";
import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const { user, updateProfile, authMode } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [nimOrNidn, setNimOrNidn] = useState(user?.nimOrNidn ?? "");
  const [university, setUniversity] = useState(user?.university ?? "");
  const [studyProgram, setStudyProgram] = useState(user?.studyProgram ?? "S1 Farmasi");
  const [currentSemester, setCurrentSemester] = useState(user?.currentSemester ?? 1);
  const [saved, setSaved] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({
      fullName,
      nimOrNidn,
      university,
      studyProgram,
      currentSemester,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppShell>
      <div className="max-w-2xl space-y-6">
        <div>
          <Badge variant="mint">Pengaturan Akun</Badge>
          <h1 className="mt-1 text-2xl font-bold text-brand-primary flex items-center gap-2">
            <Settings className="h-6 w-6" />
            Profile & Settings
          </h1>
          <p className="text-sm text-brand-muted">
            Kelola identitas akademik yang tampil pada dashboard dan ekspor laporan PDF praktikum.
          </p>
        </div>

        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-brand-border pb-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-2xl bg-brand-primary text-white flex items-center justify-center">
                <User className="h-6 w-6" />
              </div>
              <div>
                <p className="font-bold text-brand-primary">{user?.fullName}</p>
                <p className="text-xs text-brand-muted">{user?.email}</p>
              </div>
            </div>
            <Badge variant="outline">
              Peran: {user?.role?.toUpperCase()}
            </Badge>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <Input
                label="Nama Lengkap"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              <Input
                label="NIM / NIDN"
                value={nimOrNidn}
                onChange={(e) => setNimOrNidn(e.target.value)}
              />
            </div>

            <Input
              label="Universitas / Perguruan Tinggi"
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
            />

            <div className="grid sm:grid-cols-2 gap-4">
              <Select
                label="Program Studi"
                value={studyProgram}
                onChange={(e) => setStudyProgram(e.target.value)}
              >
                <option value="S1 Farmasi">S1 Farmasi</option>
                <option value="Profesi Apoteker">Profesi Apoteker</option>
                <option value="D3 Farmasi">D3 Farmasi</option>
              </Select>
              <Select
                label="Semester Saat Ini"
                value={currentSemester}
                onChange={(e) => setCurrentSemester(Number(e.target.value))}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
              </Select>
            </div>

            <Button type="submit">
              {saved ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Profil Berhasil Diperbarui
                </>
              ) : (
                "Simpan Perubahan Profil"
              )}
            </Button>
          </form>

          <ScientificNotice variant="info" title="Status Backend & Penyimpanan">
            Mode saat ini:{" "}
            <strong>
              {authMode === "supabase"
                ? "Supabase PostgreSQL + Auth Aktif"
                : "Mode Demo Lokal (isi .env.local dengan NEXT_PUBLIC_SUPABASE_URL & ANON_KEY untuk mengaktifkan Supabase Cloud)"}
            </strong>
            .
          </ScientificNotice>
        </Card>
      </div>
    </AppShell>
  );
}
