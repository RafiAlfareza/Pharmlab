"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { UserProfile, UserRole } from "@/lib/types";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

interface AuthContextValue {
  user: UserProfile | null;
  allUsers: UserProfile[];
  isLoading: boolean;
  authMode: "supabase" | "local";
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (payload: {
    email: string;
    password: string;
    fullName: string;
    university: string;
    studyProgram: string;
    currentSemester: number;
    nimOrNidn?: string;
    role?: UserRole;
  }) => Promise<{ ok: boolean; error?: string }>;
  quickDemoLogin: (role: UserRole) => void;
  logout: () => Promise<void>;
  updateProfile: (patch: Partial<UserProfile>) => Promise<void>;
  adminUpdateUserRole: (userId: string, role: UserRole) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const DEMO_USERS_KEY = "pharmlab_demo_users_v1";
const DEMO_SESSION_KEY = "pharmlab_demo_session_v1";

const DEFAULT_DEMO_USERS: (UserProfile & { password: string })[] = [
  {
    id: "user-student-1",
    email: "mahasiswa@pharmlab.id",
    password: "password123",
    fullName: "Nadia Putri Maharani",
    role: "student",
    nimOrNidn: "2306245102",
    university: "Universitas Indonesia",
    studyProgram: "S1 Farmasi",
    currentSemester: 5,
    createdAt: "2026-08-15T08:00:00.000Z",
  },
  {
    id: "user-admin-1",
    email: "admin@pharmlab.id",
    password: "admin123",
    fullName: "Dr. apt. Bagus Prakoso, M.Farm.",
    role: "admin",
    nimOrNidn: "ADM-001",
    university: "Universitas Indonesia",
    studyProgram: "Pengelola Kurikulum & Lab Virtual",
    currentSemester: 1,
    createdAt: "2026-08-01T08:00:00.000Z",
  },
  {
    id: "user-lecturer-1",
    email: "dosen@pharmlab.id",
    password: "dosen123",
    fullName: "apt. Ratna Kusumawardani, M.Si.",
    role: "lecturer",
    nimOrNidn: "198804122015042001",
    university: "Universitas Indonesia",
    studyProgram: "Departemen Ilmu Kefarmasian",
    currentSemester: 1,
    createdAt: "2026-08-01T08:00:00.000Z",
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [allUsers, setAllUsers] = useState<UserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const supabaseEnabled = isSupabaseConfigured();

  useEffect(() => {
    let active = true;

    async function init() {
      if (supabaseEnabled) {
        const sb = createSupabaseBrowserClient();
        if (sb) {
          const { data } = await sb.auth.getUser();
          if (data.user && active) {
            const { data: profile } = await sb
              .from("profiles")
              .select("*")
              .eq("id", data.user.id)
              .single();
            if (profile) {
              setUser({
                id: profile.id,
                email: profile.email,
                fullName: profile.full_name,
                role: profile.role_id as UserRole,
                nimOrNidn: profile.nim_or_nidn ?? "",
                university: profile.university ?? "Universitas Indonesia",
                studyProgram: profile.study_program ?? "S1 Farmasi",
                currentSemester: profile.current_semester ?? 1,
                avatarUrl: profile.avatar_url ?? undefined,
                createdAt: profile.created_at,
              });
            }
          }
          if (active) setIsLoading(false);
          return;
        }
      }

      // Local mode initialization
      try {
        const storedUsersRaw = localStorage.getItem(DEMO_USERS_KEY);
        const usersList: (UserProfile & { password: string })[] = storedUsersRaw
          ? JSON.parse(storedUsersRaw)
          : DEFAULT_DEMO_USERS;
        if (!storedUsersRaw) {
          localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(DEFAULT_DEMO_USERS));
        }
        setAllUsers(usersList.map(({ password: _p, ...rest }) => rest));

        const sessionId = localStorage.getItem(DEMO_SESSION_KEY);
        if (sessionId) {
          const found = usersList.find((u) => u.id === sessionId);
          if (found) {
            const { password: _p, ...profile } = found;
            setUser(profile);
          }
        }
      } catch {
        // Ignore storage errors
      } finally {
        if (active) setIsLoading(false);
      }
    }

    init();
    return () => {
      active = false;
    };
  }, [supabaseEnabled]);

  const login = async (email: string, password: string) => {
    if (supabaseEnabled) {
      const sb = createSupabaseBrowserClient();
      if (!sb) return { ok: false, error: "Klien Supabase tidak tersedia." };
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) return { ok: false, error: error.message };
      if (data.user) {
        const { data: profile } = await sb
          .from("profiles")
          .select("*")
          .eq("id", data.user.id)
          .single();
        if (profile) {
          setUser({
            id: profile.id,
            email: profile.email,
            fullName: profile.full_name,
            role: profile.role_id as UserRole,
            nimOrNidn: profile.nim_or_nidn ?? "",
            university: profile.university ?? "",
            studyProgram: profile.study_program ?? "S1 Farmasi",
            currentSemester: profile.current_semester ?? 1,
            createdAt: profile.created_at,
          });
        }
      }
      return { ok: true };
    }

    const storedUsersRaw = localStorage.getItem(DEMO_USERS_KEY);
    const usersList: (UserProfile & { password: string })[] = storedUsersRaw
      ? JSON.parse(storedUsersRaw)
      : DEFAULT_DEMO_USERS;
    const found = usersList.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!found) {
      return { ok: false, error: "Email atau kata sandi tidak cocok." };
    }
    const { password: _p, ...profile } = found;
    setUser(profile);
    localStorage.setItem(DEMO_SESSION_KEY, profile.id);
    return { ok: true };
  };

  const register: AuthContextValue["register"] = async (payload) => {
    if (supabaseEnabled) {
      const sb = createSupabaseBrowserClient();
      if (!sb) return { ok: false, error: "Klien Supabase tidak tersedia." };
      const { error } = await sb.auth.signUp({
        email: payload.email,
        password: payload.password,
        options: {
          data: {
            full_name: payload.fullName,
            university: payload.university,
            study_program: payload.studyProgram,
            current_semester: String(payload.currentSemester),
            role_id: payload.role ?? "student",
          },
        },
      });
      if (error) return { ok: false, error: error.message };
      return { ok: true };
    }

    const storedUsersRaw = localStorage.getItem(DEMO_USERS_KEY);
    const usersList: (UserProfile & { password: string })[] = storedUsersRaw
      ? JSON.parse(storedUsersRaw)
      : DEFAULT_DEMO_USERS;
    if (usersList.some((u) => u.email.toLowerCase() === payload.email.trim().toLowerCase())) {
      return { ok: false, error: "Email sudah terdaftar. Silakan masuk." };
    }

    const newUser: UserProfile & { password: string } = {
      id: `user-${Date.now()}`,
      email: payload.email.trim(),
      password: payload.password,
      fullName: payload.fullName.trim(),
      role: payload.role ?? "student",
      nimOrNidn: payload.nimOrNidn?.trim() || "MHS-BARU",
      university: payload.university.trim(),
      studyProgram: payload.studyProgram.trim(),
      currentSemester: payload.currentSemester,
      createdAt: new Date().toISOString(),
    };
    const nextList = [...usersList, newUser];
    localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(nextList));
    setAllUsers(nextList.map(({ password: _p, ...rest }) => rest));
    const { password: _p, ...profile } = newUser;
    setUser(profile);
    localStorage.setItem(DEMO_SESSION_KEY, profile.id);
    return { ok: true };
  };

  const quickDemoLogin = (role: UserRole) => {
    const storedUsersRaw = localStorage.getItem(DEMO_USERS_KEY);
    const usersList: (UserProfile & { password: string })[] = storedUsersRaw
      ? JSON.parse(storedUsersRaw)
      : DEFAULT_DEMO_USERS;
    const found =
      usersList.find((u) => u.role === role) ??
      DEFAULT_DEMO_USERS.find((u) => u.role === role)!;
    const { password: _p, ...profile } = found;
    setUser(profile);
    setAllUsers(usersList.map(({ password: _pw, ...rest }) => rest));
    localStorage.setItem(DEMO_SESSION_KEY, profile.id);
  };

  const logout = async () => {
    if (supabaseEnabled) {
      const sb = createSupabaseBrowserClient();
      await sb?.auth.signOut();
    }
    localStorage.removeItem(DEMO_SESSION_KEY);
    setUser(null);
  };

  const updateProfile = async (patch: Partial<UserProfile>) => {
    if (!user) return;
    const updated: UserProfile = { ...user, ...patch };
    setUser(updated);

    if (supabaseEnabled) {
      const sb = createSupabaseBrowserClient();
      await sb
        ?.from("profiles")
        .update({
          full_name: updated.fullName,
          university: updated.university,
          study_program: updated.studyProgram,
          current_semester: updated.currentSemester,
          nim_or_nidn: updated.nimOrNidn,
        })
        .eq("id", user.id);
      return;
    }

    const storedUsersRaw = localStorage.getItem(DEMO_USERS_KEY);
    const usersList: (UserProfile & { password: string })[] = storedUsersRaw
      ? JSON.parse(storedUsersRaw)
      : DEFAULT_DEMO_USERS;
    const nextList = usersList.map((u) => (u.id === user.id ? { ...u, ...patch } : u));
    localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(nextList));
    setAllUsers(nextList.map(({ password: _p, ...rest }) => rest));
  };

  const adminUpdateUserRole = (userId: string, role: UserRole) => {
    if (user?.role !== "admin") return;
    const storedUsersRaw = localStorage.getItem(DEMO_USERS_KEY);
    const usersList: (UserProfile & { password: string })[] = storedUsersRaw
      ? JSON.parse(storedUsersRaw)
      : DEFAULT_DEMO_USERS;
    const nextList = usersList.map((u) => (u.id === userId ? { ...u, role } : u));
    localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(nextList));
    setAllUsers(nextList.map(({ password: _p, ...rest }) => rest));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        allUsers,
        isLoading,
        authMode: supabaseEnabled ? "supabase" : "local",
        login,
        register,
        quickDemoLogin,
        logout,
        updateProfile,
        adminUpdateUserRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus digunakan di dalam AuthProvider");
  return ctx;
}
