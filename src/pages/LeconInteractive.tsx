import { useState, useEffect, useCallback, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, ChevronLeft, ChevronRight, ArrowRight, BookOpen, Lightbulb, Home, CheckCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import { niveau1Lessons, type LetterInfo, type LetterFormRow, type LessonExample } from "@/data/niveau1-lessons";
import { useLessonProgress } from "@/hooks/use-lesson-progress";

// ─── Noms arabes complets avec harakats (TTS correct) ────────────────────────

// Sukun sur toutes les consonnes finales → TTS s'arrête sans ajouter de voyelle
const ARABIC_NAMES: Record<string, string> = {
  "ا": "أَلِفْ", "ب": "بَاءْ", "ت": "تَاءْ", "ث": "ثَاءْ",
  "ج": "جِيمْ", "ح": "حَاءْ", "خ": "خَاءْ", "د": "دَالْ",
  "ذ": "ذَالْ", "ر": "رَاءْ", "ز": "زَايْ", "س": "سِينْ",
  "ش": "شِينْ", "ص": "صَادْ", "ض": "ضَادْ", "ط": "طَاءْ",
  "ظ": "ظَاءْ", "ع": "عَيْنْ","غ": "غَيْنْ","ف": "فَاءْ",
  "ق": "قَافْ", "ك": "كَافْ", "ل": "لَامْ", "م": "مِيمْ",
  "ن": "نُونْ", "ه": "هَاءْ", "و": "وَاوْ", "ي": "يَاءْ",
};

// ─── TTS ─────────────────────────────────────────────────────────────────────

const speak = (text: string, lang = "ar-SA") => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  // Pour une lettre unique → parler son nom arabe complet (évite "Zine" etc.)
  const toSpeak = ARABIC_NAMES[text] ?? text;
  const utt = new SpeechSynthesisUtterance(toSpeak);
  utt.lang = lang;
  utt.rate = 0.65;
  window.speechSynthesis.speak(utt);
};

// ─── Familles (L1 uniquement) ─────────────────────────────────────────────────

const FAMILIES = [
  { letters: ["ب","ت","ث"], label: "Groupe ب ت ث", tip: "Même corps · 1 point dessous · 2 dessus · 3 dessus" },
  { letters: ["ج","ح","خ"], label: "Groupe ج ح خ", tip: "Même forme arrondie · point au milieu · sans · point dessus" },
  { letters: ["د","ذ"],     label: "Groupe د ذ",   tip: "Même forme · sans point · avec point" },
  { letters: ["ر","ز"],     label: "Groupe ر ز",   tip: "Même forme · sans point · avec point" },
  { letters: ["س","ش"],     label: "Groupe س ش",   tip: "Même tracé · sans points · 3 points dessus" },
  { letters: ["ص","ض"],     label: "Groupe ص ض",   tip: "Même forme · sans point · 1 point dessus" },
  { letters: ["ط","ظ"],     label: "Groupe ط ظ",   tip: "Même forme · sans point · 1 point dessus" },
  { letters: ["ع","غ"],     label: "Groupe ع غ",   tip: "Même forme · sans point · 1 point dessus" },
  { letters: ["ف","ق"],     label: "Groupe ف ق",   tip: "Forme similaire · 1 point dessus · 2 points dessus" },
];

// ─── Step types ───────────────────────────────────────────────────────────────

type Step =
  | { type: "intro" }
  | { type: "text";    sectionTitle: string; content: string; tip?: string }
  | { type: "letter";  letter: LetterInfo;   sectionTitle: string }
  | { type: "forms";   row: LetterFormRow;   sectionTitle: string; tip?: string }
  | { type: "example"; example: LessonExample; sectionTitle: string; tip?: string; exIdx: number; exTotal: number }
  | { type: "family";  family: typeof FAMILIES[0]; familyIdx: number; letters: LetterInfo[] }
  | { type: "done" };

// ─── Build steps from lesson data ─────────────────────────────────────────────

