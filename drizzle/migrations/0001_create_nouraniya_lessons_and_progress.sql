CREATE TABLE IF NOT EXISTS public.nouraniya_lessons (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_index INTEGER NOT NULL,
  title TEXT NOT NULL,
  title_ar TEXT,
  youtube_url TEXT,
  description TEXT,
  level TEXT NOT NULL DEFAULT 'debutant',
  created_at TIMESTAMPTZ DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.nouraniya_lessons TO authenticated;
GRANT ALL ON public.nouraniya_lessons TO service_role;

ALTER TABLE public.nouraniya_lessons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admin_lessons" ON public.nouraniya_lessons
  FOR ALL TO authenticated
  USING ((select public.is_admin_or_teacher()))
  WITH CHECK ((select public.is_admin_or_teacher()));

CREATE POLICY "auth_read_lessons" ON public.nouraniya_lessons
  FOR SELECT TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS nouraniya_lessons_order_index_idx
  ON public.nouraniya_lessons (order_index);

CREATE TABLE IF NOT EXISTS public.nouraniya_student_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID NOT NULL,
  lesson_id UUID NOT NULL REFERENCES public.nouraniya_lessons(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'mastered')),
  teacher_appreciation TEXT,
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(student_id, lesson_id)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.nouraniya_student_progress TO authenticated;
GRANT ALL ON public.nouraniya_student_progress TO service_role;

ALTER TABLE public.nouraniya_student_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "admin_progress" ON public.nouraniya_student_progress
  FOR ALL TO authenticated
  USING ((select public.is_admin_or_teacher()))
  WITH CHECK ((select public.is_admin_or_teacher()));

CREATE POLICY "parent_read_progress" ON public.nouraniya_student_progress
  FOR SELECT TO authenticated
  USING (EXISTS (
    SELECT 1 FROM public.parent_links
    WHERE parent_user_id = (select auth.uid())
      AND child_profile_id = student_id
  ));

CREATE INDEX IF NOT EXISTS nouraniya_student_progress_lesson_id_idx
  ON public.nouraniya_student_progress (lesson_id);

ALTER TABLE public.nouraniya_attendance
  ADD COLUMN IF NOT EXISTS behavior_rating INTEGER CHECK (behavior_rating BETWEEN 1 AND 5);

ALTER TABLE public.nouraniya_sessions
  ADD COLUMN IF NOT EXISTS homework_text TEXT;