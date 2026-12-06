"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  BookmarkItem,
  DriveResource,
  FlashcardItem,
  FlashcardReview,
  LaboratoryNote,
  LecturerAssignment,
  PharmacyCourse,
  PracticalModule,
  PracticalReport,
  QuizAttemptRecord,
  QuizQuestion,
  SavedCalculation,
  SimulationResultRecord,
} from "@/lib/types";
import { INITIAL_COURSES } from "@/data/courses";
import { INITIAL_DRIVE_RESOURCES } from "@/data/driveResources";
import { INITIAL_FLASHCARDS } from "@/data/flashcards";
import { INITIAL_QUIZZES } from "@/data/quizzes";
import { useAuth } from "./AuthContext";

interface PersonalCanvasStore {
  simulationResults: SimulationResultRecord[];
  quizAttempts: QuizAttemptRecord[];
  flashcardReviews: Record<string, FlashcardReview>;
  notes: LaboratoryNote[];
  calculations: SavedCalculation[];
  reports: PracticalReport[];
  bookmarks: BookmarkItem[];
}

const EMPTY_PERSONAL: PersonalCanvasStore = {
  simulationResults: [],
  quizAttempts: [],
  flashcardReviews: {},
  notes: [],
  calculations: [],
  reports: [],
  bookmarks: [],
};

interface SharedCurriculumStore {
  courses: PharmacyCourse[];
  driveResources: DriveResource[];
  quizzes: QuizQuestion[];
  flashcards: FlashcardItem[];
  assignments: LecturerAssignment[];
}

const SHARED_KEY = "pharmlab_shared_curriculum_v2";
const personalKey = (userId: string) => `pharmlab_personal_canvas_v2_${userId}`;

export interface CourseProgressSummary {
  courseId: string;
  courseName: string;
  shortName: string;
  totalModules: number;
  completedSimulations: number;
  completedQuizzes: number;
  savedReports: number;
  progressPercent: number;
}

export interface BadgeItem {
  code: string;
  title: string;
  description: string;
  earned: boolean;
}

interface LabDataContextValue {
  // Shared curriculum
  courses: PharmacyCourse[];
  driveResources: DriveResource[];
  quizzes: QuizQuestion[];
  flashcards: FlashcardItem[];
  assignments: LecturerAssignment[];
  // Personal canvas (strictly scoped to authenticated user)
  simulationResults: SimulationResultRecord[];
  quizAttempts: QuizAttemptRecord[];
  flashcardReviews: Record<string, FlashcardReview>;
  notes: LaboratoryNote[];
  calculations: SavedCalculation[];
  reports: PracticalReport[];
  bookmarks: BookmarkItem[];
  // Computed real metrics
  metrics: {
    completedPracticals: number;
    completedSimulations: number;
    averageQuizScore: number;
    overallProgressPercent: number;
    courseProgress: CourseProgressSummary[];
    badges: BadgeItem[];
  };
  // Student personal actions
  saveSimulationResult: (
    item: Omit<SimulationResultRecord, "id" | "userId" | "completedAt" | "isSimulated">
  ) => SimulationResultRecord | null;
  saveQuizAttempt: (
    item: Omit<QuizAttemptRecord, "id" | "userId" | "completedAt">
  ) => QuizAttemptRecord | null;
  setFlashcardStatus: (
    flashcardId: string,
    status: "new" | "learning" | "understood"
  ) => void;
  saveNote: (
    note: Omit<LaboratoryNote, "id" | "userId" | "createdAt" | "updatedAt"> & {
      id?: string;
    }
  ) => void;
  deleteNote: (id: string) => void;
  saveCalculation: (
    calc: Omit<SavedCalculation, "id" | "userId" | "createdAt">
  ) => void;
  deleteCalculation: (id: string) => void;
  saveReport: (
    report: Omit<PracticalReport, "id" | "userId" | "createdAt" | "updatedAt"> & {
      id?: string;
    }
  ) => void;
  deleteReport: (id: string) => void;
  toggleBookmark: (
    item: Omit<BookmarkItem, "id" | "userId" | "createdAt">
  ) => void;
  isBookmarked: (itemType: BookmarkItem["itemType"], itemId: string) => boolean;
  // Admin actions
  upsertCourse: (course: PharmacyCourse) => void;
  deleteCourse: (courseId: string) => void;
  upsertModule: (courseId: string, mod: PracticalModule) => void;
  upsertDriveResource: (resource: DriveResource) => void;
  deleteDriveResource: (id: string) => void;
  addQuizQuestion: (q: QuizQuestion) => void;
  // Lecturer actions
  addAssignment: (a: Omit<LecturerAssignment, "id" | "createdAt">) => void;
  reviewStudentReport: (studentUserId: string, reportId: string, feedback: string) => void;
  getAllStudentsReportsForStaff: () => {
    studentId: string;
    studentName: string;
    report: PracticalReport;
  }[];
  getAllStudentsStatsForStaff: () => {
    userId: string;
    sims: number;
    quizzes: number;
    avgScore: number;
    reports: number;
  }[];
}

