-- ============================================================================
-- PHARMLAB – Virtual Pharmacy Laboratory
-- Complete Normalized PostgreSQL Schema + Row Level Security (Supabase)
-- ============================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 1. ROLES & PROFILES
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.roles (
  id TEXT PRIMARY KEY CHECK (id IN ('student', 'lecturer', 'admin')),
  label TEXT NOT NULL,
  description TEXT
);

INSERT INTO public.roles (id, label, description) VALUES
  ('student', 'Mahasiswa Farmasi', 'Akses simulasi praktikum, kuis, flashcard, kalkulator, dan Personal Lab Canvas.'),
  ('lecturer', 'Dosen / Pengajar', 'Memantau progres mahasiswa, meninjau laporan praktikum, membuat tugas, dan memberi umpan balik.'),
  ('admin', 'Administrator', 'Mengelola mata kuliah, modul praktikum, materi Google Drive, kuis, dan akun pengguna.')
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  role_id TEXT NOT NULL DEFAULT 'student' REFERENCES public.roles(id),
  nim_or_nidn TEXT,
  university TEXT,
  study_program TEXT DEFAULT 'S1 Farmasi',
  current_semester INTEGER CHECK (current_semester BETWEEN 1 AND 14),
  avatar_url TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role_id);

-- Helper function to check role without recursive RLS loops
CREATE OR REPLACE FUNCTION public.current_user_role()
RETURNS TEXT
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role_id FROM public.profiles WHERE id = auth.uid();
$$;

-- ============================================================================
-- 2. COURSES, MODULES & LEARNING OBJECTIVES
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.courses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  short_name TEXT NOT NULL,
  category TEXT NOT NULL,
  semester_recommended INTEGER NOT NULL DEFAULT 1,
  description TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'FlaskConical',
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.practical_modules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  difficulty TEXT NOT NULL DEFAULT 'basic' CHECK (difficulty IN ('basic', 'intermediate', 'advanced')),
  estimated_minutes INTEGER NOT NULL DEFAULT 30,
  simulation_type TEXT NOT NULL,
  simulation_config JSONB NOT NULL DEFAULT '{}'::JSONB,
  materials_equipment JSONB NOT NULL DEFAULT '[]'::JSONB,
  procedure_steps JSONB NOT NULL DEFAULT '[]'::JSONB,
  safety_notes TEXT,
  reference_source TEXT,
  drive_folder_url TEXT,
  is_demo_content BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(course_id, slug)
);

CREATE INDEX IF NOT EXISTS idx_modules_course ON public.practical_modules(course_id, sort_order);

