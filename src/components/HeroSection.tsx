import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CheckCircle, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import HifzApplicationDialog from "@/components/HifzApplicationDialog";

// ─── Word-by-word animated headline ───────────────────────────────────────────
function AnimatedLine({
  text,
  className,
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: delay + i * 0.07, duration: 0.5, ease: "easeOut" }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

// ─── Shimmer CTA ───────────────────────────────────────────────────────────────
function ShimmerButton({ children, ...props }: React.ComponentProps<typeof Button> & { asChild?: boolean }) {
  return (
    <div className="relative inline-block">
      <Button {...props}>{children}</Button>
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none overflow-hidden"
        initial={false}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.18) 50%, transparent 60%)",
            backgroundSize: "200% 100%",
          }}
          animate={{ backgroundPosition: ["200% center", "-200% center"] }}
          transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 3, ease: "linear" }}
        />
      </motion.div>
    </div>
  );
}

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-slate-950">

      {/* ── Announcement bar — Hifd urgence ─────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-20 bg-amber-500/10 border-b border-amber-500/20 py-2.5 px-4 text-center"
      >
        <span className="text-xs sm:text-sm text-amber-300 font-medium">
          🌙 Programme Hifd al-Qur'ān — Places limitées ·{" "}
        </span>
        <HifzApplicationDialog
          triggerClassName="text-xs sm:text-sm text-amber-400 font-bold underline underline-offset-2 hover:text-amber-300 transition-colors"
          triggerLabel="Déposer ma candidature →"
        />
      </motion.div>

      {/* ── Background ───────────────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Glow émeraude — respire */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl"
        />
        {/* Glow ambre — bas droite */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-0 right-0 w-[700px] h-[500px] bg-amber-500/8 rounded-full blur-3xl"
        />
        {/* Grille */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(52,211,153,0.6) 1px, transparent 1px), linear-gradient(to right, rgba(52,211,153,0.6) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Top gold line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent z-10" />

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col items-center justify-center container mx-auto px-4 relative z-10 pt-16 pb-20 text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 backdrop-blur-sm px-5 py-2 rounded-full mb-10"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm text-slate-300 font-medium">Méthode pour francophones · Arabe coranique</span>
        </motion.div>

        {/* Headline animé mot à mot */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6 max-w-4xl">
          <span className="block">
            <AnimatedLine text="Tu récites Al-Fatiha" delay={0.2} />
          </span>
          <span className="block">
            <AnimatedLine text="17 fois par jour." delay={0.55} />
          </span>
          <span className="block mt-1">
            <AnimatedLine
              text="Comprends-la enfin."
              delay={0.9}
              className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400"
            />
          </span>
        </h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="text-lg sm:text-xl text-slate-400 max-w-md mb-10 leading-relaxed"
        >
          Méthode progressive · 15 min par jour · conçue pour les francophones.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.6, type: "spring", stiffness: 180 }}
          className="mb-8"
        >
          <ShimmerButton
            asChild
            size="lg"
            className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-black text-base px-12 h-14 rounded-2xl shadow-2xl shadow-amber-500/30 border-0"
          >
            <Link to="/auth">
              Commencer gratuitement <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </ShimmerButton>
        </motion.div>

        {/* Trust */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="flex flex-wrap items-center justify-center gap-5 text-sm text-slate-500 mb-16"
        >
          {["3 leçons offertes", "Sans carte bancaire", "Dès 7€/mois"].map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.9 + i * 0.1 }}
              className="flex items-center gap-1.5"
            >
              <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />{item}
            </motion.span>
          ))}
        </motion.div>

        {/* Hifd CTA secondaire — card discrète mais visible */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0 }}
          className="flex items-center gap-3 bg-slate-900/60 border border-amber-500/20 backdrop-blur-sm px-6 py-4 rounded-2xl"
        >
          <Moon className="h-5 w-5 text-amber-400 shrink-0" />
          <div className="text-left">
            <p className="text-sm font-bold text-white">Tu veux mémoriser le Coran ?</p>
            <p className="text-xs text-slate-400">Programme Hifd avec un professeur dédié</p>
          </div>
          <HifzApplicationDialog
            triggerClassName="ml-2 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors whitespace-nowrap"
            triggerLabel="Candidater →"
          />
        </motion.div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroSection;
