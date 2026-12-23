import { useState, useEffect } from "react";
import { usePersistentState, userScopedKey } from "@/hooks/use-persistent-state";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { useSubscription } from "@/hooks/use-subscription";
import { useFamilyProfile } from "@/contexts/FamilyProfileContext";
import { type Lesson } from "@/data/niveau1-lessons";
import { type Niveau2Lesson } from "@/data/niveau2-lessons";
import LessonSelector from "@/components/exercises/LessonSelector";
import LessonDetail from "@/components/exercises/LessonDetail";
import Niveau2LessonSelector from "@/components/exercises/Niveau2LessonSelector";
import Niveau2LessonDetail from "@/components/exercises/Niveau2LessonDetail";
import { useLessonProgress } from "@/hooks/use-lesson-progress";
import { useNiveau1Lessons, useNiveau2Lessons } from "@/hooks/use-lessons";
import { useIsAdmin } from "@/hooks/use-admin";
import { Button } from "@/components/ui/button";

type Level = "niveau_1" | "niveau_2";

// ─── Niveau 1 Progressive Lessons ───
function Niveau1Lessons({ maxLessons, onLessonChange }: { maxLessons: number; onLessonChange: (lesson: Lesson | null) => void }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedLessonId, setSelectedLessonId] = usePersistentState<number | null>(
    userScopedKey(user?.id, "n1:selectedLessonId"),
    null,
  );
  const { completedLessons, completeLesson } = useLessonProgress();
  const { lessons } = useNiveau1Lessons();
  const selectedLesson = selectedLessonId != null ? lessons.find(l => l.id === selectedLessonId) ?? null : null;

  // Auto-select lesson from URL query param
  useEffect(() => {
    const lessonParam = searchParams.get("lesson");
    if (lessonParam && lessons.length > 0 && !selectedLesson) {
      const num = parseInt(lessonParam, 10);
      const found = lessons.find(l => l.id === num);
      if (found) {
        setSelectedLessonId(found.id);
        onLessonChange(found);
        searchParams.delete("lesson");
        setSearchParams(searchParams, { replace: true });
      }
    }
  }, [lessons, searchParams]);

  // Notify parent when restored from localStorage
  useEffect(() => {
    if (selectedLesson) onLessonChange(selectedLesson);
  }, [selectedLesson]);

  const currentIdx = selectedLesson ? lessons.findIndex(l => l.id === selectedLesson.id) : -1;
  const nextLesson = currentIdx >= 0 && currentIdx < lessons.length - 1 ? lessons[currentIdx + 1] : null;

  const handleSelect = (lesson: Lesson) => {
    setSelectedLessonId(lesson.id);
    onLessonChange(lesson);
  };

  const handleBack = () => {
    setSelectedLessonId(null);
    onLessonChange(null);
  };

  if (selectedLesson) {
    return (
      <LessonDetail
        key={selectedLesson.id}
        lesson={selectedLesson}
        onBack={handleBack}
        onComplete={completeLesson}
        nextLessonId={nextLesson?.id || null}
        onNextLesson={(id) => {
          // Ouvre la leçon interactive (pas les exercices)
          navigate(`/niveau-1/lecon/${id}`);
        }}
        maxLessons={maxLessons}
      />
    );
  }

  return (
    <LessonSelector
      lessons={lessons}
      completedLessons={completedLessons}
      currentLesson={null}
      onSelectLesson={handleSelect}
      maxLessons={maxLessons}
    />
  );
}

