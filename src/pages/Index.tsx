import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BookOpen, Moon, Video, Dumbbell, TrendingUp, CheckCircle,
  ArrowRight, Star, Users, Zap, ChevronRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomePricingSection from "@/components/HomePricingSection";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

// ─── Hero ─────────────────────────────────────────────────────────────────────

const Hero = () => (
  <section className="relative bg-white overflow-hidden pt-24 pb-16 sm:pb-24">
    {/* Decorative blobs */}
    <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-60 pointer-events-none" />
    <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-blue-50 rounded-full blur-3xl opacity-80 pointer-events-none" />

    <div className="relative container mx-auto px-4 max-w-6xl">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left — text */}
        <div>
          <motion.div {...fadeUp(0)}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-100 px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Méthode progressive · Dès 7€/mois
          </motion.div>

          <motion.h1 {...fadeUp(0.1)} className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-4">
            Apprends l'arabe<br />
            <span className="text-emerald-600">à ton rythme.</span>
            <span className="block text-2xl sm:text-3xl font-arabic text-gray-400 mt-2" dir="rtl">تَعَلَّمِ الْعَرَبِيَّةَ</span>
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="text-gray-500 text-lg mb-8 leading-relaxed">
            De l'alphabet au Coran — vidéo par leçon, exercices adaptatifs,
            suivi de progression. Sans prérequis, 100% en français.
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="flex flex-col sm:flex-row gap-3 mb-10">
            <Link to="/auth">
              <button className="w-full sm:w-auto px-7 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all hover:shadow-lg hover:shadow-emerald-200 flex items-center gap-2 justify-center text-sm">
                Commencer gratuitement
                <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
            <Link to="/hifz">
              <button className="w-full sm:w-auto px-7 py-3.5 border border-gray-200 hover:border-amber-300 text-gray-700 hover:text-amber-700 font-semibold rounded-xl transition-all flex items-center gap-2 justify-center text-sm bg-white hover:bg-amber-50">
                <Moon className="h-4 w-4 text-amber-500" />
                Mémoriser le Coran
              </button>
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div {...fadeUp(0.4)} className="flex items-center gap-4 text-sm text-gray-400">
            <div className="flex -space-x-2">
              {["bg-emerald-400","bg-teal-400","bg-blue-400","bg-amber-400"].map((c,i) => (
                <div key={i} className={`w-7 h-7 rounded-full ${c} border-2 border-white`} />
              ))}
            </div>
            <span><strong className="text-gray-700">500+</strong> apprenants · 3 leçons offertes · Sans carte bancaire</span>
          </motion.div>
        </div>

        {/* Right — preview card */}
        <motion.div {...fadeUp(0.2)} className="hidden lg:block">
          <div className="relative">
            {/* Main card */}
            <div className="bg-white rounded-3xl shadow-2xl shadow-gray-200/80 border border-gray-100 p-6 max-w-sm mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-xl font-arabic text-emerald-700" dir="rtl">ب</div>
                <div>
                  <p className="font-bold text-gray-800 text-sm">Leçon 3 · La lettre Bā</p>
                  <p className="text-xs text-gray-400">Niveau 1 · Alphabet</p>
                </div>
                <span className="ml-auto text-xs bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full">En cours</span>
              </div>

              {/* Fake video thumbnail */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl aspect-video flex items-center justify-center mb-4 relative overflow-hidden">
                <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-colors">
                  <div className="w-0 h-0 border-t-[8px] border-b-[8px] border-l-[14px] border-transparent border-l-white ml-1" />
                </div>
                <span className="absolute bottom-3 right-3 text-4xl font-arabic text-white/30" dir="rtl">ب</span>
              </div>

              {/* Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-gray-500">
                  <span>Progression Niveau 1</span>
                  <span className="font-bold text-emerald-600">3 / 28</span>
                </div>
                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full w-[11%] bg-emerald-500 rounded-full" />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg border border-gray-100 px-4 py-2.5 flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-500" />
              <span className="text-xs font-bold text-gray-700">+15 XP</span>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg border border-gray-100 px-4 py-2.5 flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span className="text-xs font-bold text-gray-700">Leçon validée !</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

// ─── Stats bar ────────────────────────────────────────────────────────────────

const StatsBar = () => (
  <section className="bg-gray-50 border-y border-gray-100 py-8">
    <div className="container mx-auto px-4 max-w-4xl">
      <div className="grid grid-cols-3 gap-4 text-center">
        {[
          { value: "28", label: "lettres arabes", ar: "حَرْف" },
          { value: "2", label: "niveaux progressifs", ar: "مُسْتَوَى" },
          { value: "500+", label: "apprenants", ar: "طَالِب" },
        ].map(s => (
          <div key={s.label}>
            <div className="text-3xl font-black text-gray-900">{s.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
            <div className="text-sm font-arabic text-emerald-500 mt-0.5" dir="rtl">{s.ar}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Parcours ─────────────────────────────────────────────────────────────────

const parcours = [
  {
    ar: "أ",
    color: { bg: "bg-emerald-50", border: "border-emerald-100 hover:border-emerald-300", badge: "bg-emerald-100 text-emerald-700", icon: "text-emerald-600", cta: "text-emerald-600 hover:text-emerald-500", check: "text-emerald-500" },
    badge: "Niveau 1",
    title: "L'alphabet",
    titleAr: "الحُرُوف",
    desc: "Apprends les 28 lettres arabes, leur prononciation et les premières lectures syllabiques.",
    items: ["28 lettres avec audio natif", "4 formes par lettre", "Exercices de reconnaissance", "Progression visuelle"],
    cta: "Commencer N1",
    to: "/niveau-1",
  },
  {
    ar: "ق",
    color: { bg: "bg-blue-50", border: "border-blue-100 hover:border-blue-300", badge: "bg-blue-100 text-blue-700", icon: "text-blue-600", cta: "text-blue-600 hover:text-blue-500", check: "text-blue-500" },
    badge: "Niveau 2",
    title: "La grammaire",
    titleAr: "النَّحْو",
    desc: "Voyelles, règles de lecture, vocabulaire coranique et premières structures grammaticales.",
    items: ["17 leçons de grammaire", "Vocabulaire coranique", "Dictées corrigées", "Lecture de textes"],
    cta: "Commencer N2",
    to: "/niveau-2",
  },
  {
    ar: "☽",
    color: { bg: "bg-amber-50", border: "border-amber-100 hover:border-amber-300", badge: "bg-amber-100 text-amber-700", icon: "text-amber-600", cta: "text-amber-600 hover:text-amber-500", check: "text-amber-500" },
    badge: "Hifd al-Qur'ān",
    title: "Mémorisation",
    titleAr: "الحِفْظ",
    desc: "Programme personnalisé avec un professeur. 2 séances par semaine, suivi en temps réel.",
    items: ["Professeur dédié", "2 séances / semaine", "60 hizb suivis", "Rappels quotidiens"],
    cta: "Candidater",
    to: "/hifz",
  },
];

const ParcoursSection = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-4 max-w-6xl">
      <motion.div {...fadeUp(0)} className="text-center mb-14">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">3 parcours</p>
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Choisis ton chemin</h2>
        <p className="text-gray-500 mt-2 max-w-lg mx-auto">Du débutant complet au mémorisateur du Coran — un parcours adapté à chaque objectif.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {parcours.map((p, i) => (
          <motion.div key={p.badge} {...fadeUp(i * 0.1)}
            className={`${p.color.bg} border ${p.color.border} rounded-2xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}>
            <div className="flex items-start justify-between mb-4">
              <span className={`text-4xl font-arabic ${p.color.icon}`} dir="rtl">{p.ar}</span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${p.color.badge}`}>{p.badge}</span>
            </div>
            <h3 className="text-xl font-black text-gray-900">{p.title}</h3>
            <p className={`text-base font-arabic mb-2 ${p.color.icon}`} dir="rtl">{p.titleAr}</p>
            <p className="text-sm text-gray-500 mb-5 leading-relaxed flex-1">{p.desc}</p>
            <ul className="space-y-2 mb-6">
              {p.items.map(item => (
                <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                  <CheckCircle className={`h-4 w-4 shrink-0 ${p.color.check}`} />
                  {item}
                </li>
              ))}
            </ul>
            <Link to={p.to} className={`flex items-center gap-1 text-sm font-bold transition-colors ${p.color.cta}`}>
              {p.cta} <ChevronRight className="h-4 w-4" />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Méthode ─────────────────────────────────────────────────────────────────

const steps = [
  { num: "01", icon: <Video className="h-6 w-6" />, color: "bg-emerald-500", title: "Visionne la leçon", desc: "Chaque leçon commence par une vidéo claire et courte. Tu comprends avant de mémoriser.", source: "inspiré de Bayyinah TV" },
  { num: "02", icon: <Dumbbell className="h-6 w-6" />, color: "bg-blue-500", title: "Pratique et répète", desc: "QCM, dictées, reconnaissance de lettres. Les exercices ciblent tes points faibles.", source: "inspiré de AlifBee" },
  { num: "03", icon: <TrendingUp className="h-6 w-6" />, color: "bg-amber-500", title: "Suis ta progression", desc: "Chaque leçon validée s'affiche. Visualise ton avancement et reste motivé.", source: "inspiré de Arabify" },
];

const MethodeSection = () => (
  <section className="py-20 bg-gray-50">
    <div className="container mx-auto px-4 max-w-5xl">
      <motion.div {...fadeUp(0)} className="text-center mb-14">
        <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">La méthode</p>
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Simple comme 1, 2, 3.</h2>
        <p className="text-gray-500 mt-2 max-w-lg mx-auto text-sm">Une approche testée par les meilleures plateformes mondiales d'arabe, adaptée aux francophones.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <motion.div key={s.num} {...fadeUp(i * 0.1)}
            className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md transition-shadow relative overflow-hidden">
            <span className="absolute top-4 right-5 text-6xl font-black text-gray-50 select-none">{s.num}</span>
            <div className={`w-12 h-12 rounded-xl ${s.color} text-white flex items-center justify-center mb-4`}>
              {s.icon}
            </div>
            <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-3">{s.desc}</p>
            <span className="text-xs text-gray-300 italic">{s.source}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Témoignages ──────────────────────────────────────────────────────────────

const testimonials = [
  { text: "En 2 mois j'ai appris à lire le Coran seul. La progression par vidéo est vraiment efficace.", author: "Karima B.", role: "Étudiante, N2" },
  { text: "Les exercices s'adaptent à mes erreurs. Je progresse vite sans m'en rendre compte.", author: "Youssef M.", role: "Apprenant, N1" },
  { text: "Le programme Hifd avec professeur dédié change tout. Suivi personnalisé au top.", author: "Fatima L.", role: "Programme Hifd" },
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
            <div>
              <p className="font-bold text-gray-900 text-sm">{t.author}</p>
              <p className="text-gray-400 text-xs">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

// ─── CTA final ────────────────────────────────────────────────────────────────

const CtaFinal = () => (
  <section className="py-20 bg-emerald-600">
    <div className="container mx-auto px-4 max-w-3xl text-center">
      <motion.div {...fadeUp(0)}>
        <p className="text-2xl font-arabic text-emerald-100 mb-4" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</p>
        <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Prêt à commencer ?</h2>
        <p className="text-emerald-100 mb-8">3 leçons gratuites · Sans carte bancaire · Accès immédiat</p>
        <Link to="/auth">
          <button className="px-10 py-4 bg-white hover:bg-gray-50 text-emerald-700 font-black text-base rounded-xl transition-all hover:shadow-xl inline-flex items-center gap-2">
            Commencer gratuitement <ArrowRight className="h-5 w-5" />
          </button>
        </Link>
      </motion.div>
    </div>
  </section>
);

// ─── Page ─────────────────────────────────────────────────────────────────────

const Index = () => (
  <div className="min-h-screen bg-white">
    <Navbar />
    <Hero />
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
