import { motion } from "framer-motion";

const letters = [
  { ar: "أ", name: "Alif" }, { ar: "ب", name: "Ba" },   { ar: "ت", name: "Ta" },
  { ar: "ث", name: "Tha" }, { ar: "ج", name: "Jim" },   { ar: "ح", name: "Ha" },
  { ar: "خ", name: "Kha" }, { ar: "د", name: "Dal" },   { ar: "ذ", name: "Dhal" },
  { ar: "ر", name: "Ra" },  { ar: "ز", name: "Zay" },   { ar: "س", name: "Sin" },
  { ar: "ش", name: "Shin" },{ ar: "ص", name: "Sad" },   { ar: "ض", name: "Dad" },
  { ar: "ط", name: "Ta" },  { ar: "ظ", name: "Dha" },   { ar: "ع", name: "Ayn" },
  { ar: "غ", name: "Ghayn"},{ ar: "ف", name: "Fa" },    { ar: "ق", name: "Qaf" },
  { ar: "ك", name: "Kaf" }, { ar: "ل", name: "Lam" },   { ar: "م", name: "Mim" },
  { ar: "ن", name: "Nun" }, { ar: "ه", name: "Ha" },    { ar: "و", name: "Waw" },
  { ar: "ي", name: "Ya" },
];

// Double pour boucle seamless
const doubled = [...letters, ...letters];

const AlphabetTicker = () => (
  <div className="py-6 bg-slate-950 border-y border-white/5 overflow-hidden relative">
    {/* Fade gauche */}
    <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
    {/* Fade droite */}
    <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

    <motion.div
      className="flex gap-8 w-max"
      animate={{ x: ["0%", "-50%"] }}
      transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
    >
      {doubled.map(({ ar, name }, i) => (
        <div key={i} className="flex flex-col items-center gap-1 group cursor-default w-12">
          <span className="font-arabic text-3xl text-slate-400 group-hover:text-amber-300 transition-colors duration-300 leading-none">
            {ar}
          </span>
          <span className="text-[9px] text-slate-600 uppercase tracking-wider group-hover:text-slate-500 transition-colors">
            {name}
          </span>
        </div>
      ))}
    </motion.div>
  </div>
);

export default AlphabetTicker;