function buildSteps(lesson: ReturnType<typeof niveau1Lessons.find>): Step[] {
  if (!lesson) return [];
  const allLetters = lesson.theory.flatMap(t => t.letterGrid ?? []);
  const steps: Step[] = [{ type: "intro" }];

  for (const section of lesson.theory) {
    if (section.letterGrid?.length) {
      // One step per letter — skip verbose section text
      for (const letter of section.letterGrid) {
        steps.push({ type: "letter", letter, sectionTitle: section.title });
      }
    } else if (section.formsTable?.length) {
      // Brief text intro then one step per row
      if (section.content) {
        steps.push({ type: "text", sectionTitle: section.title, content: section.content, tip: section.tip });
      }
      for (const row of section.formsTable) {
        steps.push({ type: "forms", row, sectionTitle: section.title, tip: section.tip });
      }
    } else {
      // Text + examples
      if (section.content) {
        steps.push({ type: "text", sectionTitle: section.title, content: section.content, tip: section.tip });
      }
      if (section.arabicExamples?.length) {
        const total = section.arabicExamples.length;
        section.arabicExamples.forEach((ex, i) => {
          steps.push({ type: "example", example: ex, sectionTitle: section.title, tip: i === 0 ? section.tip : undefined, exIdx: i + 1, exTotal: total });
        });
      }
    }
  }

  // Families only for lesson 1
  if (lesson.id === 1) {
    FAMILIES.forEach((fam, i) => {
      steps.push({ type: "family", family: fam, familyIdx: i, letters: allLetters });
    });
  }

  steps.push({ type: "done" });
  return steps;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const slide = (dir: 1 | -1) => ({
  initial:    { opacity: 0, x: dir * 50 },
  animate:    { opacity: 1, x: 0 },
  exit:       { opacity: 0, x: dir * -50 },
  transition: { type: "spring" as const, stiffness: 300, damping: 28 },
});

// Détecte les séquences de lettres arabes séparées par des espaces (ex: "ا د ذ ر ز و")
const ARABIC_LETTER_SEQ = /(?:^|(?<=[:،.]\s*))([؀-ۿ](?: [؀-ۿ])+)(?=\s*[.،\n]|$)/g;

function LetterChips({ seq }: { seq: string }) {
  const letters = seq.trim().split(" ").filter(Boolean);
  return (
    <div className="flex flex-wrap justify-center gap-3 my-4">
      {letters.map((l, i) => (
        <motion.button
          key={i}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: i * 0.08, type: "spring", stiffness: 260, damping: 18 }}
          onClick={() => speak(l)}
          className="flex flex-col items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 border-2 border-emerald-200 hover:border-emerald-400 hover:bg-emerald-100 transition-all group cursor-pointer"
        >
          <span className="font-arabic text-3xl text-emerald-700 leading-none" dir="rtl">{l}</span>
          <Volume2 className="h-2.5 w-2.5 text-emerald-400 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.button>
      ))}
    </div>
  );
}

function formatContent(text: string) {
  // Cherche les séquences de lettres arabes seules (ا د ذ ر ز و)
  const arabicSeqRegex = /([؀-ۿ](?: [؀-ۿ])+)/g;
  return text.split("\n\n").map((para, pi) => {
    if (arabicSeqRegex.test(para)) {
      arabicSeqRegex.lastIndex = 0;
      const parts: React.ReactNode[] = [];
      let last = 0;
      let match: RegExpExecArray | null;
      while ((match = arabicSeqRegex.exec(para)) !== null) {
        if (match.index > last) parts.push(<span key={`t${last}`} className="text-gray-600 text-sm leading-relaxed">{para.slice(last, match.index)}</span>);
        parts.push(<LetterChips key={`lc${match.index}`} seq={match[1]} />);
        last = match.index + match[0].length;
      }
      if (last < para.length) parts.push(<span key={`t${last}`} className="text-gray-600 text-sm leading-relaxed">{para.slice(last)}</span>);
      return <p key={pi} className="text-sm leading-relaxed mb-3 last:mb-0">{parts}</p>;
    }
    return (
      <p key={pi} className="text-gray-600 text-sm leading-relaxed mb-3 last:mb-0">
        {para.split(/\*\*(.+?)\*\*/).map((chunk, ci) =>
          ci % 2 === 1 ? <strong key={ci} className="text-gray-900 font-semibold">{chunk}</strong> : chunk
        )}
      </p>
    );
  });
}

