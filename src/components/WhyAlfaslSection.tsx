import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const steps = [
  {
    num: "01",
    title: "L'alphabet",
    arabic: "الْحُرُوفُ",
    desc: "28 lettres avec audio. Tu apprends à lire chaque lettre dans ses 4 formes.",
    detail: "Niveau 1 · 19 leçons · 15 min chacune",
    color: "from-emerald-500/12 to-teal-500/5",
    border: "border-emerald-500/25",
    numColor: "text-emerald-500/25",
    to: "/niveau-1",
    visual: (
      <div className="mt-5 grid grid-cols-4 gap-1.5" dir="rtl">
        {["أ","ب","ت","ث","ج","ح","خ","د"].map((l) => (
          <div key={l} className="flex flex-col items-center justify-center h-11 bg-emerald-500/8 border border-emerald-500/15 rounded-xl hover:bg-emerald-500/15 transition-colors">
            <span className="font-arabic text-xl text-emerald-300 leading-none">{l}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    num: "02",
    title: "La grammaire",
    arabic: "النَّحْوُ",
    desc: "Phrases, verbes, pronoms. Tu comprends la structure de la langue du Coran.",
    detail: "Niveau 2 · 17 leçons · Grammaire & compréhension",
    color: "from-amber-500/12 to-yellow-500/5",
    border: "border-amber-500/25",
    numColor: "text-amber-500/25",
    to: "/niveau-2",
    visual: (
      <div className="mt-5 bg-amber-500/8 border border-amber-500/15 rounded-xl p-4 text-center space-y-2">
        <p className="font-arabic text-2xl leading-relaxed" dir="rtl">
          <span className="text-slate-400">الرَّجُلُ </span>
          <span className="text-amber-300 border-b border-amber-400/50">كَبِيرٌ</span>
        </p>
        <p className="text-xs text-slate-500">L'homme est grand · <span className="text-amber-400/70">phrase nominale</span></p>
        <p className="font-arabic text-xl leading-relaxed" dir="rtl">
          <span className="text-emerald-300/70">ذَهَبَ</span>
          <span className="text-slate-400"> الوَلَدُ</span>
        </p>
        <p className="text-xs text-slate-500">L'enfant est parti · <span className="text-emerald-400/70">phrase verbale</span></p>
      </div>
    ),
  },
  {
    num: "03",
    title: "La lecture",
    arabic: "التِّلَاوَةُ",
    desc: "Tu lis les sourates sans aide. Tu comprends ce que tu récites dans ta prière.",
    detail: "Objectif final · Coran + textes classiques",
    color: "from-indigo-500/12 to-purple-500/5",
    border: "border-indigo-500/25",
    numColor: "text-indigo-500/25",
    to: "/niveau-1",
    visual: (
      <div className="mt-5 bg-indigo-500/8 border border-indigo-500/15 rounded-xl p-5 text-center">
        <p className="text-xs text-slate-600 uppercase tracking-widest mb-3">Tu pourras lire</p>
        <p className="font-arabic text-lg text-indigo-200 leading-loose" dir="rtl">
          بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
        </p>
        <div className="mt-3 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
        <p className="font-arabic text-base text-indigo-300/70 leading-loose mt-3" dir="rtl">
          الحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
        </p>
      </div>
    ),
  },
];

const WhyAlfaslSection = () => (
  <section className="py-28 bg-slate-900">
    <div className="container mx-auto px-4">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1.5 rounded-full mb-5">
          Comment ça marche
        </span>
        <h2 className="text-4xl sm:text-5xl font-black text-white mb-4 leading-tight">
          3 étapes vers{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-amber-400">
            la compréhension
          </span>
        </h2>
        <p className="text-slate-400 max-w-md mx-auto text-lg">
          Une progression claire. Pas de dispersion. Chaque leçon construit sur la précédente.
        </p>
      </motion.div>

      {/* Steps */}
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
        {steps.map(({ num, title, arabic, desc, detail, color, border, numColor, to, visual }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, type: "spring", stiffness: 180, damping: 20 }}
          >
            <Link to={to} className="block h-full group">
              <motion.div
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 300 } }}
                className={`h-full bg-gradient-to-br ${color} border ${border} rounded-3xl p-8 transition-all duration-300 hover:shadow-2xl relative overflow-hidden`}
              >
                {/* Shimmer on hover */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                  style={{ background: "linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.04) 50%, transparent 60%)" }}
                />
                <motion.p
                  className={`text-8xl font-black ${numColor} leading-none mb-6 select-none`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 + 0.2, duration: 0.5 }}
                >
                  {num}
                </motion.p>
                <div className="flex items-center gap-3 mb-4">
                  <div>
                    <h3 className="text-xl font-black text-white">{title}</h3>
                    <p className="font-arabic text-slate-400 text-base">{arabic}</p>
                  </div>
                </div>
                <p className="text-slate-300 leading-relaxed mb-3">{desc}</p>
                {visual}
                <div className="inline-flex text-xs text-slate-500 bg-white/5 border border-white/8 px-3 py-1.5 rounded-full mt-5 mb-2">
                  {detail}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 group-hover:text-white transition-colors duration-300">
                  <span>Voir le programme</span>
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* CTA final de section */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <Button asChild size="lg" className="bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white border-0 h-13 px-10 rounded-2xl font-black shadow-xl shadow-amber-500/25">
          <Link to="/auth">Commencer gratuitement <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </Button>
        <p className="text-xs text-slate-600 mt-3">3 leçons offertes · Sans carte bancaire</p>
      </motion.div>

    </div>
  </section>
);

export default WhyAlfaslSection;
