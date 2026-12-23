import { useState, useRef, useMemo, useEffect } from "react";
import confetti from "canvas-confetti";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, ArrowRight, BookOpen, Brain, PenTool,
  CheckCircle, XCircle, Trophy, RotateCcw, Volume2, MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Lesson, TheorySection } from "@/data/niveau1-lessons";
import { useArabicSpeech } from "@/hooks/use-arabic-speech";
import { getIllustration } from "@/utils/vocabulary-illustrations";
import { useIsAdmin } from "@/hooks/use-admin";
import { playCorrectSound, playWrongSound } from "@/utils/sound-feedback";
import { usePersistentState, userScopedKey } from "@/hooks/use-persistent-state";
import { useAuth } from "@/contexts/AuthContext";
import { getOrCreateShuffledOrder, clearShuffledOrder } from "@/utils/shuffle";
import LessonAudioPlayer from "./LessonAudioPlayer";
import Lesson1Screens from "./Lesson1Screens";
import LessonScreens from "./LessonScreens";
import { dedupeNiveau1 } from "@/utils/lesson-dedupe";
import AudioClipRecorder from "@/components/admin/AudioClipRecorder";
import { useTeacherAudioClips } from "@/hooks/use-teacher-audio-clips";

interface LessonDetailProps {
  lesson: Lesson;
  onBack: () => void;
  onComplete: (lessonId: number) => void;
  nextLessonId?: number | null;
  onNextLesson?: (lessonId: number) => void;
  maxLessons?: number;
}

