import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
  CheckCircle, Lock, Star, Volume2, Trophy,
  ArrowRight, BookOpen, GraduationCap, FileText, PenTool,
} from "lucide-react";
import { useIsAdmin } from "@/hooks/use-admin";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useSubscription } from "@/hooks/use-subscription";
import { useLessonProgress } from "@/hooks/use-lesson-progress";
import PlacementTestN2, { getPlacementResult } from "@/components/PlacementTestN2";

// ─── TTS ──────────────────────────────────────────────────────────────────────
function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ar-SA";
  u.rate = 0.7;
  window.speechSynthesis.speak(u);
}

// ─── Outcomes ─────────────────────────────────────────────────────────────────
const outcomes = [
  {
    arabic: "الْبَيْتُ كَبِيرٌ",
    fr: "La maison est grande",
    label: "Phrase nominale",
    color: "from-amber-900/80 to-yellow-900/60 hover:from-amber-800/80",
    border: "border-amber-500/30 hover:border-amber-400/50",
  },
  {
    arabic: "ذَهَبَ الطَّالِبُ",
    fr: "L'étudiant est parti",
    label: "Phrase verbale",
    color: "from-emerald-900/80 to-teal-900/60 hover:from-emerald-800/80",
    border: "border-emerald-500/30 hover:border-emerald-400/50",
  },
  {
    arabic: "كِتَابُ الطَّالِبِ",
    fr: "Le livre de l'étudiant",
    label: "Annexion nominale",
    color: "from-indigo-900/80 to-purple-900/60 hover:from-indigo-800/80",
    border: "border-indigo-500/30 hover:border-indigo-400/50",
  },
];

// ─── Grammar topics with mini examples ────────────────────────────────────────
const grammarTopics = [
  { topic: "Phrase nominale", arabic: "الجملة الاسمية",   ex: "البَيْتُ كَبِيرٌ",        color: "text-amber-300",   bg: "bg-amber-500/10 border-amber-500/20" },
  { topic: "Phrase verbale",  arabic: "الجملة الفعلية",   ex: "ذَهَبَ الوَلَدُ",         color: "text-emerald-300", bg: "bg-emerald-500/10 border-emerald-500/20" },
  { topic: "Le présent",      arabic: "المضارع",          ex: "يَكْتُبُ الطَّالِبُ",     color: "text-sky-300",     bg: "bg-sky-500/10 border-sky-500/20" },
  { topic: "Masculin/féminin",arabic: "المذكر والمؤنث",   ex: "وَلَدٌ / بِنْتٌ",         color: "text-rose-300",    bg: "bg-rose-500/10 border-rose-500/20" },
  { topic: "Pronoms",         arabic: "الضمائر",          ex: "هُوَ / هِيَ / أَنَا",     color: "text-violet-300",  bg: "bg-violet-500/10 border-violet-500/20" },
  { topic: "Annexion",        arabic: "الإضافة",          ex: "كِتَابُ الطَّالِبِ",      color: "text-amber-300",   bg: "bg-amber-500/10 border-amber-500/20" },
  { topic: "Prépositions",    arabic: "حروف الجر",        ex: "فِي الْبَيْتِ",           color: "text-cyan-300",    bg: "bg-cyan-500/10 border-cyan-500/20" },
  { topic: "Nombres",         arabic: "الأعداد",          ex: "وَاحِدٌ، اثْنَانِ",       color: "text-lime-300",    bg: "bg-lime-500/10 border-lime-500/20" },
  { topic: "كان / لَيْسَ",   arabic: "الفعل الناقص",     ex: "كَانَ الوَلَدُ صَغِيرًا", color: "text-orange-300",  bg: "bg-orange-500/10 border-orange-500/20" },
  { topic: "Article défini",  arabic: "ال التعريف",       ex: "الشَّمْسُ / الْقَمَرُ",   color: "text-teal-300",    bg: "bg-teal-500/10 border-teal-500/20" },
];

