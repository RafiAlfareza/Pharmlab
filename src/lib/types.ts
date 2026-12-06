export type UserRole = "student" | "lecturer" | "admin";

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  nimOrNidn: string;
  university: string;
  studyProgram: string;
  currentSemester: number;
  avatarUrl?: string;
  createdAt: string;
}

export type DriveResourceType =
  | "folder"
  | "pdf"
  | "presentation"
  | "video"
  | "image"
  | "document";

export interface DriveResource {
  id: string;
  courseId: string;
  moduleId?: string;
  title: string;
  resourceType: DriveResourceType;
  description: string;
  driveUrl: string;
  driveFileId?: string;
  embedUrl?: string;
  accessNote: string;
  isPublicEmbed: boolean;
  isDemo: boolean;
}

export type SimulationEngineType =
  | "titration"
  | "instrument"
  | "microscope"
  | "prescription"
  | "physical_pharmacy"
  | "microbiology"
  | "formulation"
  | "pharmacology"
  | "pharmacokinetics"
  | "phytochemistry"
  | "basic_analysis";

export type DifficultyLevel = "basic" | "intermediate" | "advanced";

export type QuestionType =
  | "multiple_choice"
  | "true_false"
  | "image_identification"
  | "instrument_identification"
  | "calculation"
  | "chromatogram_interpretation"
  | "procedure_ordering"
  | "case_based";

export interface QuizOption {
  id: string;
  key: string;
  text: string;
  isCorrect: boolean;
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  questionType: QuestionType;
  difficulty: DifficultyLevel;
  questionText: string;
  mediaLabel?: string;
  chartHint?: {
    peaks: { name: string; tr: number; area: number; height: number }[];
  };
  orderedSteps?: string[];
  correctOrder?: number[];
  numericAnswer?: { value: number; tolerance: number; unit: string };
  options?: QuizOption[];
  explanation: string;
  points: number;
}

export interface PracticalModule {
  id: string;
  courseId: string;
  slug: string;
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  simulationType: SimulationEngineType;
  simulationPreset?: string;
  learningObjectives: string[];
  materialsEquipment: string[];
  procedureSteps: string[];
  safetyNotes: string;
  referenceSource: string;
  driveFolderUrl?: string;
  isDemoContent: boolean;
  isPublished: boolean;
}

export interface PharmacyCourse {
  id: string;
  code: string;
  slug: string;
  name: string;
  shortName: string;
  category:
    | "Kimia Analisis Farmasi"
    | "Teknologi & Formulasi"
    | "Biologi & Bahan Alam"
    | "Farmakologi & Klinis";
  semesterRecommended: number;
  description: string;
  iconName: string;
  driveFolderId: string;
  driveFolderUrl: string;
  isPublished: boolean;
  modules: PracticalModule[];
}

export interface FlashcardItem {
  id: string;
  courseId: string;
  moduleId?: string;
  category: string;
  frontTitle: string;
  frontSubtitle: string;
  backContent: string;
  diagnosticNotes: string;
  tags: string[];
}

export interface FlashcardReview {
  flashcardId: string;
  status: "new" | "learning" | "understood";
  reviewCount: number;
  lastReviewedAt: string;
}

export interface SimulationResultRecord {
  id: string;
  userId: string;
  courseId: string;
  courseName: string;
  moduleId: string;
  moduleTitle: string;
  simulationType: SimulationEngineType;
  parameters: Record<string, string | number>;
  materialsUsed: string[];
  calculationResults: Record<string, string | number>;
  outcomeSummary: string;
  completedAt: string;
  isSimulated: true;
}

export interface QuizAttemptRecord {
  id: string;
  userId: string;
  courseId: string;
  courseName: string;
  moduleId: string;
  moduleTitle: string;
  difficulty: DifficultyLevel | "all";
  score: number;
  maxScore: number;
  percentage: number;
  timeSpentSeconds: number;
  completedAt: string;
}

export interface LaboratoryNote {
  id: string;
  userId: string;
  courseId?: string;
  moduleId?: string;
  title: string;
  heading: string;
  content: string;
  observations: string;
  conclusions: string;
  formulas: string[];
  tableRows: { param: string; value: string; unit: string }[];
  imageUrl?: string;
  updatedAt: string;
  createdAt: string;
}

export interface SavedCalculation {
  id: string;
  userId: string;
  courseId?: string;
  calculatorType: string;
  title: string;
  inputs: Record<string, string | number>;
  steps: string[];
  resultValue: string;
  resultUnit: string;
  formulaUsed: string;
  referenceNote: string;
  createdAt: string;
}

export interface PracticalReport {
  id: string;
  userId: string;
  courseId: string;
  courseName: string;
  moduleId?: string;
  title: string;
  objective: string;
  theoreticalBackground: string;
  materialsEquipment: string;
  procedureText: string;
  experimentalData: string;
  calculationsText: string;
  resultsText: string;
  discussion: string;
  conclusion: string;
  isSimulatedData: boolean;
  status: "draft" | "submitted" | "reviewed";
  lecturerFeedback?: string;
  reviewedAt?: string;
  updatedAt: string;
  createdAt: string;
}

export interface BookmarkItem {
  id: string;
  userId: string;
  itemType: "module" | "material" | "flashcard" | "resource" | "course";
  itemId: string;
  title: string;
  subtitle: string;
  href: string;
  createdAt: string;
}

export interface LecturerAssignment {
  id: string;
  lecturerName: string;
  courseId: string;
  courseName: string;
  title: string;
  instructions: string;
  dueDate: string;
  createdAt: string;
}
