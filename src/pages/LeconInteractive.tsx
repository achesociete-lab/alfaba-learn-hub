import { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2, ChevronLeft, ChevronRight, ArrowRight,
  BookOpen, CheckCircle, Lightbulb, Home,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { niveau1Lessons } from "@/data/niveau1-lessons";
import { useLessonProgress } from "@/hooks/use-lesson-progress";

// ─── TTS ─────────────────────────────────────────────────────────────────────

const speak = (text: string, lang = "ar-SA") => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = lang;
  utt.rate = 0.7;
  window.speechSynthesis.speak(utt);
};

// ─── Familles de lettres (Leçon 1 uniquement) ────────────────────────────────

const FAMILIES = [
  { letters: ["ب","ت","ث"], label: "Groupe 1", tip: "Même forme · 1 point dessous · 2 dessus · 3 dessus" },
  { letters: ["ج","ح","خ"], label: "Groupe 2", tip: "Même forme arrondie · point au milieu · sans · point dessus" },
  { letters: ["د","ذ"],     label: "Groupe 3", tip: "Même forme · sans point · avec point" },
  { letters: ["ر","ز"],     label: "Groupe 4", tip: "Même forme · sans point · avec point" },
  { letters: ["س","ش"],     label: "Groupe 5", tip: "Même forme · sans points · 3 points dessus" },
  { letters: ["ص","ض"],     label: "Groupe 6", tip: "Même forme · sans point · 1 point dessus" },
  { letters: ["ط","ظ"],     label: "Groupe 7", tip: "Même forme · sans point · 1 point dessus" },
  { letters: ["ع","غ"],     label: "Groupe 8", tip: "Même forme · sans point · 1 point dessus" },
  { letters: ["ف","ق"],     label: "Groupe 9", tip: "Forme similaire · 1 point dessus · 2 points dessus" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

const slide = (dir: 1 | -1) => ({
  initial: { opacity: 0, x: dir * 60 },
  animate: { opacity: 1, x: 0 },
  exit:    { opacity: 0, x: dir * -60 },
  transition: { type: "spring" as const, stiffness: 280, damping: 26 },
});

// ─── Écrans ───────────────────────────────────────────────────────────────────

type Screen = "intro" | "letters" | "families" | "done";

// ─── Page principale ─────────────────────────────────────────────────────────

export default function LeconInteractive() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { completedLessons } = useLessonProgress();
  const lessonId = parseInt(id ?? "1");
  const lesson = niveau1Lessons.find(l => l.id === lessonId);

  const [screen, setScreen]       = useState<Screen>("intro");
  const [letterIdx, setLetterIdx] = useState(0);
  const [dir, setDir]             = useState<1 | -1>(1);
  const [speaking, setSpeaking]   = useState(false);
  const [familyIdx, setFamilyIdx] = useState(0);

  const letters = lesson?.theory.flatMap(t => t.letterGrid ?? []) ?? [];
  const hasLetters  = letters.length > 0;
  const hasFamilies = lessonId === 1; // familles seulement en L1
  const isCompleted = completedLessons.includes(lessonId);

  // Total steps for progress bar
  const totalSteps = 1 + (hasLetters ? letters.length : 0) + (hasFamilies ? FAMILIES.length : 0) + 1;
  const currentStep =
    screen === "intro"    ? 1 :
    screen === "letters"  ? 2 + letterIdx :
    screen === "families" ? 2 + letters.length + familyIdx :
    totalSteps;
  const pct = Math.round((currentStep / totalSteps) * 100);

  const goNext = useCallback(() => {
    setDir(1);
    if (screen === "intro") {
      setScreen(hasLetters ? "letters" : (hasFamilies ? "families" : "done"));
    } else if (screen === "letters") {
      if (letterIdx < letters.length - 1) {
        setLetterIdx(i => i + 1);
      } else {
        setScreen(hasFamilies ? "families" : "done");
      }
    } else if (screen === "families") {
      if (familyIdx < FAMILIES.length - 1) {
        setFamilyIdx(i => i + 1);
      } else {
        setScreen("done");
      }
    }
  }, [screen, letterIdx, letters.length, familyIdx, hasLetters, hasFamilies]);

  const goPrev = useCallback(() => {
    setDir(-1);
    if (screen === "letters") {
      if (letterIdx === 0) setScreen("intro");
      else setLetterIdx(i => i - 1);
    } else if (screen === "families") {
      if (familyIdx === 0) {
        setScreen(hasLetters ? "letters" : "intro");
        setLetterIdx(letters.length - 1);
      } else {
        setFamilyIdx(i => i - 1);
      }
    } else if (screen === "done") {
      setScreen(hasFamilies ? "families" : (hasLetters ? "letters" : "intro"));
      if (hasFamilies) setFamilyIdx(FAMILIES.length - 1);
    }
  }, [screen, letterIdx, familyIdx, hasLetters, hasFamilies, letters.length]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft")  goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [goNext, goPrev]);

  const handleSpeak = (text: string) => {
    setSpeaking(true);
    speak(text);
    setTimeout(() => setSpeaking(false), 1500);
  };

  if (!lesson) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-400">Leçon introuvable.</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Progress bar */}
      <div className="fixed top-16 left-0 right-0 z-30 h-1 bg-gray-100">
        <motion.div
          className="h-full bg-emerald-500"
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      <main className="flex-1 flex flex-col items-center justify-center px-4 pt-24 pb-16">
        <div className="w-full max-w-lg">

          {/* Nav pills */}
          <div className="flex items-center justify-between mb-8 text-sm text-gray-400">
            <Link to="/niveau-1" className="flex items-center gap-1 hover:text-gray-600 transition-colors">
              <Home className="h-4 w-4" /> Niveau 1
            </Link>
            <span className="font-semibold text-gray-500">
              {screen === "intro"    && `Leçon ${lessonId} · Introduction`}
              {screen === "letters"  && `Lettre ${letterIdx + 1} / ${letters.length}`}
              {screen === "families" && `Famille ${familyIdx + 1} / ${FAMILIES.length}`}
              {screen === "done"     && "Leçon terminée"}
            </span>
            <span className="font-bold text-emerald-600">{pct}%</span>
          </div>

          {/* ── SCREENS ── */}
          <AnimatePresence mode="wait">

            {/* ── INTRO ── */}
            {screen === "intro" && (
              <motion.div key="intro" {...slide(1)}
                className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10 text-center">
                <span className="text-6xl mb-4 block">{lesson.icon}</span>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2">
                  Niveau 1 · Leçon {lessonId}
                </p>
                <h1 className="text-3xl font-black text-gray-900 mb-1">{lesson.title}</h1>
                <p className="text-gray-400 mb-2">{lesson.subtitle}</p>

                {hasLetters && (
                  <p className="text-sm text-gray-500 bg-gray-50 rounded-xl px-4 py-2 mb-6 inline-block">
                    {letters.length} lettres · Avec audio · Familles expliquées
                  </p>
                )}

                {/* Tip from first theory section */}
                {lesson.theory[0]?.tip && (
                  <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 text-left mb-8 text-sm text-amber-800">
                    <Lightbulb className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                    {lesson.theory[0].tip}
                  </div>
                )}

                <button
                  onClick={goNext}
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-lg rounded-2xl transition-all hover:shadow-lg hover:shadow-emerald-100 flex items-center justify-center gap-2"
                >
                  Commencer <ArrowRight className="h-5 w-5" />
                </button>
              </motion.div>
            )}

            {/* ── LETTERS ── */}
            {screen === "letters" && letters[letterIdx] && (
              <motion.div key={`letter-${letterIdx}`} {...slide(dir)}
                className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">

                {/* Letter display */}
                <div className="relative bg-gradient-to-b from-emerald-50 to-white px-8 pt-10 pb-6 text-center border-b border-gray-100">
                  <motion.span
                    key={letterIdx}
                    initial={{ scale: 0.4, opacity: 0, rotate: -8 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 240, damping: 18, delay: 0.05 }}
                    className="block font-arabic text-[120px] leading-none text-emerald-600 cursor-pointer select-none"
                    dir="rtl"
                    onClick={() => handleSpeak(letters[letterIdx].letter)}
                  >
                    {letters[letterIdx].letter}
                  </motion.span>

                  {/* Audio button */}
                  <motion.button
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    onClick={() => handleSpeak(letters[letterIdx].letter)}
                    className={`mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                      speaking
                        ? "bg-emerald-500 text-white scale-95"
                        : "bg-white border border-emerald-200 text-emerald-600 hover:bg-emerald-50"
                    }`}
                  >
                    <Volume2 className="h-4 w-4" />
                    {speaking ? "En cours…" : "Écouter"}
                  </motion.button>
                </div>

                {/* Info */}
                <div className="p-6 space-y-4">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <p className="text-xs text-gray-400 uppercase tracking-wide">Nom</p>
                      <p className="text-2xl font-black text-gray-900">{letters[letterIdx].name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-400 uppercase tracking-wide">Prononciation</p>
                      <p className="text-sm font-semibold text-gray-700 max-w-[180px]">{letters[letterIdx].sound}</p>
                    </div>
                  </motion.div>

                  {/* Letter index dots (max 10 visible) */}
                  <div className="flex justify-center gap-1 py-1">
                    {letters.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setDir(i > letterIdx ? 1 : -1); setLetterIdx(i); }}
                        className={`rounded-full transition-all ${
                          i === letterIdx
                            ? "w-5 h-2 bg-emerald-500"
                            : i < letterIdx
                            ? "w-2 h-2 bg-emerald-200"
                            : "w-2 h-2 bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Nav */}
                <div className="flex border-t border-gray-100">
                  <button
                    onClick={goPrev}
                    disabled={letterIdx === 0 && screen === "letters"}
                    className="flex-1 py-4 flex items-center justify-center gap-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-30 font-semibold text-sm"
                  >
                    <ChevronLeft className="h-4 w-4" /> Précédent
                  </button>
                  <div className="w-px bg-gray-100" />
                  <button
                    onClick={goNext}
                    className="flex-1 py-4 flex items-center justify-center gap-2 text-emerald-600 hover:text-emerald-500 hover:bg-emerald-50 transition-colors font-bold text-sm"
                  >
                    {letterIdx === letters.length - 1 ? "Les familles →" : "Suivant"}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ── FAMILIES ── */}
            {screen === "families" && (
              <motion.div key={`family-${familyIdx}`} {...slide(dir)}
                className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">

                <div className="px-8 pt-8 pb-4 text-center border-b border-gray-50">
                  <p className="text-xs font-bold uppercase tracking-widest text-teal-600 mb-1">
                    Familles de lettres
                  </p>
                  <h2 className="text-xl font-black text-gray-900">{FAMILIES[familyIdx].label}</h2>
                </div>

                <div className="px-8 py-8">
                  {/* Letters of this family */}
                  <div className="flex justify-center gap-6 mb-6">
                    {FAMILIES[familyIdx].letters.map((l, i) => (
                      <motion.button
                        key={l}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.1, type: "spring", stiffness: 260, damping: 18 }}
                        onClick={() => handleSpeak(l)}
                        className="flex flex-col items-center gap-2 group"
                      >
                        <span className="text-7xl font-arabic text-emerald-600 group-hover:text-emerald-500 transition-colors leading-none" dir="rtl">
                          {l}
                        </span>
                        <span className="text-xs text-gray-400 group-hover:text-emerald-500 transition-colors flex items-center gap-1">
                          <Volume2 className="h-3 w-3" />
                          {letters.find(lt => lt.letter === l)?.name ?? l}
                        </span>
                      </motion.button>
                    ))}
                  </div>

                  {/* Tip */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-start gap-2 bg-teal-50 border border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-800"
                  >
                    <Lightbulb className="h-4 w-4 text-teal-500 shrink-0 mt-0.5" />
                    {FAMILIES[familyIdx].tip}
                  </motion.div>

                  {/* Dots */}
                  <div className="flex justify-center gap-1.5 mt-6">
                    {FAMILIES.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setDir(i > familyIdx ? 1 : -1); setFamilyIdx(i); }}
                        className={`rounded-full transition-all ${
                          i === familyIdx ? "w-5 h-2 bg-teal-500" : i < familyIdx ? "w-2 h-2 bg-teal-200" : "w-2 h-2 bg-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Nav */}
                <div className="flex border-t border-gray-100">
                  <button onClick={goPrev} className="flex-1 py-4 flex items-center justify-center gap-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors font-semibold text-sm">
                    <ChevronLeft className="h-4 w-4" /> Précédent
                  </button>
                  <div className="w-px bg-gray-100" />
                  <button onClick={goNext} className="flex-1 py-4 flex items-center justify-center gap-2 text-teal-600 hover:text-teal-500 hover:bg-teal-50 transition-colors font-bold text-sm">
                    {familyIdx === FAMILIES.length - 1 ? "Terminer →" : "Suivant"}
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* ── DONE ── */}
            {screen === "done" && (
              <motion.div key="done" {...slide(1)}
                className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10 text-center">

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="text-7xl mb-4"
                >
                  🎉
                </motion.div>

                <h2 className="text-3xl font-black text-gray-900 mb-2">Leçon terminée !</h2>
                <p className="text-gray-400 mb-2">
                  Tu as découvert les {letters.length > 0 ? `${letters.length} lettres` : "concepts de la"} leçon {lessonId}.
                </p>

                {hasLetters && (
                  <div className="flex justify-center gap-1 flex-wrap mb-6 mt-4">
                    {letters.map(l => (
                      <motion.button
                        key={l.letter}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: Math.random() * 0.5 }}
                        onClick={() => handleSpeak(l.letter)}
                        className="font-arabic text-2xl text-emerald-600 hover:text-emerald-500 w-10 h-10 flex items-center justify-center rounded-xl hover:bg-emerald-50 transition-colors"
                        dir="rtl"
                        title={l.name}
                      >
                        {l.letter}
                      </motion.button>
                    ))}
                  </div>
                )}

                {isCompleted ? (
                  <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold mb-6">
                    <CheckCircle className="h-5 w-5" /> Exercices déjà complétés
                  </div>
                ) : (
                  <p className="text-sm text-gray-400 mb-6">
                    Maintenant, mets en pratique avec les exercices interactifs.
                  </p>
                )}

                <div className="space-y-3">
                  <Link to={`/exercices?lesson=${lessonId}`}>
                    <button className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-base rounded-2xl transition-all hover:shadow-lg hover:shadow-emerald-100 flex items-center justify-center gap-2">
                      <BookOpen className="h-5 w-5" />
                      {isCompleted ? "Refaire les exercices" : "Faire les exercices →"}
                    </button>
                  </Link>
                  <Link to="/niveau-1">
                    <button className="w-full py-3 border border-gray-200 hover:border-gray-300 text-gray-500 hover:text-gray-700 font-semibold text-sm rounded-2xl transition-all hover:bg-gray-50">
                      Retour au Niveau 1
                    </button>
                  </Link>
                </div>
              </motion.div>
            )}

          </AnimatePresence>

          {/* Keyboard hint */}
          {screen !== "intro" && screen !== "done" && (
            <p className="text-center text-xs text-gray-300 mt-5">
              ← → pour naviguer · Clic sur la lettre pour l'entendre
            </p>
          )}

        </div>
      </main>
    </div>
  );
}
