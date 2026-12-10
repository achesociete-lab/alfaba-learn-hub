import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Volume2, Star, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useArabicSpeech } from "@/hooks/use-arabic-speech";

// ─── Couleurs par lettre (mêmes que AlphabetTicker) ───────────────────────────
const COLORS = [
  { text: "text-emerald-300",  bg: "bg-emerald-500/15",  border: "border-emerald-500/30",  glow: "shadow-emerald-500/30" },
  { text: "text-sky-300",      bg: "bg-sky-500/15",      border: "border-sky-500/30",      glow: "shadow-sky-500/30" },
  { text: "text-violet-300",   bg: "bg-violet-500/15",   border: "border-violet-500/30",   glow: "shadow-violet-500/30" },
  { text: "text-rose-300",     bg: "bg-rose-500/15",     border: "border-rose-500/30",     glow: "shadow-rose-500/30" },
  { text: "text-amber-300",    bg: "bg-amber-500/15",    border: "border-amber-500/30",    glow: "shadow-amber-500/30" },
  { text: "text-teal-300",     bg: "bg-teal-500/15",     border: "border-teal-500/30",     glow: "shadow-teal-500/30" },
  { text: "text-orange-300",   bg: "bg-orange-500/15",   border: "border-orange-500/30",   glow: "shadow-orange-500/30" },
  { text: "text-cyan-300",     bg: "bg-cyan-500/15",     border: "border-cyan-500/30",     glow: "shadow-cyan-500/30" },
  { text: "text-indigo-300",   bg: "bg-indigo-500/15",   border: "border-indigo-500/30",   glow: "shadow-indigo-500/30" },
  { text: "text-pink-300",     bg: "bg-pink-500/15",     border: "border-pink-500/30",     glow: "shadow-pink-500/30" },
  { text: "text-lime-300",     bg: "bg-lime-500/15",     border: "border-lime-500/30",     glow: "shadow-lime-500/30" },
  { text: "text-sky-300",      bg: "bg-sky-500/15",      border: "border-sky-500/30",      glow: "shadow-sky-500/30" },
  { text: "text-purple-300",   bg: "bg-purple-500/15",   border: "border-purple-500/30",   glow: "shadow-purple-500/30" },
  { text: "text-amber-300",    bg: "bg-amber-500/15",    border: "border-amber-500/30",    glow: "shadow-amber-500/30" },
  { text: "text-red-300",      bg: "bg-red-500/15",      border: "border-red-500/30",      glow: "shadow-red-500/30" },
  { text: "text-teal-300",     bg: "bg-teal-500/15",     border: "border-teal-500/30",     glow: "shadow-teal-500/30" },
  { text: "text-violet-300",   bg: "bg-violet-500/15",   border: "border-violet-500/30",   glow: "shadow-violet-500/30" },
  { text: "text-emerald-300",  bg: "bg-emerald-500/15",  border: "border-emerald-500/30",  glow: "shadow-emerald-500/30" },
  { text: "text-orange-300",   bg: "bg-orange-500/15",   border: "border-orange-500/30",   glow: "shadow-orange-500/30" },
  { text: "text-blue-300",     bg: "bg-blue-500/15",     border: "border-blue-500/30",     glow: "shadow-blue-500/30" },
  { text: "text-indigo-300",   bg: "bg-indigo-500/15",   border: "border-indigo-500/30",   glow: "shadow-indigo-500/30" },
  { text: "text-cyan-300",     bg: "bg-cyan-500/15",     border: "border-cyan-500/30",     glow: "shadow-cyan-500/30" },
  { text: "text-fuchsia-300",  bg: "bg-fuchsia-500/15",  border: "border-fuchsia-500/30",  glow: "shadow-fuchsia-500/30" },
  { text: "text-amber-300",    bg: "bg-amber-500/15",    border: "border-amber-500/30",    glow: "shadow-amber-500/30" },
  { text: "text-lime-300",     bg: "bg-lime-500/15",     border: "border-lime-500/30",     glow: "shadow-lime-500/30" },
  { text: "text-rose-300",     bg: "bg-rose-500/15",     border: "border-rose-500/30",     glow: "shadow-rose-500/30" },
  { text: "text-sky-300",      bg: "bg-sky-500/15",      border: "border-sky-500/30",      glow: "shadow-sky-500/30" },
  { text: "text-violet-300",   bg: "bg-violet-500/15",   border: "border-violet-500/30",   glow: "shadow-violet-500/30" },
];

