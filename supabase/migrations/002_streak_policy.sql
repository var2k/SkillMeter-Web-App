-- ============================================================================
-- SKILLMETER: Daily Streak Policy & Concept Day Question Rotation
-- Migration 002
-- ============================================================================

-- 1. Add day_group column to questions (Day 1 concept vs Day 2 concept vs Day 3+)
ALTER TABLE public.questions
ADD COLUMN IF NOT EXISTS day_group INT DEFAULT 1 NOT NULL;

CREATE INDEX IF NOT EXISTS idx_questions_skill_day_group
ON public.questions(skill_id, day_group);

-- 2. Add concept_day and concept_title to assessment_attempts
ALTER TABLE public.assessment_attempts
ADD COLUMN IF NOT EXISTS concept_day INT DEFAULT 1 NOT NULL,
ADD COLUMN IF NOT EXISTS concept_title TEXT;

-- 3. USER STREAKS TABLE (Per-user independent streak & active day progression)
CREATE TABLE IF NOT EXISTS public.user_streaks (
    user_id UUID PRIMARY KEY REFERENCES public.profiles(id) ON DELETE CASCADE,
    current_streak INT DEFAULT 0 NOT NULL,
    longest_streak INT DEFAULT 0 NOT NULL,
    completed_days_count INT DEFAULT 0 NOT NULL,
    last_completed_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 4. DAILY STREAK LOGS TABLE (Each calendar day a user completed a test)
CREATE TABLE IF NOT EXISTS public.daily_streak_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    completed_date DATE NOT NULL,
    concept_day INT NOT NULL,
    skill_id UUID REFERENCES public.skills(id) ON DELETE SET NULL,
    attempt_id UUID REFERENCES public.assessment_attempts(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    UNIQUE(user_id, completed_date)
);

CREATE INDEX IF NOT EXISTS idx_daily_streak_logs_user_date
ON public.daily_streak_logs(user_id, completed_date);

-- 5. Enable RLS on new tables
ALTER TABLE public.user_streaks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_streak_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own streak" ON public.user_streaks
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can upsert their own streak" ON public.user_streaks
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can view their own streak logs" ON public.daily_streak_logs
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own streak logs" ON public.daily_streak_logs
    FOR INSERT WITH CHECK (auth.uid() = user_id);
