import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Moon, Dumbbell, TrendingUp, CheckCircle,
  ArrowRight, Star, Users, Zap, ChevronRight, Volume2, Play,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomePricingSection from "@/components/HomePricingSection";

// ─── Helpers ─────────────────────────────────────────────────────────────────

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

const ARABIC_NAMES: Record<string, { name: string; sound: string }> = {
  "ا": { name: "Alif",  sound: "Support de voyelle" },
  "ب": { name: "Bâ'",   sound: "b comme bateau" },
  "ت": { name: "Tâ'",   sound: "t comme table" },
  "ث": { name: "Thâ'",  sound: "entre les dents" },
  "ج": { name: "Jîm",   sound: "j comme jardin" },
  "ح": { name: "Hâ'",   sound: "h guttural" },
  "خ": { name: "Khâ'",  sound: "kh — raclement" },
  "د": { name: "Dâl",   sound: "d comme dent" },
};

const TTS_NAMES: Record<string, string> = {
  "ا": "أَلِفْ", "ب": "بَاءْ", "ت": "تَاءْ", "ث": "ثَاءْ",
  "ج": "جِيمْ", "ح": "حَاءْ", "خ": "خَاءْ", "د": "دَالْ",
};

const speakLetter = (letter: string) => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const name = TTS_NAMES[letter] ?? letter;
  const utt = new SpeechSynthesisUtterance(name);
  utt.lang = "ar-SA"; utt.rate = 0.65;
  window.speechSynthesis.speak(utt);
};

// ─── Hero ─────────────────────────────────────────────────────────────────────

const DEMO_LETTERS = ["ا","ب","ت","ث","ج","ح","خ","د"];