const letters = [
  { letter: "ا", name: "Alif",  sound: "â long — comme dans « pâte »" },
  { letter: "ب", name: "Bâ'",   sound: "b — comme dans « bateau »" },
  { letter: "ت", name: "Tâ'",   sound: "t — comme dans « table »" },
  { letter: "ث", name: "Thâ'",  sound: "th soufflé entre les dents" },
  { letter: "ج", name: "Jîm",   sound: "j — comme dans « jardin »" },
  { letter: "ح", name: "Hâ'",   sound: "h guttural profond (souffle chaud)" },
  { letter: "خ", name: "Khâ'",  sound: "kh — raclement doux de gorge" },
  { letter: "د", name: "Dâl",   sound: "d — comme dans « dent »" },
  { letter: "ذ", name: "Dhâl",  sound: "dh vibré entre les dents" },
  { letter: "ر", name: "Râ'",   sound: "r roulé sur la langue" },
  { letter: "ز", name: "Zây",   sound: "z — comme dans « zèbre »" },
  { letter: "س", name: "Sîn",   sound: "s — comme dans « soleil »" },
  { letter: "ش", name: "Shîn",  sound: "ch — comme dans « chat »" },
  { letter: "ص", name: "Sâd",   sound: "s emphatique (lourd, gorge)" },
  { letter: "ض", name: "Dâd",   sound: "d emphatique (lourd, gorge)" },
  { letter: "ط", name: "Tâ'",   sound: "t emphatique (lourd, gorge)" },
  { letter: "ظ", name: "Dhâ'",  sound: "dh emphatique (lourd)" },
  { letter: "ع", name: "'Ayn",  sound: "contraction profonde de la gorge" },
  { letter: "غ", name: "Ghayn", sound: "r grasseyé du fond de la gorge" },
  { letter: "ف", name: "Fâ'",   sound: "f — comme dans « famille »" },
  { letter: "ق", name: "Qâf",   sound: "q très profond (fond de gorge)" },
  { letter: "ك", name: "Kâf",   sound: "k — comme dans « kilo »" },
  { letter: "ل", name: "Lâm",   sound: "l — comme dans « lune »" },
  { letter: "م", name: "Mîm",   sound: "m — comme dans « maman »" },
  { letter: "ن", name: "Nûn",   sound: "n — comme dans « nuit »" },
  { letter: "ه", name: "Hâ'",   sound: "h léger expiré (comme un soupir)" },
  { letter: "و", name: "Wâw",   sound: "w ou ou long — comme dans « oui »" },
  { letter: "ي", name: "Yâ'",   sound: "y ou î long — comme dans « yeux »" },
];

const families = [
  { color: "from-sky-500/15 to-sky-600/10 border-sky-500/25",         letters: ["ب","ت","ث"], desc: "Même corps · différenciées par les points (1 sous, 2 sur, 3 sur)" },
  { color: "from-emerald-500/15 to-emerald-600/10 border-emerald-500/25", letters: ["ج","ح","خ"], desc: "Même forme arrondie · 1 point / rien / 1 dessus" },
  { color: "from-amber-500/15 to-amber-600/10 border-amber-500/25",   letters: ["د","ذ"],     desc: "Même tracé · sans ou avec 1 point dessus" },
  { color: "from-rose-500/15 to-rose-600/10 border-rose-500/25",      letters: ["ر","ز"],     desc: "Même courbe · sans ou avec 1 point dessus" },
  { color: "from-violet-500/15 to-violet-600/10 border-violet-500/25",letters: ["س","ش"],     desc: "Même forme · 3 dents / 3 dents + 3 points" },
  { color: "from-cyan-500/15 to-cyan-600/10 border-cyan-500/25",      letters: ["ص","ض"],     desc: "Même forme · sans ou avec 1 point" },
  { color: "from-orange-500/15 to-orange-600/10 border-orange-500/25",letters: ["ط","ظ"],     desc: "Même forme · sans ou avec 1 point dessus" },
  { color: "from-indigo-500/15 to-indigo-600/10 border-indigo-500/25",letters: ["ع","غ"],     desc: "Même forme · sans ou avec 1 point dessus" },
  { color: "from-teal-500/15 to-teal-600/10 border-teal-500/25",      letters: ["ف","ق"],     desc: "Forme similaire · 1 point dessus / 2 points dessus" },
];

