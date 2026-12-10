import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CheckCircle, BookOpen, Brain, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || to === 0) return;
    const start = Date.now();
    const timer = setInterval(() => {
      const elapsed = (Date.now() - start) / 1000;
      const p = Math.min(elapsed / 1.6, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * to));
      if (p >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, to]);
  return <span ref={ref}>{count}{suffix}</span>;
}

const features = [
  { icon: BookOpen, label: "Niveau 1 & 2",    sub: "Alphabet + Grammaire",  color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20" },
  { icon: Brain,    label: "Tuteur IA",        sub: "Musa'id · 24h/24",     color: "text-sky-400",     bg: "bg-sky-500/10 border-sky-500/20" },
  { icon: Moon,     label: "Hifd al-Qur'ān",   sub: "Prof dédié · visio",   color: "text-amber-400",   bg: "bg-amber-500/10 border-amber-500/20" },
];

const HeroSection = () => {
  const [studentCount, setStudentCount] = useState<number>(0);

  useEffect(() => {
    supabase.rpc("get_public_stats" as any).then(({ data }) => {
      if (data?.student_count) setStudentCount(Number(data.student_count));
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-slate-950">

      {/* Glows */}
      <motion.div
        animate={{ scale: [1, 1.12, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-0 right-0 w-[600px] h-[500px] bg-amber-500/8 rounded-full blur-3xl pointer-events-none"
      />

      {/* Grid subtil */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(52,211,153,0.5) 1px, transparent 1px), linear-gradient(to right, rgba(52,211,153,0.5) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Top gold line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center pt-32 pb-20">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-sm px-5 py-2 rounded-full mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm text-slate-300 font-medium">Méthode pour francophones · Arabe coranique</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.07] tracking-tight mb-6 max-w-4xl"
        >
          Tu récites Al-Fatiha<br />
          17 fois par jour.{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400">
            Comprends-la enfin.
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="text-lg sm:text-xl text-slate-400 max-w-xl mb-10 leading-relaxed"
        >
          De l'alphabet à la grammaire du Coran — leçons de 15 min,
          tuteur IA, et un vrai professeur pour le Hifd.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-8"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Button
              asChild size="lg"
              className="bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-500 hover:to-yellow-400 text-slate-950 font-black text-base px-10 h-14 rounded-2xl shadow-xl shadow-amber-500/30 border-0"
            >
              <Link to="/auth">Commencer gratuitement <ArrowRight className="ml-2 h-5 w-5" /></Link>
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button
              asChild size="lg" variant="outline"
              className="border-white/15 text-white hover:bg-white/8 bg-white/5 backdrop-blur-sm h-14 px-8 rounded-2xl"
            >
              <Link to="/niveau-1">Voir le programme →</Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Trust */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-5 text-sm text-slate-500 mb-16"
        >
          {["3 leçons offertes", "Sans carte bancaire", "Dès 7€/mois"].map((item) => (
            <span key={item} className="flex items-center gap-1.5">
              <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />{item}
            </span>
          ))}
        </motion.div>

        {/* Feature chips */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {features.map(({ icon: Icon, label, sub, color, bg }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.65 + i * 0.08 }}
              className={`flex items-center gap-3 border ${bg} px-4 py-2.5 rounded-2xl backdrop-blur-sm`}
            >
              <Icon className={`h-4 w-4 ${color} shrink-0`} />
              <div className="text-left">
                <p className={`text-xs font-bold ${color}`}>{label}</p>
                <p className="text-[10px] text-slate-500">{sub}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Arabic showcase */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="w-full max-w-2xl mb-14"
        >
          <p className="text-xs text-slate-600 uppercase tracking-widest mb-4">Tu pourras lire</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { ar: "بِسْمِ اللَّهِ", fr: "Au nom d'Allah" },
              { ar: "الحَمْدُ لِلَّهِ", fr: "Louange à Allah" },
              { ar: "اللَّهُ أَكْبَرُ", fr: "Allah est le Plus Grand" },
            ].map(({ ar, fr }) => (
              <div key={ar} className="bg-slate-900/60 border border-white/6 rounded-2xl p-4 text-center backdrop-blur-sm">
                <p className="font-arabic text-xl sm:text-2xl text-amber-300 leading-relaxed" dir="rtl">{ar}</p>
                <p className="text-[11px] text-slate-500 mt-2">{fr}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="w-full max-w-sm grid grid-cols-3 divide-x divide-white/8 border border-white/8 rounded-2xl overflow-hidden"
        >
          {[
            { value: studentCount > 0 ? studentCount : null, suffix: "+", label: "élèves", fallback: "—" },
            { value: 28, suffix: "", label: "leçons" },
            { value: 2, suffix: "", label: "niveaux" },
          ].map(({ value, suffix, label, fallback }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.08 }}
              className="bg-slate-900/50 backdrop-blur-sm py-5 text-center"
            >
              <p className="text-2xl font-black text-amber-400">
                {value != null ? <Counter to={value} suffix={suffix} /> : (fallback ?? "—")}
              </p>
              <p className="text-xs text-slate-500 mt-0.5 uppercase tracking-widest">{label}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroSection;