function TheorySectionView({ section }: { section: TheorySection }) {
  const { speak } = useArabicSpeech();
  return (
    <div className="p-4 rounded-xl border border-border bg-card space-y-4">
      <h4 className="font-semibold text-foreground text-lg">{section.title}</h4>
      <div className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
        {section.content.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
          part.startsWith("**") && part.endsWith("**")
            ? <strong key={i} className="text-foreground font-arabic">{part.slice(2, -2)}</strong>
            : <span key={i}>{part}</span>
        )}
      </div>
      {section.tip && <div className="p-3 rounded-lg bg-primary/5 border border-primary/20"><p className="text-sm text-primary">💡 {section.tip}</p></div>}
      {section.letterGrid && (
        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2" dir="rtl">
          {section.letterGrid.map((l, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.02 }}
              onClick={() => speak(l.letter)} className="flex flex-col items-center justify-center p-3 rounded-xl border border-border bg-muted hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer group">
              <span className="font-arabic text-2xl sm:text-3xl text-foreground group-hover:text-primary transition-colors">{l.letter}</span>
              <span className="text-[10px] text-muted-foreground mt-1">{l.name}</span>
              <Volume2 className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity mt-0.5" />
            </motion.div>
          ))}
        </div>
      )}
      {section.formsTable && (
        <div className="overflow-x-auto">
          <table className="w-full text-center">
            <thead><tr className="border-b border-border">{["Lettre","Seule","Début","Milieu","Fin"].map(h => <th key={h} className="py-2 text-xs text-muted-foreground">{h}</th>)}</tr></thead>
            <tbody>
              {section.formsTable.map((row, i) => (
                <tr key={i} className="border-b border-border/50 hover:bg-muted/50">
                  <td className="py-2 text-xs text-muted-foreground">{row.name}</td>
                  {[row.isolated, row.initial, row.medial, row.final].map((v, j) => <td key={j} className="py-2 font-arabic text-xl text-foreground">{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.arabicExamples && (
        <div className="space-y-2">
          {section.arabicExamples.map((ex, i) => {
            const illustration = getIllustration(ex.meaning);
            return (
              <div key={i} onClick={() => speak(ex.arabic)} className="flex items-center justify-between p-3 rounded-lg bg-muted cursor-pointer hover:bg-primary/10 transition-colors">
                <div className="flex items-center gap-2"><Volume2 className="h-4 w-4 text-muted-foreground shrink-0" /><p className="font-arabic text-2xl text-foreground">{ex.arabic}</p></div>
                <div className="flex items-center gap-2"><p className="text-sm text-foreground font-medium">{ex.meaning}</p>{illustration && (illustration.startsWith('/') ? <img src={illustration} alt={ex.meaning} className="w-10 h-10 object-contain rounded" loading="lazy" /> : <span className="text-2xl" role="img">{illustration}</span>)}</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function LessonTab({ lesson }: { lesson: Lesson }) {
  const { isAdmin } = useIsAdmin();
  const fallbackText = (lesson.theory || [])
    .flatMap((s) => (s.arabicExamples || []).map((e) => e.arabic))
    .filter(Boolean)
    .join(" - ");
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <LessonAudioPlayer level="niveau_1" lessonNumber={lesson.id} isTeacher={false} fallbackText={fallbackText} />
      {lesson.videoUrl && (
        <div className="rounded-xl overflow-hidden border border-border bg-card"><div className="aspect-video">
          {lesson.videoUrl.includes("youtube.com") || lesson.videoUrl.includes("youtu.be")
            ? <iframe src={lesson.videoUrl.replace("watch?v=", "embed/").replace("youtu.be/", "youtube.com/embed/")} className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            : <video src={lesson.videoUrl} controls className="w-full h-full object-cover" />}
        </div></div>
      )}
      {(lesson.theory || []).map((section, i) => <TheorySectionView key={i} section={section} />)}
    </motion.div>
  );
}

interface WrongAnswer { question: string; userAnswer: string; correctAnswer: string; originalIdx?: number; }

function QCMTab({ lesson, onAllCorrect, onSwitchToDictation }: { lesson: Lesson; onAllCorrect: () => void; onSwitchToDictation?: () => void }) {
  const { user } = useAuth();
  const qcmList = lesson.qcm || [];
  const baseKey = userScopedKey(user?.id, `n1:lesson:${lesson.id}:qcm`);
  const shuffleKey = `${baseKey}:order`;
  const [resetKey, setResetKey] = useState(0);
  const shuffledOrder = useMemo(() => getOrCreateShuffledOrder(shuffleKey, qcmList.length), [shuffleKey, qcmList.length, resetKey]);
  const shuffledList = useMemo(() => shuffledOrder.map(i => qcmList[i]), [shuffledOrder, qcmList]);

  const [retryIndices, setRetryIndices] = useState<number[] | null>(null);
  const activeList = retryIndices !== null ? retryIndices.map(i => qcmList[i]) : shuffledList;

  const [current, setCurrent] = usePersistentState<number>(`${baseKey}:current`, 0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = usePersistentState<number>(`${baseKey}:score`, 0);
  const [finished, setFinished] = usePersistentState<boolean>(`${baseKey}:finished`, false);
  const [wrongAnswers, setWrongAnswers] = usePersistentState<WrongAnswer[]>(`${baseKey}:wrong`, []);
  const [shaking, setShaking] = useState(false);
  const [praiseVisible, setPraiseVisible] = useState(false);
  const [praiseWord, setPraiseWord] = useState("");

  const PRAISES = ["أحسنت !", "ممتاز !", "ماشاء الله !", "رائع !"];
  const triggerPraise = () => {
    setPraiseWord(PRAISES[Math.floor(Math.random() * PRAISES.length)]);
    setPraiseVisible(true);
    setTimeout(() => setPraiseVisible(false), 1100);
  };
  const triggerShake = () => { setShaking(true); setTimeout(() => setShaking(false), 500); };

  const onAllCorrectRef = useRef(onAllCorrect);
  onAllCorrectRef.current = onAllCorrect;

  useEffect(() => {
    if (!finished || activeList.length === 0) return;
    const pct = Math.round((score / activeList.length) * 100);
    if (pct >= 80) {
      onAllCorrectRef.current();
      setTimeout(() => confetti({ particleCount: 90, spread: 90, origin: { y: 0.6 }, colors: ["#059669","#10b981","#fbbf24","#f59e0b"] }), 250);
    }
  }, [finished, score, activeList.length]);

  if (activeList.length === 0) return <p className="text-center text-muted-foreground p-4">Aucun exercice disponible.</p>;
  const q = activeList[Math.min(current, activeList.length - 1)];

  // Support réponses multiples
  const [multiSelected, setMultiSelected] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const correctIndexes = q.correctIndexes && q.correctIndexes.length > 1 ? q.correctIndexes : null;
  const isMulti = correctIndexes !== null;
  const isAnswered = isMulti ? submitted : selected !== null;

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    if (isMulti) {
      setMultiSelected(prev => prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]);
    } else {
      setSelected(idx);
      if (idx === q.correctIndex) { setScore(s => s + 1); playCorrectSound(); triggerPraise(); }
      else {
        playWrongSound(); triggerShake();
        const origIdx = retryIndices !== null ? retryIndices[current] : shuffledOrder[current];
        setWrongAnswers(prev => [...prev, { question: q.question, userAnswer: q.options[idx], correctAnswer: q.options[q.correctIndex], originalIdx: origIdx }]);
      }
    }
  };

  const handleSubmitMulti = () => {
    if (!isMulti || submitted) return;
    setSubmitted(true);
    const correct = correctIndexes!;
    const isCorrect = correct.length === multiSelected.length && correct.every(i => multiSelected.includes(i));
    if (isCorrect) { setScore(s => s + 1); playCorrectSound(); triggerPraise(); }
    else {
      playWrongSound(); triggerShake();
      const origIdx = retryIndices !== null ? retryIndices[current] : shuffledOrder[current];
      setWrongAnswers(prev => [...prev, {
        question: q.question,
        userAnswer: multiSelected.map(i => q.options[i]).join(', '),
        correctAnswer: correct.map(i => q.options[i]).join(', '),
        originalIdx: origIdx,
      }]);
    }
  };

  const next = () => {
    if (current + 1 >= activeList.length) setFinished(true);
    else { setCurrent(c => c + 1); setSelected(null); setMultiSelected([]); setSubmitted(false); }
  };

  const reset = () => {
    clearShuffledOrder(shuffleKey);
    setResetKey(k => k + 1);
    setRetryIndices(null);
    setCurrent(0); setSelected(null); setMultiSelected([]); setSubmitted(false); setScore(0); setFinished(false); setWrongAnswers([]);
  };

  const retryWrong = () => {
    const indices = wrongAnswers.map(wa => wa.originalIdx).filter((i): i is number => i !== undefined);
    if (indices.length === 0) { reset(); return; }
    setRetryIndices(indices);
    setCurrent(0); setSelected(null); setMultiSelected([]); setSubmitted(false); setScore(0); setFinished(false); setWrongAnswers([]);
  };

  if (finished) {
    const pct = Math.round((score / activeList.length) * 100);
    const passed = pct >= 80;
    const isPerfect = score === activeList.length;
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 20 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden text-center">

        <div className={`py-8 px-6 ${passed ? "bg-gradient-to-b from-emerald-50 to-white" : "bg-gradient-to-b from-amber-50 to-white"}`}>
          <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.1 }}
            className="relative inline-flex items-center justify-center">
            <svg className="w-28 h-28 -rotate-90">
              <circle cx="56" cy="56" r="48" stroke="#f1f5f9" strokeWidth="8" fill="none" />
              <motion.circle cx="56" cy="56" r="48"
                stroke={passed ? "#10b981" : "#f59e0b"}
                strokeWidth="8" fill="none" strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 48}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 48 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 48 * (1 - pct / 100) }}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-gray-900">{pct}%</span>
              <span className="text-xs text-gray-400">score</span>
            </div>
          </motion.div>
        </div>

        <div className="p-6 space-y-4">
          <motion.h3 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-2xl font-black text-gray-900">
            {isPerfect ? "Parfait ! 🎉" : passed ? "Très bien ! 👏" : "Continue ! 💪"}
          </motion.h3>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="text-gray-500">
            {score} bonne{score > 1 ? "s" : ""} réponse{score > 1 ? "s" : ""} sur {activeList.length}
            {!passed && <span className="block text-sm mt-1 text-amber-600 bg-amber-50 rounded-xl px-3 py-1.5 mt-2">Il faut 80% pour passer à la dictée.</span>}
          </motion.p>
          {wrongAnswers.length > 0 && (
            <div className="text-left space-y-2">
              <h4 className="text-sm font-bold text-gray-700">❌ À revoir :</h4>
              {wrongAnswers.map((wa, i) => (
                <div key={i} className="p-3 rounded-2xl bg-red-50 border border-red-100 text-sm">
                  <p className="font-medium text-gray-800">{wa.question}</p>
                  <p className="text-red-500 mt-1">Ta réponse : {wa.userAnswer}</p>
                  <p className="text-emerald-600 font-semibold">Bonne réponse : {wa.correctAnswer}</p>
                </div>
              ))}
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-3 pt-1">
            <button onClick={reset} className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-2xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all">
              <RotateCcw className="h-4 w-4" /> Recommencer
            </button>
            {!passed && wrongAnswers.length > 0 && (
              <button onClick={retryWrong} className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 text-white rounded-2xl text-sm font-bold transition-all">
                <RotateCcw className="h-4 w-4" /> Rejouer les erreurs ({wrongAnswers.length})
              </button>
            )}
            {passed && onSwitchToDictation && (
              <button onClick={onSwitchToDictation} className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl text-sm font-black transition-all shadow-sm">
                <PenTool className="h-4 w-4" /> Passer à la Dictée →
              </button>
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-foreground">
            Question <span className="text-primary">{current + 1}</span>/{activeList.length}
            {retryIndices !== null && <span className="text-xs ml-1.5 text-amber-500 font-normal">(révision)</span>}
          </span>
          <span className="text-sm font-bold text-foreground">
            Score : <span className="text-primary">{score}</span>
          </span>
        </div>
        <Progress value={Math.round((current / activeList.length) * 100)} className="h-2.5 rounded-full" />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.98 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="rounded-2xl border border-gray-100 bg-white shadow-sm overflow-hidden relative"
        >
          {/* Question */}
          <div className="px-6 pt-6 pb-4 border-b border-gray-50">
            <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide mb-1">Question {current + 1} / {activeList.length}</p>
            <p className="text-lg font-black text-gray-900 leading-snug">{q.question}</p>
            {isMulti && (
              <p className="text-xs text-blue-600 mt-1.5 font-medium">Sélectionne toutes les bonnes réponses</p>
            )}
          </div>

          {/* Praise animation */}
          <AnimatePresence>
            {praiseVisible && (
              <motion.div
                initial={{ opacity: 1, y: 0, scale: 0.5 }}
                animate={{ opacity: 0, y: -80, scale: 1.6 }}
                transition={{ duration: 1.0, ease: "easeOut" }}
                className="absolute inset-x-0 top-4 flex justify-center pointer-events-none z-30"
              >
                <span className="font-arabic text-5xl font-black text-primary drop-shadow-xl" dir="rtl">
                  {praiseWord}
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Options */}
          <motion.div
            animate={shaking ? { x: [-10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
            className="px-5 pb-5"
          >
            <div className="grid grid-cols-2 gap-2.5">
              {q.options.map((opt, idx) => {
                const isArabic = /[؀-ۿ]/.test(opt);
                let cls = "border-2 border-gray-100 bg-white hover:border-emerald-300 hover:bg-emerald-50 text-gray-900 shadow-sm hover:shadow-md";
                let icon = null;
                if (isMulti) {
                  const isCorrect = correctIndexes!.includes(idx);
                  const isChosen = multiSelected.includes(idx);
                  if (submitted) {
                    if (isCorrect) { cls = "border-2 border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"; icon = <CheckCircle className="h-4 w-4 shrink-0" />; }
                    else if (isChosen) { cls = "border-2 border-red-500 bg-red-500/10 text-red-700 dark:text-red-300"; icon = <XCircle className="h-4 w-4 shrink-0" />; }
                  } else if (isChosen) { cls = "border-2 border-primary bg-primary/10 text-primary"; }
                } else if (selected !== null) {
                  if (idx === q.correctIndex) { cls = "border-2 border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"; icon = <CheckCircle className="h-4 w-4 shrink-0" />; }
                  else if (idx === selected) { cls = "border-2 border-red-500 bg-red-500/10 text-red-700 dark:text-red-300"; icon = <XCircle className="h-4 w-4 shrink-0" />; }
                }
                return (
                  <motion.button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    disabled={isAnswered}
                    whileHover={!isAnswered ? { scale: 1.02 } : {}}
                    whileTap={!isAnswered ? { scale: 0.96 } : {}}
                    animate={selected === idx && idx === q.correctIndex ? { scale: [1, 1.06, 1] } : {}}
                    transition={{ duration: 0.25 }}
                    className={`flex items-center justify-between gap-2 p-4 rounded-2xl transition-all font-medium text-left ${cls} ${isArabic ? "font-arabic text-3xl flex-row-reverse py-5" : "text-base"}`}
                  >
                    <span>{opt}</span>
                    {icon}
                  </motion.button>
                );
              })}
            </div>

            {isMulti && !submitted && (
              <Button onClick={handleSubmitMulti} disabled={multiSelected.length === 0}
                className="w-full mt-3 gap-2 h-11 rounded-xl gradient-emerald border-0 text-primary-foreground">
                <CheckCircle className="h-4 w-4" /> Valider mes réponses
              </Button>
            )}
          </motion.div>

          {/* Explanation */}
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-5 mb-5 p-4 rounded-2xl bg-amber-50 border border-amber-100 text-sm text-amber-800 leading-relaxed"
            >
              💡 {q.explanation}
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {isAnswered && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex justify-end">
          <button onClick={next}
            className="gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-black h-12 px-8 rounded-2xl transition-all hover:shadow-lg hover:shadow-emerald-100 flex items-center">
            {current + 1 >= activeList.length ? "Voir le résultat 🎉" : "Suivant"}
            <ArrowRight className="h-4 w-4 ml-1" />
          </button>
        </motion.div>
      )}
    </div>
  );
}

function DictationTab({ lesson, onAllCorrect }: { lesson: Lesson; onAllCorrect: () => void }) {
  const { user } = useAuth();
  const { isAdmin } = useIsAdmin();
  const { clips, uploadClip, deleteClip } = useTeacherAudioClips("niveau_1", lesson.id);
  const clipMap = new Map(clips.map(c => [c.audio_key, c.audio_url]));
  const dictList = lesson.dictation || [];
  const baseKey = userScopedKey(user?.id, `n1:lesson:${lesson.id}:dict`);
  const shuffleKey = `${baseKey}:order`;
  const [resetKey, setResetKey] = useState(0);
  const shuffledOrder = useMemo(() => getOrCreateShuffledOrder(shuffleKey, dictList.length), [shuffleKey, dictList.length, resetKey]);
  const shuffledList = useMemo(() => shuffledOrder.map(i => dictList[i]), [shuffledOrder, dictList]);

  const [current, setCurrent] = usePersistentState<number>(`${baseKey}:current`, 0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = usePersistentState<number>(`${baseKey}:score`, 0);
  const [finished, setFinished] = usePersistentState<boolean>(`${baseKey}:finished`, false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = usePersistentState<"qcm" | "keyboard">(`${baseKey}:mode`, "qcm");
  const [typedAnswer, setTypedAnswer] = useState("");
  const [answerChecked, setAnswerChecked] = useState(false);
  const [answerCorrect, setAnswerCorrect] = useState(false);
  const [wrongAnswers, setWrongAnswers] = usePersistentState<WrongAnswer[]>(`${baseKey}:wrong`, []);
  const [shakingD, setShakingD] = useState(false);
  const [praiseVisibleD, setPraiseVisibleD] = useState(false);
  const [praiseWordD, setPraiseWordD] = useState("");
  const { speak, stop: stopSpeech } = useArabicSpeech();

  const PRAISES_D = ["أحسنت !", "ممتاز !", "ماشاء الله !", "رائع !"];
  const triggerPraiseD = () => {
    setPraiseWordD(PRAISES_D[Math.floor(Math.random() * PRAISES_D.length)]);
    setPraiseVisibleD(true);
    setTimeout(() => setPraiseVisibleD(false), 1100);
  };
  const triggerShakeD = () => { setShakingD(true); setTimeout(() => setShakingD(false), 500); };

  const onAllCorrectRef = useRef(onAllCorrect);
  onAllCorrectRef.current = onAllCorrect;

  const isEmpty = shuffledList.length === 0;
  const d = isEmpty ? null : shuffledList[Math.min(current, shuffledList.length - 1)];
  const correctArabic = d ? d.options[d.correctIndex] : "";

  useEffect(() => {
    if (isEmpty || !correctArabic) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      if (cancelled) return;
      setIsPlaying(true);
      try { stopSpeech(); await speak(correctArabic, 0.75); }
      catch (e) { console.warn("Dictation playback failed:", e); }
      finally { if (!cancelled) setIsPlaying(false); }
    }, 400);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [current, correctArabic]);

  useEffect(() => {
    if (!finished || shuffledList.length === 0) return;
    const pct = Math.round((score / shuffledList.length) * 100);
    if (pct >= 80) {
      onAllCorrectRef.current();
      setTimeout(() => confetti({ particleCount: 90, spread: 90, origin: { y: 0.6 }, colors: ["#059669","#10b981","#fbbf24","#f59e0b"] }), 250);
    }
  }, [finished, score, shuffledList.length]);

  if (isEmpty || !d) return <p className="text-center text-muted-foreground p-4">Aucune dictée disponible.</p>;

  const playDictation = async () => {
    if (!correctArabic) return;
    setIsPlaying(true);
    try { stopSpeech(); await speak(correctArabic, 0.75); } catch (e) { console.warn("Dictation playback failed:", e); } finally { setIsPlaying(false); }
  };

  const handleSelect = (idx: number) => {
    if (selected !== null) return; setSelected(idx);
    if (idx === d.correctIndex) { setScore(s => s + 1); playCorrectSound(); triggerPraiseD(); }
    else { playWrongSound(); triggerShakeD(); setWrongAnswers(prev => [...prev, { question: `Mot ${current + 1}`, userAnswer: d.options[idx], correctAnswer: correctArabic }]); }
  };
  const handleCheckTyped = () => {
    if (answerChecked || !correctArabic) return;
    const isCorrect = typedAnswer.trim() === correctArabic.trim();
    setAnswerChecked(true); setAnswerCorrect(isCorrect);
    if (isCorrect) { setScore(s => s + 1); playCorrectSound(); triggerPraiseD(); }
    else { playWrongSound(); triggerShakeD(); setWrongAnswers(prev => [...prev, { question: `Mot ${current + 1}`, userAnswer: typedAnswer.trim(), correctAnswer: correctArabic }]); }
  };
  const next = () => {
    if (current + 1 >= shuffledList.length) setFinished(true);
    else { setCurrent(c => c + 1); setSelected(null); setTypedAnswer(""); setAnswerChecked(false); setAnswerCorrect(false); }
  };
  const reset = () => {
    clearShuffledOrder(shuffleKey);
    setResetKey(k => k + 1);
    setCurrent(0); setSelected(null); setScore(0); setFinished(false);
    setTypedAnswer(""); setAnswerChecked(false); setAnswerCorrect(false); setWrongAnswers([]);
  };
  const canAdvance = mode === "qcm" ? selected !== null : answerChecked;

  if (finished) {
    const pct = Math.round((score / shuffledList.length) * 100);
    const passed = pct >= 80;
    const isPerfect = score === shuffledList.length;
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 20 }}
        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden text-center">
        <div className={`py-8 px-6 ${passed ? "bg-gradient-to-b from-emerald-50 to-white" : "bg-gradient-to-b from-amber-50 to-white"}`}>
          <motion.div initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.1 }}
            className="relative inline-flex items-center justify-center">
            <svg className="w-28 h-28 -rotate-90">
              <circle cx="56" cy="56" r="48" stroke="#f1f5f9" strokeWidth="8" fill="none" />
              <motion.circle cx="56" cy="56" r="48"
                stroke={passed ? "#10b981" : "#f59e0b"}
                strokeWidth="8" fill="none" strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 48}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 48 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 48 * (1 - pct / 100) }}
                transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-gray-900">{pct}%</span>
              <span className="text-xs text-gray-400">score</span>
            </div>
          </motion.div>
        </div>
        <div className="p-6 space-y-4">
          <motion.h3 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-2xl font-black text-gray-900">
            {isPerfect ? "Parfait ! 🎉" : passed ? "Excellent ! 👏" : "Continue ! 💪"}
          </motion.h3>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-gray-500">
            {score} mot{score > 1 ? "s" : ""} sur {shuffledList.length}
            {!passed && <span className="block text-sm mt-2 text-amber-600 bg-amber-50 rounded-xl px-3 py-1.5">Il faut 80% pour valider.</span>}
          </motion.p>
          {wrongAnswers.length > 0 && (
            <div className="text-left space-y-2">
              <h4 className="text-sm font-bold text-gray-700">❌ À revoir :</h4>
              {wrongAnswers.map((wa, i) => (
                <div key={i} className="p-3 rounded-2xl bg-red-50 border border-red-100 text-sm flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">Ta réponse :</p>
                    <span className="font-arabic text-2xl text-red-500">{wa.userAnswer || "—"}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400 mb-0.5">Bonne réponse :</p>
                    <span className="font-arabic text-2xl text-emerald-600 font-bold">{wa.correctAnswer}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          <button onClick={reset} className="flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl transition-all mx-auto">
            <RotateCcw className="h-4 w-4" /> Recommencer
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <div className="flex items-center justify-between text-sm text-muted-foreground"><span>Mot {current + 1} / {shuffledList.length}</span><span>Score : {score}</span></div>
        <Progress value={Math.round((current / shuffledList.length) * 100)} className="h-2" />
      </div>
      <div className="flex justify-center gap-2">
        <Button variant={mode === "qcm" ? "default" : "outline"} size="sm" onClick={() => setMode("qcm")} className="gap-1.5 text-xs"><Brain className="h-3.5 w-3.5" /> QCM</Button>
        <Button variant={mode === "keyboard" ? "default" : "outline"} size="sm" onClick={() => setMode("keyboard")} className="gap-1.5 text-xs"><PenTool className="h-3.5 w-3.5" /> Écriture</Button>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={`${current}-${mode}`} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} className="p-6 rounded-2xl border border-gray-100 bg-white shadow-sm">
          <p className="text-center text-muted-foreground mb-2 text-sm">Écoutez et {mode === "qcm" ? "choisissez" : "écrivez"} le bon mot :</p>
          {/* Bouton audio — waveform */}
          <div className="flex flex-col items-center gap-3 mb-6">
            <motion.button
              onClick={playDictation}
              disabled={isPlaying}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative flex flex-col items-center justify-center w-28 h-28 rounded-full border-4 transition-all shadow-xl ${
                isPlaying
                  ? "border-primary bg-primary/10 shadow-primary/30"
                  : "border-primary/40 bg-gradient-to-br from-primary/5 to-primary/10 hover:border-primary/70 hover:shadow-primary/20"
              }`}
            >
              {/* Pulse rings when playing */}
              {isPlaying && (
                <>
                  <motion.div className="absolute inset-0 rounded-full border-2 border-primary/30"
                    animate={{ scale: [1, 1.5, 1.5], opacity: [0.5, 0, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }} />
                  <motion.div className="absolute inset-0 rounded-full border-2 border-primary/20"
                    animate={{ scale: [1, 1.9, 1.9], opacity: [0.3, 0, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut", delay: 0.3 }} />
                </>
              )}
              {/* Waveform bars */}
              <div className="flex items-center gap-1 mb-1">
                {[0.6, 1, 0.7, 1.4, 0.8, 1.2, 0.5].map((h, i) => (
                  <motion.div
                    key={i}
                    className="w-1 rounded-full bg-primary"
                    animate={isPlaying
                      ? { scaleY: [h, h * 2.5, h], opacity: [0.6, 1, 0.6] }
                      : { scaleY: h }}
                    transition={isPlaying ? { duration: 0.5, repeat: Infinity, delay: i * 0.07, ease: "easeInOut" } : {}}
                    style={{ height: 20 }}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-primary mt-1">
                {isPlaying ? "En cours…" : "Écouter"}
              </span>
            </motion.button>
            <p className="text-xs text-muted-foreground">Clique pour entendre le mot</p>
          </div>
          {mode === "qcm" ? (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                {d.options.map((opt, idx) => {
                  let cls = "border-2 border-gray-100 bg-white hover:border-emerald-300 hover:bg-emerald-50 shadow-sm hover:shadow-md text-gray-900";
                  if (selected !== null) {
                    if (idx === d.correctIndex) cls = "border-2 border-emerald-500 bg-emerald-50 text-emerald-700 shadow-md";
                    else if (idx === selected) cls = "border-2 border-red-400 bg-red-50 text-red-600";
                  }
                  return (
                    <motion.button
                      key={idx}
                      onClick={() => handleSelect(idx)}
                      disabled={selected !== null}
                      whileHover={selected === null ? { y: -2, scale: 1.02 } : {}}
                      whileTap={selected === null ? { scale: 0.95 } : {}}
                      animate={selected === idx && idx === d.correctIndex ? { scale: [1, 1.08, 1] } : {}}
                      className={`p-5 rounded-2xl font-arabic text-4xl transition-all flex flex-col items-center gap-1 ${cls}`}
                      dir="rtl"
                    >
                      {opt}
                      {selected !== null && idx === d.correctIndex && <CheckCircle className="h-4 w-4 text-emerald-600" />}
                      {selected !== null && idx === selected && idx !== d.correctIndex && <XCircle className="h-4 w-4 text-red-500" />}
                    </motion.button>
                  );
                })}
              </div>
              {selected !== null && selected !== d.correctIndex && (
                <p className="text-xs text-center text-gray-400 bg-gray-50 rounded-xl py-2">Translitération : <span className="font-semibold text-gray-700">{d.transliteration}</span></p>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <input type="text" dir="rtl" value={typedAnswer} onChange={(e) => setTypedAnswer(e.target.value)} disabled={answerChecked}
                placeholder="اكتب الإجابة هنا..."
                className="w-full p-4 rounded-lg border border-border bg-background font-arabic text-3xl text-center focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
                onKeyDown={(e) => { if (e.key === "Enter" && typedAnswer.trim()) handleCheckTyped(); }} />
              {!answerChecked && <Button onClick={handleCheckTyped} disabled={!typedAnswer.trim()} className="w-full gap-2"><CheckCircle className="h-4 w-4" /> Vérifier</Button>}
              {answerChecked && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className={`p-3 rounded-lg text-sm text-center ${answerCorrect ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"}`}>
                  {answerCorrect
                    ? <span className="flex items-center justify-center gap-2"><CheckCircle className="h-4 w-4" /> Correct ! 🎉</span>
                    : <span className="flex flex-col items-center gap-1">
                        <span className="flex items-center gap-2"><XCircle className="h-4 w-4" /> Incorrect</span>
                        <span className="font-arabic text-xl">Réponse : {correctArabic}</span>
                        <span className="text-xs text-muted-foreground">({d.transliteration})</span>
                      </span>}
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      {canAdvance && <div className="flex justify-end"><Button onClick={next} className="gap-2">{current + 1 >= shuffledList.length ? "Voir le résultat" : "Suivant"} <ArrowRight className="h-4 w-4" /></Button></div>}
      {isAdmin && d?.word && (
        <div className="p-3 rounded-lg border border-dashed border-primary/30 bg-primary/5 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium text-foreground">🎙 Admin — audio :</span>
          <span className="font-arabic text-base text-foreground">{d.word}</span>
          <AudioClipRecorder
            audioKey={d.word}
            existingUrl={clipMap.get(d.word)}
            onSave={async (key, blob) => { if (user) await uploadClip(key, blob, user.id); }}
            onDelete={deleteClip}
          />
        </div>
      )}
    </div>
  );
}

const LessonDetail = ({ lesson: rawLesson, onBack, onComplete, nextLessonId, onNextLesson, maxLessons = Infinity }: LessonDetailProps) => {
  const navigate = useNavigate();
  const { user } = useAuth();
  // Dédup inter-modules : une même question / mot ne doit apparaître qu'une seule fois
  const lesson = useMemo(() => {
    const { qcm, dictation } = dedupeNiveau1(rawLesson.qcm || [], rawLesson.dictation || []);
    return { ...rawLesson, qcm, dictation } as Lesson;
  }, [rawLesson]);
  const baseKey = userScopedKey(user?.id, `n1:lesson:${lesson.id}`);
  const [exercisesCompleted, setExercisesCompleted] = usePersistentState<boolean>(`${baseKey}:exDone`, false);
  const [dictationCompleted, setDictationCompleted] = usePersistentState<boolean>(`${baseKey}:dictDone`, false);
  const [activeTab, setActiveTab] = usePersistentState<string>(`${baseKey}:tab`, "lesson");
  const [theoryCompleted, setTheoryCompleted] = usePersistentState<boolean>(`${baseKey}:theoryDone`, false);
  const { isAdmin } = useIsAdmin();

  const handleComplete = () => { onComplete(lesson.id); if (!nextLessonId || !onNextLesson) onBack(); };
  const adminSkip = () => { setTheoryCompleted(true); setExercisesCompleted(true); setDictationCompleted(true); };
  const allDone = exercisesCompleted && dictationCompleted;
  const completedSteps = [theoryCompleted, exercisesCompleted, dictationCompleted].filter(Boolean).length;

  const handleTabChange = (tab: string) => {
    if (!isAdmin) {
      if ((tab === "exercises" || tab === "dictation") && !theoryCompleted) return;
      if (tab === "dictation" && !exercisesCompleted) return;
    }
    setActiveTab(tab);
  };

  // Phase steps pour le stepper visuel
  const phases = [
    { key: "lesson",    label: "Leçon",    icon: <BookOpen className="h-4 w-4" />,  done: theoryCompleted },
    { key: "exercises", label: "Exercices", icon: <Brain className="h-4 w-4" />,     done: exercisesCompleted },
    { key: "dictation", label: "Dictée",    icon: <PenTool className="h-4 w-4" />,  done: dictationCompleted },
  ];
  const activePhaseIdx = phases.findIndex(p => p.key === activeTab);

  return (
    <div className="space-y-4">

      {/* ── Header AlifBee ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="flex items-center gap-1.5 text-gray-400 hover:text-gray-600 transition-colors text-sm font-medium shrink-0">
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Retour</span>
          </button>
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <span className="text-2xl shrink-0">{lesson.icon}</span>
            <div className="min-w-0">
              <h2 className="text-sm font-black text-gray-900 truncate">Leçon {lesson.id} · {lesson.title}</h2>
              <p className="text-xs text-gray-400 truncate">{lesson.subtitle}</p>
            </div>
          </div>
          {isAdmin && !allDone && (
            <button onClick={adminSkip} className="text-xs text-gray-300 hover:text-gray-500 border border-dashed border-gray-200 rounded-lg px-2 py-1">⚡</button>
          )}
        </div>

        {/* Stepper visuel */}
        <div className="flex items-center mt-4 gap-1">
          {phases.map((phase, i) => (
            <div key={phase.key} className="flex items-center flex-1">
              <button
                onClick={() => handleTabChange(phase.key)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all w-full justify-center ${
                  activeTab === phase.key
                    ? "bg-emerald-500 text-white shadow-sm"
                    : phase.done
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {phase.done ? <CheckCircle className="h-3.5 w-3.5" /> : phase.icon}
                <span className="hidden sm:inline">{phase.label}</span>
                {phase.done && <span className="hidden sm:inline text-[10px]">✓</span>}
              </button>
              {i < phases.length - 1 && (
                <div className={`h-0.5 w-3 mx-0.5 rounded-full flex-shrink-0 ${i < activePhaseIdx ? "bg-emerald-400" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Contenu de la phase active ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === "lesson" && (
            !theoryCompleted
              ? lesson.id === 1
                ? <Lesson1Screens onComplete={() => { setTheoryCompleted(true); setActiveTab("exercises"); }} />
                : <LessonScreens lesson={lesson} onComplete={() => { setTheoryCompleted(true); setActiveTab("exercises"); }} />
              : (
                <div className="bg-white rounded-2xl border border-emerald-100 p-8 text-center shadow-sm space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">Leçon lue ✅</h3>
                  <p className="text-gray-400 text-sm">Place aux exercices pour tester tes connaissances.</p>
                  <button onClick={() => setActiveTab("exercises")} className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl transition-all">
                    <Brain className="h-4 w-4" /> Faire les exercices
                  </button>
                </div>
              )
          )}

          {activeTab === "exercises" && (
            !theoryCompleted
              ? (
                <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center shadow-sm space-y-4">
                  <span className="text-4xl">🔒</span>
                  <p className="font-bold text-gray-700">Lis d'abord la leçon</p>
                  <button onClick={() => setActiveTab("lesson")} className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all">
                    <BookOpen className="h-4 w-4" /> Retour à la leçon
                  </button>
                </div>
              )
              : <QCMTab lesson={lesson} onAllCorrect={() => { setExercisesCompleted(true); }} onSwitchToDictation={() => setActiveTab("dictation")} />
          )}

          {activeTab === "dictation" && (
            !theoryCompleted || !exercisesCompleted
              ? (
                <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center shadow-sm space-y-4">
                  <span className="text-4xl">🔒</span>
                  <p className="font-bold text-gray-700">
                    {!theoryCompleted ? "Lis d'abord la leçon" : "Réussis les exercices (80%) pour débloquer la dictée"}
                  </p>
                  <button onClick={() => setActiveTab(!theoryCompleted ? "lesson" : "exercises")} className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-all">
                    {!theoryCompleted ? <><BookOpen className="h-4 w-4" /> Retour à la leçon</> : <><Brain className="h-4 w-4" /> Retour aux exercices</>}
                  </button>
                </div>
              )
              : <DictationTab lesson={lesson} onAllCorrect={() => setDictationCompleted(true)} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* ── Leçon complète ── */}
      {allDone && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 240, damping: 20 }}
          className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-center text-white shadow-xl shadow-emerald-200"
        >
          <div className="text-5xl mb-3">🎉</div>
          <h3 className="text-2xl font-black mb-1">Leçon {lesson.id} terminée !</h3>
          <p className="text-emerald-100 text-sm mb-5">Exercices + Dictée validés. Continue ta progression !</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {nextLessonId && onNextLesson
              ? nextLessonId <= maxLessons
                ? (
                  <button
                    onClick={() => { handleComplete(); onNextLesson(nextLessonId); }}
                    className="px-7 py-3.5 bg-white hover:bg-gray-50 text-emerald-700 font-black rounded-2xl transition-all hover:shadow-lg flex items-center gap-2 justify-center"
                  >
                    Leçon {nextLessonId} <ArrowRight className="h-4 w-4" />
                  </button>
                )
                : (
                  <a href="/tarifs">
                    <button className="px-7 py-3.5 bg-white/20 hover:bg-white/30 text-white font-bold rounded-2xl transition-all flex items-center gap-2">
                      🔒 Passer au plan Essentiel
                    </button>
                  </a>
                )
              : (
                <button onClick={handleComplete} className="px-7 py-3.5 bg-white hover:bg-gray-50 text-emerald-700 font-black rounded-2xl transition-all flex items-center gap-2 justify-center">
                  <CheckCircle className="h-5 w-5" /> Terminer
                </button>
              )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default LessonDetail;