// ─── Niveau 2 Progressive Lessons ───
function Niveau2Lessons({ onLessonChange }: { onLessonChange: (lesson: Niveau2Lesson | null) => void }) {
  const { user } = useAuth();
  const [selectedLessonId, setSelectedLessonId] = usePersistentState<number | null>(
    userScopedKey(user?.id, "n2:selectedLessonId"),
    null,
  );
  const { completedN2Lessons, completeN2Lesson } = useLessonProgress();
  const { lessons } = useNiveau2Lessons();
  const selectedLesson = selectedLessonId != null ? lessons.find(l => l.id === selectedLessonId) ?? null : null;

  const handleSelect = (l: Niveau2Lesson) => { setSelectedLessonId(l.id); onLessonChange(l); };
  const handleBack = () => { setSelectedLessonId(null); onLessonChange(null); };

  if (selectedLesson) {
    return (
      <Niveau2LessonDetail
        lesson={selectedLesson}
        onBack={handleBack}
        onComplete={completeN2Lesson}
      />
    );
  }

  return (
    <Niveau2LessonSelector
      lessons={lessons}
      completedLessons={completedN2Lessons}
      onSelectLesson={handleSelect}
    />
  );
}

// ─── Main Page ───
const Exercises = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [level, setLevel] = useState<Level>("niveau_1");
  const { maxLessons, isFreePlan, hasLessonAccess, loading: subLoading } = useSubscription();
  const { activeProfile } = useFamilyProfile();
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [currentN2Lesson, setCurrentN2Lesson] = useState<Niveau2Lesson | null>(null);

  const isLessonOpen = !!currentLesson || !!currentN2Lesson;

  useEffect(() => {
    // Child profile: use profile's level directly
    if (activeProfile) { setLevel(activeProfile.level as Level); return; }
    if (!user) return;
    supabase.from("profiles").select("level").eq("user_id", user.id).single()
      .then(({ data }) => { if (data) setLevel(data.level as Level); });
  }, [user, activeProfile]);

  if (authLoading || subLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center"><p className="text-muted-foreground">Chargement...</p></div>;
  }

  const pageTitle = currentLesson
    ? `Niveau 1 — ${currentLesson.title}`
    : level === "niveau_1"
    ? "Niveau 1 — L'alphabet arabe"
    : "Niveau 2 — Grammaire & dictée avancée";

  return (
    <div className="min-h-screen bg-gray-50">
      {!isLessonOpen && <Navbar />}
      <main className={isLessonOpen ? "" : "pt-24 pb-16"}>
        {!isLessonOpen && (
          <div className="container mx-auto px-4 max-w-3xl">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-1">
                  {level === "niveau_1" ? "Niveau 1" : "Niveau 2"}
                </p>
                <h1 className="text-2xl font-black text-gray-900 mb-1">{pageTitle}</h1>
                <p className="text-gray-400 text-sm">
                  {level === "niveau_1" ? "QCM et dictées · Une leçon à la fois" : "Grammaire, compréhension & dictée avancée"}
                </p>
                {isFreePlan && !user && (
                  <p className="text-sm text-gray-500 mt-3 bg-gray-50 rounded-xl px-4 py-2">
                    🔒 <Link to="/auth" className="font-semibold text-emerald-600 hover:underline">Inscris-toi gratuitement</Link> pour continuer
                  </p>
                )}
                {isFreePlan && user && (
                  <p className="text-sm text-orange-600 mt-3 bg-orange-50 rounded-xl px-4 py-2">
                    🔒 Plan Découverte — {maxLessons} leçons.{" "}
                    <Link to="/tarifs" className="font-semibold underline">Passer à Essentiel →</Link>
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        )}

        <div className={isLessonOpen ? "container mx-auto px-4 max-w-3xl py-6" : "container mx-auto px-4 max-w-3xl"}>
          {level === "niveau_1"
            ? <Niveau1Lessons maxLessons={maxLessons} onLessonChange={setCurrentLesson} />
            : hasLessonAccess
              ? <Niveau2Lessons onLessonChange={setCurrentN2Lesson} />
              : (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm text-center py-16 px-6 space-y-4">
                  <p className="text-lg font-black text-gray-900">🔒 Niveau 2 — Plan Essentiel requis</p>
                  <p className="text-sm text-gray-400">Accessible avec les plans Essentiel, Premium et Famille.</p>
                  <Link to="/tarifs" className="inline-flex items-center gap-2 mt-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-500 transition">
                    Voir les plans →
                  </Link>
                </div>
              )
          }
        </div>
      </main>
      {!isLessonOpen && <Footer />}
    </div>
  );
};

export default Exercises;
