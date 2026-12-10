import { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
  CheckCircle, Lock, Star, Volume2, Trophy, BookOpen,
  ArrowRight, Sparkles, Flame, Target,
} from "lucide-react";
import { useIsAdmin } from "@/hooks/use-admin";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useSubscription } from "@/hooks/use-subscription";
import { useLessonProgress } from "@/hooks/use-lesson-progress";
import { useNiveau1Lessons } from "@/hooks/use-lessons";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Lesson } from "@/data/niveau1-lessons";

// ─── Alphabet ─────────────────────────────────────────────────────────────────
const alphabet = [
  { letter: "أ", name: "Alif",  nameAr: "أَلِف",  prononciation: "a / â",                 isolated: "أ", initial: "أ",  medial: "ـأ",  final: "ـأ",  color: "from-emerald-500/20 to-teal-500/10" },
  { letter: "ب", name: "Ba",    nameAr: "بَاء",   prononciation: "b",                    isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب",  color: "from-sky-500/20 to-blue-500/10" },
  { letter: "ت", name: "Ta",    nameAr: "تَاء",   prononciation: "t",                    isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت",  color: "from-violet-500/20 to-purple-500/10" },
  { letter: "ث", name: "Tha",   nameAr: "ثَاء",   prononciation: "th (« think »)",       isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث",  color: "from-pink-500/20 to-rose-500/10" },
  { letter: "ج", name: "Jim",   nameAr: "جِيم",   prononciation: "j / dj",               isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج",  color: "from-amber-500/20 to-yellow-500/10" },
  { letter: "ح", name: "Ha",    nameAr: "حَاء",   prononciation: "h profond",            isolated: "ح", initial: "حـ", medial: "ـحـ", final: "ـح",  color: "from-emerald-500/20 to-green-500/10" },
  { letter: "خ", name: "Kha",   nameAr: "خَاء",   prononciation: "kh (jota espagnol)",   isolated: "خ", initial: "خـ", medial: "ـخـ", final: "ـخ",  color: "from-orange-500/20 to-red-500/10" },
  { letter: "د", name: "Dal",   nameAr: "دَال",   prononciation: "d",                    isolated: "د", initial: "د",  medial: "ـد",  final: "ـد",  color: "from-cyan-500/20 to-teal-500/10" },
  { letter: "ذ", name: "Dhal",  nameAr: "ذَال",   prononciation: "dh (« the »)",         isolated: "ذ", initial: "ذ",  medial: "ـذ",  final: "ـذ",  color: "from-indigo-500/20 to-blue-500/10" },
  { letter: "ر", name: "Ra",    nameAr: "رَاء",   prononciation: "r roulé",              isolated: "ر", initial: "ر",  medial: "ـر",  final: "ـر",  color: "from-rose-500/20 to-pink-500/10" },
  { letter: "ز", name: "Zay",   nameAr: "زَاي",   prononciation: "z",                    isolated: "ز", initial: "ز",  medial: "ـز",  final: "ـز",  color: "from-lime-500/20 to-green-500/10" },
  { letter: "س", name: "Sin",   nameAr: "سِين",   prononciation: "s",                    isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس",  color: "from-sky-500/20 to-cyan-500/10" },
  { letter: "ش", name: "Shin",  nameAr: "شِين",   prononciation: "ch",                   isolated: "ش", initial: "شـ", medial: "ـشـ", final: "ـش",  color: "from-violet-500/20 to-indigo-500/10" },
  { letter: "ص", name: "Sad",   nameAr: "صَاد",   prononciation: "s emphatique",         isolated: "ص", initial: "صـ", medial: "ـصـ", final: "ـص",  color: "from-amber-500/20 to-orange-500/10" },
  { letter: "ض", name: "Dad",   nameAr: "ضَاد",   prononciation: "d emphatique",         isolated: "ض", initial: "ضـ", medial: "ـضـ", final: "ـض",  color: "from-red-500/20 to-rose-500/10" },
  { letter: "ط", name: "Ta",    nameAr: "طَاء",   prononciation: "t emphatique",         isolated: "ط", initial: "طـ", medial: "ـطـ", final: "ـط",  color: "from-teal-500/20 to-emerald-500/10" },
  { letter: "ظ", name: "Dha",   nameAr: "ظَاء",   prononciation: "dh emphatique",        isolated: "ظ", initial: "ظـ", medial: "ـظـ", final: "ـظ",  color: "from-purple-500/20 to-violet-500/10" },
  { letter: "ع", name: "Ayn",   nameAr: "عَيْن",  prononciation: "contraction gutturale",isolated: "ع", initial: "عـ", medial: "ـعـ", final: "ـع",  color: "from-emerald-500/20 to-teal-500/10" },
  { letter: "غ", name: "Ghayn", nameAr: "غَيْن",  prononciation: "r grasseyé",           isolated: "غ", initial: "غـ", medial: "ـغـ", final: "ـغ",  color: "from-orange-500/20 to-amber-500/10" },
  { letter: "ف", name: "Fa",    nameAr: "فَاء",   prononciation: "f",                    isolated: "ف", initial: "فـ", medial: "ـفـ", final: "ـف",  color: "from-blue-500/20 to-sky-500/10" },
  { letter: "ق", name: "Qaf",   nameAr: "قَاف",   prononciation: "q (fond de gorge)",    isolated: "ق", initial: "قـ", medial: "ـقـ", final: "ـق",  color: "from-indigo-500/20 to-violet-500/10" },
  { letter: "ك", name: "Kaf",   nameAr: "كَاف",   prononciation: "k",                    isolated: "ك", initial: "كـ", medial: "ـكـ", final: "ـك",  color: "from-cyan-500/20 to-blue-500/10" },
  { letter: "ل", name: "Lam",   nameAr: "لَام",   prononciation: "l",                    isolated: "ل", initial: "لـ", medial: "ـلـ", final: "ـل",  color: "from-pink-500/20 to-fuchsia-500/10" },
  { letter: "م", name: "Mim",   nameAr: "مِيم",   prononciation: "m",                    isolated: "م", initial: "مـ", medial: "ـمـ", final: "ـم",  color: "from-amber-500/20 to-yellow-500/10" },
  { letter: "ن", name: "Nun",   nameAr: "نُون",   prononciation: "n",                    isolated: "ن", initial: "نـ", medial: "ـنـ", final: "ـن",  color: "from-lime-500/20 to-emerald-500/10" },
  { letter: "ه", name: "Ha",    nameAr: "هَاء",   prononciation: "h léger expiré",       isolated: "ه", initial: "هـ", medial: "ـهـ", final: "ـه",  color: "from-rose-500/20 to-pink-500/10" },
  { letter: "و", name: "Waw",   nameAr: "وَاو",   prononciation: "w / ou",               isolated: "و", initial: "و",  medial: "ـو",  final: "ـو",  color: "from-sky-500/20 to-teal-500/10" },
  { letter: "ي", name: "Ya",    nameAr: "يَاء",   prononciation: "y / i",                isolated: "ي", initial: "يـ", medial: "ـيـ", final: "ـي",  color: "from-violet-500/20 to-purple-500/10" },
];

// ─── Outcomes (hover pour écouter) ────────────────────────────────────────────
const outcomes = [
  { arabic: "بِسْمِ اللَّهِ",          fr: "Au nom d'Allah",           emoji: "📖", color: "from-emerald-900/80 to-teal-900/60 hover:from-emerald-800/80 hover:to-teal-800/60", border: "border-emerald-500/30 hover:border-emerald-400/50" },
  { arabic: "الحَمْدُ لِلَّهِ",         fr: "Louange à Allah",          emoji: "✨", color: "from-amber-900/80 to-yellow-900/60 hover:from-amber-800/80 hover:to-yellow-800/60", border: "border-amber-500/30 hover:border-amber-400/50" },
  { arabic: "اللَّهُ أَكْبَرُ",         fr: "Allah est le Plus Grand",  emoji: "✨", color: "from-indigo-900/80 to-purple-900/60 hover:from-indigo-800/80 hover:to-purple-800/60", border: "border-indigo-500/30 hover:border-indigo-400/50" },
];

// ─── TTS ──────────────────────────────────────────────────────────────────────
function speak(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ar-SA";
  u.rate = 0.7;
  window.speechSynthesis.speak(u);
}

// ─── Path helpers ─────────────────────────────────────────────────────────────
type NodePos = "left" | "center" | "right";
function getNodePos(i: number): NodePos {
  const p: NodePos[] = ["center", "right", "right", "center", "left", "left"];
  return p[i % p.length];
}

const FREE_LESSON_LIMIT = 3;
const MILESTONE_INDICES = new Set([4, 9, 14]);

// ─── LessonNode ───────────────────────────────────────────────────────────────
type NodeState = "completed" | "current" | "available" | "paywall" | "locked";

function LessonNode({
  lesson, idx, state, linkTarget,
}: {
  lesson: Lesson; idx: number; state: NodeState; linkTarget: string;
}) {
  const pos = getNodePos(idx);
  const isMilestone = MILESTONE_INDICES.has(idx);
  const isDisabled = state === "locked";
  const isPaywall  = state === "paywall";

  const sz = isMilestone ? "w-[68px] h-[68px]" : "w-16 h-16";

  const circleClass =
    state === "completed"
      ? "gradient-emerald shadow-xl shadow-primary/30"
      : state === "current"
      ? "bg-gradient-to-br from-primary to-emerald-600 shadow-2xl shadow-primary/50 ring-4 ring-primary/30"
      : state === "available"
      ? "bg-gradient-to-br from-card to-muted border-2 border-border group-hover:border-primary/60 group-hover:shadow-primary/15 group-hover:shadow-xl transition-all"
      : state === "paywall"
      ? "bg-gradient-to-br from-amber-500/80 to-yellow-600/80 shadow-lg shadow-amber-500/30"
      : "bg-muted/60 border border-border/30";

  const circleIcon =
    state === "completed" ? (
      <CheckCircle className="h-7 w-7 text-white drop-shadow" />
    ) : state === "locked" || state === "paywall" ? (
      <Lock className={`${isMilestone ? "h-7 w-7" : "h-5 w-5"} ${isPaywall ? "text-amber-950" : "text-muted-foreground/40"}`} />
    ) : (
      <span className="text-3xl leading-none drop-shadow">{lesson.icon}</span>
    );

  const opacity = isDisabled ? "opacity-30" : "";

  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: Math.min(idx * 0.035, 0.5), type: "spring", stiffness: 200, damping: 20 }}
      whileHover={!isDisabled ? { scale: 1.03 } : {}}
      className={`group flex items-center gap-4 py-1.5 ${opacity} ${
        pos === "right" ? "flex-row-reverse" : ""
      } ${
        pos === "center" ? "justify-center" :
        pos === "right"  ? "justify-end pr-3 sm:pr-12" :
                           "justify-start pl-3 sm:pl-12"
      }`}
    >
      {/* Circle */}
      <div className="relative shrink-0">
        {/* Stars above completed */}
        {state === "completed" && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex gap-0.5 z-20">
            {[0, 1, 2].map((s) => (
              <Star key={s} className="h-3 w-3 fill-amber-400 text-amber-400 drop-shadow-sm" />
            ))}
          </div>
        )}
        {/* Pulse rings for current */}
        {state === "current" && (
          <>
            <motion.div className="absolute inset-0 rounded-2xl bg-primary/20"
              animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} />
            <motion.div className="absolute inset-0 rounded-2xl bg-primary/10"
              animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }} />
          </>
        )}
        <div className={`${sz} rounded-2xl ${circleClass} flex items-center justify-center relative z-10`}>
          {circleIcon}
        </div>
        {/* "En cours" pill */}
        {state === "current" && (
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 z-20">
            <span className="text-[9px] font-black bg-primary text-primary-foreground px-2.5 py-0.5 rounded-full uppercase tracking-widest whitespace-nowrap shadow-md">
              En cours
            </span>
          </div>
        )}
      </div>

      {/* Label card */}
      <div className={`max-w-[155px] ${
        pos === "right" ? "text-right" : ""
      } ${isDisabled ? "" : "bg-card/60 backdrop-blur-sm border border-border/50 rounded-xl px-3 py-2 shadow-sm group-hover:border-primary/30 group-hover:shadow-primary/8 transition-all"}`}>
        <p className="text-xs font-bold text-foreground leading-tight">Leçon {lesson.id}</p>
        <p className="text-[11px] text-muted-foreground leading-snug mt-0.5 line-clamp-2">{lesson.title}</p>
        {!isDisabled && !isPaywall && (
          <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground/50 mt-1">
            <span>⏱</span> 15 min
          </span>
        )}
        {isPaywall && (
          <span className="inline-block text-[10px] text-amber-600 font-semibold mt-1">🔒 Abonnement</span>
        )}
      </div>
    </motion.div>
  );

  if (isDisabled) return <div>{inner}</div>;
  return <Link to={linkTarget} className="block">{inner}</Link>;
}

