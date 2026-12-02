-- ============================================================================
-- SKILLMETER: Support Email ID & Mobile Number Authentication
-- Migration 003
-- ============================================================================

-- 1. Allow mobile-only profiles where email may be null, and add unique phone + MFA columns
ALTER TABLE public.profiles
ALTER COLUMN email DROP NOT NULL,
ADD COLUMN IF NOT EXISTS phone TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS auth_method TEXT DEFAULT 'email',
ADD COLUMN IF NOT EXISTS mfa_enabled BOOLEAN DEFAULT TRUE NOT NULL,
ADD COLUMN IF NOT EXISTS mfa_method TEXT DEFAULT 'otp';

CREATE INDEX IF NOT EXISTS idx_profiles_phone ON public.profiles(phone);

-- 2. Update auth.users trigger to capture phone and auth_method
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, phone, auth_method, full_name, avatar_url, role)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.phone, NEW.raw_user_meta_data->>'phone'),
        CASE WHEN NEW.phone IS NOT NULL AND NEW.email IS NULL THEN 'mobile' ELSE 'email' END,
        COALESCE(
            NEW.raw_user_meta_data->>'full_name',
            NULLIF(split_part(COALESCE(NEW.email, ''), '@', 1), ''),
            COALESCE(NEW.phone, 'Candidate')
        ),
        NEW.raw_user_meta_data->>'avatar_url',
        COALESCE((NEW.raw_user_meta_data->>'role')::public.user_role, 'candidate'::public.user_role)
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
