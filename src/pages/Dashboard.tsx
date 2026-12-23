import { useState, useEffect, useRef } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  LogOut, Brain, Trophy, GraduationCap, BookMarked,
  ArrowRight, Zap, Play, Lock, ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { useLessonProgress } from "@/hooks/use-lesson-progress";
import { useProfile } from "@/hooks/use-profile";
import { useSubscription } from "@/hooks/use-subscription";
import LevelUpTest from "@/components/LevelUpTest";
import DailyExercise from "@/components/DailyExercise";
import { BadgesSection } from "@/components/BadgesSection";

// ─── Données leçons ───────────────────────────────────────────────────────────

const N1_TOTAL = 12;
const N2_TOTAL = 12;
const XP_PER_LESSON = 100;

const N1_LESSONS: { title: string; titleAr: string; letter: string; youtube?: string }[] = [
  { title: "Les lettres isolées",        titleAr: "الحروف المقطعة",    letter: "أ" },
  { title: "Les formes des lettres",     titleAr: "أشكال الحروف",      letter: "ب" },
  { title: "Les voyelles courtes",       titleAr: "الحركات القصيرة",   letter: "فَ" },
  { title: "Lecture de syllabes",        titleAr: "قراءة المقاطع",     letter: "بَا" },
  { title: "Les voyelles longues",       titleAr: "حروف المد",         letter: "ا" },
  { title: "Lecture de mots simples",    titleAr: "قراءة كلمات",       letter: "كِتَاب" },
  { title: "Le Tanwîn",                  titleAr: "التنوين",            letter: "ً" },
  { title: "La Shadda",                  titleAr: "الشدة",             letter: "ّ" },
  { title: "Lecture de phrases",         titleAr: "قراءة الجمل",       letter: "جُمْلَة" },
  { title: "Récapitulatif & dictée",     titleAr: "مراجعة وإملاء",     letter: "✓" },
  { title: "Les mots essentiels",        titleAr: "الكلمات الأساسية",  letter: "كَلِمَة" },
  { title: "Tâ Marbûta et Hamza",        titleAr: "التاء المربوطة والهمزة", letter: "ة" },
];

const N2_LESSONS: { title: string; titleAr: string; letter: string }[] = [
  { title: "Révision & Lecture fluide",  titleAr: "مراجعة وطلاقة",    letter: "قِرَاءَة" },
  { title: "Les articles définis (ال)",  titleAr: "اللام الشمسية والقمرية", letter: "ال" },
  { title: "Lecture de textes courts",   titleAr: "قراءة نصوص قصيرة", letter: "نَص" },
  { title: "Le nom et ses catégories",   titleAr: "الاسم وأنواعه",     letter: "اسْم" },
  { title: "La phrase nominale",         titleAr: "الجملة الاسمية",    letter: "جُمْلَة" },
  { title: "La phrase verbale",          titleAr: "الجملة الفعلية",    letter: "فِعْل" },
  { title: "Compréhension de texte I",   titleAr: "فهم النص الأول",    letter: "فَهْم" },
  { title: "Les pronoms personnels",     titleAr: "الضمائر الشخصية",   letter: "هُوَ" },
  { title: "Compréhension de texte II",  titleAr: "فهم النص الثاني",   letter: "نَص" },
  { title: "Les prépositions",           titleAr: "حروف الجر",         letter: "فِي" },
  { title: "Rédaction guidée",           titleAr: "الكتابة الموجهة",   letter: "كِتَابَة" },
  { title: "Dictée finale",              titleAr: "الإملاء النهائي",   letter: "✓" },
];

const LEVELS = [
  { min: 0,    max: 299,  label: "Débutant",  color: "text-amber-600",  bg: "bg-amber-100",  icon: "🥉" },
  { min: 300,  max: 599,  label: "Apprenti",  color: "text-slate-500",  bg: "bg-slate-100",  icon: "🥈" },
  { min: 600,  max: 999,  label: "Avancé",    color: "text-yellow-600", bg: "bg-yellow-100", icon: "🥇" },
  { min: 1000, max: 9999, label: "Expert",    color: "text-cyan-600",   bg: "bg-cyan-100",   icon: "💎" },
];
function getLevelInfo(xp: number) {
  return LEVELS.find(l => xp >= l.min && xp <= l.max) ?? LEVELS[0];
}

// ─── XP Ring ─────────────────────────────────────────────────────────────────