// ─── Main ─────────────────────────────────────────────────────────────────────
const Niveau1 = () => {
  const { user } = useAuth();
  const { hasLessonAccess } = useSubscription();
  const { isAdmin } = useIsAdmin();
  const { completedLessons } = useLessonProgress();
  const { lessons } = useNiveau1Lessons();
  const [selectedLetter, setSelectedLetter] = useState<typeof alphabet[0] | null>(null);

  const shouldLock = !isAdmin && (!user || !hasLessonAccess);
  const completedCount = completedLessons.length;
  const allDone = completedCount === lessons.length && lessons.length > 0;

  const currentIdx = useMemo(() => {
    for (let i = 0; i < lessons.length; i++) {
      if (!completedLessons.includes(lessons[i].id)) return i;
    }
    return lessons.length;
  }, [lessons, completedLessons]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ══════════════════════════════════════════ HERO */}
      <section className="relative bg-slate-950 pt-28 pb-24 overflow-hidden">
        {/* Animated glows */}
        <motion.div animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-emerald-500/12 rounded-full blur-3xl pointer-events-none" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Floating Arabic letters */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          {["ب", "س", "م", "ل", "ه"].map((l, i) => (
            <motion.div key={i}
              animate={{ y: [0, -(8 + i * 4), 0], opacity: [0.03, 0.055, 0.03] }}
              transition={{ duration: 7 + i * 2, repeat: Infinity, ease: "easeInOut", delay: i * 1.2 }}
              style={{
                position: "absolute",
                fontSize: `${100 + i * 30}px`,
                top: `${[10, 55, 30, 70, 45][i]}%`,
                left: `${[8, 75, 45, 15, 85][i]}%`,
              }}
              className="font-arabic text-white leading-none">
              {l}
            </motion.div>
          ))}
        </div>

        {/* Top gold line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          {/* Badge */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 px-4 py-2 rounded-full mb-7">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm font-semibold text-emerald-400">Niveau 1 · Débutant · 3 leçons offertes</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight mb-5">
            Lisez l'arabe du Coran<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400">
              dès votre 1ère semaine
            </span>
          </motion.h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="text-slate-400 text-lg sm:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            Méthode progressive pour francophones · 28 lettres · leçons interactives avec audio
          </motion.p>

          {/* Outcome cards */}
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }}
            className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
            Après le Niveau 1, tu pourras lire :
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="grid sm:grid-cols-3 gap-3 max-w-2xl mx-auto mb-10">
            {outcomes.map((o, i) => (
              <motion.button key={i}
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => speak(o.arabic)}
                className={`bg-gradient-to-br ${o.color} border ${o.border} rounded-2xl p-5 text-left transition-all group cursor-pointer`}>
                <div className="text-3xl mb-3">{o.emoji}</div>
                <p className="font-arabic text-2xl sm:text-3xl text-amber-200 leading-relaxed mb-2" dir="rtl">
                  {o.arabic}
                </p>
                <p className="text-xs text-slate-400 mb-3">{o.fr}</p>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 group-hover:text-slate-400 transition-colors">
                  <Volume2 className="h-3 w-3" />
                  <span>Cliquer pour écouter</span>
                </div>
              </motion.button>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-6">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
              <Button asChild size="lg"
                className="bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-500 hover:to-yellow-400 text-slate-950 font-black h-14 px-10 rounded-2xl border-0 shadow-xl shadow-amber-500/30 text-base">
                <Link to="/exercices?lesson=1">
                  Commencer la leçon 1 <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
            {shouldLock && (
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
                <Button asChild size="lg" variant="outline"
                  className="border-white/15 text-white hover:bg-white/8 bg-white/5 h-14 px-8 rounded-2xl text-base">
                  <Link to="/tarifs">Voir les abonnements →</Link>
                </Button>
              </motion.div>
            )}
          </motion.div>

          {/* Trust micro-copy */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-5 text-sm text-slate-500">
            {["Leçon 1 gratuite", "Sans carte bancaire", "Méthode francophone"].map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />{item}
              </span>
            ))}
          </motion.div>

          {/* Progress if started */}
          {completedCount > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
              className="mt-8 max-w-xs mx-auto">
              <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                <span className="flex items-center gap-1"><Flame className="h-3 w-3 text-orange-400" />{completedCount} terminée{completedCount > 1 ? "s" : ""}</span>
                <span>{lessons.length} leçons</span>
              </div>
              <div className="h-2.5 bg-white/8 rounded-full overflow-hidden border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(completedCount / Math.max(lessons.length, 1)) * 100}%` }}
                  transition={{ duration: 1.2, delay: 0.9, ease: "easeOut" }}
                  className="h-full gradient-emerald rounded-full"
                />
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════ STATS STRIP */}
      <section className="bg-background border-b border-border py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-6 max-w-md mx-auto text-center">
            {[
              { value: "28", label: "lettres arabes", icon: <Sparkles className="h-5 w-5 text-primary mx-auto mb-1" /> },
              { value: "19+", label: "leçons progressives", icon: <BookOpen className="h-5 w-5 text-gold mx-auto mb-1" /> },
              { value: "7j", label: "pour lire le Coran", icon: <Target className="h-5 w-5 text-primary mx-auto mb-1" /> },
            ].map(({ value, label, icon }, i) => (
              <motion.div key={label}
                initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                {icon}
                <p className="text-2xl font-black text-foreground">{value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════ ALPHABET */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-1.5 rounded-full mb-4">
              <Volume2 className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary uppercase tracking-wide">Interactif avec audio</span>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-3">Les 28 lettres de l'alphabet</h2>
            <p className="text-muted-foreground text-sm max-w-sm mx-auto">
              Clique sur une lettre pour entendre sa prononciation et voir ses 4 formes
            </p>
          </motion.div>

          <div className="grid grid-cols-4 sm:grid-cols-7 gap-3 max-w-3xl mx-auto" dir="rtl">
            {alphabet.map((a, i) => (
              <motion.button key={a.name + i}
                initial={{ opacity: 0, scale: 0.7, y: 10 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.015, type: "spring", stiffness: 260, damping: 20 }}
                whileHover={{ scale: 1.14, y: -4, rotate: [-0.5, 0.5, 0] }}
                whileTap={{ scale: 0.9 }}
                onClick={() => { setSelectedLetter(a); speak(a.nameAr); }}
                className={`relative flex flex-col items-center justify-center p-3 rounded-2xl border border-transparent bg-gradient-to-br ${a.color} hover:border-white/20 shadow-sm hover:shadow-xl transition-all group cursor-pointer overflow-hidden`}>
                {/* Shimmer on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-tr from-white/10 to-transparent rounded-2xl pointer-events-none" />
                <span className="font-arabic text-2xl sm:text-3xl text-foreground group-hover:scale-110 transition-transform relative z-10">{a.letter}</span>
                <span className="text-[10px] text-muted-foreground mt-1 relative z-10">{a.name}</span>
                <div className="absolute bottom-1 right-1 opacity-0 group-hover:opacity-60 transition-opacity">
                  <Volume2 className="h-2.5 w-2.5 text-foreground" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════ PARCOURS */}
      <section className="py-20 relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-muted/20 via-muted/40 to-muted/20 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/3 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-1.5 rounded-full mb-4">
              <Trophy className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary uppercase tracking-wide">Progression gamifiée</span>
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-3">Ton parcours</h2>
            <p className="text-muted-foreground text-sm">
              {completedCount === 0
                ? "Commence par la leçon 1 — gratuite et sans inscription"
                : allDone
                ? "Bravo ! Tu as terminé tout le Niveau 1 🎉"
                : `${completedCount}/${lessons.length} leçon${completedCount > 1 ? "s" : ""} terminée${completedCount > 1 ? "s" : ""}`}
            </p>
          </motion.div>

          {/* Chapter 1 label */}
          <div className="flex items-center gap-3 max-w-sm mx-auto mb-10">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-primary/30" />
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/25 shadow-sm shrink-0">
              <BookOpen className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-bold text-primary tracking-wide">Chapitre 1 — Alphabet</span>
            </div>
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-primary/30" />
          </div>

          {/* PATH */}
          <div className="relative max-w-sm mx-auto">
            {/* Spine */}
            <div className="absolute left-1/2 -translate-x-1/2 top-8 bottom-8 w-0.5 bg-gradient-to-b from-primary/50 via-primary/20 to-border/30 pointer-events-none" />

            <div className="space-y-6">
              {lessons.map((lesson, i) => {
                const isCompleted     = completedLessons.includes(lesson.id);
                const isPaywalled     = shouldLock && lesson.id > FREE_LESSON_LIMIT;
                const isPrevCompleted = i === 0 || completedLessons.includes(lessons[i - 1].id);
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
                  : `/exercices?lesson=${lesson.id}`;

                const isChapter2First = lesson.id > 12 && (i === 0 || lessons[i - 1].id <= 12);
                const isMilestoneNode = MILESTONE_INDICES.has(i);

                return (
                  <div key={lesson.id}>
                    {/* Chapter 2 separator */}
                    {isChapter2First && (
                      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                        className="flex items-center gap-3 my-12">
                        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-gold/40" />
                        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/15 border border-gold/30 shrink-0">
                          <BookOpen className="h-3.5 w-3.5 text-gold" />
                          <span className="text-xs font-bold text-gold tracking-wide">Chapitre 2 — Les lettres</span>
                        </div>
                        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-gold/40" />
                      </motion.div>
                    )}

                    {/* Paywall card */}
                    {lesson.id === FREE_LESSON_LIMIT + 1 && shouldLock && (
                      <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="relative z-10 my-8 mx-1">
                        <div className="rounded-3xl overflow-hidden border border-amber-500/30 shadow-xl shadow-amber-500/10">
                          <div className="bg-gradient-to-br from-amber-950/90 via-yellow-950/80 to-amber-950/90 p-6 text-center">
                            <div className="text-4xl mb-3">🔓</div>
                            <p className="font-bold text-amber-200 text-base mb-1">
                              {user ? "Continue ton apprentissage" : "Crée ton compte gratuit"}
                            </p>
                            <p className="text-xs text-amber-400/70 mb-5 leading-relaxed">
                              {user
                                ? "Toutes les leçons débloquées pour 7€/mois. Sans engagement."
                                : "Rejoins la communauté et accède à 3 leçons offertes immédiatement."}
                            </p>
                            <Button asChild className="gradient-emerald border-0 text-primary-foreground h-10 px-6 rounded-xl font-semibold shadow-lg shadow-primary/30">
                              {user
                                ? <Link to="/tarifs">Débloquer pour 7€/mois →</Link>
                                : <Link to="/auth">Créer mon compte gratuit →</Link>}
                            </Button>
                            {!user && (
                              <p className="text-[10px] text-amber-500/50 mt-3">Sans carte bancaire · Annulation à tout moment</p>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Milestone badge */}
                    {isMilestoneNode && isCompleted && (
                      <motion.div initial={{ opacity: 0, scale: 0.7 }} whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }} transition={{ type: "spring", stiffness: 260, damping: 15 }}
                        className="flex justify-center my-5">
                        <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/15 border border-amber-500/30 shadow-md shadow-amber-500/10">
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
                <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }} transition={{ type: "spring", stiffness: 200 }}
                  className="flex flex-col items-center pt-10 pb-4">
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-400 via-yellow-300 to-amber-500 flex items-center justify-center shadow-2xl shadow-amber-400/50 text-5xl mb-5">
                    🎓
                  </motion.div>
                  <p className="font-bold text-foreground text-xl mb-2">Niveau 1 terminé !</p>
                  <p className="text-muted-foreground text-sm text-center max-w-xs mb-6 leading-relaxed">
                    Tu lis l'alphabet arabe. Passe maintenant à la grammaire et à la compréhension.
                  </p>
                  <Button asChild size="lg" className="gradient-gold border-0 text-primary-foreground h-11 px-8 rounded-2xl font-bold shadow-lg shadow-amber-500/30">
                    <Link to="/niveau-2">Passer au Niveau 2 →</Link>
                  </Button>
                </motion.div>
              )}
            </div>
          </div>

          {/* Bottom CTA */}
          {!user && (
            <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-center mt-20">
              <div className="inline-block bg-card border border-border rounded-3xl px-8 py-8 shadow-lg max-w-sm mx-auto">
                <div className="text-3xl mb-3">🚀</div>
                <p className="font-bold text-foreground text-lg mb-1">Prêt à commencer ?</p>
                <p className="text-muted-foreground text-sm mb-5">Rejoins des centaines d'apprenants francophones.</p>
                <Button asChild size="lg" className="gradient-emerald border-0 text-primary-foreground w-full h-12 rounded-2xl font-bold">
                  <Link to="/auth">Commencer gratuitement →</Link>
                </Button>
                <p className="text-xs text-muted-foreground mt-3">3 leçons offertes · Sans carte bancaire</p>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════ LETTER DIALOG */}
      <Dialog open={!!selectedLetter} onOpenChange={(o) => !o && setSelectedLetter(null)}>
        <DialogContent className="max-w-sm">
          {selectedLetter && (
            <>
              <DialogHeader>
                <DialogTitle className="text-center flex flex-col items-center gap-3">
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 15 }}
                    className="font-arabic text-7xl text-primary leading-none block">
                    {selectedLetter.letter}
                  </motion.span>
                  <Button size="sm" variant="outline" onClick={() => speak(selectedLetter.nameAr)}
                    className="gap-1.5 text-xs h-8 px-4 rounded-xl">
                    <Volume2 className="h-3.5 w-3.5" /> Écouter la prononciation
                  </Button>
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 text-center">
                <div>
                  <p className="font-arabic text-2xl text-foreground">{selectedLetter.nameAr}</p>
                  <p className="text-sm text-muted-foreground font-semibold">{selectedLetter.name}</p>
                </div>
                <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/15 rounded-xl p-3">
                  <p className="text-xs text-muted-foreground mb-1">Prononciation</p>
                  <p className="text-sm font-semibold text-foreground">{selectedLetter.prononciation}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-3">Les 4 formes</p>
                  <div className="grid grid-cols-4 gap-2" dir="rtl">
                    {[
                      { label: "Isolée",  form: selectedLetter.isolated },
                      { label: "Début",   form: selectedLetter.initial  },
                      { label: "Milieu",  form: selectedLetter.medial   },
                      { label: "Fin",     form: selectedLetter.final    },
                    ].map((f) => (
                      <div key={f.label}
                        className="flex flex-col items-center p-2.5 rounded-xl border border-border bg-card shadow-sm">
                        <span className="font-arabic text-2xl text-foreground">{f.form}</span>
                        <span className="text-[10px] text-muted-foreground mt-1.5">{f.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Niveau1;