CREATE TABLE IF NOT EXISTS public.learning_objectives (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  module_id UUID NOT NULL REFERENCES public.practical_modules(id) ON DELETE CASCADE,
  objective_text TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 3. LEARNING MATERIALS & GOOGLE DRIVE INTEGRATION
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.learning_materials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  module_id UUID REFERENCES public.practical_modules(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  material_type TEXT NOT NULL CHECK (material_type IN ('sop', 'modul', 'video', 'referensi', 'gambar', 'dataset')),
  description TEXT,
  file_url TEXT,
  storage_path TEXT,
  is_demo BOOLEAN NOT NULL DEFAULT FALSE,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.drive_resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  module_id UUID REFERENCES public.practical_modules(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  resource_type TEXT NOT NULL CHECK (resource_type IN ('folder', 'pdf', 'presentation', 'video', 'image', 'document')),
  description TEXT,
  drive_url TEXT NOT NULL,
  drive_file_id TEXT,
  embed_url TEXT,
  access_note TEXT DEFAULT 'Buka di Google Drive jika pratinjau memerlukan izin akses akun institusi.',
  is_public_embed BOOLEAN NOT NULL DEFAULT TRUE,
  is_demo BOOLEAN NOT NULL DEFAULT FALSE,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_drive_resources_course_module ON public.drive_resources(course_id, module_id);

-- ============================================================================
-- 4. SIMULATION SESSIONS, PARAMETERS & RESULTS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.simulation_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  module_id UUID NOT NULL REFERENCES public.practical_modules(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'abandoned')),
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  duration_seconds INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_sim_sessions_user ON public.simulation_sessions(user_id, started_at DESC);

CREATE TABLE IF NOT EXISTS public.simulation_parameters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID NOT NULL REFERENCES public.simulation_sessions(id) ON DELETE CASCADE,
  param_key TEXT NOT NULL,
  param_value TEXT NOT NULL,
  unit TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.simulation_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID NOT NULL REFERENCES public.simulation_sessions(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  module_id UUID NOT NULL REFERENCES public.practical_modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  parameters_snapshot JSONB NOT NULL DEFAULT '{}'::JSONB,
  materials_used JSONB NOT NULL DEFAULT '[]'::JSONB,
  calculation_results JSONB NOT NULL DEFAULT '{}'::JSONB,
  outcome_data JSONB NOT NULL DEFAULT '{}'::JSONB,
  is_simulated BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sim_results_user ON public.simulation_results(user_id, created_at DESC);

-- ============================================================================
-- 5. UNIVERSAL QUIZ ENGINE
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.quiz_questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  module_id UUID NOT NULL REFERENCES public.practical_modules(id) ON DELETE CASCADE,
  question_type TEXT NOT NULL CHECK (question_type IN (
    'multiple_choice', 'true_false', 'image_identification',
    'instrument_identification', 'calculation', 'chromatogram_interpretation',
    'procedure_ordering', 'case_based'
  )),
  difficulty TEXT NOT NULL DEFAULT 'basic' CHECK (difficulty IN ('basic', 'intermediate', 'advanced')),
  question_text TEXT NOT NULL,
  media_url TEXT,
  question_payload JSONB NOT NULL DEFAULT '{}'::JSONB,
  explanation TEXT NOT NULL,
  points INTEGER NOT NULL DEFAULT 10,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_quiz_questions_module ON public.quiz_questions(module_id, difficulty);

CREATE TABLE IF NOT EXISTS public.quiz_options (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_id UUID NOT NULL REFERENCES public.quiz_questions(id) ON DELETE CASCADE,
  option_key TEXT NOT NULL,
  option_text TEXT NOT NULL,
  is_correct BOOLEAN NOT NULL DEFAULT FALSE,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  module_id UUID NOT NULL REFERENCES public.practical_modules(id) ON DELETE CASCADE,
  difficulty TEXT NOT NULL DEFAULT 'all',
  score NUMERIC(6,2) NOT NULL DEFAULT 0,
  max_score NUMERIC(6,2) NOT NULL DEFAULT 0,
  percentage NUMERIC(5,2) NOT NULL DEFAULT 0,
  time_spent_seconds INTEGER NOT NULL DEFAULT 0,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user ON public.quiz_attempts(user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.quiz_answers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  attempt_id UUID NOT NULL REFERENCES public.quiz_attempts(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.quiz_questions(id) ON DELETE CASCADE,
  selected_option_id UUID REFERENCES public.quiz_options(id) ON DELETE SET NULL,
  answer_payload JSONB NOT NULL DEFAULT '{}'::JSONB,
  is_correct BOOLEAN NOT NULL DEFAULT FALSE
);

-- ============================================================================
-- 6. FLASHCARDS & SPACED REVIEW
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.flashcards (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  module_id UUID REFERENCES public.practical_modules(id) ON DELETE SET NULL,
  category TEXT NOT NULL,
  front_title TEXT NOT NULL,
  front_subtitle TEXT,
  back_content TEXT NOT NULL,
  diagnostic_notes TEXT,
  image_url TEXT,
  tags TEXT[] NOT NULL DEFAULT '{}',
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.flashcard_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  flashcard_id UUID NOT NULL REFERENCES public.flashcards(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'learning' CHECK (status IN ('new', 'learning', 'understood')),
  review_count INTEGER NOT NULL DEFAULT 0,
  last_reviewed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, flashcard_id)
);

-- ============================================================================
-- 7. PERSONAL CANVAS, NOTES, CALCULATIONS, REPORTS & BOOKMARKS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.personal_canvas (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL DEFAULT 'My Personal Lab Canvas',
  lab_motto TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.laboratory_notes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id UUID REFERENCES public.courses(id) ON DELETE SET NULL,
  module_id UUID REFERENCES public.practical_modules(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  content_html TEXT NOT NULL DEFAULT '',
  observations TEXT,
  conclusions TEXT,
  formulas JSONB NOT NULL DEFAULT '[]'::JSONB,
  tables_data JSONB NOT NULL DEFAULT '[]'::JSONB,
  images JSONB NOT NULL DEFAULT '[]'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_lab_notes_user ON public.laboratory_notes(user_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS public.saved_calculations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id UUID REFERENCES public.courses(id) ON DELETE SET NULL,
  module_id UUID REFERENCES public.practical_modules(id) ON DELETE SET NULL,
  calculator_type TEXT NOT NULL,
  title TEXT NOT NULL,
  inputs JSONB NOT NULL DEFAULT '{}'::JSONB,
  steps JSONB NOT NULL DEFAULT '[]'::JSONB,
  result_value TEXT NOT NULL,
  result_unit TEXT NOT NULL,
  formula_used TEXT NOT NULL,
  reference_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_saved_calc_user ON public.saved_calculations(user_id, created_at DESC);

CREATE TABLE IF NOT EXISTS public.practical_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  module_id UUID REFERENCES public.practical_modules(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  objective TEXT NOT NULL DEFAULT '',
  theoretical_background TEXT NOT NULL DEFAULT '',
  materials_equipment TEXT NOT NULL DEFAULT '',
  procedure_text TEXT NOT NULL DEFAULT '',
  experimental_data JSONB NOT NULL DEFAULT '{}'::JSONB,
  calculations_text TEXT NOT NULL DEFAULT '',
  results_text TEXT NOT NULL DEFAULT '',
  discussion TEXT NOT NULL DEFAULT '',
  conclusion TEXT NOT NULL DEFAULT '',
  is_simulated_data BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'reviewed')),
  lecturer_feedback TEXT,
  reviewed_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reports_user ON public.practical_reports(user_id, updated_at DESC);

CREATE TABLE IF NOT EXISTS public.bookmarks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL CHECK (item_type IN ('module', 'material', 'flashcard', 'resource', 'course')),
  item_id TEXT NOT NULL,
  title TEXT NOT NULL,
  subtitle TEXT,
  href TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, item_type, item_id)
);

-- ============================================================================
-- 8. ACHIEVEMENTS, STUDENT PROGRESS & LECTURER ASSIGNMENTS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'Award',
  earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, code)
);

CREATE TABLE IF NOT EXISTS public.student_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  module_id UUID NOT NULL REFERENCES public.practical_modules(id) ON DELETE CASCADE,
  simulation_completed BOOLEAN NOT NULL DEFAULT FALSE,
  quiz_completed BOOLEAN NOT NULL DEFAULT FALSE,
  best_quiz_score NUMERIC(5,2) NOT NULL DEFAULT 0,
  report_saved BOOLEAN NOT NULL DEFAULT FALSE,
  completion_percentage NUMERIC(5,2) NOT NULL DEFAULT 0,
  last_accessed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, module_id)
);

CREATE INDEX IF NOT EXISTS idx_student_progress_user ON public.student_progress(user_id, course_id);

CREATE TABLE IF NOT EXISTS public.assignments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  lecturer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES public.courses(id) ON DELETE CASCADE,
  module_id UUID REFERENCES public.practical_modules(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  instructions TEXT NOT NULL,
  due_date TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================================
-- 9. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.practical_modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_objectives ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drive_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.simulation_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.simulation_parameters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.simulation_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.flashcard_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.personal_canvas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.laboratory_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_calculations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.practical_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.student_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;

-- Profiles: own read/update, admin/lecturer read all, admin update all
CREATE POLICY "profiles_select_own_or_staff" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.current_user_role() IN ('admin', 'lecturer'));
CREATE POLICY "profiles_insert_own" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own_or_admin" ON public.profiles
  FOR UPDATE USING (auth.uid() = id OR public.current_user_role() = 'admin');

-- Curriculum tables: published readable by authenticated users, full CRUD by admin
CREATE POLICY "courses_read" ON public.courses
  FOR SELECT USING (is_published = TRUE OR public.current_user_role() IN ('admin', 'lecturer'));
CREATE POLICY "courses_admin_write" ON public.courses
  FOR ALL USING (public.current_user_role() = 'admin');

CREATE POLICY "modules_read" ON public.practical_modules
  FOR SELECT USING (is_published = TRUE OR public.current_user_role() IN ('admin', 'lecturer'));
CREATE POLICY "modules_admin_write" ON public.practical_modules
  FOR ALL USING (public.current_user_role() = 'admin');

CREATE POLICY "objectives_read" ON public.learning_objectives FOR SELECT USING (TRUE);
CREATE POLICY "objectives_admin_write" ON public.learning_objectives
  FOR ALL USING (public.current_user_role() = 'admin');

CREATE POLICY "materials_read" ON public.learning_materials FOR SELECT USING (TRUE);
CREATE POLICY "materials_admin_write" ON public.learning_materials
  FOR ALL USING (public.current_user_role() = 'admin');

CREATE POLICY "drive_resources_read" ON public.drive_resources FOR SELECT USING (TRUE);
CREATE POLICY "drive_resources_admin_write" ON public.drive_resources
  FOR ALL USING (public.current_user_role() = 'admin');

CREATE POLICY "quiz_questions_read" ON public.quiz_questions FOR SELECT USING (TRUE);
CREATE POLICY "quiz_questions_admin_write" ON public.quiz_questions
  FOR ALL USING (public.current_user_role() = 'admin');

CREATE POLICY "quiz_options_read" ON public.quiz_options FOR SELECT USING (TRUE);
CREATE POLICY "quiz_options_admin_write" ON public.quiz_options
  FOR ALL USING (public.current_user_role() = 'admin');

CREATE POLICY "flashcards_read" ON public.flashcards FOR SELECT USING (TRUE);
CREATE POLICY "flashcards_admin_write" ON public.flashcards
  FOR ALL USING (public.current_user_role() = 'admin');

-- Student-owned Personal Canvas & Lab Data: strict ownership
CREATE POLICY "sim_sessions_own" ON public.simulation_sessions
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "sim_params_own" ON public.simulation_parameters
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.simulation_sessions s WHERE s.id = session_id AND s.user_id = auth.uid())
  );

