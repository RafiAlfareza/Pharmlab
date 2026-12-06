"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Award,
  BookOpen,
  Calculator,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  FolderOpen,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  NotebookPen,
  Settings,
  ShieldAlert,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Primitives";

const MAIN_NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/courses", label: "Mata Kuliah", icon: BookOpen },
  { href: "/lab", label: "Virtual Laboratory", icon: FlaskConical },
  { href: "/practice", label: "Flashcards & Quiz", icon: Sparkles },
  { href: "/calculator", label: "Pharmaceutical Calculator", icon: Calculator },
  { href: "/canvas", label: "Personal Canvas", icon: NotebookPen },
  { href: "/progress", label: "My Progress", icon: Award },
  { href: "/resources", label: "Learning Resources", icon: FolderOpen },
  { href: "/profile", label: "Profile & Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout, authMode, isLoading } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-bg">
        <div className="flex flex-col items-center gap-3">
          <div className="h-11 w-11 rounded-2xl bg-brand-primary text-white flex items-center justify-center animate-pulse">
            <FlaskConical className="h-6 w-6" />
          </div>
          <p className="text-sm font-medium text-brand-primary">Memuat Laboratorium PHARMLAB...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl border border-brand-border bg-white p-7 text-center shadow-card space-y-4">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-brand-accent text-brand-primary flex items-center justify-center">
            <FlaskConical className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-bold text-brand-primary">Masuk ke PHARMLAB</h1>
          <p className="text-sm text-brand-muted">
            Silakan masuk atau daftar akun mahasiswa farmasi untuk mengakses simulasi praktikum dan Personal Lab Canvas Anda.
          </p>
          <div className="flex gap-3 justify-center pt-1">
            <Link
              href="/login"
              className="rounded-xl bg-brand-primary px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-primary-hover"
            >
              Masuk Akun
            </Link>
            <Link
              href="/register"
              className="rounded-xl border border-brand-border bg-white px-5 py-2.5 text-sm font-medium text-brand-text hover:bg-brand-bg"
            >
              Daftar Baru
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between border-b border-brand-border bg-white/95 backdrop-blur px-4 py-3">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-brand-primary text-white flex items-center justify-center">
            <FlaskConical className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold leading-none text-brand-primary">PHARMLAB</p>
            <p className="text-[10px] text-brand-muted">Learn. Simulate. Experiment.</p>
          </div>
        </Link>
        <div className="flex items-center gap-2">
          <Badge variant="mint" className="text-[10px]">
            {user.role === "admin" ? "Admin" : user.role === "lecturer" ? "Dosen" : `Sem ${user.currentSemester}`}
          </Badge>
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Buka Menu"
            className="rounded-xl border border-brand-border p-2 text-brand-primary hover:bg-brand-bg"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-brand-primary/30 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-white h-full border-r border-brand-border flex flex-col p-4 overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-brand-border">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-xl bg-brand-primary text-white flex items-center justify-center">
                  <FlaskConical className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-bold text-brand-primary text-sm">PHARMLAB</p>
                  <p className="text-[11px] text-brand-muted">Virtual Pharmacy Lab</p>
                </div>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-1.5 text-brand-muted hover:bg-brand-bg"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-4 space-y-1 flex-1">
              {MAIN_NAV.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-brand-primary text-white"
                        : "text-brand-text hover:bg-brand-accent/60"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              {(user.role === "admin" || user.role === "lecturer") && (
                <div className="pt-3 mt-3 border-t border-brand-border space-y-1">
                  <p className="px-3 text-[10px] font-semibold uppercase tracking-wider text-brand-muted">
                    Panel Pengelola
                  </p>
                  {user.role === "lecturer" || user.role === "admin" ? (
                    <Link
                      href="/lecturer"
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium",
                        pathname.startsWith("/lecturer")
                          ? "bg-brand-primary text-white"
                          : "text-brand-text hover:bg-brand-accent/60"
                      )}
                    >
                      <UserCheck className="h-4 w-4 shrink-0" />
                      <span>Panel Dosen</span>
                    </Link>
                  ) : null}
                  {user.role === "admin" && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium",
                        pathname.startsWith("/admin")
                          ? "bg-brand-primary text-white"
                          : "text-brand-text hover:bg-brand-accent/60"
                      )}
                    >
                      <ShieldAlert className="h-4 w-4 shrink-0" />
                      <span>Admin CMS</span>
                    </Link>
                  )}
                </div>
              )}
            </nav>

            <button
              onClick={handleLogout}
              className="mt-4 flex items-center gap-2 rounded-xl border border-brand-border px-3 py-2.5 text-sm font-medium text-brand-error hover:bg-brand-error-bg"
            >
              <LogOut className="h-4 w-4" />
              Keluar Akun
            </button>
          </aside>
        </div>
      )}

      {/* Desktop / Tablet Persistent Sidebar */}
      <aside
        className={cn(
          "hidden lg:flex flex-col border-r border-brand-border bg-white sticky top-0 h-screen transition-all duration-200 shrink-0",
          collapsed ? "w-[76px]" : "w-64"
        )}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-brand-border">
          <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <div className="h-9 w-9 shrink-0 rounded-xl bg-brand-primary text-white flex items-center justify-center shadow-sm">
              <FlaskConical className="h-5 w-5" />
            </div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="font-bold text-brand-primary text-base leading-tight">
                  PHARMLAB
                </p>
                <p className="text-[10px] font-medium text-brand-muted truncate">
                  Learn. Simulate. Experiment.
                </p>
              </div>
            )}
          </Link>
          <button
            onClick={() => setCollapsed((c) => !c)}
            aria-label="Toggle Sidebar"
            className="rounded-lg p-1.5 text-brand-muted hover:bg-brand-bg hover:text-brand-primary"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {MAIN_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-brand-primary text-white shadow-sm"
                    : "text-brand-text hover:bg-brand-accent/60 hover:text-brand-primary",
                  collapsed && "justify-center px-2"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}

          {(user.role === "admin" || user.role === "lecturer") && (
            <div className="pt-4 mt-4 border-t border-brand-border space-y-1">
              {!collapsed && (
                <p className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-brand-muted">
                  Akses Pengajar & Admin
                </p>
              )}
              <Link
                href="/lecturer"
                title={collapsed ? "Panel Dosen" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  pathname.startsWith("/lecturer")
                    ? "bg-brand-primary text-white shadow-sm"
                    : "text-brand-text hover:bg-brand-accent/60",
                  collapsed && "justify-center px-2"
                )}
              >
                <UserCheck className="h-4 w-4 shrink-0" />
                {!collapsed && <span>Panel Dosen</span>}
              </Link>
              {user.role === "admin" && (
                <Link
                  href="/admin"
                  title={collapsed ? "Admin CMS" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    pathname.startsWith("/admin")
                      ? "bg-brand-primary text-white shadow-sm"
                      : "text-brand-text hover:bg-brand-accent/60",
                    collapsed && "justify-center px-2"
                  )}
                >
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  {!collapsed && <span>Admin CMS</span>}
                </Link>
              )}
            </div>
          )}
        </nav>

        <div className="border-t border-brand-border p-3 space-y-2">
          {!collapsed && (
            <div className="rounded-xl bg-brand-bg p-2.5">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-brand-primary text-white flex items-center justify-center text-xs font-bold shrink-0">
                  {user.fullName
                    .split(" ")
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-brand-primary truncate">
                    {user.fullName}
                  </p>
                  <p className="text-[10px] text-brand-muted truncate">
                    {user.role === "student"
                      ? `${user.studyProgram} • Sem ${user.currentSemester}`
                      : user.role === "admin"
                      ? "Administrator Sistem"
                      : "Dosen Pembimbing"}
                  </p>
                </div>
              </div>
            </div>
          )}
          <button
            onClick={handleLogout}
            title="Keluar"
            className={cn(
              "w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-brand-muted hover:bg-brand-error-bg hover:text-brand-error transition-colors",
              collapsed && "justify-center px-2"
            )}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!collapsed && <span>Keluar</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-0">
        {/* Desktop Topbar */}
        <header className="hidden lg:flex items-center justify-between border-b border-brand-border bg-white/80 backdrop-blur px-6 py-3 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <GraduationCap className="h-4 w-4 text-brand-primary" />
            <span className="text-xs font-medium text-brand-muted">
              {user.university || "Fakultas Farmasi Indonesia"}
            </span>
            <span className="text-brand-border">•</span>
            <Badge variant={authMode === "supabase" ? "success" : "mint"}>
              <Activity className="h-3 w-3" />
              {authMode === "supabase" ? "Supabase Terhubung" : "Mode Demo Lokal Aktif"}
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/canvas"
              className="inline-flex items-center gap-1.5 rounded-xl border border-brand-border bg-white px-3 py-1.5 text-xs font-medium text-brand-primary hover:bg-brand-accent/50"
            >
              <NotebookPen className="h-3.5 w-3.5" />
              My Personal Lab Canvas
            </Link>
            <Link
              href="/profile"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-accent/70 px-3 py-1.5 text-xs font-semibold text-brand-primary"
            >
              <span>{user.fullName}</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1440px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-brand-border bg-white/95 backdrop-blur grid grid-cols-5 px-1 py-1.5">
        {[
          { href: "/dashboard", label: "Home", icon: LayoutDashboard },
          { href: "/courses", label: "Matkul", icon: BookOpen },
          { href: "/lab", label: "Lab", icon: FlaskConical },
          { href: "/calculator", label: "Hitung", icon: Calculator },
          { href: "/canvas", label: "Canvas", icon: NotebookPen },
        ].map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10px] font-medium",
                active ? "text-brand-primary bg-brand-accent/60" : "text-brand-muted"
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