// ─── Lessons — ordre pédagogique correct (triées par num) ─────────────────────
const lessons = [
  { num: 1,  title: "Révision & Lecture fluide",          icon: BookOpen    },
  { num: 2,  title: "Les articles définis (ال)",           icon: GraduationCap },
  { num: 3,  title: "Lecture de textes courts",           icon: FileText    },
  { num: 4,  title: "Le nom et ses catégories",           icon: GraduationCap },
  { num: 5,  title: "La phrase nominale",                 icon: GraduationCap },
  { num: 6,  title: "La phrase verbale",                  icon: GraduationCap },
  { num: 7,  title: "Compréhension de texte I",           icon: FileText    },
  { num: 8,  title: "Les pronoms personnels",             icon: PenTool     },
  { num: 9,  title: "Compréhension de texte II",          icon: FileText    },
  { num: 10, title: "Les prépositions",                   icon: GraduationCap },
  { num: 11, title: "Consolidation",                      icon: PenTool     },
  { num: 12, title: "Évaluation finale",                  icon: PenTool     },
  { num: 13, title: "اللُّغَةُ الْعَرَبِيَّةُ",           icon: BookOpen    },
  { num: 14, title: "Le présent et le futur (المضارع)",   icon: GraduationCap },
  { num: 15, title: "L'annexion nominale (الإضافة)",      icon: GraduationCap },
  { num: 16, title: "Les nombres, jours et mois",         icon: GraduationCap },
  { num: 17, title: "كَانَ et la négation (لَيْسَ)",       icon: GraduationCap },
];

// ─── Path helpers (mêmes que N1) ──────────────────────────────────────────────
type NodePos = "left" | "center" | "right";
function getNodePos(i: number): NodePos {
  const p: NodePos[] = ["center", "right", "right", "center", "left", "left"];
  return p[i % p.length];
}
const MILESTONE_INDICES = new Set([4, 9, 14]);

// ─── LessonNode ───────────────────────────────────────────────────────────────
type NodeState = "completed" | "current" | "available" | "paywall" | "locked";