function letterFontSize(text: string) {
  if (text.length <= 2)  return "text-[110px]";
  if (text.length <= 4)  return "text-[80px]";
  if (text.length <= 6)  return "text-[60px]";
  return "text-[42px]";
}

// ─── Step renderers ───────────────────────────────────────────────────────────

function StepIntro({ lesson, onNext }: { lesson: NonNullable<ReturnType<typeof niveau1Lessons.find>>; onNext: () => void }) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10 text-center">
      <span className="text-6xl mb-4 block">{lesson.icon}</span>
      <p className="text-xs font-bold uppercase tracking-widest text-emerald-600 mb-2">Niveau 1 · Leçon {lesson.id}</p>
      <h1 className="text-3xl font-black text-gray-900 mb-1">{lesson.title}</h1>
      <p className="text-gray-400 mb-6">{lesson.subtitle}</p>
      {lesson.theory[0]?.tip && (
        <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 text-left mb-8 text-sm text-amber-800">
          <Lightbulb className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
          {lesson.theory[0].tip}
        </div>
      )}
      <button onClick={onNext} className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-lg rounded-2xl transition-all hover:shadow-lg flex items-center justify-center gap-2">
        Commencer <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  );
}

function StepText({ step, onNext, onPrev }: { step: Extract<Step, { type: "text" }>; onNext: () => void; onPrev: () => void }) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-7 pt-7 pb-5 border-b border-gray-50">
        <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide mb-1">Théorie</p>
        <h2 className="text-xl font-black text-gray-900">{step.sectionTitle}</h2>
      </div>
      <div className="px-7 py-5">
        {formatContent(step.content)}
        {step.tip && (
          <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mt-4 text-sm text-amber-800">
            <Lightbulb className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
            {step.tip}
          </div>
        )}
      </div>
      <NavBar onPrev={onPrev} onNext={onNext} nextLabel="Suivant" />
    </div>
  );
}