CREATE POLICY "sim_results_own_or_staff" ON public.simulation_results
  FOR SELECT USING (auth.uid() = user_id OR public.current_user_role() IN ('admin', 'lecturer'));
CREATE POLICY "sim_results_insert_own" ON public.simulation_results
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "sim_results_delete_own" ON public.simulation_results
  FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "quiz_attempts_own_or_staff" ON public.quiz_attempts
  FOR SELECT USING (auth.uid() = user_id OR public.current_user_role() IN ('admin', 'lecturer'));
CREATE POLICY "quiz_attempts_insert_own" ON public.quiz_attempts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "quiz_answers_own" ON public.quiz_answers
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.quiz_attempts a WHERE a.id = attempt_id AND a.user_id = auth.uid())
  );

CREATE POLICY "flashcard_reviews_own" ON public.flashcard_reviews
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "personal_canvas_own" ON public.personal_canvas
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "lab_notes_own" ON public.laboratory_notes
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "saved_calc_own" ON public.saved_calculations
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "reports_own_select_staff" ON public.practical_reports
  FOR SELECT USING (auth.uid() = user_id OR public.current_user_role() IN ('admin', 'lecturer'));
CREATE POLICY "reports_own_insert" ON public.practical_reports
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "reports_own_or_lecturer_update" ON public.practical_reports
  FOR UPDATE USING (auth.uid() = user_id OR public.current_user_role() IN ('admin', 'lecturer'));
