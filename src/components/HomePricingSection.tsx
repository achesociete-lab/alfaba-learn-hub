import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import HifzApplicationDialog from "@/components/HifzApplicationDialog";
import { STRIPE_PLANS } from "@/components/PricingSection";

type PlanKey = "essentiel" | "premium" | "famille";

const plans = [
  {
    name: "Découverte",
    price: "Gratuit",
    lines: ["3 leçons N1 complètes", "Sans carte bancaire"],
    cta: "Commencer",
    planKey: null as PlanKey | null,
    highlight: false,
  },
  {
    name: "Essentiel",
    price: "7€",
    period: "/mois",
    lines: ["Niveau 1 & 2 complets", "Tuteur IA illimité"],
    cta: "Choisir Essentiel",
    planKey: "essentiel" as PlanKey,
    highlight: true,
  },
  {
    name: "Premium",
    price: "12€",
    period: "/mois",
    lines: ["Tout Essentiel", "مساري — parcours personnalisé"],
    cta: "Choisir Premium",
    planKey: "premium" as PlanKey,
    highlight: false,
  },
];

const HomePricingSection = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loadingPlan, setLoadingPlan] = useState<PlanKey | null>(null);

  const handleCheckout = async (planKey: PlanKey) => {
    if (!user) { navigate("/auth"); return; }
    setLoadingPlan(planKey);
    try {
      const { data, error } = await supabase.functions.invoke("create-checkout", {
        body: { priceId: STRIPE_PLANS[planKey].price_id },
      });
      if (error) throw error;
      if (data?.url) window.open(data.url, "_blank");
    } catch {
      toast.error("Erreur lors de la création du paiement.");
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <section className="py-24 bg-slate-950 border-t border-white/5">
      <div className="container mx-auto px-4">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1.5 rounded-full mb-5">
            Tarifs
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-3">
            Simple et{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
              transparent
            </span>
          </h2>
          <p className="text-slate-500 max-w-sm mx-auto">Sans engagement · Annulable à tout moment</p>
        </motion.div>

        {/* Plans */}
        <div className="grid sm:grid-cols-3 gap-5 max-w-3xl mx-auto mb-10">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative flex flex-col rounded-3xl p-6 border transition-all ${
                plan.highlight
                  ? "bg-gradient-to-b from-slate-800 to-slate-900 border-amber-500/50 shadow-2xl shadow-amber-500/10 scale-105"
                  : "bg-slate-900/60 border-white/8 hover:border-white/15"
              }`}
            >
              {/* Recommended glow line */}
              {plan.highlight && (
                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
              )}

              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">{plan.name}</p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-5xl font-black text-white">{plan.price}</span>
                {"period" in plan && plan.period && (
                  <span className="text-slate-400 text-sm ml-1">{plan.period}</span>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-2.5 mb-8 flex-1">
                {plan.lines.map((line) => (
                  <li key={line} className="flex items-start gap-2 text-sm text-slate-300">
                    <Check className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                    {line}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              {plan.planKey ? (
                <Button
                  onClick={() => handleCheckout(plan.planKey!)}
                  disabled={loadingPlan === plan.planKey}
                  className={
                    plan.highlight
                      ? "w-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black border-0 h-11 rounded-xl shadow-lg shadow-amber-500/25"
                      : "w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 h-11 rounded-xl"
                  }
                >
                  {loadingPlan === plan.planKey
                    ? <><Loader2 className="h-4 w-4 animate-spin mr-2" />...</>
                    : plan.cta}
                </Button>
              ) : (
                <Button
                  asChild
                  className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 h-11 rounded-xl"
                >
                  <Link to="/auth">{plan.cta}</Link>
                </Button>
              )}
            </motion.div>
          ))}
        </div>

        {/* Hifd — carte premium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto mt-5"
        >
          <div className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-950/60 via-slate-900 to-slate-900 shadow-2xl shadow-amber-500/10">
            {/* Top glow line */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            {/* Background calligraphy */}
            <div className="absolute right-6 top-1/2 -translate-y-1/2 font-arabic text-[120px] text-amber-400/5 select-none pointer-events-none leading-none">
              حِفْظٌ
            </div>

            <div className="relative z-10 p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-6">
              {/* Left — infos */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">🌙</span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-0.5">Programme exclusif</p>
                    <h3 className="text-xl font-black text-white">Hifd al-Qur'ān</h3>
                  </div>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-4 max-w-sm">
                  Mémorise le Coran avec un professeur dédié. 2 séances en visio par semaine, programme personnalisé, suivi de tes 60 hizb en temps réel.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Professeur dédié", "2 séances / semaine", "Places limitées"].map((tag) => (
                    <span key={tag} className="text-xs text-amber-300/80 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right — CTA */}
              <div className="sm:text-right shrink-0">
                <p className="text-xs text-slate-500 mb-1">Tarif fixé avec le professeur</p>
                <p className="text-2xl font-black text-white mb-4">Sur devis</p>
                <HifzApplicationDialog
                  triggerClassName="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-amber-500/25 transition-all hover:scale-105 text-sm"
                  triggerLabel="Déposer ma candidature →"
                />
                <p className="text-[11px] text-slate-600 mt-2">Réponse sous 48h</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="text-center mt-8">
          <Link to="/tarifs" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors">
            Voir tous les détails <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomePricingSection;
