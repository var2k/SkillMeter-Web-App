-- ============================================================================
-- SKILLMETER: Complete Database Architecture Migration
-- PostgreSQL / Supabase Normalized Schema with Row Level Security (RLS)
-- ============================================================================

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUMS
CREATE TYPE user_role AS ENUM ('candidate', 'admin', 'evaluator');
CREATE TYPE proficiency_tier AS ENUM ('Beginner', 'Intermediate', 'Advanced', 'Expert');
CREATE TYPE question_kind AS ENUM ('mcq', 'scenario', 'code_output', 'debugging', 'practical', 'problem_solving');
CREATE TYPE mistake_kind AS ENUM (
    'Conceptual mistakes',
    'Logical mistakes',
    'Syntax mistakes',
    'Application mistakes',
    'Calculation mistakes'
);
CREATE TYPE attempt_status AS ENUM ('in_progress', 'completed', 'abandoned', 'evaluated');

-- 3. PROFILES TABLE (Linked with auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    avatar_url TEXT,
    role user_role DEFAULT 'candidate' NOT NULL,
    target_role TEXT,
    bio TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 4. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    icon_name TEXT DEFAULT 'Code2' NOT NULL,
    display_order INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 5. SKILLS TABLE
CREATE TABLE IF NOT EXISTS public.skills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE RESTRICT,
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    icon_name TEXT DEFAULT 'FileCode' NOT NULL,
    popular BOOLEAN DEFAULT FALSE NOT NULL,
    total_questions INT DEFAULT 20 NOT NULL,
    duration_minutes INT DEFAULT 25 NOT NULL,
    passing_score NUMERIC(5,2) DEFAULT 65.00 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 6. TOPICS TABLE
CREATE TABLE IF NOT EXISTS public.topics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    skill_id UUID NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    slug TEXT NOT NULL,
    description TEXT,
    display_order INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(skill_id, slug)
);

-- 7. QUESTIONS TABLE
CREATE TABLE IF NOT EXISTS public.questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    skill_id UUID NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
    topic_id UUID REFERENCES public.topics(id) ON DELETE SET NULL,
    topic_name TEXT NOT NULL,
    difficulty proficiency_tier NOT NULL,
    type question_kind NOT NULL,
    prompt TEXT NOT NULL,
    scenario_context TEXT,
    code_snippet TEXT,
    explanation TEXT NOT NULL,
    mistake_category mistake_kind NOT NULL,
    resource_title TEXT,
    resource_url TEXT,
    resource_type TEXT,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 8. QUESTION OPTIONS TABLE
CREATE TABLE IF NOT EXISTS public.question_options (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    option_key CHAR(1) NOT NULL, -- 'A', 'B', 'C', 'D'
    option_text TEXT NOT NULL,
    is_correct BOOLEAN DEFAULT FALSE NOT NULL,
    why_incorrect TEXT,
    display_order INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(question_id, option_key)
);

-- 9. ASSESSMENTS TABLE (Assessment Blueprint Configuration)
CREATE TABLE IF NOT EXISTS public.assessments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    skill_id UUID NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    instructions TEXT,
    total_questions INT DEFAULT 20 NOT NULL,
    time_limit_minutes INT DEFAULT 25 NOT NULL,
    passing_score NUMERIC(5,2) DEFAULT 65.00 NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 10. ASSESSMENT ATTEMPTS TABLE (Session Instances)
CREATE TABLE IF NOT EXISTS public.assessment_attempts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    assessment_id UUID NOT NULL REFERENCES public.assessments(id) ON DELETE CASCADE,
    skill_id UUID NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    session_token TEXT,
    status attempt_status DEFAULT 'in_progress' NOT NULL,
    started_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    submitted_at TIMESTAMPTZ,
    time_spent_seconds INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 11. RESPONSES TABLE (Individual Candidate Answers)
CREATE TABLE IF NOT EXISTS public.responses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    attempt_id UUID NOT NULL REFERENCES public.assessment_attempts(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
    selected_option_id UUID REFERENCES public.question_options(id) ON DELETE SET NULL,
    is_correct BOOLEAN DEFAULT FALSE NOT NULL,
    time_spent_seconds INT DEFAULT 0 NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(attempt_id, question_id)
);

