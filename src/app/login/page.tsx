"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FlaskConical, Lock, Mail, UserCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Badge, Button, Card, Input, ScientificNotice } from "@/components/ui/Primitives";

export default function LoginPage() {
  const router = useRouter();
  const { login, quickDemoLogin, authMode } = useAuth();
  const [email, setEmail] = useState("mahasiswa@pharmlab.id");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (!res.ok) {
      setError(res.error ?? "Gagal masuk.");
      return;
    }
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-brand-bg lab-grid-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-5">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="h-11 w-11 rounded-2xl bg-brand-primary text-white flex items-center justify-center shadow-sm">
              <FlaskConical className="h-6 w-6" />
            </div>
            <div className="text-left">
              <p className="text-xl font-bold text-brand-primary leading-none">PHARMLAB</p>
              <p className="text-xs text-brand-muted">Virtual Pharmacy Laboratory</p>
            </div>
          </Link>
        </div>

        <Card className="p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-lg font-bold text-brand-primary">Masuk ke Akun Anda</h1>
              <p className="text-xs text-brand-muted">
                Akses Personal Lab Canvas, 15 mata kuliah, dan kuis praktikum.
              </p>
            </div>
            <Badge variant="mint">{authMode === "supabase" ? "Supabase" : "Mode Demo"}</Badge>
          </div>

          {error && (
            <div className="rounded-xl border border-brand-error/30 bg-brand-error-bg px-3.5 py-2.5 text-xs text-brand-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <Input
              label="Email Institusi / Mahasiswa"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@farmasi.ac.id"
              required
            />
            <Input
              label="Kata Sandi"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <Button type="submit" className="w-full" size="lg" disabled={loading}>
              <Lock className="h-4 w-4" />
              {loading ? "Memverifikasi..." : "Masuk ke Laboratorium"}
            </Button>
          </form>

          <div className="border-t border-brand-border pt-4 space-y-2.5">
            <p className="text-xs font-medium text-brand-muted flex items-center gap-1.5">
              <UserCheck className="h-3.5 w-3.5 text-brand-primary" />
              Akses Cepat Akun Demo (Uji Peran RBAC):
            </p>
            <div className="grid grid-cols-3 gap-2">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  quickDemoLogin("student");
                  router.push("/dashboard");
                }}
              >
                Mahasiswa
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  quickDemoLogin("lecturer");
                  router.push("/lecturer");
                }}
              >
                Dosen
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  quickDemoLogin("admin");
                  router.push("/admin");
                }}
              >
                Admin CMS
              </Button>
            </div>
          </div>

          <ScientificNotice variant="info">
            Setiap mahasiswa memiliki <strong>Personal Lab Canvas</strong> privat yang terisolasi berdasarkan ID pengguna. Mahasiswa tidak dapat mengakses menu Admin CMS.
          </ScientificNotice>

          <p className="text-center text-xs text-brand-muted">
            Belum punya akun?{" "}
            <Link href="/register" className="font-semibold text-brand-primary hover:underline">
              Daftar Akun Mahasiswa
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