function XPRing({ pct, xp, completed, total }: { pct: number; xp: number; completed: number; total: number }) {
  const r = 64;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const level = getLevelInfo(xp);

  return (
    <div ref={ref} className="relative flex items-center justify-center">
      <svg width="160" height="160" className="rotate-[-90deg]">
        <circle cx="80" cy="80" r={r} fill="none" stroke="#f1f5f9" strokeWidth="10" />
        <motion.circle
          cx="80" cy="80" r={r} fill="none"
          stroke="url(#xpGrad)" strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={inView ? { strokeDashoffset: offset } : { strokeDashoffset: circ }}
          transition={{ duration: 1.4, ease: "easeOut", delay: 0.3 }}
        />
        <defs>
          <linearGradient id="xpGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#059669" />
            <stop offset="100%" stopColor="#34d399" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <motion.span
          initial={{ scale: 0.5, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.6, type: "spring" }}
          className="text-3xl font-black text-gray-900"
        >
          {completed}<span className="text-lg text-gray-400">/{total}</span>
        </motion.span>
        <span className="text-xs text-gray-400">leçons</span>
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className={`mt-1 px-2 py-0.5 rounded-full text-xs font-bold ${level.bg} ${level.color}`}
        >
          {level.icon} {level.label}
        </motion.div>
      </div>
    </div>
  );
}

// ─── Carte prochaine leçon ────────────────────────────────────────────────────

