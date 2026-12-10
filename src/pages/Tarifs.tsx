import { motion } from "framer-motion";
import { CheckCircle, ArrowDown } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingSection from "@/components/PricingSection";

const Tarifs = () => (
  <div className="min-h-screen bg-background">
    <Navbar />

    {/* Hero */}
    <section className="relative bg-slate-950 pt-28 pb-20 overflow-hidden">
      <motion.div
        animate={{ scale:[1,1.14,1], opacity:[0.08,0.15,0.08] }}
        transition={{ duration:8, repeat:Infinity }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
          className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/25 px-5 py-2 rounded-full mb-7">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm font-semibold text-emerald-400">Simple et transparent · Sans engagement</span>
        </motion.div>

        <motion.h1 initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-5 max-w-3xl mx-auto">
          Le bon programme<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400">
            au bon prix.
          </span>
        </motion.h1>

        <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.25 }}
          className="text-slate-400 text-lg max-w-lg mx-auto mb-8 leading-relaxed">
          Commence gratuitement. Évolue quand tu veux. Annule à tout moment.
        </motion.p>

        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.4 }}
          className="flex flex-wrap items-center justify-center gap-5 text-sm text-slate-500 mb-10">
          {[
            "Annulable à tout moment",
            "Sans carte bancaire pour commencer",
            "Paiement sécurisé Stripe",
          ].map(item => (
            <span key={item} className="flex items-center gap-1.5">
              <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />{item}
            </span>
          ))}
        </motion.div>

        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.55 }}
          className="flex items-center justify-center gap-2 text-slate-600">
          <ArrowDown className="h-4 w-4 animate-bounce" />
          <span className="text-sm">Voir les formules</span>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>

    <main>
      <PricingSection />
    </main>

    <Footer />
  </div>
);

export default Tarifs;