function HeroDemo() {
  const [active, setActive] = useState<string>("ب");
  const [speaking, setSpeaking] = useState(false);
  const info = ARABIC_NAMES[active];

  const handlePick = (l: string) => {
    setActive(l);
    setSpeaking(true);
    speakLetter(l);
    setTimeout(() => setSpeaking(false), 1800);
  };

  useEffect(() => {
    // Auto-speak the initial letter
    const t = setTimeout(() => { setSpeaking(true); speakLetter("ب"); setTimeout(() => setSpeaking(false), 1800); }, 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="bg-white rounded-3xl shadow-2xl shadow-gray-200/80 border border-gray-100 p-6 max-w-sm mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide">Niveau 1 · Leçon interactive</p>
          <p className="text-sm font-black text-gray-900">Clique sur une lettre</p>
        </div>
        <span className="text-xs bg-emerald-100 text-emerald-700 font-bold px-2.5 py-1 rounded-full">Gratuit</span>
      </div>

      {/* Big letter display */}
      <div className="relative bg-gradient-to-b from-emerald-50 to-white rounded-2xl mb-5 py-6 text-center border border-emerald-100 overflow-hidden">
        <span className="absolute inset-0 flex items-center justify-center font-arabic text-[100px] text-emerald-50 select-none" dir="rtl">{active}</span>

        <AnimatePresence mode="wait">
          <motion.span
            key={active}
            initial={{ scale: 0.3, opacity: 0, rotate: -10 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className="relative z-10 block font-arabic text-7xl text-emerald-600 cursor-pointer leading-none"
            dir="rtl"
            onClick={() => handlePick(active)}
          >
            {active}
          </motion.span>
        </AnimatePresence>

        {/* Waveform */}
        <div className="flex items-center justify-center gap-1 mt-3 h-6">
          {speaking ? (
            [0.5,1,0.7,1.3,0.6,1.1,0.4].map((h,i) => (
              <motion.div key={i} className="w-1 bg-emerald-500 rounded-full"
                animate={{ scaleY: [h, 1.4, h] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.07 }}
                style={{ height: `${h * 14}px`, transformOrigin: "bottom" }}
              />
            ))
          ) : (
            <button onClick={() => handlePick(active)} className="inline-flex items-center gap-1.5 text-xs text-emerald-600 font-semibold hover:text-emerald-500">
              <Volume2 className="h-3.5 w-3.5" /> Écouter
            </button>
          )}
        </div>
      </div>

      {/* Letter info */}
      <AnimatePresence mode="wait">
        <motion.div key={active}
          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
          className="flex items-center justify-between mb-4 bg-gray-50 rounded-xl px-4 py-3"
        >
          <div>
            <p className="text-xs text-gray-400">Nom</p>
            <p className="font-black text-gray-900 text-lg">{info?.name}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Son</p>
            <p className="text-sm font-semibold text-gray-700">{info?.sound}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Letter picker */}
      <div className="grid grid-cols-8 gap-1 mb-4">
        {DEMO_LETTERS.map(l => (
          <button key={l}
            onClick={() => handlePick(l)}
            className={`h-9 rounded-xl font-arabic text-xl transition-all ${
              l === active
                ? "bg-emerald-500 text-white shadow-sm"
                : "bg-gray-100 text-gray-600 hover:bg-emerald-100 hover:text-emerald-700"
            }`}
            dir="rtl"
          >
            {l}
          </button>
        ))}
      </div>

      {/* CTA */}
      <Link to="/auth">
        <button className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-sm transition-all flex items-center justify-center gap-2">
          Voir les 28 lettres <ArrowRight className="h-4 w-4" />
        </button>
      </Link>

      {/* Floating badges */}
      <div className="flex justify-between mt-3 text-xs text-gray-400">
        <span className="flex items-center gap-1"><Zap className="h-3 w-3 text-amber-400" /> +10 XP par leçon</span>
        <span className="flex items-center gap-1"><CheckCircle className="h-3 w-3 text-emerald-400" /> Sans inscription</span>
      </div>
    </div>
  );
}

const Hero = () => (
  <section className="relative bg-white overflow-hidden pt-24 pb-16 sm:pb-24">
    <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-emerald-50 rounded-full blur-3xl opacity-80 pointer-events-none" />
    <div className="absolute bottom-0 -left-16 w-72 h-72 bg-teal-50 rounded-full blur-3xl opacity-60 pointer-events-none" />

    <div className="relative container mx-auto px-4 max-w-6xl">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <motion.div {...fadeUp(0)}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Méthode progressive · Dès 7€/mois
          </motion.div>

          <motion.h1 {...fadeUp(0.1)} className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-3">
            Apprends l'arabe<br />
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">à ton rythme.</span>
          </motion.h1>
          <motion.p {...fadeUp(0.12)} className="text-2xl font-arabic text-gray-300 mb-5" dir="rtl">
            تَعَلَّمِ الْعَرَبِيَّةَ
          </motion.p>

          <motion.p {...fadeUp(0.2)} className="text-gray-500 text-lg mb-8 leading-relaxed">
            De l'alphabet au Coran — leçons interactives avec audio,
            exercices adaptatifs et suivi de progression. <strong className="text-gray-700">Sans prérequis.</strong>
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row gap-3 mb-10">
            <Link to="/auth">
              <button className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl transition-all hover:shadow-xl hover:shadow-emerald-100 flex items-center gap-2 justify-center">
                Commencer gratuitement
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
            <Link to="/hifz">
              <button className="w-full sm:w-auto px-8 py-4 border border-gray-200 hover:border-amber-300 text-gray-700 hover:text-amber-700 font-bold rounded-2xl transition-all flex items-center gap-2 justify-center bg-white hover:bg-amber-50">
                <Moon className="h-4 w-4 text-amber-500" />
                Mémoriser le Coran
              </button>
            </Link>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="flex items-center gap-4 text-sm text-gray-400">
            <div className="flex -space-x-2">
              {["bg-emerald-400","bg-teal-400","bg-blue-400","bg-amber-400","bg-rose-400"].map((c,i) => (
                <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-white flex items-center justify-center`}>
                  <span className="text-white text-xs font-bold">{["K","Y","F","A","S"][i]}</span>
                </div>
              ))}
            </div>
            <span><strong className="text-gray-700">500+ apprenants</strong> · 3 leçons offertes · Sans carte bancaire</span>
          </motion.div>
        </div>

        {/* Right — demo interactive */}
        <motion.div {...fadeUp(0.15)} className="hidden lg:block">
          <HeroDemo />
        </motion.div>
      </div>
    </div>
  </section>
);

// ─── Alphabet ticker animé ─────────────────────────────────────────────────────

const ALPHABET = "ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي".split(" ");

const AlphabetTicker = () => (
  <div className="bg-emerald-600 py-4 overflow-hidden">
    <motion.div
      className="flex gap-8 whitespace-nowrap"
      animate={{ x: ["0%", "-50%"] }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    >
      {[...ALPHABET, ...ALPHABET].map((l, i) => (
        <span key={i} className="font-arabic text-2xl text-white/70 hover:text-white transition-colors cursor-default" dir="rtl">{l}</span>
      ))}
    </motion.div>
  </div>
);

// ─── Stats ────────────────────────────────────────────────────────────────────

const StatsBar = () => (
  <section className="bg-gray-50 border-y border-gray-100 py-10">
    <div className="container mx-auto px-4 max-w-4xl">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
        {[
          { value: "28", label: "lettres arabes", ar: "حَرْف", color: "text-emerald-600" },
          { value: "12", label: "leçons N1",       ar: "دَرْس",  color: "text-blue-600" },
          { value: "17", label: "leçons N2",       ar: "دَرْس",  color: "text-teal-600" },
          { value: "500+", label: "apprenants",    ar: "طَالِب", color: "text-amber-600" },
        ].map((s, i) => (
          <motion.div key={s.label} {...fadeUp(i * 0.08)}>
            <div className={`text-3xl font-black ${s.color}`}>{s.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
            <div className="text-sm font-arabic text-gray-300 mt-0.5" dir="rtl">{s.ar}</div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Parcours ─────────────────────────────────────────────────────────────────

const SAMPLE_LETTERS = ["ا","ب","ت","ث","ج","ح"];

const parcours = [
  {
    gradient: "from-emerald-500 to-teal-600",
    bgLight: "bg-emerald-50",
    border: "border-emerald-100 hover:border-emerald-300",
    badge: "bg-emerald-100 text-emerald-700",
    cta: "bg-emerald-600 hover:bg-emerald-500",
    badge2: "Niveau 1",
    title: "L'alphabet",
    titleAr: "الحُرُوف",
    desc: "Apprends les 28 lettres arabes, leur prononciation et les premières lectures.",
    items: ["28 lettres avec audio natif", "4 formes par lettre", "Leçons interactives animées", "Exercices adaptatifs"],
    cta2: "Commencer N1",
    to: "/niveau-1",
    preview: <div className="flex gap-2 mt-4 flex-wrap">{SAMPLE_LETTERS.map(l => (
      <span key={l} className="w-10 h-10 bg-white rounded-xl border border-emerald-200 flex items-center justify-center font-arabic text-2xl text-emerald-700 shadow-sm" dir="rtl">{l}</span>
    ))}<span className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-xs font-bold text-emerald-600">+22</span></div>,
  },
  {
    gradient: "from-blue-500 to-indigo-600",
    bgLight: "bg-blue-50",
    border: "border-blue-100 hover:border-blue-300",
    badge: "bg-blue-100 text-blue-700",
    cta: "bg-blue-600 hover:bg-blue-500",
    badge2: "Niveau 2",
    title: "La grammaire",
    titleAr: "النَّحْو",
    desc: "Voyelles, règles de lecture, vocabulaire coranique et premières structures grammaticales.",
    items: ["17 leçons de grammaire", "Vocabulaire coranique", "Dictées interactives", "Lecture de textes"],
    cta2: "Commencer N2",
    to: "/niveau-2",
    preview: <div className="mt-4 bg-white rounded-xl border border-blue-100 px-4 py-3 text-right" dir="rtl">
      <p className="font-arabic text-2xl text-blue-700">كِتَابٌ</p>
      <p className="text-xs text-gray-400 text-left mt-1">kitābun · un livre</p>
    </div>,
  },
  {
    gradient: "from-amber-500 to-orange-500",
    bgLight: "bg-amber-50",
    border: "border-amber-100 hover:border-amber-300",
    badge: "bg-amber-100 text-amber-700",
    cta: "bg-amber-600 hover:bg-amber-500",
    badge2: "Hifd al-Qur'ān",
    title: "Mémorisation",
    titleAr: "الحِفْظ",
    desc: "Programme personnalisé avec un professeur. 2 séances par semaine, suivi en temps réel.",
    items: ["Professeur dédié", "2 séances / semaine", "60 hizb suivis", "Rappels quotidiens"],
    cta2: "Candidater",
    to: "/hifz",
    preview: <div className="mt-4 bg-white rounded-xl border border-amber-100 px-4 py-3 text-center">
      <p className="font-arabic text-lg text-amber-700" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
      <p className="text-xs text-gray-400 mt-1">Sourate Al-Fatiha · verset 1</p>
    </div>,
  },
];

const ParcoursSection = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-4 max-w-6xl">
      <motion.div {...fadeUp(0)} className="text-center mb-14">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">3 parcours</p>
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Choisis ton chemin</h2>
        <p className="text-gray-500 mt-2 max-w-lg mx-auto text-sm">Du débutant complet au mémorisateur du Coran — un parcours adapté à chaque objectif.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {parcours.map((p, i) => (
          <motion.div key={p.badge2} {...fadeUp(i * 0.1)}
            className={`${p.bgLight} border ${p.border} rounded-3xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl`}>
            {/* Gradient header */}
            <div className={`bg-gradient-to-br ${p.gradient} px-6 pt-6 pb-8`}>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${p.badge} inline-block mb-3`}>{p.badge2}</span>
              <h3 className="text-2xl font-black text-white">{p.title}</h3>
              <p className="font-arabic text-white/70 text-lg" dir="rtl">{p.titleAr}</p>
              {p.preview}
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1 -mt-2">
              <p className="text-sm text-gray-500 mb-4 leading-relaxed">{p.desc}</p>
              <ul className="space-y-2 mb-6 flex-1">
                {p.items.map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                    <CheckCircle className="h-4 w-4 shrink-0 text-emerald-500" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to={p.to}>
                <button className={`w-full py-3 ${p.cta} text-white font-black rounded-2xl transition-all text-sm flex items-center justify-center gap-2`}>
                  {p.cta2} <ArrowRight className="h-4 w-4" />
                </button>
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Méthode ─────────────────────────────────────────────────────────────────

const steps = [
  {
    num: "01", color: "from-emerald-500 to-teal-500", bg: "bg-emerald-50",
    icon: <Play className="h-6 w-6 text-emerald-600" />,
    title: "Découvre la leçon", titleAr: "اِكْتَشِفْ",
    desc: "Chaque lettre s'anime à l'écran avec sa prononciation audio. Tu comprends avant de mémoriser.",
  },
  {
    num: "02", color: "from-blue-500 to-indigo-500", bg: "bg-blue-50",
    icon: <Dumbbell className="h-6 w-6 text-blue-600" />,
    title: "Pratique et répète", titleAr: "مَارِسْ",
    desc: "QCM, dictées, reconnaissance de lettres. Les exercices s'adaptent automatiquement à tes erreurs.",
  },
  {
    num: "03", color: "from-amber-500 to-orange-500", bg: "bg-amber-50",
    icon: <TrendingUp className="h-6 w-6 text-amber-600" />,
    title: "Suis ta progression", titleAr: "تَقَدَّمْ",
    desc: "Chaque leçon validée s'affiche dans ton parcours. Visualise ta maîtrise de l'alphabet.",
  },
];

const MethodeSection = () => (
  <section className="py-20 bg-gray-50">
    <div className="container mx-auto px-4 max-w-5xl">
      <motion.div {...fadeUp(0)} className="text-center mb-14">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">La méthode</p>
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Simple comme 1, 2, 3.</h2>
        <p className="text-gray-500 mt-2 max-w-lg mx-auto text-sm">Une approche progressive testée par les meilleures plateformes mondiales d'arabe.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <motion.div key={s.num} {...fadeUp(i * 0.1)}
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow">
            {/* Top gradient bar */}
            <div className={`bg-gradient-to-r ${s.color} h-1.5`} />
            <div className="p-6">
              <div className="flex items-center justify-between mb-5">
                <div className={`w-12 h-12 ${s.bg} rounded-2xl flex items-center justify-center`}>
                  {s.icon}
                </div>
                <span className="text-5xl font-black text-gray-50 select-none">{s.num}</span>
              </div>
              <h3 className="font-black text-gray-900 text-lg mb-0.5">{s.title}</h3>
              <p className="font-arabic text-gray-300 text-sm mb-3" dir="rtl">{s.titleAr}</p>
              <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Témoignages ──────────────────────────────────────────────────────────────

const testimonials = [
  { text: "En 2 mois j'ai appris à lire le Coran seul. Les leçons interactives sont vraiment efficaces.", author: "Karima B.", role: "Étudiante, Niveau 2", avatar: "K", color: "bg-emerald-400" },
  { text: "Les exercices s'adaptent à mes erreurs. Je progresse vite sans m'en rendre compte.", author: "Youssef M.", role: "Apprenant, Niveau 1", avatar: "Y", color: "bg-blue-400" },
  { text: "Le programme Hifd avec professeur dédié change tout. Suivi personnalisé exceptionnel.", author: "Fatima L.", role: "Programme Hifd", avatar: "F", color: "bg-amber-400" },
];

const TestimonialsSection = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-4 max-w-5xl">
      <motion.div {...fadeUp(0)} className="text-center mb-14">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Témoignages</p>
        <h2 className="text-3xl font-black text-gray-900">Ils ont commencé comme toi.</h2>
      </motion.div>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div key={i} {...fadeUp(i * 0.1)}
            className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-emerald-200 hover:shadow-md transition-all">
            <div className="flex gap-0.5 mb-4">
              {[1,2,3,4,5].map(j => <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />)}
            </div>
            <p className="text-gray-700 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-white font-black text-sm`}>
                {t.avatar}
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">{t.author}</p>
                <p className="text-gray-400 text-xs">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── CTA final ────────────────────────────────────────────────────────────────

const CtaFinal = () => (
  <section className="py-24 bg-gradient-to-br from-emerald-600 to-teal-700 relative overflow-hidden">
    {/* Arabic calligraphy background */}
    <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
      <span className="font-arabic text-[20rem] text-white/5 leading-none" dir="rtl">ع</span>
    </div>
    <div className="relative container mx-auto px-4 max-w-3xl text-center">
      <motion.div {...fadeUp(0)}>
        <motion.p
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="text-2xl font-arabic text-emerald-100 mb-5" dir="rtl"
        >
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </motion.p>
        <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 leading-tight">
          Commence dès aujourd'hui.
        </h2>
        <p className="text-emerald-100 mb-10 text-lg">
          3 leçons gratuites · Sans carte bancaire · Accès immédiat
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/auth">
            <button className="px-10 py-4 bg-white hover:bg-gray-50 text-emerald-700 font-black text-base rounded-2xl transition-all hover:shadow-2xl inline-flex items-center gap-2">
              Commencer gratuitement <ArrowRight className="h-5 w-5" />
            </button>
          </Link>
          <Link to="/niveau-1">
            <button className="px-10 py-4 bg-white/10 hover:bg-white/20 text-white font-bold text-base rounded-2xl transition-all border border-white/20 inline-flex items-center gap-2">
              <BookOpen className="h-5 w-5" /> Voir les leçons
            </button>
          </Link>
        </div>
        <p className="text-emerald-200/60 text-xs mt-6">
          Rejoins 500+ francophones qui apprennent l'arabe avec ALFASL
        </p>
      </motion.div>
    </div>
  </section>
);

// ─── Page ─────────────────────────────────────────────────────────────────────

const Index = () => (
  <div className="min-h-screen bg-white">
    <Navbar />
    <Hero />
    <AlphabetTicker />
    <StatsBar />
    <ParcoursSection />
    <MethodeSection />
    <TestimonialsSection />
    <HomePricingSection />
    <CtaFinal />
    <Footer />
  </div>
);

export default Index;