function NextLessonCard({ lessonNum, isN1, link }: { lessonNum: number; isN1: boolean; link: string }) {
  const lessons = isN1 ? N1_LESSONS : N2_LESSONS;
  const lesson = lessons[lessonNum - 1];
  if (!lesson) return null;

  const youtubeId = lesson.youtube
    ? lesson.youtube.match(/(?:v=|youtu\.be\/)([^&?/]+)/)?.[1]
    : null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Video area */}
      {youtubeId ? (
        <div className="aspect-video">
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={lesson.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      ) : (
        <Link to={link}>
          <div className="aspect-video bg-gradient-to-br from-emerald-500 to-teal-600 flex flex-col items-center justify-center relative overflow-hidden cursor-pointer group">
            {/* Lettre décorative en fond */}
            <motion.span
              animate={{ rotate: [0, 2, -2, 0], scale: [1, 1.04, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="text-[120px] font-arabic text-white/10 absolute select-none leading-none"
              dir="rtl"
            >
              {lesson.letter}
            </motion.span>

            {/* Contenu centré */}
            <div className="relative z-10 flex flex-col items-center gap-3 text-center px-6">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors shadow-xl"
              >
                <Play className="h-7 w-7 text-white ml-1" />
              </motion.div>
              <div>
                <p className="text-white font-black text-lg">{lesson.title}</p>
                <p className="text-emerald-100 text-sm font-arabic mt-0.5" dir="rtl">{lesson.titleAr}</p>
              </div>
              <span className="text-xs text-emerald-100 bg-white/15 px-4 py-1.5 rounded-full font-semibold">
                Leçon interactive · Cliquer pour commencer
              </span>
            </div>
          </div>
        </Link>
      )}

      {/* Info + CTA */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wide">
              {isN1 ? "Niveau 1" : "Niveau 2"} · Leçon {lessonNum}
            </span>
            <h3 className="font-black text-gray-900 text-lg leading-tight">{lesson.title}</h3>
            <p className="font-arabic text-gray-400 text-base mt-0.5" dir="rtl">{lesson.titleAr}</p>
          </div>
          <span className="text-3xl font-arabic text-emerald-100 shrink-0" dir="rtl">{lesson.letter}</span>
        </div>
        <Link to={link}>
          <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 hover:shadow-md hover:shadow-emerald-100">
            Continuer la leçon <ArrowRight className="h-4 w-4" />
          </button>
        </Link>
      </div>
    </div>
  );
}

// ─── Action card ──────────────────────────────────────────────────────────────

function ActionCard({ to, icon, label, sub, color, locked = false }: {
  to: string; icon: React.ReactNode; label: string; sub: string; color: string; locked?: boolean;
}) {
  return (
    <Link to={locked ? "/tarifs" : to}>
      <div className={`relative p-4 rounded-2xl border bg-white transition-all cursor-pointer group hover:-translate-y-0.5 hover:shadow-md ${
        locked ? "opacity-60 border-gray-100" : "border-gray-100 hover:border-emerald-200"
      }`}>
        {locked && <Lock className="absolute top-2.5 right-2.5 h-3.5 w-3.5 text-gray-300" />}
        <div className={`h-10 w-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
          {icon}
        </div>
        <p className="text-sm font-bold text-gray-900 leading-tight">{label}</p>
        <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
        {!locked && (
          <ChevronRight className="absolute bottom-3.5 right-3.5 h-4 w-4 text-gray-200 group-hover:text-emerald-500 transition-colors" />
        )}
      </div>
    </Link>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

const Dashboard = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const { profile, refetch: refetchProfile } = useProfile();
  const { completedLessons, completedN2Lessons } = useLessonProgress();
  const { isHifz } = useSubscription();
  const [showLevelTest, setShowLevelTest] = useState(false);

  const isPresentiel = profile?.type_eleve === "presentiel";
  const isN1 = profile?.level === "niveau_1";
  const totalLessons = isN1 ? N1_TOTAL : N2_TOTAL;
  const completed = isN1 ? completedLessons : completedN2Lessons;
  const progressPct = Math.round((completed.length / totalLessons) * 100);
  const xp = completed.length * XP_PER_LESSON;
  const allDone = completed.length >= totalLessons;
  const allN1Done = isN1 && allDone;

  const nextLessonNum = allDone ? null :
    Array.from({ length: totalLessons }, (_, i) => i + 1).find(n => !completed.includes(n)) ?? null;
  const nextLessonLink = nextLessonNum
    ? (isN1 ? `/niveau-1/lecon/${nextLessonNum}` : `/exercices?lesson=${nextLessonNum}&level=niveau_2`)
    : null;

  useEffect(() => { if (!authLoading && !user) navigate("/auth"); }, [user, authLoading, navigate]);
  useEffect(() => { if (isPresentiel) navigate("/cours-presentiel", { replace: true }); }, [isPresentiel, navigate]);

  if (authLoading) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="h-8 w-8 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin" />
    </div>
  );
  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="pt-20 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">

          {/* ── Header ── */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between pt-8 pb-6"
          >
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-0.5">
                {isN1 ? "Niveau 1 · Alphabet & bases" : "Niveau 2 · Grammaire & lecture"}
              </p>
              <h1 className="text-2xl font-black text-gray-900">
                {profile ? `Ahlan, ${profile.first_name} !` : "Espace Élève"}
                <span className="font-arabic text-emerald-500 mr-2 text-xl" dir="rtl"> أهلاً</span>
              </h1>
            </div>
            <button onClick={signOut} className="text-gray-300 hover:text-gray-500 transition-colors p-2 rounded-xl hover:bg-gray-100">
              <LogOut className="h-5 w-5" />
            </button>
          </motion.div>

          {/* ── Main grid ── */}
          <div className="grid lg:grid-cols-5 gap-5 mb-5">

            {/* Prochaine leçon (3/5) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-3"
            >
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">Prochaine leçon</p>

              {nextLessonNum && nextLessonLink ? (
                <NextLessonCard lessonNum={nextLessonNum} isN1={isN1} link={nextLessonLink} />
              ) : (
                <div className="bg-white rounded-2xl border border-emerald-100 p-8 text-center">
                  <span className="text-5xl mb-3 block">🎉</span>
                  <h3 className="font-black text-gray-900 text-lg mb-1">Niveau terminé !</h3>
                  <p className="text-gray-400 text-sm">Toutes les leçons sont validées.</p>
                </div>
              )}

              {/* Level up test */}
              {allN1Done && !showLevelTest && (
                <motion.button
                  onClick={() => setShowLevelTest(true)}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="mt-3 w-full flex items-center gap-2 p-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold shadow-lg shadow-emerald-100"
                >
                  <GraduationCap className="h-5 w-5 shrink-0" />
                  🎉 Niveau 1 terminé — Passer le test N2
                </motion.button>
              )}

              <AnimatePresence>
                {showLevelTest && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3">
                    <LevelUpTest onPass={async () => { setShowLevelTest(false); await refetchProfile(); }} onDismiss={() => setShowLevelTest(false)} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Progression (2/5) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="lg:col-span-2"
            >
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">Ma progression</p>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 h-full flex flex-col items-center justify-center gap-4">
                <XPRing pct={progressPct} xp={xp} completed={completed.length} total={totalLessons} />

                {/* XP badge */}
                {xp > 0 && (
                  <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-100 text-amber-700 font-bold text-sm px-3 py-1.5 rounded-full">
                    <Zap className="h-4 w-4" /> {xp} XP
                  </div>
                )}

                {/* Progress bar */}
                <div className="w-full space-y-1.5">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>{isN1 ? "Niveau 1" : "Niveau 2"}</span>
                    <span className="font-bold text-emerald-600">{progressPct}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${progressPct}%` }}
                      transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 text-right">{completed.length} / {totalLessons} leçons</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── Actions rapides ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-5"
          >
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">Actions rapides</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <ActionCard
                to={isN1 ? "/niveau-1" : "/niveau-2"}
                icon={<span className="text-xl font-arabic text-white" dir="rtl">أ</span>}
                label={isN1 ? "Niveau 1" : "Niveau 2"}
                sub="Toutes les leçons"
                color="bg-emerald-500"
              />
              <ActionCard
                to="/exercices"
                icon={<Brain className="h-5 w-5 text-white" />}
                label="Exercices"
                sub="QCM & dictées"
                color="bg-teal-500"
              />
              <ActionCard
                to="/hifz"
                icon={<BookMarked className="h-5 w-5 text-white" />}
                label="Hifd al-Qur'ān"
                sub="Mémorisation"
                color="bg-amber-500"
              />
              <ActionCard
                to="/tarifs"
                icon={<Trophy className="h-5 w-5 text-white" />}
                label="Abonnement"
                sub="Voir les formules"
                color="bg-blue-500"
              />
            </div>
          </motion.div>

          {/* ── Exercice du jour ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mb-5"
          >
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">Exercice du jour</p>
            <DailyExercise level={profile?.level || "niveau_1"} completedLessons={completed} />
          </motion.div>

          {/* ── Badges ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">Mes badges</p>
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <BadgesSection />
            </div>
          </motion.div>

        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
