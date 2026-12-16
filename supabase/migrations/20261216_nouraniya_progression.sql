-- Catalogue des leçons de la méthode Nouraniya (avec vidéos YouTube)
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

-- Suivi de progression d'un élève sur les leçons
CREATE TABLE IF NOT EXISTS public.nouraniya_student_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  student_id UUID NOT NULL,
  lesson_id UUID NOT NULL REFERENCES public.nouraniya_lessons(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed', 'mastered')),
  teacher_appreciation TEXT,
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(student_id, lesson_id)
);

-- Note de comportement par présence (1 à 5 étoiles)
ALTER TABLE public.nouraniya_attendance
  ADD COLUMN IF NOT EXISTS behavior_rating INTEGER CHECK (behavior_rating BETWEEN 1 AND 5);

-- Devoir texte par séance (visible aux parents)
ALTER TABLE public.nouraniya_sessions
  ADD COLUMN IF NOT EXISTS homework_text TEXT;

-- ─── RLS ──────────────────────────────────────────────────────────────────────

ALTER TABLE public.nouraniya_lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nouraniya_student_progress ENABLE ROW LEVEL SECURITY;

-- Admin/enseignant : accès total aux leçons
CREATE POLICY "admin_lessons" ON public.nouraniya_lessons FOR ALL
  USING (EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role IN ('admin','teacher')));

-- Tous les utilisateurs connectés peuvent lire le catalogue de leçons
CREATE POLICY "auth_read_lessons" ON public.nouraniya_lessons FOR SELECT
  USING (auth.role() = 'authenticated');

-- Admin/enseignant : accès total à la progression
CREATE POLICY "admin_progress" ON public.nouraniya_student_progress FOR ALL
  USING (EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = auth.uid() AND role IN ('admin','teacher')));

-- Parent : lecture de la progression de son enfant
CREATE POLICY "parent_read_progress" ON public.nouraniya_student_progress FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.parent_links
      WHERE parent_user_id = auth.uid() AND child_profile_id = student_id
    )
  );

-- ─── Leçons par défaut (méthode Noorâniyya) ───────────────────────────────────

INSERT INTO public.nouraniya_lessons (order_index, title, title_ar, level, description) VALUES
(1,  'Leçon 1 — La lettre Alif',               'الحرف ألف',                     'debutant',  'Forme isolée, initiale, médiane, finale'),
(2,  'Leçon 2 — Lettres ب ت ث',                'الحروف ب ت ث',                   'debutant',  'Ba, Ta, Tha — formes et positions'),
(3,  'Leçon 3 — Lettres ج ح خ',                'الحروف ج ح خ',                   'debutant',  'Jim, Ha, Kha'),
(4,  'Leçon 4 — Lettres د ذ ر ز',              'الحروف د ذ ر ز',                 'debutant',  'Dal, Dhal, Ra, Zayn'),
(5,  'Leçon 5 — Lettres س ش ص ض',              'الحروف س ش ص ض',                 'debutant',  'Sin, Shin, Sad, Dad'),
(6,  'Leçon 6 — Lettres ط ظ ع غ',              'الحروف ط ظ ع غ',                 'debutant',  'Ta, Dha, Ayn, Ghayn'),
(7,  'Leçon 7 — Lettres ف ق ك ل م ن',          'الحروف ف ق ك ل م ن',             'debutant',  'Fa, Qaf, Kaf, Lam, Mim, Nun'),
(8,  'Leçon 8 — Lettres ه و ي',                'الحروف ه و ي',                   'debutant',  'Ha, Waw, Ya'),
(9,  'Leçon 9 — Combinaisons 2 lettres',       'التركيب الثنائي',                 'debutant',  'Lecture de suites de deux lettres'),
(10, 'Leçon 10 — Combinaisons 3 lettres',      'التركيب الثلاثي',                 'debutant',  'Lecture de suites de trois lettres'),
(11, 'Leçon 11 — La Fatha (a)',                'الفتحة',                         'harakat',   'Voyelle courte Fatha — lecture et écriture'),
(12, 'Leçon 12 — La Kasra (i)',                'الكسرة',                         'harakat',   'Voyelle courte Kasra'),
(13, 'Leçon 13 — La Damma (u)',                'الضمة',                          'harakat',   'Voyelle courte Damma'),
(14, 'Leçon 14 — Tanwin Fath (-an)',           'تنوين الفتح',                    'tanwin',    'Nunation en Fath'),
(15, 'Leçon 15 — Tanwin Kasr & Damm',         'تنوين الكسر والضم',               'tanwin',    'Nunation en Kasr (-in) et Damm (-un)'),
(16, 'Leçon 16 — Medd Tabii (madd naturel)',   'المد الطبيعي',                   'madd',      'Extension naturelle : alif, waw, ya'),
(17, 'Leçon 17 — Sukun (lettre sans voyelle)', 'السكون',                         'madd',      'Consonne sans voyelle'),
(18, 'Leçon 18 — Shadda (doublement)',         'الشدة',                          'madd',      'Doublement de la consonne'),
(19, 'Leçon 19 — Les Madds (extensions)',      'المدود',                         'tajwid',    'Medd wajib, medd ja''iz, medd lazim'),
(20, 'Leçon 20 — Nun Sakin & Tanwin',          'أحكام النون الساكنة والتنوين',    'tajwid',    'Idgham, Ikhfa, Iqlab, Izhar')
ON CONFLICT DO NOTHING;