const nonLinking = [
  { letter: "ا", name: "Alif" },
  { letter: "د", name: "Dâl" },
  { letter: "ذ", name: "Dhâl" },
  { letter: "ر", name: "Râ'" },
  { letter: "ز", name: "Zây" },
  { letter: "و", name: "Wâw" },
];

const TOTAL_SCREENS = 4;
const MIN_CLICKS = 7;

// ─── Écran 1 : Introduction immersive ─────────────────────────────────────────
function IntroScreen({ onNext }: { onNext: () => void }) {
  const floaters = ["ب","الله","ق","ر","م","ن","ح","ي"];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -60 }}
      className="relative min-h-[65vh] flex flex-col items-center justify-center text-center rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 border border-emerald-500/20 p-8 shadow-2xl"
    >
      {/* Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-40 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-amber-500/8 blur-2xl rounded-full pointer-events-none" />

      {/* Floating letters */}
      {floaters.map((l, i) => (
        <motion.div key={i}
          animate={{ y: [0, -(6+i*2), 0], opacity: [0.03, 0.07, 0.03] }}
          transition={{ duration: 6+i*1.3, repeat: Infinity, ease: "easeInOut", delay: i*0.6 }}
          style={{ position:"absolute", fontSize:`${70+i*18}px`, top:`${[8,50,22,68,15,55,38,78][i]}%`, left:`${[6,78,48,12,70,32,88,20][i]}%`, lineHeight:1 }}
          className="font-arabic text-white pointer-events-none select-none"
        >{l}</motion.div>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-5">
        {/* Badge */}
        <motion.span initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}
          className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-500/25 px-4 py-1.5 rounded-full text-xs font-bold text-emerald-400 uppercase tracking-widest">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Leçon 1 · Niveau 1
        </motion.span>

        {/* Icon */}
        <motion.div initial={{ scale:0, rotate:-180 }} animate={{ scale:1, rotate:0 }}
          transition={{ delay:0.4, type:"spring", stiffness:180, damping:14 }}
          className="w-20 h-20 rounded-3xl gradient-emerald flex items-center justify-center text-5xl shadow-2xl shadow-emerald-500/30">
          📖
        </motion.div>

        {/* Title */}
        <motion.h2 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.55 }}
          className="text-3xl sm:text-4xl font-black text-white leading-tight">
          L'alphabet arabe
        </motion.h2>

        {/* Subtitle */}
        <motion.p initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.7 }}
          className="text-slate-400 max-w-sm leading-relaxed">
          <strong className="text-white">28 lettres.</strong> L'arabe s'écrit <strong className="text-white">de droite à gauche.</strong><br />
          Toutes les lettres sont des consonnes.
        </motion.p>

        {/* Arabic example */}
        <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.9 }}
          className="font-arabic text-3xl text-amber-300/80 leading-relaxed" dir="rtl">
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </motion.p>
        <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.0 }}
          className="text-xs text-slate-500 italic -mt-2">
          Tu pourras lire ceci à la fin du Niveau 1
        </motion.p>

        {/* CTA */}
        <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
          transition={{ delay:1.1, type:"spring", stiffness:180 }}>
          <Button size="lg" onClick={onNext}
            className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-black border-0 h-14 px-10 rounded-2xl shadow-xl shadow-amber-500/30 gap-2 mt-2">
            Commencer <ArrowRight className="h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ─── Écran 2 : Les 28 lettres ──────────────────────────────────────────────────
