"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FlaskConical, UserPlus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button, Card, Input, Select } from "@/components/ui/Primitives";

const UNIVERSITIES = [
  "Universitas Indonesia",
  "Institut Teknologi Bandung",
  "Universitas Gadjah Mada",
  "Universitas Airlangga",
  "Universitas Padjadjaran",
  "Universitas Hasanuddin",
  "Universitas Brawijaya",
  "Universitas Diponegoro",
  "Universitas Sumatera Utara",
  "Lainnya (Perguruan Tinggi Farmasi Indonesia)",
];

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [fullName, setFullName] = useState("");
  const [nimOrNidn, setNimOrNidn] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [university, setUniversity] = useState(UNIVERSITIES[0]);
  const [studyProgram, setStudyProgram] = useState("S1 Farmasi");
  const [currentSemester, setCurrentSemester] = useState(3);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 6) {
      setError("Kata sandi minimal 6 karakter.");
      return;
    }
    setLoading(true);
    const res = await register({
      email,
      password,
      fullName,
      university,
      studyProgram,
      currentSemester,
      nimOrNidn,
      role: "student",
    });
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? "Pendaftaran gagal.");
      return;
    }
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-brand-bg lab-grid-bg flex items-center justify-center p-4 py-10">
      <div className="w-full max-w-lg space-y-5">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="h-11 w-11 rounded-2xl bg-brand-primary text-white flex items-center justify-center">
              <FlaskConical className="h-6 w-6" />
            </div>
            <div className="text-left">
              <p className="text-xl font-bold text-brand-primary leading-none">PHARMLAB</p>
              <p className="text-xs text-brand-muted">Pendaftaran Mahasiswa Farmasi</p>
            </div>
          </Link>
        </div>

        <Card className="p-6 space-y-4">
          <div>
            <h1 className="text-lg font-bold text-brand-primary">Buat Akun Mahasiswa</h1>
            <p className="text-xs text-brand-muted">
              Personal Lab Canvas pribadi akan dibuat otomatis setelah registrasi.
            </p>
          </div>

          {error && (
            <div className="rounded-xl border border-brand-error/30 bg-brand-error-bg px-3.5 py-2.5 text-xs text-brand-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid sm:grid-cols-2 gap-3">
              <Input
                label="Nama Lengkap"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="cth. Rizky Pratama"
                required
              />
              <Input
                label="NIM"
                value={nimOrNidn}
                onChange={(e) => setNimOrNidn(e.target.value)}
                placeholder="cth. 2306245102"
                required
              />
            </div>

            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@ui.ac.id"
              required
            />

            <Input
              label="Kata Sandi"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              required
            />

            <Select
              label="Universitas / Perguruan Tinggi"
              value={university}
              onChange={(e) => setUniversity(e.target.value)}
            >
              {UNIVERSITIES.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </Select>

            <div className="grid sm:grid-cols-2 gap-3">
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

            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              <UserPlus className="h-4 w-4" />
              {loading ? "Mendaftarkan..." : "Daftar & Masuk Laboratorium"}
            </Button>
          </form>

          <p className="text-center text-xs text-brand-muted">
            Sudah memiliki akun?{" "}
            <Link href="/login" className="font-semibold text-brand-primary hover:underline">
              Masuk di sini
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
