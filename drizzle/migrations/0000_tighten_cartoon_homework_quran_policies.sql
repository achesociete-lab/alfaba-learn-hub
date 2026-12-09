DROP POLICY IF EXISTS "Authenticated users can manage series" ON public.cartoon_series;
CREATE POLICY "Staff can manage series" ON public.cartoon_series FOR ALL TO authenticated
  USING (public.is_admin_or_teacher()) WITH CHECK (public.is_admin_or_teacher());

DROP POLICY IF EXISTS "Authenticated users can manage episodes" ON public.cartoon_episodes;
CREATE POLICY "Staff can manage episodes" ON public.cartoon_episodes FOR ALL TO authenticated
  USING (public.is_admin_or_teacher()) WITH CHECK (public.is_admin_or_teacher());

DROP POLICY IF EXISTS "Authenticated users can view assignments" ON public.homework_assignments;
CREATE POLICY "Students view assignments of their level" ON public.homework_assignments FOR SELECT TO authenticated
  USING (public.is_admin_or_teacher() OR created_by = auth.uid()
    OR EXISTS (SELECT 1 FROM public.profiles p WHERE p.user_id = auth.uid() AND p.level = homework_assignments.level));

DROP POLICY IF EXISTS "Authenticated users can read quran recordings" ON storage.objects;