function LettersScreen({ onNext }: { onNext: () => void }) {
  const { speak } = useArabicSpeech();
  const [clicked, setClicked] = useState<Set<number>>(new Set());
  const [lastClicked, setLastClicked] = useState<number | null>(null);

  const handleClick = useCallback((idx: number, letter: string) => {
    speak(letter);
    setClicked(prev => new Set(prev).add(idx));
    setLastClicked(idx);
  }, [speak]);

  const canProceed = clicked.size >= MIN_CLICKS;
  const remaining = MIN_CLICKS - clicked.size;

  return (
    <motion.div
      initial={{ opacity:0, x:80 }}
      animate={{ opacity:1, x:0 }}
      exit={{ opacity:0, x:-80 }}
      transition={{ type:"spring", stiffness:220, damping:24 }}
      className="space-y-6"
    >
      <div className="text-center space-y-1">
        <h2 className="text-xl sm:text-2xl font-black text-foreground">Les 28 lettres de l'alphabet</h2>
        <p className="text-sm text-muted-foreground">
          Clique sur chaque lettre pour entendre sa prononciation
        </p>
        {!canProceed && (
          <motion.p key={remaining} initial={{ opacity:0, y:-4 }} animate={{ opacity:1, y:0 }}
            className="text-xs font-semibold text-primary">
            {remaining} lettre{remaining > 1 ? "s" : ""} à écouter pour continuer
          </motion.p>
        )}
      </div>

      {/* Progress counter */}
      <div className="flex items-center gap-3 max-w-xs mx-auto">
        <Progress value={(clicked.size / 28) * 100} className="h-2 flex-1" />
        <span className="text-xs text-muted-foreground shrink-0 font-medium">{clicked.size}/28</span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 max-w-2xl mx-auto" dir="rtl">
        {letters.map((l, i) => {
          const isClicked = clicked.has(i);
          const isLast = lastClicked === i;
          const c = COLORS[i];
          return (
            <motion.button
              key={i}
              initial={{ opacity:0, scale:0.5 }}
              animate={{ opacity:1, scale:1 }}
              transition={{ delay: i * 0.03, type:"spring", stiffness:260, damping:20 }}
              whileHover={{ scale:1.12, y:-3 }}
              whileTap={{ scale:0.9 }}
              onClick={() => handleClick(i, l.letter)}
              title={l.sound}
              className={`relative flex flex-col items-center justify-center p-2.5 rounded-2xl border transition-all group overflow-hidden ${
                isClicked
                  ? `${c.bg} ${c.border} shadow-lg ${c.glow}`
                  : "border-border bg-card hover:border-primary/30"
              }`}
            >
              {/* Shimmer on click */}
              {isLast && (
                <motion.div
                  initial={{ opacity:0.6, scale:0.5 }}
                  animate={{ opacity:0, scale:2.5 }}
                  transition={{ duration:0.5 }}
                  className="absolute inset-0 bg-white/15 rounded-2xl pointer-events-none"
                />
              )}
              <span className={`font-arabic text-2xl sm:text-3xl leading-none transition-colors ${
                isClicked ? c.text : "text-foreground group-hover:text-primary"
              }`}>{l.letter}</span>
              <span className="text-[9px] text-muted-foreground mt-1 leading-none">{l.name}</span>
              {isClicked && (
                <motion.div initial={{ scale:0 }} animate={{ scale:1 }}
                  transition={{ type:"spring", stiffness:400 }}
                  className="absolute top-0.5 right-0.5">
                  <Star className={`h-2.5 w-2.5 fill-current ${c.text}`} />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* CTA */}
      <div className="flex justify-center pt-2">
        <motion.div animate={canProceed ? { scale:[1,1.04,1] } : {}} transition={{ duration:0.6, repeat:canProceed?2:0 }}>
          <Button size="lg" onClick={onNext} disabled={!canProceed}
            className="gap-2 gradient-emerald border-0 text-primary-foreground h-13 px-8 rounded-2xl shadow-lg shadow-primary/20 disabled:opacity-50">
            {canProceed ? "J'ai compris, continuer" : `Écoute encore ${remaining} lettre${remaining>1?"s":""}`}
            <ArrowRight className="h-5 w-5" />
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ─── Écran 3 : Familles de lettres ────────────────────────────────────────────
function FamiliesScreen({ onNext }: { onNext: () => void }) {
  const { speak } = useArabicSpeech();
  const [revealed, setRevealed] = useState(0);

  return (
    <motion.div
      initial={{ opacity:0, x:80 }}
      animate={{ opacity:1, x:0 }}
      exit={{ opacity:0, x:-80 }}
      transition={{ type:"spring", stiffness:220, damping:24 }}
      className="space-y-5"
    >
      <div className="text-center space-y-1">
        <h2 className="text-xl sm:text-2xl font-black text-foreground">Les familles de lettres</h2>
        <p className="text-sm text-muted-foreground">
          14 formes de base → 28 lettres. Clique sur chaque lettre pour l'entendre.
        </p>
      </div>

      <div className="space-y-2.5 max-w-2xl mx-auto">
        {families.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity:0, x:60 }}
            animate={{ opacity:1, x:0 }}
            transition={{ delay: i * 0.08, type:"spring", stiffness:200, damping:22 }}
            onViewportEnter={() => setRevealed(r => Math.max(r, i + 1))}
            className={`flex items-center justify-between p-4 rounded-2xl border bg-gradient-to-r ${f.color}`}
          >
            <p className="text-sm text-foreground leading-snug max-w-[55%]">{f.desc}</p>
            <div className="flex gap-3" dir="rtl">
              {f.letters.map((letter, li) => (
                <motion.button
                  key={li}
                  whileHover={{ scale:1.25, y:-4 }}
                  whileTap={{ scale:0.9 }}
                  onClick={() => speak(letter)}
                  className="font-arabic text-4xl text-foreground hover:text-primary transition-colors cursor-pointer leading-none"
                >
                  {letter}
                </motion.button>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity:0, y:10 }}
        animate={{ opacity:1, y:0 }}
        transition={{ delay:0.8 }}
        className="p-4 rounded-2xl bg-primary/5 border border-primary/20 max-w-2xl mx-auto text-center"
      >
        <p className="text-sm font-semibold text-primary">
          💡 Astuce : mémorise les <strong>formes de base</strong> d'abord, les points viendront naturellement.
        </p>
      </motion.div>

      <div className="flex justify-center pt-2">
        <Button size="lg" onClick={onNext}
          className="gap-2 gradient-emerald border-0 text-primary-foreground h-13 px-8 rounded-2xl">
          Suivant <ArrowRight className="h-5 w-5" />
        </Button>
      </div>
    </motion.div>
  );
}

// ─── Écran 4 : Lettres non-liantes ────────────────────────────────────────────
function NonLinkingScreen({ onComplete }: { onComplete: () => void }) {
  const { speak } = useArabicSpeech();
  const [lit, setLit] = useState(-1);

  return (
    <motion.div
      initial={{ opacity:0, x:80 }}
      animate={{ opacity:1, x:0 }}
      exit={{ opacity:0, x:-80 }}
      transition={{ type:"spring", stiffness:220, damping:24 }}
      className="flex flex-col items-center justify-center min-h-[55vh] space-y-8"
    >
      <div className="text-center space-y-2">
        <h2 className="text-xl sm:text-2xl font-black text-foreground">Les 6 lettres non-liantes</h2>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          Ces lettres ne se lient <strong className="text-foreground">jamais</strong> à la lettre suivante.
          Elles s'attachent uniquement à la lettre précédente.
        </p>
      </div>

      {/* 6 Letters — revealed one by one */}
      <div className="flex gap-3 sm:gap-5 justify-center flex-wrap" dir="rtl">
        {nonLinking.map(({ letter, name }, i) => (
          <motion.div
            key={letter}
            initial={{ opacity:0, scale:0.5, y:20 }}
            animate={{ opacity:1, scale:1, y:0 }}
            transition={{ delay: 0.2 + i * 0.25, type:"spring", stiffness:220, damping:16 }}
            onAnimationComplete={() => setLit(l => Math.max(l, i))}
          >
            <motion.button
              onClick={() => speak(letter)}
              whileHover={{ scale:1.12, y:-5 }}
              whileTap={{ scale:0.92 }}
              animate={lit >= i ? {
                boxShadow: ["0 0 0px hsl(var(--primary)/0)", "0 0 24px hsl(var(--primary)/0.5)", "0 0 8px hsl(var(--primary)/0.2)"],
              } : {}}
              transition={{ duration:0.6, delay: 0.1 + i * 0.25 }}
              className={`flex flex-col items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-3xl border-2 transition-all cursor-pointer ${
                lit >= i
                  ? "border-primary/50 bg-primary/10"
                  : "border-border/50 bg-muted/30 opacity-40"
              }`}
            >
              <span className={`font-arabic text-4xl sm:text-5xl leading-none ${lit >= i ? "text-primary" : "text-foreground"}`}>
                {letter}
              </span>
              <span className="text-[9px] text-muted-foreground mt-1">{name}</span>
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Explanation example */}
      <motion.div
        initial={{ opacity:0, y:12 }}
        animate={{ opacity:1, y:0 }}
        transition={{ delay:1.8 }}
        className="p-5 rounded-2xl bg-primary/5 border border-primary/20 max-w-sm mx-auto text-center space-y-3"
      >
        <p className="text-sm text-primary font-medium">Exemple : avec ب-ر-ك</p>
        <div className="flex items-center justify-center gap-6">
          <div>
            <p className="font-arabic text-2xl text-foreground" dir="rtl">بَرَكَةٌ</p>
            <p className="text-xs text-muted-foreground">baraka (bénédiction)</p>
          </div>
          <div className="text-left text-xs text-slate-500 space-y-0.5">
            <p>ب + ر → ب-ر (ر ne s'attache pas)</p>
            <p>ر + ك → ر-ك (ر ne s'attache pas)</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity:0, scale:0.9 }}
        animate={{ opacity:1, scale:1 }}
        transition={{ delay:2.2, type:"spring" }}
      >
        <Button size="lg" onClick={onComplete}
          className="gap-2 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-black border-0 h-14 px-10 rounded-2xl shadow-xl shadow-amber-500/30">
          <CheckCircle className="h-5 w-5" /> Passer aux exercices
        </Button>
      </motion.div>
    </motion.div>
  );
}

// ─── Composant principal ───────────────────────────────────────────────────────
export default function Lesson1Screens({ onComplete }: { onComplete: () => void }) {
  const [screen, setScreen] = useState(0);
  const progressPct = ((screen + 1) / TOTAL_SCREENS) * 100;

  return (
    <div className="space-y-5">
      {/* Barre de progression */}
      <div className="space-y-1">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-medium">Étape {screen + 1} sur {TOTAL_SCREENS}</span>
          <span>{Math.round(progressPct)}%</span>
        </div>
        <Progress value={progressPct} className="h-2.5 rounded-full" />
        <div className="flex justify-between">
          {["Introduction","L'alphabet","Familles","Liens"].map((label, i) => (
            <span key={i} className={`text-[10px] transition-colors ${i === screen ? "text-primary font-semibold" : "text-muted-foreground/50"}`}>
              {label}
            </span>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {screen === 0 && <IntroScreen    key="intro"      onNext={() => setScreen(1)} />}
        {screen === 1 && <LettersScreen  key="letters"    onNext={() => setScreen(2)} />}
        {screen === 2 && <FamiliesScreen key="families"   onNext={() => setScreen(3)} />}
        {screen === 3 && <NonLinkingScreen key="nonlink"  onComplete={() => { setScreen(0); onComplete(); }} />}
      </AnimatePresence>
    </div>
  );
}
