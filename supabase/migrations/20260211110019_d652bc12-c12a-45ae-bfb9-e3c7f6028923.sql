
-- Add onboarding fields to profiles
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS skill_level text DEFAULT 'beginner',
ADD COLUMN IF NOT EXISTS availability text DEFAULT 'flexible',
ADD COLUMN IF NOT EXISTS location text,
ADD COLUMN IF NOT EXISTS onboarding_completed boolean DEFAULT false;

-- Create skill categories enum
CREATE TYPE public.skill_category AS ENUM (
  'programming', 'design', 'music', 'language', 'business', 
  'cooking', 'fitness', 'photography', 'writing', 'other'
);

CREATE TYPE public.skill_type AS ENUM ('teach', 'learn');
CREATE TYPE public.proficiency_level AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE public.request_status AS ENUM ('pending', 'accepted', 'rejected', 'cancelled');

-- Skills table
CREATE TABLE public.skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  category public.skill_category NOT NULL DEFAULT 'other',
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Skills are viewable by everyone" ON public.skills FOR SELECT USING (true);
CREATE POLICY "Authenticated users can create skills" ON public.skills FOR INSERT TO authenticated WITH CHECK (true);

-- User skills
CREATE TABLE public.user_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  skill_id uuid NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
  type public.skill_type NOT NULL,
  proficiency public.proficiency_level NOT NULL DEFAULT 'beginner',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE(user_id, skill_id, type)
);
ALTER TABLE public.user_skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "User skills are viewable by everyone" ON public.user_skills FOR SELECT USING (true);
CREATE POLICY "Users can manage own skills" ON public.user_skills FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own skills" ON public.user_skills FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own skills" ON public.user_skills FOR DELETE TO authenticated USING (auth.uid() = user_id);

-- Exchange requests
CREATE TABLE public.requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  receiver_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  message text,
  status public.request_status NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT no_self_request CHECK (sender_id != receiver_id),
  UNIQUE(sender_id, receiver_id)
);
ALTER TABLE public.requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own requests" ON public.requests FOR SELECT TO authenticated 
  USING (auth.uid() = sender_id OR auth.uid() = receiver_id);
CREATE POLICY "Users can send requests" ON public.requests FOR INSERT TO authenticated 
  WITH CHECK (auth.uid() = sender_id);
CREATE POLICY "Users can update received requests" ON public.requests FOR UPDATE TO authenticated 
  USING (auth.uid() = receiver_id OR auth.uid() = sender_id);

CREATE TRIGGER update_requests_updated_at BEFORE UPDATE ON public.requests
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Messages
CREATE TABLE public.messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  receiver_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content text NOT NULL,
  seen boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own messages" ON public.messages FOR SELECT TO authenticated 
  USING (auth.uid() = sender_id OR auth.uid() = receiver_id);
CREATE POLICY "Users can send messages" ON public.messages FOR INSERT TO authenticated 
  WITH CHECK (auth.uid() = sender_id);
CREATE POLICY "Users can mark messages as seen" ON public.messages FOR UPDATE TO authenticated 
  USING (auth.uid() = receiver_id);

-- Enable realtime for messages
ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;

-- Reviews
CREATE TABLE public.reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reviewer_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  reviewed_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  request_id uuid REFERENCES public.requests(id) ON DELETE SET NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT no_self_review CHECK (reviewer_id != reviewed_id)
);
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Reviews are viewable by everyone" ON public.reviews FOR SELECT USING (true);
CREATE POLICY "Users can create reviews" ON public.reviews FOR INSERT TO authenticated 
  WITH CHECK (auth.uid() = reviewer_id);

-- Seed skills
INSERT INTO public.skills (name, category) VALUES
  ('JavaScript', 'programming'), ('Python', 'programming'), ('React', 'programming'),
  ('TypeScript', 'programming'), ('Node.js', 'programming'), ('SQL', 'programming'),
  ('UI Design', 'design'), ('UX Research', 'design'), ('Figma', 'design'),
  ('Graphic Design', 'design'), ('Logo Design', 'design'),
  ('Guitar', 'music'), ('Piano', 'music'), ('Singing', 'music'), ('Music Production', 'music'),
  ('Spanish', 'language'), ('French', 'language'), ('Japanese', 'language'), ('Mandarin', 'language'),
  ('Marketing', 'business'), ('SEO', 'business'), ('Public Speaking', 'business'),
  ('Italian Cooking', 'cooking'), ('Baking', 'cooking'), ('Meal Prep', 'cooking'),
  ('Yoga', 'fitness'), ('Weight Training', 'fitness'), ('Running', 'fitness'),
  ('Portrait Photography', 'photography'), ('Photo Editing', 'photography'),
  ('Creative Writing', 'writing'), ('Copywriting', 'writing'), ('Blogging', 'writing');