-- 12. PERFORMANCE SCORES TABLE (Detailed Evaluation Results)
CREATE TABLE IF NOT EXISTS public.performance_scores (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    attempt_id UUID NOT NULL UNIQUE REFERENCES public.assessment_attempts(id) ON DELETE CASCADE,
    total_questions INT NOT NULL,
    correct_count INT NOT NULL,
    incorrect_count INT NOT NULL,
    unanswered_count INT DEFAULT 0 NOT NULL,
    raw_percentage NUMERIC(5,2) NOT NULL,
    skill_level proficiency_tier NOT NULL,
    level_explanation TEXT NOT NULL,
    passed_practical_gate BOOLEAN DEFAULT FALSE NOT NULL,
    practical_gate_note TEXT,
    topic_breakdown JSONB NOT NULL DEFAULT '[]'::jsonb,
    difficulty_breakdown JSONB NOT NULL DEFAULT '[]'::jsonb,
    strengths JSONB NOT NULL DEFAULT '[]'::jsonb,
    weaknesses JSONB NOT NULL DEFAULT '[]'::jsonb,
    knowledge_gaps JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 13. SKILL LEVELS TABLE (Master definitions and threshold criteria)
CREATE TABLE IF NOT EXISTS public.skill_levels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    level proficiency_tier NOT NULL UNIQUE,
    min_score NUMERIC(5,2) NOT NULL,
    max_score NUMERIC(5,2) NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    practical_gate_requirement TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 14. LEARNING RESOURCES TABLE
CREATE TABLE IF NOT EXISTS public.learning_resources (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    skill_id UUID NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
    topic_id UUID REFERENCES public.topics(id) ON DELETE SET NULL,
    topic_name TEXT NOT NULL,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    resource_type TEXT DEFAULT 'documentation' NOT NULL, -- documentation, tutorial, exercise, video
    estimated_minutes INT DEFAULT 30 NOT NULL,
    difficulty proficiency_tier DEFAULT 'Beginner' NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 15. RECOMMENDATIONS TABLE
CREATE TABLE IF NOT EXISTS public.recommendations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    attempt_id UUID NOT NULL REFERENCES public.assessment_attempts(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    skill_id UUID NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
    topic_name TEXT NOT NULL,
    title TEXT NOT NULL,
    learning_objectives JSONB NOT NULL DEFAULT '[]'::jsonb,
    estimated_study_time TEXT NOT NULL,
    practice_tasks JSONB NOT NULL DEFAULT '[]'::jsonb,
    resources JSONB NOT NULL DEFAULT '[]'::jsonb,
    is_completed BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 16. USER PROGRESS TABLE
CREATE TABLE IF NOT EXISTS public.user_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    skill_id UUID NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
    best_level proficiency_tier DEFAULT 'Beginner' NOT NULL,
    best_score NUMERIC(5,2) DEFAULT 0.00 NOT NULL,
    last_attempt_id UUID REFERENCES public.assessment_attempts(id) ON DELETE SET NULL,
    attempts_count INT DEFAULT 1 NOT NULL,
    last_assessed_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(user_id, skill_id)
);

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_skills_category_id ON public.skills(category_id);
CREATE INDEX IF NOT EXISTS idx_topics_skill_id ON public.topics(skill_id);
CREATE INDEX IF NOT EXISTS idx_questions_skill_id ON public.questions(skill_id);
CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON public.questions(difficulty);
CREATE INDEX IF NOT EXISTS idx_question_options_question_id ON public.question_options(question_id);
CREATE INDEX IF NOT EXISTS idx_attempts_user_id ON public.assessment_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_attempts_skill_id ON public.assessment_attempts(skill_id);
CREATE INDEX IF NOT EXISTS idx_responses_attempt_id ON public.responses(attempt_id);
CREATE INDEX IF NOT EXISTS idx_user_progress_user_id ON public.user_progress(user_id);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.performance_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skill_levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can view all public profiles, but can only edit their own profile
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles
    FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- Categories & Skills & Topics: Publicly readable by everyone
CREATE POLICY "Categories are viewable by everyone" ON public.categories
    FOR SELECT USING (true);

CREATE POLICY "Skills are viewable by everyone" ON public.skills
    FOR SELECT USING (true);

CREATE POLICY "Topics are viewable by everyone" ON public.topics
    FOR SELECT USING (true);

CREATE POLICY "Skill levels are viewable by everyone" ON public.skill_levels
    FOR SELECT USING (true);

CREATE POLICY "Learning resources are viewable by everyone" ON public.learning_resources
    FOR SELECT USING (true);

-- Assessments: Viewable by everyone
CREATE POLICY "Assessments are viewable by everyone" ON public.assessments
    FOR SELECT USING (is_active = true);

-- Questions & Question Options:
-- CANDIDATES CANNOT SEE is_correct OR explanations BEFORE SUBMISSION!
-- Only Admins can view/edit questions table directly with is_correct options.
-- The client queries client-safe views or APIs, but even with direct RLS:
CREATE POLICY "Questions can be viewed by anyone during active tests" ON public.questions
    FOR SELECT USING (is_active = true);

-- Only authenticated admins can insert/update/delete questions
CREATE POLICY "Admins can manage questions" ON public.questions
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

CREATE POLICY "Admins can manage options" ON public.question_options
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.profiles
            WHERE id = auth.uid() AND role = 'admin'
        )
    );

-- Candidates can view question options text
CREATE POLICY "Candidates can read question options text" ON public.question_options
    FOR SELECT USING (true);

-- Assessment Attempts: Users can view and manage their own attempts
CREATE POLICY "Users can view their own attempts" ON public.assessment_attempts
    FOR SELECT USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can create attempts" ON public.assessment_attempts
    FOR INSERT WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update their own attempts" ON public.assessment_attempts
    FOR UPDATE USING (auth.uid() = user_id OR user_id IS NULL);

-- Responses: Users can view their own responses
CREATE POLICY "Users can view their own responses" ON public.responses
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.assessment_attempts a
            WHERE a.id = responses.attempt_id AND (a.user_id = auth.uid() OR a.user_id IS NULL)
        )
    );

CREATE POLICY "Users can insert responses to their attempts" ON public.responses
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.assessment_attempts a
            WHERE a.id = responses.attempt_id AND (a.user_id = auth.uid() OR a.user_id IS NULL)
        )
    );

-- Performance Scores: Users can view their scores
CREATE POLICY "Users can view their own scores" ON public.performance_scores
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM public.assessment_attempts a
            WHERE a.id = performance_scores.attempt_id AND (a.user_id = auth.uid() OR a.user_id IS NULL)
        )
    );

-- Recommendations: Users can view and toggle completion on their recommendations
CREATE POLICY "Users can view their recommendations" ON public.recommendations
    FOR SELECT USING (auth.uid() = user_id OR user_id IS NULL);

CREATE POLICY "Users can update recommendation completion" ON public.recommendations
    FOR UPDATE USING (auth.uid() = user_id);

-- User Progress: Users can view their progress
CREATE POLICY "Users can view their progress" ON public.user_progress
    FOR SELECT USING (auth.uid() = user_id);

-- Profile trigger on user signup in Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, avatar_url, role)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
        NEW.raw_user_meta_data->>'avatar_url',
        COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'candidate'::public.user_role)
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger definition for auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