const LabDataContext = createContext<LabDataContextValue | null>(null);

const INITIAL_ASSIGNMENTS: LecturerAssignment[] = [
  {
    id: "asg-1",
    lecturerName: "apt. Ratna Kusumawardani, M.Si.",
    courseId: "course-abbf",
    courseName: "Analisis Bahan Baku Farmasi",
    title: "Titrasi Penetapan Kadar Asam Salisilat & Laporan Resmi",
    instructions:
      "Lakukan simulasi titrasi alkalimetri Asam Salisilat pada laboratorium ABBF, selesaikan kuis minimal nilai 75%, lalu kirimkan laporan praktikum melalui Personal Lab Canvas.",
    dueDate: "2026-12-20",
    createdAt: "2026-12-01T09:00:00.000Z",
  },
  {
    id: "asg-2",
    lecturerName: "apt. Ratna Kusumawardani, M.Si.",
    courseId: "course-anfiskim",
    courseName: "Analisis Fisikokimia",
    title: "Evaluasi Resolusi Kromatogram KCKT Parasetamol-Kafein",
    instructions:
      "Atur komposisi fase gerak dan laju alir KCKT hingga diperoleh nilai resolusi Rs ≥ 1,5. Simpan hasil simulasi dan catatan observasi Anda.",
    dueDate: "2026-12-24",
    createdAt: "2026-12-03T10:30:00.000Z",
  },
];

