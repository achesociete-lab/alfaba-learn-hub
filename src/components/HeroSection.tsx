import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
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

const HeroSection = () => {
  const [studentCount, setStudentCount] = useState<number>(0);

  useEffect(() => {
    supabase.rpc("get_public_stats" as any).then(({ data }) => {
      if (data?.student_count) setStudentCount(Number(data.student_count));
    });
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-slate-950">

      {/* Background — subtil, pas surchargé */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-emerald-500/6 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-amber-500/5 rounded-full blur-3xl" />
        {/* Grid subtle */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(hsl(166 70% 40%/0.4) 1px, transparent 1px), linear-gradient(to right, hsl(166 70% 40%/0.4) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Top gold line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center pt-32 pb-20">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-10 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm text-slate-300 font-medium tracking-wide">Méthode francophone · Arabe coranique</span>
        </motion.div>

        {/* Headline — l'accroche émotionnelle */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-6xl lg:text-8xl font-black text-white leading-[1.05] tracking-tight mb-6 max-w-5xl"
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
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-lg sm:text-xl text-slate-400 max-w-xl mb-10 leading-relaxed"
        >
          ALFASL — de l'alphabet à la grammaire du Coran,
          en leçons de 15 minutes conçues pour les francophones.
        </motion.p>

        {/* CTA unique */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-8"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-500 hover:to-yellow-400 text-slate-950 font-black text-base px-10 h-14 rounded-2xl shadow-xl shadow-amber-500/30 border-0"
            >
              <Link to="/auth">
                Commencer gratuitement <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Button
              asChild
              size="lg"
              variant="ghost"
              className="text-slate-400 hover:text-white h-14 px-6 rounded-2xl"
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
          className="flex flex-wrap items-center justify-center gap-5 text-sm text-slate-500 mb-20"
        >
          {[
            "3 leçons offertes",
            "Sans carte bancaire",
            "Dès 7€/mois",
          ].map((item) => (
            <span key={item} className="flex items-center gap-1.5">
              <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
              {item}
            </span>
          ))}
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="w-full max-w-lg grid grid-cols-3 divide-x divide-white/8 border border-white/8 rounded-2xl overflow-hidden"
        >
          {[
            {
              value: studentCount > 0 ? studentCount : null,
              suffix: "+",
              label: "élèves",
              fallback: "—",
            },
            { value: 28, suffix: "", label: "leçons" },
            { value: 2, suffix: "", label: "niveaux" },
          ].map(({ value, suffix, label, fallback }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.08 }}
              className="bg-slate-900/50 backdrop-blur-sm py-6 text-center"
            >
              <p className="text-2xl sm:text-3xl font-black text-amber-400">
                {value != null
                  ? <Counter to={value} suffix={suffix} />
                  : (fallback ?? "—")}
              </p>
              <p className="text-xs text-slate-500 mt-1 uppercase tracking-widest">{label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroSection;
