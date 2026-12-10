import { motion } from "framer-motion";

const letters = [
  { ar: "أ", name: "Alif",  color: "text-emerald-300",  bg: "bg-emerald-500/15 border-emerald-500/25" },
  { ar: "ب", name: "Ba",    color: "text-sky-300",       bg: "bg-sky-500/15 border-sky-500/25" },
  { ar: "ت", name: "Ta",    color: "text-violet-300",    bg: "bg-violet-500/15 border-violet-500/25" },
  { ar: "ث", name: "Tha",   color: "text-rose-300",      bg: "bg-rose-500/15 border-rose-500/25" },
  { ar: "ج", name: "Jim",   color: "text-amber-300",     bg: "bg-amber-500/15 border-amber-500/25" },
  { ar: "ح", name: "Ha",    color: "text-teal-300",      bg: "bg-teal-500/15 border-teal-500/25" },
  { ar: "خ", name: "Kha",   color: "text-orange-300",    bg: "bg-orange-500/15 border-orange-500/25" },
  { ar: "د", name: "Dal",   color: "text-cyan-300",      bg: "bg-cyan-500/15 border-cyan-500/25" },
  { ar: "ذ", name: "Dhal",  color: "text-indigo-300",    bg: "bg-indigo-500/15 border-indigo-500/25" },
  { ar: "ر", name: "Ra",    color: "text-pink-300",      bg: "bg-pink-500/15 border-pink-500/25" },
  { ar: "ز", name: "Zay",   color: "text-lime-300",      bg: "bg-lime-500/15 border-lime-500/25" },
  { ar: "س", name: "Sin",   color: "text-sky-300",       bg: "bg-sky-500/15 border-sky-500/25" },
  { ar: "ش", name: "Shin",  color: "text-purple-300",    bg: "bg-purple-500/15 border-purple-500/25" },
  { ar: "ص", name: "Sad",   color: "text-amber-300",     bg: "bg-amber-500/15 border-amber-500/25" },
  { ar: "ض", name: "Dad",   color: "text-red-300",       bg: "bg-red-500/15 border-red-500/25" },
  { ar: "ط", name: "Ta",    color: "text-teal-300",      bg: "bg-teal-500/15 border-teal-500/25" },
  { ar: "ظ", name: "Dha",   color: "text-violet-300",    bg: "bg-violet-500/15 border-violet-500/25" },
  { ar: "ع", name: "Ayn",   color: "text-emerald-300",   bg: "bg-emerald-500/15 border-emerald-500/25" },
  { ar: "غ", name: "Ghayn", color: "text-orange-300",    bg: "bg-orange-500/15 border-orange-500/25" },
  { ar: "ف", name: "Fa",    color: "text-blue-300",      bg: "bg-blue-500/15 border-blue-500/25" },
  { ar: "ق", name: "Qaf",   color: "text-indigo-300",    bg: "bg-indigo-500/15 border-indigo-500/25" },
  { ar: "ك", name: "Kaf",   color: "text-cyan-300",      bg: "bg-cyan-500/15 border-cyan-500/25" },
  { ar: "ل", name: "Lam",   color: "text-fuchsia-300",   bg: "bg-fuchsia-500/15 border-fuchsia-500/25" },
  { ar: "م", name: "Mim",   color: "text-amber-300",     bg: "bg-amber-500/15 border-amber-500/25" },
  { ar: "ن", name: "Nun",   color: "text-lime-300",      bg: "bg-lime-500/15 border-lime-500/25" },
  { ar: "ه", name: "Ha",    color: "text-rose-300",      bg: "bg-rose-500/15 border-rose-500/25" },
  { ar: "و", name: "Waw",   color: "text-sky-300",       bg: "bg-sky-500/15 border-sky-500/25" },
  { ar: "ي", name: "Ya",    color: "text-violet-300",    bg: "bg-violet-500/15 border-violet-500/25" },
];

// Row 1 — left to right (letters 0–13)
const row1 = [...letters.slice(0, 14), ...letters.slice(0, 14)];
// Row 2 — right to left (letters 14–27)
const row2 = [...letters.slice(14), ...letters.slice(14)];

function LetterCard({ ar, name, color, bg }: typeof letters[0]) {
  return (
    <motion.div
      whileHover={{ scale: 1.18, y: -4 }}
      transition={{ type: "spring", stiffness: 350, damping: 18 }}
      className={`flex flex-col items-center justify-center w-14 h-16 rounded-2xl border ${bg} cursor-default shrink-0`}
    >
      <span className={`font-arabic text-3xl ${color} leading-none`}>{ar}</span>
      <span className="text-[9px] text-slate-600 uppercase tracking-wider mt-1">{name}</span>
    </motion.div>
  );
}

const AlphabetTicker = () => (
  <div className="py-5 bg-slate-950 border-y border-white/5 overflow-hidden relative space-y-3">
    {/* Fades */}
    <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
    <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

    {/* Row 1 — défile vers la gauche */}
    <motion.div
      className="flex gap-3 w-max"
      animate={{ x: ["0%", "-50%"] }}
      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
    >
      {row1.map((l, i) => <LetterCard key={i} {...l} />)}
    </motion.div>

    {/* Row 2 — défile vers la droite */}
    <motion.div
      className="flex gap-3 w-max"
      animate={{ x: ["-50%", "0%"] }}
      transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
    >
      {row2.map((l, i) => <LetterCard key={i} {...l} />)}
    </motion.div>
  </div>
);

export default AlphabetTicker;