export function LabDataProvider({ children }: { children: React.ReactNode }) {
  const { user, allUsers } = useAuth();
  const [shared, setShared] = useState<SharedCurriculumStore>({
    courses: INITIAL_COURSES,
    driveResources: INITIAL_DRIVE_RESOURCES,
    quizzes: INITIAL_QUIZZES,
    flashcards: INITIAL_FLASHCARDS,
    assignments: INITIAL_ASSIGNMENTS,
  });

  const [personal, setPersonal] = useState<PersonalCanvasStore>(EMPTY_PERSONAL);

  // Load shared curriculum
  useEffect(() => {
    try {
      const raw = localStorage.getItem(SHARED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SharedCurriculumStore;
        if (parsed.courses?.length) {
          setShared(parsed);
        }
      }
    } catch {
      // Fallback to initial
    }
  }, []);

  // Load user-specific personal canvas strictly for current user.id
  useEffect(() => {
    if (!user) {
      setPersonal(EMPTY_PERSONAL);
      return;
    }
    try {
      const raw = localStorage.getItem(personalKey(user.id));
      if (raw) {
        setPersonal(JSON.parse(raw));
      } else {
        setPersonal(EMPTY_PERSONAL);
      }
    } catch {
      setPersonal(EMPTY_PERSONAL);
    }
  }, [user]);

  const persistShared = (next: SharedCurriculumStore) => {
    setShared(next);
    try {
      localStorage.setItem(SHARED_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const persistPersonal = (next: PersonalCanvasStore) => {
    setPersonal(next);
    if (!user) return;
    try {
      localStorage.setItem(personalKey(user.id), JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  // Real metrics calculated strictly from user's saved records
  const metrics = useMemo(() => {
    const uniqueSimModules = new Set(personal.simulationResults.map((s) => s.moduleId));
    const uniqueQuizModules = new Set(personal.quizAttempts.map((q) => q.moduleId));
    const uniqueReportCourses = new Set(personal.reports.map((r) => r.courseId));

    const totalModulesCount = shared.courses.reduce(
      (acc, c) => acc + c.modules.filter((m) => m.isPublished).length,
      0
    );

    const avgQuiz =
      personal.quizAttempts.length > 0
        ? Math.round(
            (personal.quizAttempts.reduce((sum, a) => sum + a.percentage, 0) /
              personal.quizAttempts.length) *
              10
          ) / 10
        : 0;

    const courseProgress: CourseProgressSummary[] = shared.courses.map((course) => {
      const mods = course.modules.filter((m) => m.isPublished);
      const simsDone = mods.filter((m) =>
        personal.simulationResults.some((s) => s.moduleId === m.id)
      ).length;
      const quizzesDone = mods.filter((m) =>
        personal.quizAttempts.some((q) => q.moduleId === m.id)
      ).length;
      const reportsDone = personal.reports.filter((r) => r.courseId === course.id).length;

      const denominator = Math.max(1, mods.length * 2);
      const numerator = simsDone + quizzesDone;
      const pct = Math.min(100, Math.round((numerator / denominator) * 100));

      return {
        courseId: course.id,
        courseName: course.name,
        shortName: course.shortName,
        totalModules: mods.length,
        completedSimulations: simsDone,
        completedQuizzes: quizzesDone,
        savedReports: reportsDone,
        progressPercent: pct,
      };
    });

    const completedUnits = uniqueSimModules.size + uniqueQuizModules.size;
    const totalUnits = Math.max(1, totalModulesCount * 2);
    const overallProgressPercent = Math.min(
      100,
      Math.round((completedUnits / totalUnits) * 100)
    );

    const badges: BadgeItem[] = [
      {
        code: "first-sim",
        title: "Eksperimen Pertama",
        description: "Menyelesaikan 1 simulasi praktikum virtual dan menyimpannya ke Canvas.",
        earned: personal.simulationResults.length >= 1,
      },
      {
        code: "quiz-scholar",
        title: "Analis Cermat",
        description: "Meraih skor kuis ≥ 80% pada modul praktikum manapun.",
        earned: personal.quizAttempts.some((q) => q.percentage >= 80),
      },
      {
        code: "calc-master",
        title: "Kalkulator Farmasi",
        description: "Menyimpan minimal 3 perhitungan farmasi ke Personal Lab Canvas.",
        earned: personal.calculations.length >= 3,
      },
      {
        code: "report-author",
        title: "Penyusun Laporan Ilmiah",
        description: "Menyimpan atau mengirim laporan praktikum resmi.",
        earned: uniqueReportCourses.size >= 1,
      },
      {
        code: "multi-lab",
        title: "Penjelajah 5 Laboratorium",
        description: "Menyelesaikan simulasi di 5 modul praktikum berbeda.",
        earned: uniqueSimModules.size >= 5,
      },
    ];

    return {
      completedPracticals: uniqueSimModules.size,
      completedSimulations: personal.simulationResults.length,
      averageQuizScore: avgQuiz,
      overallProgressPercent,
      courseProgress,
      badges,
    };
  }, [personal, shared.courses]);

  const saveSimulationResult: LabDataContextValue["saveSimulationResult"] = (item) => {
    if (!user) return null;
    const rec: SimulationResultRecord = {
      ...item,
      id: `sim-${Date.now()}`,
      userId: user.id,
      completedAt: new Date().toISOString(),
      isSimulated: true,
    };
    persistPersonal({
      ...personal,
      simulationResults: [rec, ...personal.simulationResults],
    });
    return rec;
  };

  const saveQuizAttempt: LabDataContextValue["saveQuizAttempt"] = (item) => {
    if (!user) return null;
    const rec: QuizAttemptRecord = {
      ...item,
      id: `quiz-${Date.now()}`,
      userId: user.id,
      completedAt: new Date().toISOString(),
    };
    persistPersonal({
      ...personal,
      quizAttempts: [rec, ...personal.quizAttempts],
    });
    return rec;
  };

  const setFlashcardStatus: LabDataContextValue["setFlashcardStatus"] = (
    flashcardId,
    status
  ) => {
    if (!user) return;
    const prev = personal.flashcardReviews[flashcardId];
    persistPersonal({
      ...personal,
      flashcardReviews: {
        ...personal.flashcardReviews,
        [flashcardId]: {
          flashcardId,
          status,
          reviewCount: (prev?.reviewCount ?? 0) + 1,
          lastReviewedAt: new Date().toISOString(),
        },
      },
    });
  };

  const saveNote: LabDataContextValue["saveNote"] = (note) => {
    if (!user) return;
    const now = new Date().toISOString();
    if (note.id) {
      persistPersonal({
        ...personal,
        notes: personal.notes.map((n) =>
          n.id === note.id ? { ...n, ...note, updatedAt: now } : n
        ),
      });
    } else {
      const created: LaboratoryNote = {
        ...note,
        id: `note-${Date.now()}`,
        userId: user.id,
        createdAt: now,
        updatedAt: now,
      };
      persistPersonal({
        ...personal,
        notes: [created, ...personal.notes],
      });
    }
  };

  const deleteNote = (id: string) => {
    persistPersonal({
      ...personal,
      notes: personal.notes.filter((n) => n.id !== id),
    });
  };

  const saveCalculation: LabDataContextValue["saveCalculation"] = (calc) => {
    if (!user) return;
    const rec: SavedCalculation = {
      ...calc,
      id: `calc-${Date.now()}`,
      userId: user.id,
      createdAt: new Date().toISOString(),
    };
    persistPersonal({
      ...personal,
      calculations: [rec, ...personal.calculations],
    });
  };

  const deleteCalculation = (id: string) => {
    persistPersonal({
      ...personal,
      calculations: personal.calculations.filter((c) => c.id !== id),
    });
  };

  const saveReport: LabDataContextValue["saveReport"] = (report) => {
    if (!user) return;
    const now = new Date().toISOString();
    if (report.id) {
      persistPersonal({
        ...personal,
        reports: personal.reports.map((r) =>
          r.id === report.id ? { ...r, ...report, updatedAt: now } : r
        ),
      });
    } else {
      const created: PracticalReport = {
        ...report,
        id: `rep-${Date.now()}`,
        userId: user.id,
        createdAt: now,
        updatedAt: now,
      };
      persistPersonal({
        ...personal,
        reports: [created, ...personal.reports],
      });
    }
  };

  const deleteReport = (id: string) => {
    persistPersonal({
      ...personal,
      reports: personal.reports.filter((r) => r.id !== id),
    });
  };

  const toggleBookmark: LabDataContextValue["toggleBookmark"] = (item) => {
    if (!user) return;
    const exists = personal.bookmarks.some(
      (b) => b.itemType === item.itemType && b.itemId === item.itemId
    );
    if (exists) {
      persistPersonal({
        ...personal,
        bookmarks: personal.bookmarks.filter(
          (b) => !(b.itemType === item.itemType && b.itemId === item.itemId)
        ),
      });
    } else {
      const created: BookmarkItem = {
        ...item,
        id: `bm-${Date.now()}`,
        userId: user.id,
        createdAt: new Date().toISOString(),
      };
      persistPersonal({
        ...personal,
        bookmarks: [created, ...personal.bookmarks],
      });
    }
  };

  const isBookmarked = (itemType: BookmarkItem["itemType"], itemId: string) =>
    personal.bookmarks.some((b) => b.itemType === itemType && b.itemId === itemId);

  // Admin actions
  const upsertCourse = (course: PharmacyCourse) => {
    if (user?.role !== "admin") return;
    const exists = shared.courses.some((c) => c.id === course.id);
    persistShared({
      ...shared,
      courses: exists
        ? shared.courses.map((c) => (c.id === course.id ? course : c))
        : [...shared.courses, course],
    });
  };

  const deleteCourse = (courseId: string) => {
    if (user?.role !== "admin") return;
    persistShared({
      ...shared,
      courses: shared.courses.filter((c) => c.id !== courseId),
    });
  };

  const upsertModule = (courseId: string, mod: PracticalModule) => {
    if (user?.role !== "admin") return;
    persistShared({
      ...shared,
      courses: shared.courses.map((c) => {
        if (c.id !== courseId) return c;
        const exists = c.modules.some((m) => m.id === mod.id);
        return {
          ...c,
          modules: exists
            ? c.modules.map((m) => (m.id === mod.id ? mod : m))
            : [...c.modules, mod],
        };
      }),
    });
  };

  const upsertDriveResource = (resource: DriveResource) => {
    if (user?.role !== "admin") return;
    const exists = shared.driveResources.some((d) => d.id === resource.id);
    persistShared({
      ...shared,
      driveResources: exists
        ? shared.driveResources.map((d) => (d.id === resource.id ? resource : d))
        : [resource, ...shared.driveResources],
    });
  };

  const deleteDriveResource = (id: string) => {
    if (user?.role !== "admin") return;
    persistShared({
      ...shared,
      driveResources: shared.driveResources.filter((d) => d.id !== id),
    });
  };

  const addQuizQuestion = (q: QuizQuestion) => {
    if (user?.role !== "admin") return;
    persistShared({
      ...shared,
      quizzes: [q, ...shared.quizzes],
    });
  };

  // Lecturer actions
  const addAssignment: LabDataContextValue["addAssignment"] = (a) => {
    if (user?.role !== "admin" && user?.role !== "lecturer") return;
    const created: LecturerAssignment = {
      ...a,
      id: `asg-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    persistShared({
      ...shared,
      assignments: [created, ...shared.assignments],
    });
  };

  const getAllStudentsReportsForStaff = () => {
    if (user?.role !== "admin" && user?.role !== "lecturer") return [];
    const results: { studentId: string; studentName: string; report: PracticalReport }[] = [];
    for (const u of allUsers.filter((x) => x.role === "student")) {
      try {
        const raw = localStorage.getItem(personalKey(u.id));
        if (!raw) continue;
        const parsed = JSON.parse(raw) as PersonalCanvasStore;
        for (const r of parsed.reports ?? []) {
          results.push({ studentId: u.id, studentName: u.fullName, report: r });
        }
      } catch {
        // ignore
      }
    }
    return results;
  };

  const reviewStudentReport = (studentUserId: string, reportId: string, feedback: string) => {
    if (user?.role !== "admin" && user?.role !== "lecturer") return;
    try {
      const raw = localStorage.getItem(personalKey(studentUserId));
      if (!raw) return;
      const parsed = JSON.parse(raw) as PersonalCanvasStore;
      const next: PersonalCanvasStore = {
        ...parsed,
        reports: parsed.reports.map((r) =>
          r.id === reportId
            ? {
                ...r,
                status: "reviewed",
                lecturerFeedback: feedback,
                reviewedAt: new Date().toISOString(),
              }
            : r
        ),
      };
      localStorage.setItem(personalKey(studentUserId), JSON.stringify(next));
      if (user.id === studentUserId) {
        setPersonal(next);
      }
    } catch {
      // ignore
    }
  };

  const getAllStudentsStatsForStaff = () => {
    if (user?.role !== "admin" && user?.role !== "lecturer") return [];
    return allUsers
      .filter((x) => x.role === "student")
      .map((u) => {
        try {
          const raw = localStorage.getItem(personalKey(u.id));
          if (!raw) {
            return { userId: u.id, sims: 0, quizzes: 0, avgScore: 0, reports: 0 };
          }
          const parsed = JSON.parse(raw) as PersonalCanvasStore;
          const q = parsed.quizAttempts ?? [];
          const avgScore =
            q.length > 0
              ? Math.round((q.reduce((s, a) => s + a.percentage, 0) / q.length) * 10) / 10
              : 0;
          return {
            userId: u.id,
            sims: (parsed.simulationResults ?? []).length,
            quizzes: q.length,
            avgScore,
            reports: (parsed.reports ?? []).length,
          };
        } catch {
          return { userId: u.id, sims: 0, quizzes: 0, avgScore: 0, reports: 0 };
        }
      });
  };

  return (
    <LabDataContext.Provider
      value={{
        courses: shared.courses,
        driveResources: shared.driveResources,
        quizzes: shared.quizzes,
        flashcards: shared.flashcards,
        assignments: shared.assignments,
        simulationResults: personal.simulationResults,
        quizAttempts: personal.quizAttempts,
        flashcardReviews: personal.flashcardReviews,
        notes: personal.notes,
        calculations: personal.calculations,
        reports: personal.reports,
        bookmarks: personal.bookmarks,
        metrics,
        saveSimulationResult,
        saveQuizAttempt,
        setFlashcardStatus,
        saveNote,
        deleteNote,
        saveCalculation,
        deleteCalculation,
        saveReport,
        deleteReport,
        toggleBookmark,
        isBookmarked,
        upsertCourse,
        deleteCourse,
        upsertModule,
        upsertDriveResource,
        deleteDriveResource,
        addQuizQuestion,
        addAssignment,
        reviewStudentReport,
        getAllStudentsReportsForStaff,
        getAllStudentsStatsForStaff,
      }}
    >
      {children}
    </LabDataContext.Provider>
  );
}

export function useLabData() {
  const ctx = useContext(LabDataContext);
  if (!ctx) throw new Error("useLabData harus digunakan di dalam LabDataProvider");
  return ctx;
}