function LessonNode({ lesson, idx, state, linkTarget }: {
  lesson: typeof lessons[0]; idx: number; state: NodeState; linkTarget: string;
}) {
  const pos = getNodePos(idx);
  const isMilestone = MILESTONE_INDICES.has(idx);
  const isDisabled = state === "locked";
  const isPaywall  = state === "paywall";
  const sz = isMilestone ? "w-[68px] h-[68px]" : "w-16 h-16";
  const Icon = lesson.icon;

  const circleClass =
    state === "completed" ? "gradient-gold shadow-xl shadow-amber-500/30"
    : state === "current"  ? "bg-gradient-to-br from-amber-500 to-orange-600 shadow-2xl shadow-amber-500/50 ring-4 ring-amber-500/30"
    : state === "available" ? "bg-gradient-to-br from-card to-muted border-2 border-border group-hover:border-amber-500/60 group-hover:shadow-amber-500/15 group-hover:shadow-xl transition-all"
    : state === "paywall"  ? "bg-gradient-to-br from-amber-500/80 to-orange-600/80 shadow-lg shadow-amber-500/30"
    : "bg-muted/60 border border-border/30";

  const circleIcon =
    state === "completed" ? <CheckCircle className="h-7 w-7 text-white drop-shadow" />
    : state === "locked" || state === "paywall" ? <Lock className={`${isMilestone ? "h-7 w-7" : "h-5 w-5"} ${isPaywall ? "text-amber-950" : "text-muted-foreground/40"}`} />
    : <Icon className={`${isMilestone ? "h-7 w-7" : "h-5 w-5"} text-foreground group-hover:text-amber-600 transition-colors`} />;

  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(idx * 0.035, 0.5), type: "spring", stiffness: 200, damping: 20 }}
      whileHover={!isDisabled ? { scale: 1.03 } : {}}
      className={`group flex items-center gap-4 py-1.5 ${isDisabled ? "opacity-30" : ""} ${
        pos === "right" ? "flex-row-reverse" :  ""
      } ${
        pos === "center" ? "justify-center" :
        pos === "right"  ? "justify-end pr-3 sm:pr-12" :
                           "justify-start pl-3 sm:pl-12"
      }`}
    >
      {/* Circle */}
      <div className="relative shrink-0">
        {state === "completed" && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex gap-0.5 z-20">
            {[0,1,2].map(s => <Star key={s} className="h-3 w-3 fill-amber-400 text-amber-400 drop-shadow-sm" />)}
          </div>
        )}
        {state === "current" && (
          <>
            <motion.div className="absolute inset-0 rounded-2xl bg-amber-500/20"
              animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
            <motion.div className="absolute inset-0 rounded-2xl bg-amber-500/10"
              animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }} />
          </>
        )}
        <div className={`${sz} rounded-2xl ${circleClass} flex items-center justify-center relative z-10`}>
          {circleIcon}
        </div>
        {state === "current" && (
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20">
            <span className="text-[9px] font-black bg-amber-500 text-white px-2.5 py-0.5 rounded-full uppercase tracking-widest whitespace-nowrap shadow-md">
              En cours
            </span>
          </div>
        )}
      </div>

      {/* Label */}
      <div className={`max-w-[155px] ${
        pos === "right" ? "text-right" : ""
      } ${isDisabled ? "" : "bg-card/60 backdrop-blur-sm border border-border/50 rounded-xl px-3 py-2 shadow-sm group-hover:border-amber-500/30 transition-all"}`}>
        <p className="text-xs font-bold text-foreground leading-tight">Leçon {lesson.num}</p>
        <p className="text-[11px] text-muted-foreground leading-snug mt-0.5 line-clamp-2">{lesson.title}</p>
        {!isDisabled && !isPaywall && (
          <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground/50 mt-1">⏱ 15 min</span>
        )}
        {isPaywall && <span className="inline-block text-[10px] text-amber-600 font-semibold mt-1">🔒 Essentiel</span>}
      </div>
    </motion.div>
  );

  if (isDisabled) return <div>{inner}</div>;
  return <Link to={linkTarget} className="block">{inner}</Link>;
}

