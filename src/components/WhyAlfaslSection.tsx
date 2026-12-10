import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const steps = [
  {
    num: "01",
    emoji: "🔤",
    title: "L'alphabet",
    arabic: "الحُرُوف",
    desc: "28 lettres avec audio. Tu apprends à lire chaque lettre dans ses 4 formes.",
    detail: "Niveau 1 · 19 leçons · 15 min chacune",
    color: "from-emerald-500/15 to-teal-500/5",
    border: "border-emerald-500/20",
    numColor: "text-emerald-500/30",
    to: "/niveau-1",
  },
  {
    num: "02",
    emoji: "🏛️",
    title: "La grammaire",
    arabic: "النَّحْو",
    desc: "Phrases, verbes, pronoms. Tu comprends la structure de la langue du Coran.",
    detail: "Niveau 2 · 17 leçons · Grammaire & compréhension",
    color: "from-amber-500/15 to-yellow-500/5",
    border: "border-amber-500/20",
    numColor: "text-amber-500/30",
    to: "/niveau-2",
  },
  {
    num: "03",
    emoji: "📖",
    title: "La lecture",
    arabic: "التِّلَاوَة",
    desc: "Tu lis les sourates sans aide. Tu comprends ce que tu récites dans ta prière.",
    detail: "Objectif final · Coran + textes classiques",
    color: "from-indigo-500/15 to-purple-500/5",
    border: "border-indigo-500/20",
    numColor: "text-indigo-500/30",
    to: "/niveau-1",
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
        {steps.map(({ num, emoji, title, arabic, desc, detail, color, border, numColor, to }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
          >
            <Link to={to} className="block h-full group">
              <div className={`h-full bg-gradient-to-br ${color} border ${border} rounded-3xl p-8 hover:border-opacity-60 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}>
                <p className={`text-7xl font-black ${numColor} leading-none mb-6 select-none`}>{num}</p>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{emoji}</span>
                  <div>
                    <h3 className="text-xl font-black text-white">{title}</h3>
                    <p className="font-arabic text-slate-400 text-sm">{arabic}</p>
                  </div>
                </div>
                <p className="text-slate-300 leading-relaxed mb-5">{desc}</p>
                <div className="inline-flex text-xs text-slate-500 bg-white/5 border border-white/8 px-3 py-1.5 rounded-full mb-5">
                  {detail}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 group-hover:text-slate-300 transition-colors">
                  <span>Voir le programme</span>
                  <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Before / After */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <div className="inline-flex items-center gap-6 bg-slate-800/60 border border-white/8 rounded-2xl px-8 py-5 mb-8">
          <div className="text-center">
            <p className="font-arabic text-xl text-slate-500">أَنَا لَا أَعْرِف</p>
            <p className="text-xs text-slate-600 mt-1">Avant ALFASL</p>
          </div>
          <div className="flex flex-col items-center gap-1 text-slate-600 px-2">
            <div className="w-16 h-px bg-gradient-to-r from-slate-600 via-emerald-500/60 to-slate-600" />
            <p className="text-[10px] uppercase tracking-widest">ALFASL</p>
          </div>
          <div className="text-center">
            <p className="font-arabic text-xl text-emerald-400">أَنَا أَقْرَأُ الْقُرْآن</p>
            <p className="text-xs text-slate-400 mt-1">Après N1 + N2</p>
          </div>
        </div>

        <div>
          <Button asChild size="lg" className="gradient-emerald border-0 text-primary-foreground h-12 px-8 rounded-2xl font-bold shadow-lg shadow-primary/20">
            <Link to="/niveau-1">Commencer gratuitement <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </motion.div>

    </div>
  </section>
);

export default WhyAlfaslSection;