function StepLetter({ step, onNext, onPrev, allLetters, isLast, hasInteracted }: { step: Extract<Step, { type: "letter" }>; onNext: () => void; onPrev: () => void; allLetters: LetterInfo[]; isLast: boolean; hasInteracted: boolean }) {
  const [speaking, setSpeaking] = useState(false);
  const [tapped, setTapped] = useState(false);
  const idx = allLetters.findIndex(l => l.letter === step.letter.letter);

  // Auto-speak seulement si l'utilisateur a déjà cliqué au moins une fois
  useEffect(() => {
    setTapped(false);
    if (!hasInteracted) return;
    setSpeaking(true);
    speak(step.letter.letter);
    const t = setTimeout(() => setSpeaking(false), 2000);
    return () => clearTimeout(t);
  }, [step.letter.letter, hasInteracted]);

  const handleSpeak = () => {
    setTapped(true);
    setSpeaking(true);
    speak(step.letter.letter);
    setTimeout(() => setSpeaking(false), 2000);
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-b from-emerald-50 to-white px-8 pt-10 pb-6 text-center border-b border-gray-100">
        {/* Lettre avec ring pulsant et tap hint */}
        <div className="relative inline-flex items-center justify-center mb-2">
          {/* Ring pulsant */}
          {!tapped && (
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-emerald-400"
              animate={{ scale: [1, 1.4, 1.4], opacity: [0.6, 0, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
            />
          )}
          <motion.span
            key={step.letter.letter}
            initial={{ scale: 0.2, opacity: 0, rotate: -12 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
            whileTap={{ scale: 0.88 }}
            className="block font-arabic text-[120px] leading-none text-emerald-600 cursor-pointer select-none relative z-10"
            dir="rtl"
            onClick={handleSpeak}
          >
            {step.letter.letter}
          </motion.span>
        </div>

        {/* Waveform audio indicator */}
        <div className="flex items-center justify-center gap-2 mt-1">
          {speaking ? (
            <div className="flex items-end gap-0.5 h-6">
              {[0.5,1,0.7,1.3,0.6,1.1,0.4].map((h, i) => (
                <motion.div key={i}
                  className="w-1 bg-emerald-500 rounded-full"
                  animate={{ scaleY: [h, 1.4, h] }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.07 }}
                  style={{ height: `${h * 16}px`, transformOrigin: "bottom" }}
                />
              ))}
            </div>
          ) : (
            <button onClick={handleSpeak} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-white border border-emerald-200 text-emerald-600 hover:bg-emerald-50 transition-all">
              <Volume2 className="h-3.5 w-3.5" /> Réécouter
            </button>
          )}
        </div>
      </div>

      <div className="px-6 py-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Nom</p>
            <p className="text-2xl font-black text-gray-900">{step.letter.name}</p>
            <p className="text-sm font-arabic text-emerald-500 mt-0.5" dir="rtl">{ARABIC_NAMES[step.letter.letter] ?? ""}</p>
          </div>
          <div className="text-right bg-gray-50 rounded-2xl px-4 py-3">
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">Son</p>
            <p className="text-sm font-semibold text-gray-700 max-w-[160px]">{step.letter.sound}</p>
          </div>
        </div>
        {/* Dots */}
        <div className="flex justify-center gap-1 py-1 flex-wrap max-h-8 overflow-hidden">
          {allLetters.map((_, i) => (
            <div key={i} className={`rounded-full transition-all duration-300 ${i === idx ? "w-5 h-2 bg-emerald-500" : i < idx ? "w-2 h-2 bg-emerald-200" : "w-2 h-2 bg-gray-200"}`} />
          ))}
        </div>
      </div>
      <NavBar onPrev={onPrev} onNext={onNext} nextLabel={isLast ? "Les familles →" : "Suivant"} />
    </div>
  );
}

function StepForms({ step, onNext, onPrev }: { step: Extract<Step, { type: "forms" }>; onNext: () => void; onPrev: () => void }) {
  const [speaking, setSpeaking] = useState(false);
  const handleSpeak = () => {
    setSpeaking(true);
    speak(step.row.letter);
    setTimeout(() => setSpeaking(false), 1200);
  };
  const forms = [
    { label: "Isolée", ar: step.row.isolated },
    { label: "Début",  ar: step.row.initial },
    { label: "Milieu", ar: step.row.medial },
    { label: "Fin",    ar: step.row.final },
  ];
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="bg-gradient-to-b from-teal-50 to-white px-8 pt-8 pb-5 text-center border-b border-gray-100">
        <motion.span
          key={step.row.letter}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
          className="block font-arabic text-8xl leading-none text-teal-600 cursor-pointer mb-2"
          dir="rtl"
          onClick={handleSpeak}
        >
          {step.row.isolated}
        </motion.span>
        <p className="text-xl font-black text-gray-900 mb-1">{step.row.name}</p>
        <button onClick={handleSpeak} className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${speaking ? "bg-teal-500 text-white" : "bg-white border border-teal-200 text-teal-600 hover:bg-teal-50"}`}>
          <Volume2 className="h-3.5 w-3.5" /> {speaking ? "En cours…" : "Écouter"}
        </button>
      </div>
      <div className="px-6 py-5">
        <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-4 text-center">Les 4 formes</p>
        <div className="grid grid-cols-4 gap-3">
          {forms.map(f => (
            <div key={f.label} className="flex flex-col items-center bg-gray-50 rounded-2xl py-4 px-2 border border-gray-100">
              <span className="font-arabic text-3xl text-teal-600 mb-2 leading-none" dir="rtl">{f.ar}</span>
              <span className="text-xs text-gray-400 font-medium">{f.label}</span>
            </div>
          ))}
        </div>
        {step.tip && (
          <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2 mt-4 text-xs text-amber-800">
            <Lightbulb className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
            {step.tip}
          </div>
        )}
      </div>
      <NavBar onPrev={onPrev} onNext={onNext} nextLabel="Suivant" />
    </div>
  );
}

function StepExample({ step, onNext, onPrev, isLast, hasInteracted }: { step: Extract<Step, { type: "example" }>; onNext: () => void; onPrev: () => void; isLast: boolean; hasInteracted: boolean }) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (!hasInteracted) return;
    setSpeaking(true);
    speak(step.example.arabic);
    const t = setTimeout(() => setSpeaking(false), 2500);
    return () => clearTimeout(t);
  }, [step.example.arabic, hasInteracted]);

  const handleSpeak = () => {
    setSpeaking(true);
    speak(step.example.arabic);
    setTimeout(() => setSpeaking(false), 2500);
  };
  const size = letterFontSize(step.example.arabic);
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 pt-5 pb-2 border-b border-gray-50">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-blue-600 uppercase tracking-wide">{step.sectionTitle}</p>
          <span className="text-xs text-gray-300">{step.exIdx} / {step.exTotal}</span>
        </div>
      </div>
      <div className="px-8 py-8 text-center">
        <motion.span
          key={step.example.arabic}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 240, damping: 18 }}
          className={`block font-arabic ${size} leading-tight text-blue-600 cursor-pointer mb-4`}
          dir="rtl"
          onClick={handleSpeak}
        >
          {step.example.arabic}
        </motion.span>
        <p className="text-lg font-bold text-gray-500 mb-1">{step.example.transliteration}</p>
        {step.example.meaning && (
          <p className="text-base text-gray-700 font-semibold">{step.example.meaning}</p>
        )}
        <div className="flex items-center justify-center gap-2 mt-5">
          {speaking ? (
            <div className="flex items-end gap-0.5 h-7">
              {[0.5,1,0.7,1.3,0.6,1.1,0.4,0.9,0.6].map((h, i) => (
                <motion.div key={i}
                  className="w-1 bg-blue-400 rounded-full"
                  animate={{ scaleY: [h, 1.5, h] }}
                  transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.06 }}
                  style={{ height: `${h * 18}px`, transformOrigin: "bottom" }}
                />
              ))}
            </div>
          ) : (
            <button onClick={handleSpeak} className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold bg-blue-50 border border-blue-200 text-blue-600 hover:bg-blue-100 transition-all">
              <Volume2 className="h-4 w-4" /> Réécouter
            </button>
          )}
        </div>
        {step.tip && step.exIdx === 1 && (
          <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mt-5 text-sm text-amber-800 text-left">
            <Lightbulb className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
            {step.tip}
          </div>
        )}
      </div>
      <NavBar onPrev={onPrev} onNext={onNext} nextLabel={isLast ? "Terminer →" : "Suivant"} />
    </div>
  );
}

function StepFamily({ step, onNext, onPrev, isLast }: { step: Extract<Step, { type: "family" }>; onNext: () => void; onPrev: () => void; isLast: boolean }) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-8 pt-7 pb-4 text-center border-b border-gray-50">
        <p className="text-xs font-bold text-teal-600 uppercase tracking-wide mb-1">Familles de lettres</p>
        <h2 className="text-xl font-black text-gray-900">{step.family.label}</h2>
        <p className="text-xs text-gray-400 mt-1">{step.familyIdx + 1} / {FAMILIES.length}</p>
      </div>
      <div className="px-8 py-7">
        <div className="flex justify-center gap-8 mb-6">
          {step.family.letters.map((l, i) => {
            const info = step.letters.find(lt => lt.letter === l);
            return (
              <motion.button key={l}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.1, type: "spring", stiffness: 260, damping: 18 }}
                onClick={() => speak(l)}
                className="flex flex-col items-center gap-2 group"
              >
                <span className="text-7xl font-arabic text-teal-600 group-hover:text-teal-500 transition-colors leading-none" dir="rtl">{l}</span>
                <span className="text-xs text-gray-400 group-hover:text-teal-500 transition-colors">{info?.name ?? l}</span>
              </motion.button>
            );
          })}
        </div>
        <div className="flex items-start gap-2 bg-teal-50 border border-teal-100 rounded-xl px-4 py-3 text-sm text-teal-800">
          <Lightbulb className="h-4 w-4 text-teal-500 shrink-0 mt-0.5" />
          {step.family.tip}
        </div>
      </div>
      <NavBar onPrev={onPrev} onNext={onNext} nextLabel={isLast ? "Terminer →" : "Suivant"} />
    </div>
  );
}

function StepDone({ lessonId, totalExamples, isCompleted }: { lessonId: number; totalExamples: number; isCompleted: boolean }) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-10 text-center">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }} className="text-7xl mb-4">🎉</motion.div>
      <h2 className="text-3xl font-black text-gray-900 mb-2">Leçon terminée !</h2>
      <p className="text-gray-400 mb-6">{totalExamples > 0 ? `${totalExamples} éléments vus` : "Contenu parcouru"} · Leçon {lessonId}</p>
      {isCompleted && (
        <div className="flex items-center justify-center gap-2 text-emerald-600 font-semibold text-sm mb-5">
          <CheckCircle className="h-4 w-4" /> Exercices déjà complétés
        </div>
      )}
      <div className="space-y-3">
        <Link to={`/exercices?lesson=${lessonId}`}>
          <button className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-base rounded-2xl transition-all hover:shadow-lg flex items-center justify-center gap-2">
            <BookOpen className="h-5 w-5" /> {isCompleted ? "Refaire les exercices" : "Faire les exercices →"}
          </button>
        </Link>
        <Link to="/niveau-1">
          <button className="w-full py-3 border border-gray-200 hover:border-gray-300 text-gray-500 font-semibold text-sm rounded-2xl transition-all hover:bg-gray-50">
            Retour au Niveau 1
          </button>
        </Link>
      </div>
    </div>
  );
}

function NavBar({ onPrev, onNext, nextLabel = "Suivant" }: { onPrev: () => void; onNext: () => void; nextLabel?: string }) {
  return (
    <div className="flex border-t border-gray-100">
      <button onClick={onPrev} className="flex-1 py-4 flex items-center justify-center gap-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors font-semibold text-sm">
        <ChevronLeft className="h-4 w-4" /> Précédent
      </button>
      <div className="w-px bg-gray-100" />
      <button onClick={onNext} className="flex-1 py-4 flex items-center justify-center gap-1.5 text-emerald-600 hover:text-emerald-500 hover:bg-emerald-50 transition-colors font-bold text-sm">
        {nextLabel} <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}

// ─── Page principale ──────────────────────────────────────────────────────────

export default function LeconInteractive() {
  const { id } = useParams<{ id: string }>();
  const { completedLessons } = useLessonProgress();
  const lessonId = parseInt(id ?? "1");
  const lesson = niveau1Lessons.find(l => l.id === lessonId);
  const steps = useMemo(() => buildSteps(lesson), [lesson]);
  const isCompleted = completedLessons.includes(lessonId);

  const [stepIdx, setStepIdx] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [hasInteracted, setHasInteracted] = useState(false);

  const goNext = useCallback(() => {
    if (stepIdx < steps.length - 1) { setDir(1); setStepIdx(i => i + 1); setHasInteracted(true); }
  }, [stepIdx, steps.length]);

  const goPrev = useCallback(() => {
    if (stepIdx > 0) { setDir(-1); setStepIdx(i => i - 1); setHasInteracted(true); }
  }, [stepIdx]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft")  goPrev();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [goNext, goPrev]);

  if (!lesson) return <div className="min-h-screen flex items-center justify-center"><p className="text-gray-400">Leçon introuvable.</p></div>;

  const pct = Math.round((stepIdx / (steps.length - 1)) * 100);
  const step = steps[stepIdx];
  const allLetters = lesson.theory.flatMap(t => t.letterGrid ?? []);
  const totalExamples = lesson.theory.reduce((n, t) => n + (t.letterGrid?.length ?? 0) + (t.formsTable?.length ?? 0) + (t.arabicExamples?.length ?? 0), 0);

  const stepLabel = () => {
    if (step.type === "intro")   return `Leçon ${lessonId} · Introduction`;
    if (step.type === "done")    return "Leçon terminée";
    if (step.type === "letter")  return `Lettre ${allLetters.findIndex(l => l.letter === step.letter.letter) + 1} / ${allLetters.length}`;
    if (step.type === "forms")   return `Formes · ${step.row.name}`;
    if (step.type === "example") return `${step.sectionTitle} · ${step.exIdx}/${step.exTotal}`;
    if (step.type === "family")  return `Famille ${step.familyIdx + 1} / ${FAMILIES.length}`;
    return step.sectionTitle;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* Progress bar */}
      <div className="fixed top-16 left-0 right-0 z-30 h-1 bg-gray-100">
        <motion.div className="h-full bg-emerald-500" animate={{ width: `${pct}%` }} transition={{ duration: 0.3 }} />
      </div>

      <main className="flex-1 flex flex-col items-center justify-center px-4 pt-24 pb-16">
        <div className="w-full max-w-lg">

          {/* Nav pills */}
          <div className="flex items-center justify-between mb-6 text-sm text-gray-400">
            <Link to="/niveau-1" className="flex items-center gap-1 hover:text-gray-600 transition-colors text-xs">
              <Home className="h-3.5 w-3.5" /> Niveau 1
            </Link>
            <span className="font-semibold text-gray-500 text-xs text-center px-2">{stepLabel()}</span>
            <span className="font-bold text-emerald-600 text-xs">{pct}%</span>
          </div>

          {/* Step */}
          <AnimatePresence mode="wait">
            <motion.div key={stepIdx} {...slide(dir)}>
              {step.type === "intro"   && <StepIntro lesson={lesson} onNext={goNext} />}
              {step.type === "text"    && <StepText step={step} onNext={goNext} onPrev={goPrev} />}
              {step.type === "letter"  && (
                <StepLetter
                  step={step} onNext={goNext} onPrev={goPrev}
                  allLetters={allLetters}
                  hasInteracted={hasInteracted}
                  isLast={stepIdx === steps.findIndex(s => s.type === "letter" && allLetters.findIndex(l => l.letter === (s as any).letter.letter) === allLetters.length - 1)}
                />
              )}
              {step.type === "forms"   && <StepForms step={step} onNext={goNext} onPrev={goPrev} />}
              {step.type === "example" && <StepExample step={step} onNext={goNext} onPrev={goPrev} hasInteracted={hasInteracted} isLast={step.exIdx === step.exTotal && stepIdx === steps.length - 2} />}
              {step.type === "family"  && <StepFamily step={step} onNext={goNext} onPrev={goPrev} isLast={step.familyIdx === FAMILIES.length - 1} />}
              {step.type === "done"    && <StepDone lessonId={lessonId} totalExamples={totalExamples} isCompleted={isCompleted} />}
            </motion.div>
          </AnimatePresence>

          {step.type !== "intro" && step.type !== "done" && (
            <p className="text-center text-xs text-gray-300 mt-4">← → pour naviguer · Clic sur la lettre pour l'entendre</p>
          )}
        </div>
      </main>
    </div>
  );
}