// ─── Main ─────────────────────────────────────────────────────────────────────
const Niveau2 = () => {
  const { user }             = useAuth();
  const { isAdmin }          = useIsAdmin();
  const { hasLessonAccess }  = useSubscription();
  const { completedN2Lessons } = useLessonProgress();
  const [showPlacement, setShowPlacement] = useState(false);

  const shouldLock  = !isAdmin && (!user || !hasLessonAccess);
  const completedCount = completedN2Lessons.length;
  const allDone = completedCount === lessons.length && lessons.length > 0;

  const existingResult = getPlacementResult(user?.id);

  const currentIdx = useMemo(() => {
    for (let i = 0; i < lessons.length; i++) {
      if (!completedN2Lessons.includes(lessons[i].num)) return i;
    }
    return lessons.length;
  }, [completedN2Lessons]);

  if (showPlacement) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16 container mx-auto px-4 max-w-2xl">
          <PlacementTestN2 userId={user?.id} onDismiss={() => setShowPlacement(false)} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section className="relative bg-slate-950 pt-28 pb-24 overflow-hidden">
        <motion.div animate={{ scale: [1, 1.14, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-emerald-500/6 rounded-full blur-3xl pointer-events-none" />

        {/* Floating grammar examples */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          {["النَّحْوُ","الصَّرْف","الْبَيَان","الْبَلَاغَة"].map((word, i) => (
            <motion.div key={i}
              animate={{ y: [0, -(8+i*3), 0], opacity: [0.025, 0.05, 0.025] }}
              transition={{ duration: 8+i*2, repeat: Infinity, ease: "easeInOut", delay: i*1.5 }}
              style={{ position:"absolute", fontSize:`${80+i*20}px`, top:`${[12,55,28,72][i]}%`, left:`${[6,78,42,20][i]}%`, lineHeight:1 }}
              className="font-arabic text-amber-200">
              {word}
            </motion.div>
          ))}
        </div>

        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          {/* Badge */}
          <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
            className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/25 px-5 py-2 rounded-full mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-sm font-semibold text-amber-400">Niveau 2 · Pré-requis : Niveau 1 ✓</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 initial={{ opacity:0, y:28 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-[1.07] tracking-tight mb-6 max-w-4xl mx-auto">
            Tu lis les lettres.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400">
              Maintenant, comprends les mots.
            </span>
          </motion.h1>

          <motion.p initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.25 }}
            className="text-slate-400 text-lg sm:text-xl max-w-lg mx-auto mb-10 leading-relaxed">
            Grammaire, compréhension, phrases — le Coran commence à avoir du sens.
          </motion.p>

          {/* Outcome cards */}
          <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.3 }}
            className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
            Après le Niveau 2, tu comprendras :
          </motion.p>
          <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.35 }}
            className="grid sm:grid-cols-3 gap-3 max-w-2xl mx-auto mb-10">
            {outcomes.map((o, i) => (
              <motion.button key={i} whileHover={{ scale:1.04, y:-3 }} whileTap={{ scale:0.97 }}
                onClick={() => speak(o.arabic)}
                className={`bg-gradient-to-br ${o.color} border ${o.border} rounded-2xl p-5 text-left transition-all group cursor-pointer`}>
                <div className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-[10px] text-slate-400 mb-3 font-medium">
                  {o.label}
                </div>
                <p className="font-arabic text-2xl sm:text-3xl text-amber-200 leading-relaxed mb-2" dir="rtl">{o.arabic}</p>
                <p className="text-xs text-slate-400 mb-3">{o.fr}</p>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
                  <Volume2 className="h-3 w-3" /><span>Écouter</span>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.5 }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-6">
            <motion.div whileHover={{ scale:1.05 }} whileTap={{ scale:0.97 }}>
              <Button asChild size="lg"
                className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-black h-14 px-10 rounded-2xl border-0 shadow-xl shadow-amber-500/30">
                {shouldLock
                  ? <Link to={user ? "/tarifs" : "/auth"}>
                      {user ? "Débloquer le Niveau 2 →" : "Commencer gratuitement →"}
                    </Link>
                  : <Link to="/exercices?level=niveau_2">
                      {completedCount > 0 ? "Continuer →" : "Commencer le Niveau 2 →"}
                    </Link>}
              </Button>
            </motion.div>
            {!shouldLock && !existingResult && (
              <motion.div whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }}>
                <Button size="lg" variant="outline" onClick={() => setShowPlacement(true)}
                  className="border-amber-500/30 text-amber-400 hover:bg-amber-500/10 h-14 px-8 rounded-2xl">
                  Tester mon niveau N1 →
                </Button>
              </motion.div>
            )}
          </motion.div>

          {/* Trust */}
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.6 }}
            className="flex flex-wrap items-center justify-center gap-5 text-sm text-slate-500">
            {["Plan Essentiel · 7€/mois", "17 leçons progressives", "15 min par leçon"].map(item => (
              <span key={item} className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-amber-500" />{item}
              </span>
            ))}
          </motion.div>

          {/* Progress */}
          {completedCount > 0 && (
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.7 }}
              className="mt-8 max-w-xs mx-auto">
              <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                <span>{completedCount} leçon{completedCount > 1 ? "s" : ""} terminée{completedCount > 1 ? "s" : ""}</span>
                <span>{lessons.length} leçons</span>
              </div>
              <div className="h-2.5 bg-white/8 rounded-full overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(completedCount / lessons.length) * 100}%` }}
                  transition={{ duration: 1.2, delay: 0.9, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                />
              </div>
            </motion.div>
          )}

          {/* Placement result */}
          {existingResult && !shouldLock && (
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.7 }}
              className="mt-5 inline-flex items-center gap-3 bg-white/5 border border-white/8 px-5 py-2.5 rounded-2xl text-sm">
              <span className="text-slate-400">
                Test N1 : {existingResult.score}/{existingResult.total} ({Math.round((existingResult.score / existingResult.total) * 100)}%)
                {existingResult.passed ? " ✅" : " — bases à consolider"}
              </span>
              <button onClick={() => setShowPlacement(true)} className="text-xs text-amber-400 underline hover:no-underline">
                Repasser
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* ══ GRAMMAIRE ══════════════════════════════════════════════════════════ */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }} viewport={{ once: true }}
            className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 px-4 py-1.5 rounded-full mb-4">
              <GraduationCap className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-xs font-semibold text-amber-500 uppercase tracking-wide">10 points de grammaire</span>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-3">Ce que tu vas apprendre</h2>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto">
              Clique sur chaque carte pour entendre l'exemple en arabe
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 max-w-5xl mx-auto">
            {grammarTopics.map(({ topic, arabic, ex, color, bg }, i) => (
              <motion.button key={topic}
                initial={{ opacity:0, scale:0.85, y:10 }}
                whileInView={{ opacity:1, scale:1, y:0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, type:"spring", stiffness:220, damping:20 }}
                whileHover={{ scale:1.06, y:-4 }}
                whileTap={{ scale:0.95 }}
                onClick={() => speak(ex)}
                className={`flex flex-col items-center text-center p-4 rounded-2xl border ${bg} transition-all group cursor-pointer`}>
                <p className={`font-arabic text-2xl ${color} leading-none mb-2`}>{arabic}</p>
                <p className="text-xs font-semibold text-foreground mb-1">{topic}</p>
                <p className={`font-arabic text-sm ${color} opacity-70 leading-snug`} dir="rtl">{ex}</p>
                <div className="flex items-center gap-1 mt-2 opacity-0 group-hover:opacity-60 transition-opacity">
                  <Volume2 className="h-2.5 w-2.5 text-muted-foreground" />
                  <span className="text-[9px] text-muted-foreground">Écouter</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PARCOURS ══════════════════════════════════════════════════════════ */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-muted/40 to-muted/20 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-500/4 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity:0, y:12 }} whileInView={{ opacity:1, y:0 }} viewport={{ once: true }}
            className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 px-4 py-1.5 rounded-full mb-4">
              <Trophy className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-xs font-semibold text-amber-500 uppercase tracking-wide">17 leçons</span>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-3">Ton parcours</h2>
            <p className="text-muted-foreground text-sm">
              {completedCount === 0 ? "Commence par la leçon 1 — révision du Niveau 1"
               : allDone ? "Niveau 2 terminé 🎓"
               : `${completedCount}/${lessons.length} leçon${completedCount > 1 ? "s" : ""} terminée${completedCount > 1 ? "s" : ""}`}
            </p>
          </motion.div>

          {/* Chapter label */}
          <div className="flex items-center gap-3 max-w-sm mx-auto mb-10">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-amber-500/30" />
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 shrink-0">
              <BookOpen className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-xs font-bold text-amber-500 tracking-wide">Grammaire & Compréhension</span>
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-amber-500/30" />
          </div>

          {/* PATH */}
          <div className="relative max-w-sm mx-auto">
            <div className="absolute left-1/2 -translate-x-1/2 top-8 bottom-8 w-0.5 bg-gradient-to-b from-amber-500/50 via-amber-500/20 to-border/30 pointer-events-none" />

            <div className="space-y-6">
              {lessons.map((lesson, i) => {
                const isCompleted     = completedN2Lessons.includes(lesson.num);
                const isPaywalled     = shouldLock;
                const isPrevCompleted = i === 0 || completedN2Lessons.includes(lessons[i - 1].num);
                const isProgressLocked = !isAdmin && !isPaywalled && !isPrevCompleted;
                const isCurrent       = !isCompleted && !isPaywalled && !isProgressLocked && i === currentIdx;

                const state: NodeState = isCompleted     ? "completed"
                  : isProgressLocked ? "locked"
                  : isPaywalled      ? "paywall"
                  : isCurrent        ? "current"
                  : "available";

                const linkTarget = isPaywalled
                  ? (user ? "/tarifs" : "/auth")
                  : isProgressLocked ? "#"
                  : `/exercices?lesson=${lesson.num}&level=niveau_2`;

                const isMilestoneNode = MILESTONE_INDICES.has(i);

                return (
                  <div key={lesson.num}>
                    {/* Paywall card — 1ère leçon verrouillée */}
                    {i === 0 && shouldLock && (
                      <motion.div initial={{ opacity:0, y:14 }} whileInView={{ opacity:1, y:0 }} viewport={{ once: true }}
                        className="relative z-10 my-8 mx-1">
                        <div className="rounded-3xl overflow-hidden border border-amber-500/30 shadow-xl shadow-amber-500/8">
                          <div className="bg-gradient-to-br from-amber-950/90 via-yellow-950/80 to-amber-950/90 p-6 text-center">
                            <div className="text-4xl mb-3">🔓</div>
                            <p className="font-bold text-amber-200 text-base mb-1">
                              {user ? "Accéder au Niveau 2" : "Crée ton compte gratuit"}
                            </p>
                            <p className="text-xs text-amber-400/70 mb-5 leading-relaxed">
                              {user ? "Plan Essentiel requis — 7€/mois, sans engagement."
                                     : "Crée ton compte et commence le Niveau 2."}
                            </p>
                            <Button asChild className="bg-gradient-to-r from-amber-400 to-orange-500 border-0 text-white h-10 px-6 rounded-xl font-bold shadow-lg shadow-amber-500/30">
                              {user ? <Link to="/tarifs">Débloquer pour 7€/mois →</Link>
                                     : <Link to="/auth">Créer mon compte →</Link>}
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Milestone badge */}
                    {isMilestoneNode && isCompleted && (
                      <motion.div initial={{ opacity:0, scale:0.7 }} whileInView={{ opacity:1, scale:1 }}
                        viewport={{ once: true }} transition={{ type:"spring", stiffness:260, damping:15 }}
                        className="flex justify-center my-5">
                        <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/15 border border-amber-500/30">
                          <Trophy className="h-4 w-4 text-amber-500" />
                          <span className="text-xs font-bold text-amber-500">Objectif {i + 1} atteint !</span>
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        </div>
                      </motion.div>
                    )}

                    <LessonNode lesson={lesson} idx={i} state={state} linkTarget={linkTarget} />
                  </div>
                );
              })}

              {/* Finish */}
              {allDone && (
                <motion.div initial={{ opacity:0, scale:0.8 }} whileInView={{ opacity:1, scale:1 }}
                  viewport={{ once: true }} transition={{ type:"spring", stiffness:200 }}
                  className="flex flex-col items-center pt-10 pb-4">
                  <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration:2.5, repeat:Infinity }}
                    className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-400 via-yellow-300 to-orange-400 flex items-center justify-center shadow-2xl shadow-amber-400/50 text-5xl mb-5">
                    🎓
                  </motion.div>
                  <p className="font-bold text-foreground text-xl mb-2">Niveau 2 terminé !</p>
                  <p className="text-muted-foreground text-sm text-center max-w-xs mb-6">
                    Tu maîtrises la grammaire arabe. Continue avec le tuteur IA ou le programme Hifd.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button asChild size="lg" className="bg-gradient-to-r from-amber-400 to-orange-500 border-0 text-white h-11 px-8 rounded-2xl font-bold">
                      <Link to="/tuteur">Pratiquer avec le Tuteur IA →</Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="border-amber-500/30 text-amber-500 h-11 px-8 rounded-2xl">
                      <Link to="/hifz">Programme Hifd →</Link>
                    </Button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Niveau2;