CREATE POLICY "reports_own_delete" ON public.practical_reports
  FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "bookmarks_own" ON public.bookmarks
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

CREATE POLICY "achievements_own_or_staff" ON public.achievements
  FOR SELECT USING (auth.uid() = user_id OR public.current_user_role() IN ('admin', 'lecturer'));
CREATE POLICY "achievements_insert_own" ON public.achievements
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "student_progress_own_or_staff" ON public.student_progress
  FOR SELECT USING (auth.uid() = user_id OR public.current_user_role() IN ('admin', 'lecturer'));
CREATE POLICY "student_progress_own_write" ON public.student_progress
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "student_progress_own_update" ON public.student_progress
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "assignments_read" ON public.assignments FOR SELECT USING (TRUE);
CREATE POLICY "assignments_staff_write" ON public.assignments
  FOR ALL USING (public.current_user_role() IN ('admin', 'lecturer'));

-- ============================================================================
-- 10. AUTO-PROFILE & PERSONAL CANVAS TRIGGER ON SIGNUP
-- ============================================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role_id, university, study_program, current_semester)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role_id', 'student'),
    NEW.raw_user_meta_data->>'university',
    COALESCE(NEW.raw_user_meta_data->>'study_program', 'S1 Farmasi'),
    NULLIF(NEW.raw_user_meta_data->>'current_semester', '')::INTEGER
  );

  INSERT INTO public.personal_canvas (user_id, title)
  VALUES (NEW.id, 'My Personal Lab Canvas')
  ON CONFLICT (user_id) DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
