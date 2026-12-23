// ═══════════════════════════════════════════════════════════════════
// Niveau 1 — Programme thématique : 10 leçons progressives
// Programme ALFASL Niveau 1 pour francophones
// ═══════════════════════════════════════════════════════════════════

export interface LessonExample {
  arabic: string;
  transliteration: string;
  meaning: string;
}

export interface LetterInfo {
  letter: string;
  name: string;
  sound: string;
}

export interface LetterFormRow {
  letter: string;
  name: string;
  isolated: string;
  initial: string;
  medial: string;
  final: string;
}

export interface TheorySection {
  title: string;
  content: string;
  letterGrid?: LetterInfo[];
  formsTable?: LetterFormRow[];
  arabicExamples?: LessonExample[];
  tip?: string;
}

export interface LessonQCM {
  question: string;
  options: string[];
  correctIndex: number;
  correctIndexes?: number[];  // si présent et > 1 élément → réponses multiples
  explanation: string;
}

export interface DictationItem {
  word: string;
  transliteration: string;
  options: string[];
  correctIndex: number;
}

export interface Lesson {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  videoUrl?: string;
  theory: TheorySection[];
  qcm: LessonQCM[];
  dictation: DictationItem[];
}

// ─── Leçon 1 : Les lettres isolées ───
const lesson1: Lesson = {
  id: 1,
  title: "Les lettres isolées",
  subtitle: "Découverte des 28 lettres de l'alphabet arabe",
  icon: "📖",
  theory: [
    {
      title: "Introduction à l'alphabet arabe",
      content: "L'alphabet arabe compte 28 lettres. Contrairement au français, l'arabe s'écrit de droite à gauche. Toutes les lettres sont des consonnes ; les voyelles sont indiquées par des signes diacritiques placés au-dessus ou en dessous des lettres. Dans cette première leçon, nous allons découvrir chaque lettre dans sa forme seule.",
      tip: "Prenez le temps d'observer chaque lettre. Essayez de les regrouper par ressemblance visuelle : cela facilitera la mémorisation.",
    },
    {
      title: "Les 28 lettres de l'alphabet",
      content: "Voici les 28 lettres présentées dans l'ordre traditionnel. Cliquez sur chaque lettre pour entendre sa prononciation.",
      letterGrid: [
        { letter: "ا", name: "Alif", sound: "Support de voyelle / â long" },
        { letter: "ب", name: "Bâ'", sound: "b comme 'bateau'" },
        { letter: "ت", name: "Tâ'", sound: "t comme 'table'" },
        { letter: "ث", name: "Thâ'", sound: "son entre les dents (souffle)" },
        { letter: "ج", name: "Jîm", sound: "j comme 'jardin'" },
        { letter: "ح", name: "Hâ'", sound: "h guttural (souffle profond)" },
        { letter: "خ", name: "Khâ'", sound: "kh (raclement de gorge)" },
        { letter: "د", name: "Dâl", sound: "d comme 'dent'" },
        { letter: "ذ", name: "Dhâl", sound: "son entre les dents (vibré)" },
        { letter: "ر", name: "Râ'", sound: "r roulé" },
        { letter: "ز", name: "Zayn", sound: "z comme 'zèbre'" },
        { letter: "س", name: "Sîn", sound: "s comme 'soleil'" },
        { letter: "ش", name: "Shîn", sound: "ch comme 'chat'" },
        { letter: "ص", name: "Sâd", sound: "s emphatique (lourd)" },
        { letter: "ض", name: "Dâd", sound: "d emphatique (lourd)" },
        { letter: "ط", name: "Tâ'", sound: "t emphatique (lourd)" },
        { letter: "ظ", name: "Dhâ'", sound: "dh emphatique" },
        { letter: "ع", name: "'Ayn", sound: "contraction de la gorge" },
        { letter: "غ", name: "Ghayn", sound: "r grasseyé du fond de la gorge" },
        { letter: "ف", name: "Fâ'", sound: "f comme 'famille'" },
        { letter: "ق", name: "Qâf", sound: "q profond (fond de gorge)" },
        { letter: "ك", name: "Kâf", sound: "k comme 'kilo'" },
        { letter: "ل", name: "Lâm", sound: "l comme 'lune'" },
        { letter: "م", name: "Mîm", sound: "m comme 'maman'" },
        { letter: "ن", name: "Nûn", sound: "n comme 'nuit'" },
        { letter: "ه", name: "Hâ'", sound: "h léger expiré" },
        { letter: "و", name: "Wâw", sound: "w comme 'oui' / ou long" },
        { letter: "ي", name: "Yâ'", sound: "y comme 'yeux' / î long" },
      ],
    },
    {
      title: "Les familles de lettres",
      content: "Pour faciliter la mémorisation, regroupons les lettres par ressemblance de forme :\n\n• **Groupe ب ت ث** : même corps, différenciées par les points (1 dessous, 2 dessus, 3 dessus)\n• **Groupe ج ح خ** : même forme arrondie (1 point au milieu, rien, 1 point dessus)\n• **Groupe د ذ** : même forme (sans point / avec point)\n• **Groupe ر ز** : même forme (sans point / avec point)\n• **Groupe س ش** : même forme (sans points / 3 points dessus)\n• **Groupe ص ض** : même forme (sans point / 1 point dessus)\n• **Groupe ط ظ** : même forme (sans point / 1 point dessus)\n• **Groupe ع غ** : même forme (sans point / 1 point dessus)\n• **Groupe ف ق** : forme similaire (1 point dessus / 2 points dessus)",
      tip: "Mémoriser les familles plutôt que les lettres individuellement. En connaissant 14 formes de base, vous maîtrisez les 28 lettres !",
    },
    {
      title: "Les lettres qui ne s'attachent pas",
      content: "6 lettres ne se lient jamais à la lettre suivante (elles ne s'attachent qu'à la lettre précédente). Ce sont : ا د ذ ر ز و. Toutes les autres lettres se lient des deux côtés.",
      tip: "Retenez l'astuce : les lettres qui ne s'attachent pas sont celles dont le tracé se termine « dans le vide » vers la gauche.",
    },
  ],
  qcm: [
    { question: "Combien de lettres compte l'alphabet arabe ?", options: ["22", "26", "28", "30"], correctIndex: 2, explanation: "L'alphabet arabe compte exactement 28 lettres." },
    { question: "Dans quel sens s'écrit l'arabe ?", options: ["De gauche à droite", "De droite à gauche", "De haut en bas", "Dans les deux sens"], correctIndex: 1, explanation: "L'arabe s'écrit de droite à gauche." },
    { question: "Quelle lettre est-ce : ب ?", options: ["Tâ'", "Bâ'", "Thâ'", "Nûn"], correctIndex: 1, explanation: "C'est la lettre Bâ' (ب), avec un point en dessous." },
    { question: "Combien de points a la lettre ث ?", options: ["Aucun", "Un", "Deux", "Trois"], correctIndex: 3, explanation: "La lettre Thâ' (ث) a trois points au-dessus." },
    { question: "Quelle lettre a un point au milieu : ج ح خ ?", options: ["ح", "خ", "ج", "Aucune"], correctIndex: 2, explanation: "Le Jîm (ج) a un point au milieu de sa forme." },
    { question: "Parmi ces lettres, laquelle est qui ne s'attache pas ?", options: ["ب", "د", "ل", "ك"], correctIndex: 1, explanation: "Le Dâl (د) est une lettre qui ne s'attache pas : elle ne se lie pas à la lettre suivante." },
    { question: "Quelle est la première lettre de l'alphabet arabe ?", options: ["ب", "ا", "ع", "و"], correctIndex: 1, explanation: "L'Alif (ا) est la première lettre de l'alphabet arabe." },
    { question: "Les lettres ص et ض se distinguent par :", options: ["La taille", "Le nombre de points", "La couleur", "La position"], correctIndex: 1, explanation: "Sâd (ص) n'a pas de point, Dâd (ض) a un point au-dessus." },
    { question: "Comment se prononce la lettre خ ?", options: ["Comme un 'k'", "Comme la raclement de gorge", "Comme un 'h' léger", "Comme un 'g'"], correctIndex: 1, explanation: "Le Khâ' (خ) se prononce comme la raclement de gorge ou le 'ch' allemand dans 'Bach'." },
    { question: "Quel groupe de lettres partage la même forme de base ?", options: ["ب ج د", "ب ت ث", "ا ل ك", "ف ع غ"], correctIndex: 1, explanation: "Les lettres ب ت ث partagent la même forme de base et se distinguent par leurs points." },
    { question: "Quelle lettre est-ce : ع ?", options: ["Ghayn", "'Ayn", "Fâ'", "Qâf"], correctIndex: 1, explanation: "C'est la lettre 'Ayn (ع), un son guttural propre à l'arabe." },
    { question: "Combien y a-t-il de lettres qui ne s'attachent pas ?", options: ["4", "5", "6", "8"], correctIndex: 2, explanation: "Il y a 6 lettres qui ne s'attachent pas : ا د ذ ر ز و." },
  ],
  dictation: [
    { word: "و", transliteration: "Wâw", options: ["و", "ر", "ز", "د"], correctIndex: 0 },
    { word: "ب", transliteration: "Bâ'", options: ["ت", "ب", "ث", "ن"], correctIndex: 1 },
    { word: "ر", transliteration: "Râ'", options: ["ز", "د", "ر", "و"], correctIndex: 2 },
    { word: "ح", transliteration: "Hâ' (guttural)", options: ["خ", "ج", "ح", "ه"], correctIndex: 2 },
    { word: "س", transliteration: "Sîn", options: ["ش", "ص", "س", "ض"], correctIndex: 2 },
    { word: "ش", transliteration: "Shîn", options: ["س", "ش", "ص", "ث"], correctIndex: 1 },
    { word: "ع", transliteration: "'Ayn", options: ["غ", "ف", "ع", "ق"], correctIndex: 2 },
    { word: "ف", transliteration: "Fâ'", options: ["ق", "ف", "غ", "ك"], correctIndex: 1 },
    { word: "ك", transliteration: "Kâf", options: ["ل", "ك", "ق", "ف"], correctIndex: 1 },
    { word: "ي", transliteration: "Yâ'", options: ["و", "ن", "ي", "ب"], correctIndex: 2 },
  ],
};

// ─── Leçon 2 : Les formes des lettres ───
const lesson2: Lesson = {
  id: 2,
  title: "Les formes des lettres",
  subtitle: "Début, milieu et fin de mot",
  icon: "✍️",
  theory: [
    {
      title: "Les 4 formes de chaque lettre",
      content: "En arabe, chaque lettre change de forme selon sa position dans le mot. Il existe 4 formes :\n\n1. **Seule** : la lettre seule\n2. **Début** : au début du mot (liée à la lettre suivante)\n3. **Milieu** : au milieu du mot (liée des deux côtés)\n4. **Fin** : à la fin du mot (liée à la lettre précédente)\n\nLa bonne nouvelle : le corps de la lettre reste reconnaissable. Seules les liaisons changent.",
      tip: "La clé est de reconnaître le « squelette » de la lettre. Les points et la forme générale restent toujours les mêmes.",
    },
    {
      title: "Tableaux des formes — Groupe 1",
      content: "Voici les formes des premières familles de lettres :",
      formsTable: [
        { letter: "ب", name: "Bâ'", isolated: "ب", initial: "بـ", medial: "ـبـ", final: "ـب" },
        { letter: "ت", name: "Tâ'", isolated: "ت", initial: "تـ", medial: "ـتـ", final: "ـت" },
        { letter: "ث", name: "Thâ'", isolated: "ث", initial: "ثـ", medial: "ـثـ", final: "ـث" },
        { letter: "ج", name: "Jîm", isolated: "ج", initial: "جـ", medial: "ـجـ", final: "ـج" },
        { letter: "ح", name: "Hâ'", isolated: "ح", initial: "حـ", medial: "ـحـ", final: "ـح" },
        { letter: "خ", name: "Khâ'", isolated: "خ", initial: "خـ", medial: "ـخـ", final: "ـخ" },
      ],
    },
    {
      title: "Tableaux des formes — Groupe 2",
      content: "Les lettres qui ne s'attachent pas n'ont que 2 formes (isolée et finale) car elles ne se connectent jamais à gauche :",
      formsTable: [
        { letter: "د", name: "Dâl", isolated: "د", initial: "د", medial: "ـد", final: "ـد" },
        { letter: "ذ", name: "Dhâl", isolated: "ذ", initial: "ذ", medial: "ـذ", final: "ـذ" },
        { letter: "ر", name: "Râ'", isolated: "ر", initial: "ر", medial: "ـر", final: "ـر" },
        { letter: "ز", name: "Zây", isolated: "ز", initial: "ز", medial: "ـز", final: "ـز" },
        { letter: "و", name: "Wâw", isolated: "و", initial: "و", medial: "ـو", final: "ـو" },
        { letter: "ا", name: "Alif", isolated: "ا", initial: "ا", medial: "ـا", final: "ـا" },
      ],
    },
    {
      title: "Tableaux des formes — Groupe 3",
      content: "Les autres lettres liantes :",
      formsTable: [
        { letter: "س", name: "Sîn", isolated: "س", initial: "سـ", medial: "ـسـ", final: "ـس" },
        { letter: "ش", name: "Shîn", isolated: "ش", initial: "شـ", medial: "ـشـ", final: "ـش" },
        { letter: "ص", name: "Sâd", isolated: "ص", initial: "صـ", medial: "ـصـ", final: "ـص" },
        { letter: "ض", name: "Dâd", isolated: "ض", initial: "ضـ", medial: "ـضـ", final: "ـض" },
        { letter: "ط", name: "Tâ'", isolated: "ط", initial: "طـ", medial: "ـطـ", final: "ـط" },
        { letter: "ظ", name: "Dhâ'", isolated: "ظ", initial: "ظـ", medial: "ـظـ", final: "ـظ" },
        { letter: "ع", name: "'Ayn", isolated: "ع", initial: "عـ", medial: "ـعـ", final: "ـع" },
        { letter: "غ", name: "Ghayn", isolated: "غ", initial: "غـ", medial: "ـغـ", final: "ـغ" },
        { letter: "ف", name: "Fâ'", isolated: "ف", initial: "فـ", medial: "ـفـ", final: "ـف" },
        { letter: "ق", name: "Qâf", isolated: "ق", initial: "قـ", medial: "ـقـ", final: "ـق" },
        { letter: "ك", name: "Kâf", isolated: "ك", initial: "كـ", medial: "ـكـ", final: "ـك" },
        { letter: "ل", name: "Lâm", isolated: "ل", initial: "لـ", medial: "ـلـ", final: "ـل" },
        { letter: "م", name: "Mîm", isolated: "م", initial: "مـ", medial: "ـمـ", final: "ـم" },
        { letter: "ن", name: "Nûn", isolated: "ن", initial: "نـ", medial: "ـنـ", final: "ـن" },
        { letter: "ه", name: "Hâ'", isolated: "ه", initial: "هـ", medial: "ـهـ", final: "ـه" },
        { letter: "ي", name: "Yâ'", isolated: "ي", initial: "يـ", medial: "ـيـ", final: "ـي" },
      ],
    },
    {
      title: "Exemple de décomposition d'un mot",
      content: "Prenons le mot **بَيْت** (bayt = maison) :\n\n• **بـ** → Bâ' en au début (liée à droite)\n• **ـيـ** → Yâ' en au milieu (liée des deux côtés)\n• **ـت** → Tâ' en à la fin (liée à gauche uniquement)\n\nChaque lettre garde ses points distinctifs : c'est ainsi qu'on la reconnaît quelle que soit sa forme.",
      arabicExamples: [
        { arabic: "بَيْتٌ", transliteration: "bayt", meaning: "maison" },
        { arabic: "كِتَابٌ", transliteration: "kitâb", meaning: "livre" },
        { arabic: "جَمَلٌ", transliteration: "jamal", meaning: "chameau" },
        { arabic: "دَرْسٌ", transliteration: "dars", meaning: "leçon" },
        { arabic: "شَمْسٌ", transliteration: "shams", meaning: "soleil" },
      ],
    },
  ],
  qcm: [
    { question: "Combien de formes peut prendre une lettre arabe liante ?", options: ["2", "3", "4", "5"], correctIndex: 2, explanation: "Une lettre liante a 4 formes : isolée, initiale, médiane et finale." },
    { question: "Combien de formes ont les lettres qui ne s'attachent pas ?", options: ["1", "2", "3", "4"], correctIndex: 1, explanation: "Les lettres qui ne s'attachent pas ont 2 formes : isolée et finale (attachée à la lettre précédente)." },
    { question: "Quelle est la forme du début de ب ?", options: ["ب", "بـ", "ـبـ", "ـب"], correctIndex: 1, explanation: "La forme du début de Bâ' est بـ (liée à la lettre suivante)." },
    { question: "Dans le mot بَيْت, quelle position occupe la lettre ي ?", options: ["Seule", "Début", "Milieu", "Fin"], correctIndex: 2, explanation: "Dans بيت, le Yâ' est en au milieu, lié des deux côtés." },
    { question: "Quelle lettre est qui ne s'attache pas ?", options: ["ب", "ر", "ل", "ن"], correctIndex: 1, explanation: "Le Râ' (ر) est une lettre qui ne s'attache pas." },
    { question: "La forme de la fin de ج est :", options: ["جـ", "ـجـ", "ـج", "ج"], correctIndex: 2, explanation: "La forme de la fin de Jîm est ـج (liée à la lettre précédente)." },
    { question: "Pourquoi les lettres qui ne s'attachent pas n'ont-elles que 2 formes ?", options: ["Elles sont trop petites", "Elles ne se connectent jamais à la lettre suivante", "Elles n'existent qu'en fin de mot", "Elles n'ont pas de points"], correctIndex: 1, explanation: "Les lettres qui ne s'attachent pas ne se connectent jamais à gauche (à la lettre suivante), donc elles n'ont pas de forme du début ou médiane distincte." },
    { question: "Quelle est la forme du milieu de ع ?", options: ["عـ", "ـع", "ـعـ", "ع"], correctIndex: 2, explanation: "La forme du milieu de 'Ayn est ـعـ (liée des deux côtés)." },
    { question: "Dans le mot كِتَاب, la lettre ا est en position :", options: ["Début", "Milieu", "Fin", "Seule"], correctIndex: 1, explanation: "L'Alif dans كتاب est entre le Tâ' et le Bâ', mais comme elle est qui ne s'attache pas, elle garde sa forme seule/finale." },
    { question: "Quelle information reste constante quelle que soit la forme d'une lettre ?", options: ["La taille", "Les points", "La largeur", "La couleur"], correctIndex: 1, explanation: "Les points (nombre et position) restent toujours les mêmes, c'est ce qui permet d'identifier la lettre." },
  ],
  dictation: [
    { word: "لـ", transliteration: "Lâm initiale", options: ["لـ", "ل", "ـلـ", "ـل"], correctIndex: 0 },
    { word: "ـتـ", transliteration: "Tâ' au milieu", options: ["تـ", "ت", "ـتـ", "ـت"], correctIndex: 2 },
    { word: "ـحـ", transliteration: "Hâ' médiane", options: ["حـ", "ح", "ـحـ", "ـح"], correctIndex: 2 },
    { word: "سـ", transliteration: "Sîn initiale", options: ["ـسـ", "سـ", "ـس", "س"], correctIndex: 1 },
    { word: "ـكـ", transliteration: "Kâf médiane", options: ["كـ", "ك", "ـكـ", "ـك"], correctIndex: 2 },
    { word: "ـن", transliteration: "Nûn finale", options: ["نـ", "ن", "ـنـ", "ـن"], correctIndex: 3 },
    { word: "هـ", transliteration: "Hâ' initiale", options: ["هـ", "ه", "ـهـ", "ـه"], correctIndex: 0 },
    { word: "ـمـ", transliteration: "Mîm médiane", options: ["مـ", "م", "ـمـ", "ـم"], correctIndex: 2 },
    { word: "فـ", transliteration: "Fâ' au début", options: ["ـف", "ف", "فـ", "ـفـ"], correctIndex: 2 },
    { word: "ـي", transliteration: "Yâ' à la fin", options: ["يـ", "ي", "ـيـ", "ـي"], correctIndex: 3 },
  ],
};

// ─── Leçon 3 : Les voyelles courtes ───
const lesson3: Lesson = {
  id: 3,
  title: "Les voyelles courtes",
  subtitle: "Fatha, Damma, Kasra et Soukoun",
  icon: "🎵",
  theory: [
    {
      title: "Les voyelles en arabe",
      content: "En arabe, les voyelles ne sont pas des lettres séparées comme en français. Elles sont représentées par de petits signes (diacritiques) placés au-dessus ou en dessous des consonnes. Il existe 3 voyelles courtes et 1 signe d'absence de voyelle :\n\n• **Fatha** (  َ ) : petit trait oblique AU-DESSUS → son « a »\n• **Damma** (  ُ ) : petit wâw AU-DESSUS → son « ou »\n• **Kasra** (  ِ ) : petit trait oblique EN DESSOUS → son « i »\n• **Soukoun** (  ْ ) : petit cercle AU-DESSUS → pas de voyelle (la consonne est « morte »)",
      tip: "La Fatha est le son le plus fréquent en arabe. Le Soukoun indique que la consonne se prononce seule, sans voyelle.",
    },
    {
      title: "La Fatha — Son « a »",
      content: "La Fatha est un petit trait oblique placé au-dessus de la lettre. Elle donne le son « a » bref. Exemples :",
      arabicExamples: [
        { arabic: "بَ", transliteration: "ba", meaning: "bâ' + fatha" },
        { arabic: "تَ", transliteration: "ta", meaning: "tâ' + fatha" },
        { arabic: "جَ", transliteration: "ja", meaning: "jîm + fatha" },
        { arabic: "سَ", transliteration: "sa", meaning: "sîn + fatha" },
        { arabic: "كَ", transliteration: "ka", meaning: "kâf + fatha" },
      ],
    },
    {
      title: "La Damma — Son « ou »",
      content: "La Damma est un petit signe en forme de wâw placé au-dessus de la lettre. Elle donne le son « ou » bref :",
      arabicExamples: [
        { arabic: "بُ", transliteration: "bou", meaning: "bâ' + damma" },
        { arabic: "تُ", transliteration: "tou", meaning: "tâ' + damma" },
        { arabic: "جُ", transliteration: "jou", meaning: "jîm + damma" },
        { arabic: "سُ", transliteration: "sou", meaning: "sîn + damma" },
        { arabic: "كُ", transliteration: "kou", meaning: "kâf + damma" },
      ],
    },
    {
      title: "La Kasra — Son « i »",
      content: "La Kasra est un petit trait oblique placé en dessous de la lettre. Elle donne le son « i » bref :",
      arabicExamples: [
        { arabic: "بِ", transliteration: "bi", meaning: "bâ' + kasra" },
        { arabic: "تِ", transliteration: "ti", meaning: "tâ' + kasra" },
        { arabic: "جِ", transliteration: "ji", meaning: "jîm + kasra" },
        { arabic: "سِ", transliteration: "si", meaning: "sîn + kasra" },
        { arabic: "كِ", transliteration: "ki", meaning: "kâf + kasra" },
      ],
    },
    {
      title: "Le Soukoun — Absence de voyelle",
      content: "Le Soukoun (petit rond au-dessus) indique que la consonne n'est suivie d'aucune voyelle. On dit que la lettre est « quiescente » ou « morte ». Exemple : dans أَبْ (ab), le Bâ' porte un Soukoun — il se prononce juste « b » sans voyelle après.",
      arabicExamples: [
        { arabic: "أَبْ", transliteration: "ab", meaning: "père (sans tanwîn)" },
        { arabic: "مِنْ", transliteration: "min", meaning: "de / depuis" },
        { arabic: "قَدْ", transliteration: "qad", meaning: "certes / déjà" },
      ],
    },
  ],
  qcm: [
    { question: "Quel signe représente le son « a » ?", options: ["Damma", "Kasra", "Fatha", "Soukoun"], correctIndex: 2, explanation: "La Fatha (  َ ) donne le son « a »." },
    { question: "Où se place la Kasra ?", options: ["Au-dessus de la lettre", "En dessous de la lettre", "À droite", "À gauche"], correctIndex: 1, explanation: "La Kasra se place en dessous de la lettre." },
    { question: "Quel son donne la Damma ?", options: ["a", "i", "ou", "Pas de son"], correctIndex: 2, explanation: "La Damma donne le son « ou »." },
    { question: "Que signifie le Soukoun ?", options: ["Son 'a'", "Son 'ou'", "Son 'i'", "Pas de voyelle"], correctIndex: 3, explanation: "Le Soukoun indique l'absence de voyelle après la consonne." },
    { question: "Comment se lit بَ ?", options: ["bi", "bou", "ba", "b"], correctIndex: 2, explanation: "Bâ' avec une Fatha se lit « ba »." },
    { question: "Comment se lit كُ ?", options: ["ka", "ki", "kou", "k"], correctIndex: 2, explanation: "Kâf avec une Damma se lit « kou »." },
    { question: "Comment se lit سِ ?", options: ["sa", "si", "sou", "s"], correctIndex: 1, explanation: "Sîn avec une Kasra se lit « si »." },
    { question: "Comment se lit جْ ?", options: ["ja", "ji", "jou", "j (sans voyelle)"], correctIndex: 3, explanation: "Jîm avec un Soukoun se prononce « j » seul, sans voyelle." },
    { question: "Combien de voyelles courtes existe-t-il en arabe ?", options: ["2", "3", "4", "5"], correctIndex: 1, explanation: "Il y a 3 voyelles courtes : Fatha (a), Damma (ou), Kasra (i). Le Soukoun n'est pas une voyelle." },
    { question: "La Fatha se place :", options: ["En dessous", "Au-dessus", "À côté", "Devant"], correctIndex: 1, explanation: "La Fatha est un petit trait placé au-dessus de la lettre." },
  ],
  dictation: [
    { word: "بَ", transliteration: "ba", options: ["بَ", "بُ", "بِ", "بْ"], correctIndex: 0 },
    { word: "تُ", transliteration: "tou", options: ["تَ", "تُ", "تِ", "تْ"], correctIndex: 1 },
    { word: "سِ", transliteration: "si", options: ["سَ", "سُ", "سِ", "سْ"], correctIndex: 2 },
    { word: "كَ", transliteration: "ka", options: ["كِ", "كُ", "كْ", "كَ"], correctIndex: 3 },
    { word: "جُ", transliteration: "jou", options: ["جَ", "جُ", "جِ", "جْ"], correctIndex: 1 },
    { word: "فَ", transliteration: "fa", options: ["فَ", "فُ", "فِ", "فْ"], correctIndex: 0 },
    { word: "نِ", transliteration: "ni", options: ["نَ", "نُ", "نِ", "نْ"], correctIndex: 2 },
    { word: "لُ", transliteration: "lou", options: ["لَ", "لُ", "لِ", "لْ"], correctIndex: 1 },
    { word: "مْ", transliteration: "m (soukoun)", options: ["مَ", "مُ", "مِ", "مْ"], correctIndex: 3 },
    { word: "عَ", transliteration: "'a", options: ["عَ", "عُ", "عِ", "عْ"], correctIndex: 0 },
  ],
};

// ─── Leçon 4 : Lecture de syllabes ───
const lesson4: Lesson = {
  id: 4,
  title: "Lecture de syllabes",
  subtitle: "Combinaison lettres + voyelles",
  icon: "🔤",
  theory: [
    {
      title: "Former des syllabes",
      content: "Une syllabe arabe de base est composée d'une consonne + une voyelle courte. C'est le bloc de construction fondamental de la lecture arabe.\n\n• Consonne + Fatha = syllabe en « a » (بَ = ba)\n• Consonne + Damma = syllabe en « ou » (بُ = bou)\n• Consonne + Kasra = syllabe en « i » (بِ = bi)\n\nEn enchaînant plusieurs syllabes, on forme des mots !",
    },
    {
      title: "Syllabes ouvertes (CV)",
      content: "La syllabe la plus simple est une consonne suivie d'une voyelle (syllabe « ouverte »). Entraînez-vous à lire ces combinaisons :",
      arabicExamples: [
        { arabic: "بَ تَ ثَ", transliteration: "ba ta tha", meaning: "avec Fatha" },
        { arabic: "جُ حُ خُ", transliteration: "jou hou khou", meaning: "avec Damma" },
        { arabic: "دِ ذِ رِ", transliteration: "di dhi ri", meaning: "avec Kasra" },
        { arabic: "سَ شَ صَ", transliteration: "sa sha ṣa", meaning: "avec Fatha" },
        { arabic: "طُ ظُ عُ", transliteration: "ṭou ḍhou 'ou", meaning: "avec Damma" },
      ],
    },
    {
      title: "Syllabes fermées (CVC)",
      content: "Une syllabe fermée se compose de : consonne + voyelle + consonne avec Soukoun.\n\nExemple : بَدْ (bad) = بَ (ba) + دْ (d sans voyelle)\n\nLe Soukoun « ferme » la syllabe en ajoutant une consonne finale non voyellée.",
      arabicExamples: [
        { arabic: "بَدْ", transliteration: "bad", meaning: "syllabe fermée" },
        { arabic: "كَتْ", transliteration: "kat", meaning: "syllabe fermée" },
        { arabic: "مِنْ", transliteration: "min", meaning: "de / depuis" },
        { arabic: "قُلْ", transliteration: "qoul", meaning: "dis !" },
        { arabic: "سِرْ", transliteration: "sir", meaning: "marche !" },
      ],
    },
    {
      title: "Enchaîner les syllabes",
      content: "Pour lire un mot, il suffit de décomposer syllabe par syllabe, de droite à gauche :\n\n**كَتَبَ** (kataba = il a écrit) :\n• كَ (ka) + تَ (ta) + بَ (ba) → ka-ta-ba\n\n**جَلَسَ** (jalasa = il s'est assis) :\n• جَ (ja) + لَ (la) + سَ (sa) → ja-la-sa",
      arabicExamples: [
        { arabic: "كَتَبَ", transliteration: "kataba", meaning: "il a écrit" },
        { arabic: "جَلَسَ", transliteration: "jalasa", meaning: "il s'est assis" },
        { arabic: "ذَهَبَ", transliteration: "dhahaba", meaning: "il est parti" },
        { arabic: "فَتَحَ", transliteration: "fataḥa", meaning: "il a ouvert" },
        { arabic: "نَصَرَ", transliteration: "naṣara", meaning: "il a aidé" },
      ],
      tip: "Lisez lentement, syllabe par syllabe. La vitesse viendra avec la pratique !",
    },
  ],
  qcm: [
    { question: "Comment se lit بَ + تَ ?", options: ["bit", "bat", "bata", "bita"], correctIndex: 2, explanation: "بَ (ba) + تَ (ta) = ba-ta." },
    { question: "Quel type de syllabe est بَدْ ?", options: ["Ouverte", "Fermée", "Longue", "Double"], correctIndex: 1, explanation: "بَدْ est une syllabe fermée (CVC) : consonne + voyelle + consonne avec soukoun." },
    { question: "Comment décomposer كَتَبَ ?", options: ["ka-ta-ba", "kat-ba", "k-ataba", "kata-ba"], correctIndex: 0, explanation: "كَتَبَ se décompose en 3 syllabes ouvertes : كَ (ka) + تَ (ta) + بَ (ba)." },
    { question: "Quel son donne جُ ?", options: ["ja", "ji", "jou", "j"], correctIndex: 2, explanation: "Jîm avec Damma = jou." },
    { question: "Dans مِنْ, le Nûn porte :", options: ["Une Fatha", "Une Damma", "Une Kasra", "Un Soukoun"], correctIndex: 3, explanation: "Le Nûn dans مِنْ porte un Soukoun : il se prononce « n » sans voyelle." },
    { question: "Comment se lit فَتَحَ ?", options: ["fitaḥ", "fataḥa", "foutaḥ", "fatḥ"], correctIndex: 1, explanation: "فَتَحَ = fa-ta-ḥa (3 syllabes ouvertes)." },
    { question: "Quelle est la différence entre سَ et سِ ?", options: ["La lettre est différente", "La voyelle change : 'a' vs 'i'", "L'une est longue, l'autre courte", "Aucune"], correctIndex: 1, explanation: "سَ = sa (fatha) et سِ = si (kasra). La consonne est la même, seule la voyelle diffère." },
    { question: "Comment se lit قُلْ ?", options: ["qal", "qil", "qoul", "qol"], correctIndex: 2, explanation: "قُلْ = qoul (Qâf + damma + Lâm avec soukoun)." },
    { question: "Combien de syllabes dans ذَهَبَ ?", options: ["1", "2", "3", "4"], correctIndex: 2, explanation: "ذَهَبَ = dha-ha-ba, soit 3 syllabes ouvertes." },
    { question: "Pour lire l'arabe, on commence par :", options: ["La gauche", "La droite", "Le milieu", "N'importe où"], correctIndex: 1, explanation: "L'arabe se lit de droite à gauche." },
  ],
  dictation: [
    { word: "كَتَبَ", transliteration: "kataba (il a écrit)", options: ["كَتَبَ", "كُتِبَ", "كَتْبَ", "كِتَبَ"], correctIndex: 0 },
    { word: "جَلَسَ", transliteration: "jalasa (il s'est assis)", options: ["جُلِسَ", "جَلَسَ", "جَلْسَ", "جِلَسَ"], correctIndex: 1 },
    { word: "ذَهَبَ", transliteration: "dhahaba (il est parti)", options: ["ذَهَبَ", "ذُهِبَ", "ذَهْبَ", "ذِهَبَ"], correctIndex: 0 },
    { word: "فَتَحَ", transliteration: "fataḥa (il a ouvert)", options: ["فُتِحَ", "فَتْحَ", "فَتَحَ", "فِتَحَ"], correctIndex: 2 },
    { word: "نَصَرَ", transliteration: "naṣara (il a aidé)", options: ["نَصَرَ", "نُصِرَ", "نَصْرَ", "نِصَرَ"], correctIndex: 0 },
    { word: "مِنْ", transliteration: "min (de/depuis)", options: ["مَنْ", "مِنْ", "مُنْ", "مِنَ"], correctIndex: 1 },
    { word: "قُلْ", transliteration: "qoul (dis !)", options: ["قَلْ", "قِلْ", "قُلْ", "قَلَ"], correctIndex: 2 },
    { word: "بَدَأَ", transliteration: "bada'a (il a commencé)", options: ["بَدَأَ", "بُدِأَ", "بَدْأَ", "بِدَأَ"], correctIndex: 0 },
    { word: "سَمِعَ", transliteration: "sami'a (il a entendu)", options: ["سَمَعَ", "سَمِعَ", "سُمِعَ", "سِمِعَ"], correctIndex: 1 },
    { word: "عَلِمَ", transliteration: "'alima (il a su)", options: ["عُلِمَ", "عَلَمَ", "عَلِمَ", "عِلِمَ"], correctIndex: 2 },
  ],
};

// ─── Leçon 5 : Les voyelles longues ───
const lesson5: Lesson = {
  id: 5,
  title: "Les voyelles longues",
  subtitle: "Alif, Waw et Ya comme prolongation",
  icon: "🔊",
  theory: [
    {
      title: "Voyelles courtes vs voyelles longues",
      content: "En arabe, chaque voyelle courte a un équivalent long qui dure environ 2 fois plus longtemps :\n\n• **Fatha + Alif** (ـَا) → â long (comme dans « pâte »)\n• **Damma + Wâw** (ـُو) → û long (comme dans « route »)\n• **Kasra + Yâ'** (ـِي) → î long (comme dans « île »)\n\nLa voyelle longue est formée par la voyelle courte + la lettre de prolongation correspondante.",
      tip: "Les lettres Alif (ا), Wâw (و) et Yâ' (ي) jouent ici un double rôle : elles sont à la fois des consonnes ET des supports de voyelles longues.",
    },
    {
      title: "Le â long (Fatha + Alif)",
      content: "Quand une lettre porte une Fatha et est suivie d'un Alif, le son « a » est prolongé :",
      arabicExamples: [
        { arabic: "بَابٌ", transliteration: "bâbun", meaning: "porte" },
        { arabic: "كِتَابٌ", transliteration: "kitâbun", meaning: "livre" },
        { arabic: "نَامَ", transliteration: "nâma", meaning: "il a dormi" },
        { arabic: "قَالَ", transliteration: "qâla", meaning: "il a dit" },
        { arabic: "جَاءَ", transliteration: "jâ'a", meaning: "il est venu" },
      ],
    },
    {
      title: "Le û long (Damma + Wâw)",
      content: "Quand une lettre porte une Damma et est suivie d'un Wâw, le son « ou » est prolongé :",
      arabicExamples: [
        { arabic: "نُورٌ", transliteration: "nûrun", meaning: "lumière" },
        { arabic: "سُورٌ", transliteration: "sûrun", meaning: "mur / rempart" },
        { arabic: "يَقُولُ", transliteration: "yaqûlu", meaning: "il dit" },
        { arabic: "رَسُولٌ", transliteration: "rasûlun", meaning: "messager" },
        { arabic: "دُرُوسٌ", transliteration: "durûsun", meaning: "leçons" },
      ],
    },
    {
      title: "Le î long (Kasra + Yâ')",
      content: "Quand une lettre porte une Kasra et est suivie d'un Yâ', le son « i » est prolongé :",
      arabicExamples: [
        { arabic: "كَبِيرٌ", transliteration: "kabîrun", meaning: "grand" },
        { arabic: "صَغِيرٌ", transliteration: "ṣaghîrun", meaning: "petit" },
        { arabic: "جَمِيلٌ", transliteration: "jamîlun", meaning: "beau" },
        { arabic: "طَرِيقٌ", transliteration: "ṭarîqun", meaning: "chemin" },
        { arabic: "سَعِيدٌ", transliteration: "sa'îdun", meaning: "heureux" },
      ],
    },
  ],
  qcm: [
    { question: "Quelle lettre sert de support au â long ?", options: ["و", "ي", "ا", "ه"], correctIndex: 2, explanation: "L'Alif (ا) est le support du â long." },
    { question: "Comment se forme le û long ?", options: ["Fatha + Alif", "Damma + Wâw", "Kasra + Yâ'", "Damma + Alif"], correctIndex: 1, explanation: "Le û long est formé par Damma + Wâw (ـُو)." },
    { question: "Dans le mot كِتَاب, où est la voyelle longue ?", options: ["كِـ", "ـتَا", "ـاب", "Il n'y en a pas"], correctIndex: 1, explanation: "La voyelle longue est dans ـتَاب : le Tâ' avec Fatha suivi de l'Alif donne « tâ »." },
    { question: "Comment se lit نُور ?", options: ["nar", "nîr", "nûr", "nawr"], correctIndex: 2, explanation: "نُور = nûr (Nûn + damma + Wâw = nû, puis Râ')." },
    { question: "Quelle voyelle longue est dans جَمِيل ?", options: ["â", "û", "î", "Aucune"], correctIndex: 2, explanation: "Le î long est dans جَمِيل : Mîm + kasra + Yâ' = mî." },
    { question: "La voyelle longue dure environ :", options: ["Pareil que la courte", "2 fois plus", "3 fois plus", "4 fois plus"], correctIndex: 1, explanation: "La voyelle longue dure environ 2 fois plus longtemps que la voyelle courte." },
    { question: "Comment se lit قَالَ ?", options: ["qala", "qâla", "qîla", "qûla"], correctIndex: 1, explanation: "قَالَ = qâ-la : le Qâf avec fatha + Alif donne le â long." },
    { question: "Quel mot contient un û long ?", options: ["بَابٌ", "كَبِيرٌ", "رَسُولٌ", "قَلَمٌ"], correctIndex: 2, explanation: "رَسُولٌ contient un û long (Sîn + damma + Wâw)." },
    { question: "Comment se lit صَغِير ?", options: ["ṣaghîr", "ṣughîr", "ṣaghûr", "ṣaghir"], correctIndex: 0, explanation: "صَغِير = ṣa-ghîr, avec un î long." },
    { question: "Les 3 lettres de prolongation sont :", options: ["ب ت ث", "ا و ي", "ج ح خ", "س ش ص"], correctIndex: 1, explanation: "Les 3 lettres de prolongation (madd) sont Alif (ا), Wâw (و) et Yâ' (ي)." },
  ],
  dictation: [
    { word: "بَابٌ", transliteration: "bâbun (porte)", options: ["بَبْ", "بَابٌ", "بُوب", "بِيب"], correctIndex: 1 },
    { word: "نُورٌ", transliteration: "nûrun (lumière)", options: ["نَار", "نِير", "نُورٌ", "نَوْر"], correctIndex: 2 },
    { word: "كَبِيرٌ", transliteration: "kabîrun (grand)", options: ["كَبَر", "كَبُور", "كَبِيرٌ", "كُبُر"], correctIndex: 2 },
    { word: "قَالَ", transliteration: "qâla (il a dit)", options: ["قَلَ", "قَالَ", "قُولَ", "قِيلَ"], correctIndex: 1 },
    { word: "نُجُومٌ", transliteration: "nujûmun (étoiles)", options: ["نَجَم", "نُجُومٌ", "نَجِيم", "نُجَم"], correctIndex: 1 },
    { word: "جَمِيلٌ", transliteration: "jamîlun (beau)", options: ["جَمَل", "جَمُول", "جَمِيلٌ", "جُمُل"], correctIndex: 2 },
    { word: "نَامَ", transliteration: "nâma (il a dormi)", options: ["نَمْ", "نَامَ", "نُوم", "نِيم"], correctIndex: 1 },
    { word: "طَرِيقٌ", transliteration: "ṭarîqun (chemin)", options: ["طَرَق", "طَرُوق", "طَرِيقٌ", "طُرُق"], correctIndex: 2 },
    { word: "سَعِيدٌ", transliteration: "sa'îdun (heureux)", options: ["سَعَد", "سَعُود", "سَعِيدٌ", "سُعُد"], correctIndex: 2 },
    { word: "دُرُوسٌ", transliteration: "durûsun (leçons)", options: ["دَرَس", "دُرُوسٌ", "دَرِيس", "دِرَاس"], correctIndex: 1 },
  ],
};

// ─── Leçon 6 : Lecture de mots simples ───
const lesson6: Lesson = {
  id: 6,
  title: "Lecture de mots simples",
  subtitle: "Premiers mots arabes",
  icon: "📝",
  theory: [
    {
      title: "Mettre en pratique",
      content: "Vous connaissez maintenant les lettres, leurs formes, les voyelles courtes et longues. Il est temps de lire vos premiers mots complets ! La méthode est toujours la même :\n\n1. Identifier chaque lettre de droite à gauche\n2. Lire la voyelle de chaque lettre\n3. Assembler les syllabes\n4. Prononcer le mot entier",
    },
    {
      title: "Mots de 2-3 lettres",
      content: "Commençons par des mots courts et fréquents :",
      arabicExamples: [
        { arabic: "أَبٌ", transliteration: "abun", meaning: "père" },
        { arabic: "أُمٌّ", transliteration: "ummun", meaning: "mère" },
        { arabic: "أَخٌ", transliteration: "akhun", meaning: "frère" },
        { arabic: "بَابٌ", transliteration: "bâbun", meaning: "porte" },
        { arabic: "دَمٌ", transliteration: "damun", meaning: "sang" },
        { arabic: "يَدٌ", transliteration: "yadun", meaning: "main" },
        { arabic: "حُبٌّ", transliteration: "ḥubbun", meaning: "amour" },
        { arabic: "قَلْبٌ", transliteration: "qalbun", meaning: "cœur" },
      ],
    },
    {
      title: "Mots de la vie quotidienne",
      content: "Voici des mots utiles pour enrichir votre vocabulaire :",
      arabicExamples: [
        { arabic: "كِتَابٌ", transliteration: "kitâbun", meaning: "livre" },
        { arabic: "قَلَمٌ", transliteration: "qalamun", meaning: "stylo" },
        { arabic: "بَيْتٌ", transliteration: "baytun", meaning: "maison" },
        { arabic: "مَاءٌ", transliteration: "mâ'un", meaning: "eau" },
        { arabic: "خُبْزٌ", transliteration: "khubzun", meaning: "pain" },
        { arabic: "شَمْسٌ", transliteration: "shamsun", meaning: "soleil" },
        { arabic: "قَمَرٌ", transliteration: "qamarun", meaning: "lune" },
        { arabic: "وَلَدٌ", transliteration: "waladun", meaning: "garçon" },
        { arabic: "بِنْتٌ", transliteration: "bintun", meaning: "fille" },
        { arabic: "رَجُلٌ", transliteration: "rajulun", meaning: "homme" },
      ],
    },
    {
      title: "Les couleurs",
      content: "Un thème amusant pour pratiquer la lecture :",
      arabicExamples: [
        { arabic: "أَبْيَضٌ", transliteration: "abyaḍun", meaning: "blanc" },
        { arabic: "أَسْوَدٌ", transliteration: "aswadun", meaning: "noir" },
        { arabic: "أَحْمَرٌ", transliteration: "aḥmarun", meaning: "rouge" },
        { arabic: "أَخْضَرٌ", transliteration: "akhḍarun", meaning: "vert" },
        { arabic: "أَزْرَقٌ", transliteration: "azraqun", meaning: "bleu" },
      ],
      tip: "Essayez de lire chaque mot lettre par lettre, en vous appuyant sur les voyelles courtes !",
    },
  ],
  qcm: [
    { question: "Que signifie كِتَابٌ ?", options: ["Stylo", "Cahier", "Livre", "Table"], correctIndex: 2, explanation: "كِتَابٌ (kitâb) signifie « livre »." },
    { question: "Comment se lit بَيْتٌ ?", options: ["bayt", "bît", "baytun", "bâtun"], correctIndex: 0, explanation: "بَيْتٌ se lit « bayt » (maison)." },
    { question: "Que signifie شَمْسٌ ?", options: ["Lune", "Étoile", "Soleil", "Ciel"], correctIndex: 2, explanation: "شَمْسٌ (shams) signifie « soleil »." },
    { question: "Que signifie قَمَرٌ ?", options: ["Soleil", "Lune", "Étoile", "Nuage"], correctIndex: 1, explanation: "قَمَرٌ (qamar) signifie « lune »." },
    { question: "Comment se lit مَاءٌ ?", options: ["mî'", "mû'", "mâ'", "maw'"], correctIndex: 2, explanation: "مَاءٌ se lit « mâ' » (eau)." },
    { question: "Que signifie وَلَدٌ ?", options: ["Fille", "Garçon", "Homme", "Femme"], correctIndex: 1, explanation: "وَلَدٌ (walad) signifie « garçon »." },
    { question: "Que signifie أَحْمَرٌ ?", options: ["Bleu", "Vert", "Rouge", "Blanc"], correctIndex: 2, explanation: "أَحْمَرٌ (aḥmar) signifie « rouge »." },
    { question: "Quel mot signifie « pain » ?", options: ["مَاءٌ", "خُبْزٌ", "حَلِيبٌ", "تُفَّاحٌ"], correctIndex: 1, explanation: "خُبْزٌ (khubz) signifie « pain »." },
    { question: "Comment se lit قَلَمٌ ?", options: ["kilam", "qalam", "qulam", "qalîm"], correctIndex: 1, explanation: "قَلَمٌ se lit « qalam » (stylo)." },
    { question: "Que signifie قَلْبٌ ?", options: ["Tête", "Main", "Cœur", "Pied"], correctIndex: 2, explanation: "قَلْبٌ (qalb) signifie « cœur »." },
  ],
  dictation: [
    { word: "أَبٌ", transliteration: "abun (père)", options: ["أَبٌ", "إِبٌ", "أُبٌ", "آبٌ"], correctIndex: 0 },
    { word: "كِتَابٌ", transliteration: "kitâbun (livre)", options: ["كُتُبٌ", "كِتَابٌ", "كَتَبَ", "كَاتِبٌ"], correctIndex: 1 },
    { word: "بَيْتٌ", transliteration: "baytun (maison)", options: ["بَيْتٌ", "بَاتَ", "بِنْتٌ", "بُيُوتٌ"], correctIndex: 0 },
    { word: "شَمْسٌ", transliteration: "shamsun (soleil)", options: ["شَمْسٌ", "قَمَرٌ", "شَمَسَ", "شُمُسٌ"], correctIndex: 0 },
    { word: "مَاءٌ", transliteration: "mâ'un (eau)", options: ["مَعَ", "مَاءٌ", "مَا", "مُوءٌ"], correctIndex: 1 },
    { word: "جَمَلٌ", transliteration: "jamalun (chameau)", options: ["جَمَلٌ", "جِمَالٌ", "جَمِيلٌ", "جَمَّلَ"], correctIndex: 0 },
    { word: "وَلَدٌ", transliteration: "waladun (garçon)", options: ["وَلَدٌ", "وَالِدٌ", "وِلَادَةٌ", "أَوْلَادٌ"], correctIndex: 0 },
    { word: "قَلَمٌ", transliteration: "qalamun (stylo)", options: ["كَلَمٌ", "قَلَمٌ", "قَلِمَ", "قُلُمٌ"], correctIndex: 1 },
    { word: "بِنْتٌ", transliteration: "bintun (fille)", options: ["بَنَتَ", "بِنْتٌ", "بَيْتٌ", "بُنُتٌ"], correctIndex: 1 },
    { word: "رَجُلٌ", transliteration: "rajulun (homme)", options: ["رَجُلٌ", "رِجَالٌ", "رَجَلَ", "رُجُلٌ"], correctIndex: 0 },
  ],
};

// ─── Leçon 7 : Le Tanwîn ───
const lesson7: Lesson = {
  id: 7,
  title: "Le Tanwîn",
  subtitle: "Les doubles voyelles",
  icon: "✨",
  theory: [
    {
      title: "Qu'est-ce que le Tanwîn ?",
      content: "Le Tanwîn (تَنْوِين) est le doublement d'une voyelle courte à la fin d'un mot. Il ajoute un son « n » à la voyelle et indique que le nom est indéfini (comme « un/une » en français).\n\n• **Tanwîn Fatha** (  ً  ) : double Fatha → son « -an »\n• **Tanwîn Damma** (  ٌ  ) : double Damma → son « -oun »\n• **Tanwîn Kasra** (  ٍ  ) : double Kasra → son « -in »",
      tip: "Le Tanwîn Fatha s'accompagne presque toujours d'un Alif support (ـًا), sauf après Tâ' marbûṭa (ة) ou Hamza sur Alif.",
    },
    {
      title: "Le Tanwîn Fatha (-an)",
      content: "Le Tanwîn Fatha donne le son « -an ». On écrit généralement un Alif de support après :",
      arabicExamples: [
        { arabic: "كِتَابًا", transliteration: "kitâban", meaning: "un livre" },
        { arabic: "بَيْتًا", transliteration: "baytan", meaning: "une maison" },
        { arabic: "وَلَدًا", transliteration: "waladan", meaning: "un garçon" },
      ],
    },
    {
      title: "Le Tanwîn Damma (-oun)",
      content: "Le Tanwîn Damma donne le son « -oun » :",
      arabicExamples: [
        { arabic: "كِتَابٌ", transliteration: "kitâboun", meaning: "un livre" },
        { arabic: "رَجُلٌ", transliteration: "rajouloun", meaning: "un homme" },
        { arabic: "بَابٌ", transliteration: "bâboun", meaning: "une porte" },
        { arabic: "قَلَمٌ", transliteration: "qalamoun", meaning: "un stylo" },
        { arabic: "دَرْسٌ", transliteration: "darsoun", meaning: "une leçon" },
      ],
    },
    {
      title: "Le Tanwîn Kasra (-in)",
      content: "Le Tanwîn Kasra donne le son « -in » :",
      arabicExamples: [
        { arabic: "كِتَابٍ", transliteration: "kitâbin", meaning: "un livre" },
        { arabic: "رَجُلٍ", transliteration: "rajoulin", meaning: "un homme" },
        { arabic: "بَيْتٍ", transliteration: "baytin", meaning: "une maison" },
      ],
    },
    {
      title: "Résumé : défini vs indéfini",
      content: "Le Tanwîn marque l'indéfinition. Comparez :\n\n• **كِتَابٌ** (kitâboun) = UN livre (indéfini)\n• **الكِتَابُ** (al-kitâbou) = LE livre (défini, avec l'article « al- »)\n\nNous verrons l'article « al- » dans les leçons suivantes.",
      tip: "Quand vous voyez ٌ ً ٍ à la fin d'un mot, c'est un Tanwîn → le nom est indéfini.",
    },
  ],
  qcm: [
    { question: "Le Tanwîn indique que le nom est :", options: ["Défini", "Indéfini", "Pluriel", "Féminin"], correctIndex: 1, explanation: "Le Tanwîn marque l'indéfinition du nom (comme « un/une » en français)." },
    { question: "Quel son donne le Tanwîn Fatha ?", options: ["-oun", "-in", "-an", "-a"], correctIndex: 2, explanation: "Le Tanwîn Fatha (  ً  ) donne le son « -an »." },
    { question: "Quel son donne le Tanwîn Damma ?", options: ["-an", "-oun", "-in", "-ou"], correctIndex: 1, explanation: "Le Tanwîn Damma (  ٌ  ) donne le son « -oun »." },
    { question: "Comment se lit كِتَابٌ ?", options: ["kitâb", "kitâboun", "kitâban", "kitâbin"], correctIndex: 1, explanation: "كِتَابٌ avec Tanwîn Damma se lit « kitâboun »." },
    { question: "Le Tanwîn Fatha est souvent accompagné de :", options: ["Un Wâw", "Un Yâ'", "Un Alif", "Rien"], correctIndex: 2, explanation: "Le Tanwîn Fatha s'accompagne presque toujours d'un Alif de support (ـًا)." },
    { question: "Comment se lit رَجُلٍ ?", options: ["rajouloun", "rajoulan", "rajoulin", "rajoul"], correctIndex: 2, explanation: "رَجُلٍ avec Tanwîn Kasra se lit « rajoulin »." },
    { question: "Quel Tanwîn dans بَابٌ ?", options: ["Tanwîn Fatha", "Tanwîn Damma", "Tanwîn Kasra", "Pas de Tanwîn"], correctIndex: 1, explanation: "Le signe ٌ est le Tanwîn Damma." },
    { question: "Combien de types de Tanwîn existe-t-il ?", options: ["1", "2", "3", "4"], correctIndex: 2, explanation: "Il y a 3 Tanwîn : Fatha (-an), Damma (-oun), Kasra (-in)." },
    { question: "Le Tanwîn ajoute quel son à la voyelle ?", options: ["m", "l", "n", "r"], correctIndex: 2, explanation: "Le Tanwîn ajoute un son « n » à la voyelle." },
    { question: "Quel est l'équivalent français du Tanwîn ?", options: ["Le/La", "Un/Une", "Ce/Cette", "Mon/Ma"], correctIndex: 1, explanation: "Le Tanwîn marque l'indéfinition, comme « un/une » en français." },
  ],
  dictation: [
    { word: "كِتَابٌ", transliteration: "kitâboun (un livre)", options: ["كِتَابٌ", "كِتَابً", "كِتَابٍ", "كِتَابُ"], correctIndex: 0 },
    { word: "رَجُلًا", transliteration: "rajoulan (un homme, acc.)", options: ["رَجُلٌ", "رَجُلًا", "رَجُلٍ", "رَجُلَ"], correctIndex: 1 },
    { word: "بَيْتٍ", transliteration: "baytin (une maison, gén.)", options: ["بَيْتٌ", "بَيْتًا", "بَيْتٍ", "بَيْتِ"], correctIndex: 2 },
    { word: "قَلَمٌ", transliteration: "qalamoun (un stylo)", options: ["قَلَمٌ", "قَلَمًا", "قَلَمٍ", "قَلَمُ"], correctIndex: 0 },
    { word: "دَرْسًا", transliteration: "darsan (une leçon, acc.)", options: ["دَرْسٌ", "دَرْسًا", "دَرْسٍ", "دَرْسَ"], correctIndex: 1 },
    { word: "بَابٍ", transliteration: "bâbin (une porte, gén.)", options: ["بَابٌ", "بَابًا", "بَابٍ", "بَابِ"], correctIndex: 2 },
    { word: "وَلَدٌ", transliteration: "waladoun (un garçon)", options: ["وَلَدٌ", "وَلَدًا", "وَلَدٍ", "وَلَدُ"], correctIndex: 0 },
    { word: "شَمْسًا", transliteration: "shamsan (un soleil, acc.)", options: ["شَمْسٌ", "شَمْسًا", "شَمْسٍ", "شَمْسَ"], correctIndex: 1 },
    { word: "مَاءٍ", transliteration: "mâ'in (une eau, gén.)", options: ["مَاءٌ", "مَاءً", "مَاءٍ", "مَاءَ"], correctIndex: 2 },
    { word: "نُورٌ", transliteration: "nûroun (une lumière)", options: ["نُورٌ", "نُورًا", "نُورٍ", "نُورُ"], correctIndex: 0 },
  ],
};

// ─── Leçon 8 : La Shadda ───
const lesson8: Lesson = {
  id: 8,
  title: "La Shadda",
  subtitle: "Le redoublement des lettres",
  icon: "💪",
  theory: [
    {
      title: "Qu'est-ce que la Shadda ?",
      content: "La Shadda (  ّ  ) est un petit signe en forme de « w » placé au-dessus d'une lettre. Elle indique que cette lettre est doublée (prononcée deux fois) :\n\n• La première occurrence est « morte » (avec Soukoun)\n• La seconde porte la voyelle indiquée\n\nExemple : **مُحَمَّد** → le Mîm est doublé : muḥam-mad (et non muḥamad).",
      tip: "La Shadda change la signification ! عَلَمَ (il a marqué) ≠ عَلَّمَ (il a enseigné). Prononcez bien le doublement.",
    },
    {
      title: "La Shadda avec les voyelles",
      content: "La Shadda se combine avec les voyelles courtes. La voyelle s'écrit au-dessus ou en dessous de la Shadda :\n\n• Shadda + Fatha : ـَّ (prononcé : consonne doublée + a)\n• Shadda + Damma : ـُّ (prononcé : consonne doublée + ou)\n• Shadda + Kasra : ـِّ (prononcé : consonne doublée + i)",
      arabicExamples: [
        { arabic: "أُمٌّ", transliteration: "ummun", meaning: "une mère" },
        { arabic: "حَقٌّ", transliteration: "ḥaqqun", meaning: "vérité / droit" },
        { arabic: "رَبٌّ", transliteration: "rabbun", meaning: "seigneur" },
        { arabic: "حُبٌّ", transliteration: "ḥubbun", meaning: "amour" },
        { arabic: "شَكٌّ", transliteration: "shakkun", meaning: "doute" },
      ],
    },
    {
      title: "Exemples de mots courants avec Shadda",
      content: "La Shadda est très fréquente en arabe. Voici des mots essentiels à connaître :",
      arabicExamples: [
        { arabic: "مُحَمَّدٌ", transliteration: "muḥammadun", meaning: "Muhammad (prénom)" },
        { arabic: "عَلَّمَ", transliteration: "'allama", meaning: "il a enseigné" },
        { arabic: "صَلَّى", transliteration: "ṣallâ", meaning: "il a prié" },
        { arabic: "تَعَلَّمَ", transliteration: "ta'allama", meaning: "il a appris" },
        { arabic: "كُلٌّ", transliteration: "kullun", meaning: "tout / chaque" },
        { arabic: "إِنَّ", transliteration: "inna", meaning: "certes / vraiment" },
        { arabic: "أَنَّ", transliteration: "anna", meaning: "que (conjonction)" },
        { arabic: "ثُمَّ", transliteration: "thumma", meaning: "ensuite" },
      ],
    },
  ],
  qcm: [
    { question: "Que signifie la Shadda ?", options: ["La lettre est supprimée", "La lettre est doublée", "La lettre est longue", "La lettre est silencieuse"], correctIndex: 1, explanation: "La Shadda indique que la lettre est doublée (prononcée deux fois)." },
    { question: "Comment se lit حَقٌّ ?", options: ["ḥaq", "ḥaqq", "ḥâq", "ḥaqoun"], correctIndex: 1, explanation: "حَقٌّ se lit « ḥaqq » — le Qâf est doublé." },
    { question: "La Shadda ressemble à :", options: ["Un petit rond", "Un petit w", "Un trait", "Un point"], correctIndex: 1, explanation: "La Shadda est un petit signe en forme de « w » placé au-dessus de la lettre." },
    { question: "Comment se décompose مَّ ?", options: ["m seul", "m + m + voyelle", "ma + a", "mm sans voyelle"], correctIndex: 1, explanation: "La Shadda sur le Mîm = deux Mîm : le premier sans voyelle, le second avec la voyelle indiquée." },
    { question: "Que signifie عَلَّمَ ?", options: ["Il a su", "Il a marqué", "Il a enseigné", "Il a appris"], correctIndex: 2, explanation: "عَلَّمَ ('allama) signifie « il a enseigné »." },
    { question: "Comment se lit أُمٌّ ?", options: ["um", "umm", "ûm", "am"], correctIndex: 1, explanation: "أُمٌّ se lit « umm » — le Mîm est doublé." },
    { question: "La Shadda peut-elle se combiner avec le Tanwîn ?", options: ["Oui", "Non", "Seulement avec la Fatha", "Seulement en fin de mot"], correctIndex: 0, explanation: "Oui ! Exemple : حَقٌّ (ḥaqqoun) a Shadda + Tanwîn Damma." },
    { question: "Que signifie رَبٌّ ?", options: ["Porte", "Livre", "Seigneur", "Père"], correctIndex: 2, explanation: "رَبٌّ (rabb) signifie « seigneur »." },
    { question: "Comment se lit صَلَّى ?", options: ["ṣalâ", "ṣallâ", "ṣilâ", "ṣallay"], correctIndex: 1, explanation: "صَلَّى se lit « ṣallâ » — le Lâm est doublé." },
    { question: "Comment se lit كُلٌّ ?", options: ["kul", "kull", "kûl", "kal"], correctIndex: 1, explanation: "كُلٌّ se lit « kull » — le Lâm est doublé." },
  ],
  dictation: [
    { word: "أُمٌّ", transliteration: "ummun (mère)", options: ["أُمٌ", "أُمٌّ", "أَمٌ", "إِمٌّ"], correctIndex: 1 },
    { word: "حَقٌّ", transliteration: "ḥaqqun (vérité)", options: ["حَقٌ", "حَقٌّ", "خَقٌّ", "حَقَ"], correctIndex: 1 },
    { word: "رَبٌّ", transliteration: "rabbun (seigneur)", options: ["رَبٌ", "رَبٌّ", "رُبٌّ", "رَبَ"], correctIndex: 1 },
    { word: "عَلَّمَ", transliteration: "'allama (il a enseigné)", options: ["عَلَمَ", "عَلَّمَ", "عُلِّمَ", "عَالَمَ"], correctIndex: 1 },
    { word: "مُحَمَّدٌ", transliteration: "muḥammadun", options: ["مُحَمَدٌ", "مُحَمَّدٌ", "مَحْمَدٌ", "مُحَمِّدٌ"], correctIndex: 1 },
    { word: "حُبٌّ", transliteration: "ḥubbun (amour)", options: ["حُبٌ", "حُبٌّ", "حَبٌّ", "خُبٌّ"], correctIndex: 1 },
    { word: "إِنَّ", transliteration: "inna (certes)", options: ["إِنَ", "إِنَّ", "أَنَّ", "إِنْ"], correctIndex: 1 },
    { word: "صَلَّى", transliteration: "ṣallâ (il a prié)", options: ["صَلَى", "صَلَّى", "صُلِّيَ", "صَالَ"], correctIndex: 1 },
    { word: "كُلٌّ", transliteration: "kullun (tout)", options: ["كُلٌ", "كُلٌّ", "كَلٌّ", "كِلٌّ"], correctIndex: 1 },
    { word: "شَكٌّ", transliteration: "shakkun (doute)", options: ["شَكٌ", "شَكٌّ", "شِكٌّ", "صَكٌّ"], correctIndex: 1 },
  ],
};

// ─── Leçon 9 : Lecture de phrases ───
const lesson9: Lesson = {
  id: 9,
  title: "Lecture de phrases",
  subtitle: "Construire et lire des phrases complètes",
  icon: "💬",
  theory: [
    {
      title: "Des mots aux phrases",
      content: "Vous maîtrisez maintenant les lettres, les voyelles, le Tanwîn et la Shadda. Il est temps d'assembler des phrases complètes ! En arabe, la structure de base est :\n\n• **Phrase nominale** : Sujet + Prédicat (pas de verbe « être »)\n  هٰذَا كِتَابٌ = Ceci (est) un livre\n\n• **Phrase verbale** : Verbe + Sujet + Complément\n  كَتَبَ الوَلَدُ الدَّرْسَ = Le garçon a écrit la leçon",
    },
    {
      title: "L'article défini « al- »",
      content: "Pour rendre un nom défini (le/la), on ajoute الـ (al-) devant :\n\n• كِتَابٌ → الكِتَابُ (un livre → LE livre)\n• بَيْتٌ → البَيْتُ (une maison → LA maison)\n\nAttention : avec les « lettres solaires » (ت ث د ذ ر ز س ش ص ض ط ظ ل ن), le « l » de l'article s'assimile à la lettre suivante :\n• الشَّمْسُ se prononce « ash-shamsou » (et non « al-shamsou »)",
      arabicExamples: [
        { arabic: "الكِتَابُ", transliteration: "al-kitâbou", meaning: "le livre" },
        { arabic: "البَيْتُ", transliteration: "al-baytou", meaning: "la maison" },
        { arabic: "الشَّمْسُ", transliteration: "ash-shamsou", meaning: "le soleil" },
        { arabic: "القَمَرُ", transliteration: "al-qamarou", meaning: "la lune" },
        { arabic: "الوَلَدُ", transliteration: "al-waladou", meaning: "le garçon" },
      ],
    },
    {
      title: "Phrases simples à lire",
      content: "Entraînez-vous à lire ces phrases courtes :",
      arabicExamples: [
        { arabic: "هٰذَا كِتَابٌ", transliteration: "hâdhâ kitâboun", meaning: "Ceci est un livre" },
        { arabic: "هٰذِهِ بِنْتٌ", transliteration: "hâdhihi bintoun", meaning: "Ceci est une fille" },
        { arabic: "البَيْتُ كَبِيرٌ", transliteration: "al-baytou kabîroun", meaning: "La maison est grande" },
        { arabic: "الوَلَدُ صَغِيرٌ", transliteration: "al-waladou ṣaghîroun", meaning: "Le garçon est petit" },
        { arabic: "الكِتَابُ جَدِيدٌ", transliteration: "al-kitâbou jadîdoun", meaning: "Le livre est nouveau" },
      ],
    },
    {
      title: "Phrases avec des verbes",
      content: "Voici des phrases verbales simples au passé :",
      arabicExamples: [
        { arabic: "ذَهَبَ الوَلَدُ", transliteration: "dhahaba al-waladou", meaning: "Le garçon est parti" },
        { arabic: "كَتَبَ الطَّالِبُ", transliteration: "kataba aṭ-ṭâlibou", meaning: "L'étudiant a écrit" },
        { arabic: "جَلَسَ الرَّجُلُ", transliteration: "jalasa ar-rajoulou", meaning: "L'homme s'est assis" },
        { arabic: "فَتَحَ البَابَ", transliteration: "fataḥa al-bâba", meaning: "Il a ouvert la porte" },
        { arabic: "شَرِبَ المَاءَ", transliteration: "shariba al-mâ'a", meaning: "Il a bu l'eau" },
      ],
      tip: "Remarquez que le verbe vient souvent en premier en arabe (Verbe-Sujet-Complément), contrairement au français (Sujet-Verbe-Complément).",
    },
  ],
  qcm: [
    { question: "Que signifie هٰذَا كِتَابٌ ?", options: ["Ce livre est grand", "Ceci est un livre", "Le livre est nouveau", "Un livre est ici"], correctIndex: 1, explanation: "هٰذَا كِتَابٌ = Ceci est un livre (phrase nominale)." },
    { question: "Comment dit-on « le livre » en arabe ?", options: ["كِتَابٌ", "الكِتَابُ", "كِتَابًا", "بِكِتَابٍ"], correctIndex: 1, explanation: "On ajoute l'article الـ : الكِتَابُ = le livre." },
    { question: "L'article الـ se prononce « al- » devant toutes les lettres ?", options: ["Oui, toujours", "Non, il s'assimile devant les lettres solaires", "Seulement en début de phrase", "Jamais"], correctIndex: 1, explanation: "Devant les lettres solaires, le « l » s'assimile (ex : الشَّمْسُ → ash-shamsou)." },
    { question: "Que signifie البَيْتُ كَبِيرٌ ?", options: ["La maison est petite", "La maison est grande", "Une grande maison", "La porte de la maison"], correctIndex: 1, explanation: "البَيْتُ كَبِيرٌ = La maison (est) grande." },
    { question: "Quel est l'ordre habituel en phrase verbale arabe ?", options: ["Sujet-Verbe-Complément", "Verbe-Sujet-Complément", "Complément-Verbe-Sujet", "Sujet-Complément-Verbe"], correctIndex: 1, explanation: "L'ordre classique en arabe est Verbe-Sujet-Complément." },
    { question: "Que signifie ذَهَبَ الوَلَدُ ?", options: ["Le garçon a mangé", "Le garçon est parti", "Le garçon s'est assis", "Le garçon a écrit"], correctIndex: 1, explanation: "ذَهَبَ الوَلَدُ = Le garçon est parti." },
    { question: "Comment se prononce الشَّمْسُ ?", options: ["al-shamsou", "ash-shamsou", "al-shams", "a-shams"], correctIndex: 1, explanation: "Le Shîn est une lettre solaire, donc الشَّمْسُ → ash-shamsou." },
    { question: "En phrase nominale arabe, le verbe « être » :", options: ["Est toujours exprimé", "N'est pas exprimé au présent", "Est placé à la fin", "Est conjugué"], correctIndex: 1, explanation: "En arabe, le verbe « être » au présent est sous-entendu dans la phrase nominale." },
    { question: "Que signifie فَتَحَ البَابَ ?", options: ["Il a fermé le livre", "Il a ouvert la porte", "Il a écrit la leçon", "Il a bu l'eau"], correctIndex: 1, explanation: "فَتَحَ البَابَ = Il a ouvert la porte." },
    { question: "Que signifie هٰذِهِ بِنْتٌ ?", options: ["Cette fille est belle", "Ceci est une fille", "La fille est grande", "Où est la fille ?"], correctIndex: 1, explanation: "هٰذِهِ بِنْتٌ = Ceci est une fille." },
  ],
  dictation: [
    { word: "الْمَدْرَسَةُ", transliteration: "al-madrasatu (l'école)", options: ["مَدْرَسَةٌ", "الْمَدْرَسَةُ", "مَدَارِسُ", "مَدْرَسَتَانِ"], correctIndex: 1 },
    { word: "البَيْتُ", transliteration: "al-baytou (la maison)", options: ["بَيْتٌ", "البَيْتُ", "بُيُوتٌ", "بَيْتًا"], correctIndex: 1 },
    { word: "الشَّمْسُ", transliteration: "ash-shamsou (le soleil)", options: ["شَمْسٌ", "الشَّمْسُ", "شُمُوسٌ", "شَمْسًا"], correctIndex: 1 },
    { word: "هٰذَا", transliteration: "hâdhâ (ceci, masc.)", options: ["هٰذِهِ", "هٰذَا", "ذٰلِكَ", "هُوَ"], correctIndex: 1 },
    { word: "كَبِيرٌ", transliteration: "kabîroun (grand)", options: ["صَغِيرٌ", "كَبِيرٌ", "جَمِيلٌ", "جَدِيدٌ"], correctIndex: 1 },
    { word: "ذَهَبَ", transliteration: "dhahaba (il est parti)", options: ["كَتَبَ", "جَلَسَ", "ذَهَبَ", "فَتَحَ"], correctIndex: 2 },
    { word: "الوَلَدُ", transliteration: "al-waladou (le garçon)", options: ["وَلَدٌ", "الوَلَدُ", "أَوْلَادٌ", "وَلَدًا"], correctIndex: 1 },
    { word: "جَلَسَ", transliteration: "jalasa (il s'est assis)", options: ["جَلَسَ", "جُلُوسٌ", "جَالِسٌ", "جَلْسَةٌ"], correctIndex: 0 },
    { word: "القَمَرُ", transliteration: "al-qamarou (la lune)", options: ["قَمَرٌ", "القَمَرُ", "أَقْمَارٌ", "قَمَرًا"], correctIndex: 1 },
    { word: "شَرِبَ", transliteration: "shariba (il a bu)", options: ["كَتَبَ", "شَرِبَ", "ضَرَبَ", "شَرَبَ"], correctIndex: 1 },
  ],
};

// ─── Leçon 10 : Récapitulatif & dictée finale ───
const lesson10: Lesson = {
  id: 12,
  title: "Récapitulatif — Leçons 1 à 9",
  subtitle: "Synthèse des leçons 1 à 9 et évaluation",
  icon: "🏆",
  theory: [
    {
      title: "Récap 1 — L'alphabet (Leçon 1)",
      content: "L'alphabet arabe compte 28 lettres, qui s'écrivent et se lisent de droite à gauche.\n\n• Toutes les lettres sont des consonnes.\n• 6 lettres ne s'attachent jamais à la lettre suivante : ا د ذ ر ز و.\n• Les autres s'attachent des deux côtés.",
      arabicExamples: [
        { arabic: "ا ب ت ث", transliteration: "alif, bâ, tâ, thâ", meaning: "les 4 premières lettres" },
        { arabic: "د ذ ر ز و", transliteration: "dâl, dhâl, râ, zây, wâw", meaning: "lettres qui ne s'attachent pas à gauche" },
      ],
      tip: "Sens de lecture et d'écriture : de droite ← à gauche.",
    },
    {
      title: "Récap 2 — Les 4 formes des lettres (Leçon 2)",
      content: "Chaque lettre peut prendre 4 formes selon sa position dans le mot :\n\n• Isolée\n• Initiale (au début)\n• Médiane (au milieu)\n• Finale (à la fin)\n\nC'est l'assemblage de ces formes qui crée le mot.",
      arabicExamples: [
        { arabic: "ب  بـ  ـبـ  ـب", transliteration: "bâ : isolée / initiale / médiane / finale", meaning: "les 4 formes du bâ" },
        { arabic: "كَتَبَ", transliteration: "kataba", meaning: "il a écrit (assemblage de ك + ت + ب)" },
      ],
    },
    {
      title: "Récap 3 — Les voyelles courtes (Leçon 3)",
      content: "Les voyelles courtes sont de petits signes placés au-dessus ou en dessous de la lettre :\n\n• Fatha ( َ ) → son « a »\n• Damma ( ُ ) → son « ou »\n• Kasra ( ِ ) → son « i »\n• Soukoun ( ْ ) → absence de voyelle",
      arabicExamples: [
        { arabic: "بَ", transliteration: "ba", meaning: "Fatha" },
        { arabic: "بُ", transliteration: "bou", meaning: "Damma" },
        { arabic: "بِ", transliteration: "bi", meaning: "Kasra" },
        { arabic: "بْ", transliteration: "b", meaning: "Soukoun" },
      ],
    },
    {
      title: "Récap 4 — Syllabes & voyelles longues (Leçons 4-5)",
      content: "En combinant consonnes et voyelles, on forme des syllabes.\n\nLes voyelles longues prolongent le son grâce aux lettres ا و ي :\n• ـَا → â long\n• ـُو → û long\n• ـِي → î long",
      arabicExamples: [
        { arabic: "بَا", transliteration: "bâ", meaning: "voyelle longue â" },
        { arabic: "بُو", transliteration: "bû", meaning: "voyelle longue û" },
        { arabic: "بِي", transliteration: "bî", meaning: "voyelle longue î" },
        { arabic: "كِتَابٌ", transliteration: "kitâbun", meaning: "livre" },
      ],
    },
    {
      title: "Récap 5 — Lecture de mots (Leçon 6)",
      content: "Pour lire un mot arabe :\n\n1. Identifier chaque lettre et sa forme.\n2. Lire la voyelle (courte ou longue) attachée.\n3. Enchaîner les syllabes de droite à gauche.",
      arabicExamples: [
        { arabic: "قَلَمٌ", transliteration: "qalamun", meaning: "stylo" },
        { arabic: "بَيْتٌ", transliteration: "baytun", meaning: "maison" },
        { arabic: "شَمْسٌ", transliteration: "shamsun", meaning: "soleil" },
      ],
      tip: "Découper le mot en syllabes aide énormément à la lecture.",
    },
    {
      title: "Récap 6 — Le Tanwîn (Leçon 7)",
      content: "Le Tanwîn est un doublement de voyelle à la fin d'un nom indéfini. Il ajoute le son « n » :\n\n• Tanwîn Fatha ( ً ) → « -an »\n• Tanwîn Damma ( ٌ ) → « -oun »\n• Tanwîn Kasra ( ٍ ) → « -in »",
      arabicExamples: [
        { arabic: "كِتَابًا", transliteration: "kitâban", meaning: "un livre (cas direct)" },
        { arabic: "كِتَابٌ", transliteration: "kitâboun", meaning: "un livre (cas sujet)" },
        { arabic: "كِتَابٍ", transliteration: "kitâbin", meaning: "un livre (cas indirect)" },
      ],
    },
    {
      title: "Récap 7 — La Shadda (Leçon 8)",
      content: "La Shadda ( ّ ) indique le doublement d'une lettre. Elle se place au-dessus de la consonne doublée.\n\nElle change parfois complètement le sens du mot.",
      arabicExamples: [
        { arabic: "دَرَسَ", transliteration: "darasa", meaning: "il a étudié" },
        { arabic: "دَرَّسَ", transliteration: "darrasa", meaning: "il a enseigné (avec Shadda)" },
        { arabic: "رَبٌّ", transliteration: "rabbun", meaning: "Seigneur" },
      ],
    },
    {
      title: "Récap 8 — Lettres solaires & lunaires (Leçon 9)",
      content: "L'article défini ال (« le / la ») se comporte de deux façons :\n\n• Devant une lettre lunaire → on prononce le « l ». Ex : القَمَر (al-qamar).\n• Devant une lettre solaire → le « l » devient muet et la lettre est doublée. Ex : الشَّمْس (ash-shams).",
      arabicExamples: [
        { arabic: "الْقَمَرُ", transliteration: "al-qamarou", meaning: "la lune (lunaire)" },
        { arabic: "الشَّمْسُ", transliteration: "ash-shamsou", meaning: "le soleil (solaire)" },
        { arabic: "الْبَيْتُ", transliteration: "al-baytou", meaning: "la maison (lunaire)" },
        { arabic: "النُّورُ", transliteration: "an-nûrou", meaning: "la lumière (solaire)" },
      ],
      tip: "14 lettres solaires, 14 lettres lunaires.",
    },
    {
      title: "Récap 9 — Lecture de phrases simples",
      content: "En combinant tout ce que vous avez vu, vous pouvez maintenant lire de courtes phrases :\n\n• Phrase nominale : Sujet + Attribut.\n• Phrase verbale : Verbe + Sujet + Complément.",
      arabicExamples: [
        { arabic: "البَيْتُ كَبِيرٌ", transliteration: "al-baytou kabîr", meaning: "la maison est grande (nominale)" },
        { arabic: "ذَهَبَ الوَلَدُ", transliteration: "dhahaba al-waladou", meaning: "le garçon est parti (verbale)" },
        { arabic: "هٰذَا قَلَمٌ", transliteration: "hâdhâ qalamoun", meaning: "ceci est un stylo" },
      ],
    },
    {
      title: "Évaluation finale",
      content: "Les exercices et la dictée qui suivent couvrent l'ensemble du Niveau 1 :\n\n✅ Alphabet et formes des lettres\n✅ Voyelles courtes et longues\n✅ Tanwîn et Shadda\n✅ Lettres solaires et lunaires\n✅ Lecture de mots et de phrases\n\n• Lisez chaque question attentivement.\n• Pour la dictée, écoutez bien le mot avant de répondre.\n• Si vous obtenez un score solide, vous êtes prêt(e) pour le Niveau 2 !",
      tip: "N'hésitez pas à revenir sur les leçons précédentes si une notion n'est pas claire.",
    },
  ],
  qcm: [
    { question: "Combien de lettres a l'alphabet arabe ?", options: ["24", "26", "28", "30"], correctIndex: 2, explanation: "28 lettres." },
    { question: "Quel signe donne le son « a » ?", options: ["Damma", "Kasra", "Fatha", "Soukoun"], correctIndex: 2, explanation: "La Fatha donne le son « a »." },
    { question: "Les voyelles longues sont formées avec :", options: ["ب ت ث", "ا و ي", "ج ح خ", "د ذ ر"], correctIndex: 1, explanation: "Les lettres de prolongation sont Alif, Wâw et Yâ'." },
    { question: "Le Tanwîn Damma donne le son :", options: ["-an", "-in", "-oun", "-a"], correctIndex: 2, explanation: "Tanwîn Damma = « -oun »." },
    { question: "La Shadda indique :", options: ["Une voyelle longue", "Un doublement de lettre", "L'absence de voyelle", "La fin du mot"], correctIndex: 1, explanation: "La Shadda indique le doublement de la lettre." },
    { question: "Comment dit-on « le soleil » en arabe ?", options: ["شَمْسٌ", "الشَّمْسُ", "شَمْسًا", "شُمُوسٌ"], correctIndex: 1, explanation: "الشَّمْسُ = le soleil (avec article défini)." },
    { question: "Que signifie كَتَبَ ?", options: ["Il a lu", "Il a écrit", "Il a bu", "Il a mangé"], correctIndex: 1, explanation: "كَتَبَ = il a écrit." },
    { question: "Combien de lettres qui ne s'attachent pas y a-t-il ?", options: ["4", "5", "6", "7"], correctIndex: 2, explanation: "6 lettres qui ne s'attachent pas : ا د ذ ر ز و." },
    { question: "Le verbe arabe en phrase verbale se place :", options: ["Après le sujet", "En premier", "À la fin", "Au milieu"], correctIndex: 1, explanation: "L'ordre classique est Verbe-Sujet-Complément." },
    { question: "Comment se lit جَمِيلٌ ?", options: ["jamal", "jamîl", "jamûl", "jumul"], correctIndex: 1, explanation: "جَمِيلٌ = jamîl (beau), avec voyelle longue î." },
    { question: "Que signifie هٰذَا بَيْتٌ ?", options: ["La maison est belle", "Ceci est une maison", "Cette maison", "Où est la maison ?"], correctIndex: 1, explanation: "هٰذَا بَيْتٌ = Ceci est une maison." },
    { question: "Quel Tanwîn est dans كِتَابٍ ?", options: ["Fatha", "Damma", "Kasra", "Pas de Tanwîn"], correctIndex: 2, explanation: "Le signe ٍ est le Tanwîn Kasra." },
  ],
  dictation: [
    { word: "اللهُ أَكْبَرُ", transliteration: "Allâhou akbar (Allah est le plus Grand)", options: ["اللهُ أَكْبَرُ", "اللهُ أَحَدٌ", "أَكْبَرُ اللهُ", "اللهُ كَبِيرٌ"], correctIndex: 0 },
    { word: "بِسْمِ اللهِ", transliteration: "bismi-llâhi (au nom d'Allah)", options: ["بِسْمِ اللهِ", "بَاسْمِ اللهِ", "بِاسْمِ اللهِ", "بِسْمَ اللهِ"], correctIndex: 0 },
    { word: "الكِتَابُ جَمِيلٌ", transliteration: "al-kitâbou jamîl (le livre est beau)", options: ["كِتَابٌ جَمِيلٌ", "الكِتَابُ جَمِيلٌ", "الكِتَابُ كَبِيرٌ", "كِتَابٌ جَدِيدٌ"], correctIndex: 1 },
    { word: "ذَهَبَ الرَّجُلُ", transliteration: "dhahaba ar-rajoulou (l'homme est parti)", options: ["جَلَسَ الرَّجُلُ", "ذَهَبَ الوَلَدُ", "ذَهَبَ الرَّجُلُ", "كَتَبَ الرَّجُلُ"], correctIndex: 2 },
    { word: "هٰذَا بَيْتٌ كَبِيرٌ", transliteration: "hâdhâ baytoun kabîr (ceci est une grande maison)", options: ["هٰذَا بَيْتٌ صَغِيرٌ", "هٰذَا بَيْتٌ كَبِيرٌ", "هٰذِهِ بَيْتٌ كَبِيرٌ", "هٰذَا بَابٌ كَبِيرٌ"], correctIndex: 1 },
    { word: "هٰذِهِ شَمْسٌ", transliteration: "hâdhihi shamsoun (ceci est un soleil)", options: ["هٰذَا شَمْسٌ", "هٰذِهِ شَمْسٌ", "هٰذِهِ قَمَرٌ", "الشَّمْسُ"], correctIndex: 1 },
    { word: "قُلْ هُوَ اللهُ أَحَدٌ", transliteration: "qoul houwa-llâhou aḥad (Dis : Il est Allah, Unique)", options: ["قُلْ هُوَ اللهُ أَحَدٌ", "قَالَ هُوَ اللهُ أَحَدٌ", "قُلْ هُوَ اللهُ وَاحِدٌ", "قُلْ هُوَ اللهُ الأَحَدُ"], correctIndex: 0 },
    { word: "كُلُّ وَلَدٍ", transliteration: "koullu waladin (chaque garçon)", options: ["كُلُّ وَلَدٍ", "كُلٌّ وَلَدٌ", "كِلَا وَلَدٌ", "كُلُّ بِنْتٍ"], correctIndex: 0 },
    { word: "فَتَحَ البَابَ", transliteration: "fataḥa al-bâba (il a ouvert la porte)", options: ["فَتَحَ البَابَ", "كَتَبَ البَابَ", "فَتَحَ الكِتَابَ", "فُتِحَ البَابُ"], correctIndex: 0 },
    { word: "القَمَرُ جَمِيلٌ", transliteration: "al-qamarou jamîl (la lune est belle)", options: ["القَمَرُ كَبِيرٌ", "القَمَرُ جَمِيلٌ", "الشَّمْسُ جَمِيلَةٌ", "قَمَرٌ جَدِيدٌ"], correctIndex: 1 },
    { word: "إِنَّ اللهَ غَفُورٌ رَحِيمٌ", transliteration: "inna-llâha ghafouroun raḥîm (certes Allah est Pardonnant, Miséricordieux)", options: ["إِنَّ اللهَ غَفُورٌ رَحِيمٌ", "اللهُ غَفُورٌ رَحِيمٌ", "إِنَّ اللهَ كَرِيمٌ رَحِيمٌ", "إِنَّ اللهَ غَفُورُ الرَّحِيمُ"], correctIndex: 0 },
    { word: "إِنَّ الحَقَّ", transliteration: "inna al-ḥaqqa (certes la vérité)", options: ["أَنَّ الحَقَّ", "إِنَّ الحَقَّ", "إِنَّ الحُبَّ", "إِنْ حَقٌّ"], correctIndex: 1 },
  ],
};

// ─── Leçon 11 : Les mots essentiels (vocabulaire de transition vers le Niveau 2) ───
const lesson11: Lesson = {
  id: 10,
  title: "Les mots essentiels",
  subtitle: "50 mots indispensables pour débuter",
  icon: "📚",
  theory: [
    {
      title: "Écran 1 — La famille",
      content: "Découvrez les mots de base pour parler de votre famille. Cliquez sur chaque mot pour entendre sa prononciation.",
      arabicExamples: [
        { arabic: "أَبٌ", transliteration: "", meaning: "Père" },
        { arabic: "أُمٌّ", transliteration: "", meaning: "Mère" },
        { arabic: "أَخٌ", transliteration: "", meaning: "Frère" },
        { arabic: "أُخْتٌ", transliteration: "", meaning: "Sœur" },
        { arabic: "بَيْتٌ", transliteration: "", meaning: "Maison" },
      ],
      tip: "Ces mots reviennent constamment dans la vie quotidienne. Mémorisez-les en priorité.",
    },
    {
      title: "Écran 2 — Le corps",
      content: "Les principales parties du corps. Indispensables pour comprendre et se faire comprendre.",
      arabicExamples: [
        { arabic: "يَدٌ", transliteration: "", meaning: "Main" },
        { arabic: "رَأْسٌ", transliteration: "", meaning: "Tête" },
        { arabic: "عَيْنٌ", transliteration: "", meaning: "Œil" },
        { arabic: "أُذُنٌ", transliteration: "", meaning: "Oreille" },
        { arabic: "قَلْبٌ", transliteration: "", meaning: "Cœur" },
      ],
      tip: "Le mot قَلْب (cœur) est aussi très utilisé au sens figuré dans le Coran.",
    },
    {
      title: "Écran 3 — La nature",
      content: "Le vocabulaire de la nature, omniprésent dans la langue arabe et le Coran.",
      arabicExamples: [
        { arabic: "شَمْسٌ", transliteration: "", meaning: "Soleil" },
        { arabic: "قَمَرٌ", transliteration: "", meaning: "Lune" },
        { arabic: "مَاءٌ", transliteration: "", meaning: "Eau" },
        { arabic: "نَارٌ", transliteration: "", meaning: "Feu" },
        { arabic: "سَمَاءٌ", transliteration: "", meaning: "Ciel" },
      ],
      tip: "Plusieurs sourates du Coran portent ces noms : Ash-Shams (Le Soleil), Al-Qamar (La Lune).",
    },
    {
      title: "Écran 4 — La vie quotidienne",
      content: "Les objets et lieux que vous rencontrez chaque jour.",
      arabicExamples: [
        { arabic: "كِتَابٌ", transliteration: "", meaning: "Livre" },
        { arabic: "قَلَمٌ", transliteration: "", meaning: "Stylo" },
        { arabic: "بَابٌ", transliteration: "", meaning: "Porte" },
        { arabic: "مَسْجِدٌ", transliteration: "", meaning: "Mosquée" },
        { arabic: "طَعَامٌ", transliteration: "", meaning: "Nourriture" },
      ],
      tip: "كِتَاب (livre) vient de la racine ك-ت-ب liée à l'écriture, comme كَتَبَ (il a écrit).",
    },
    {
      title: "Écran 5 — Les verbes essentiels",
      content: "Les verbes les plus utilisés. En arabe, le verbe est conjugué ici à la 3ᵉ personne masculin singulier au passé (forme de référence).",
      arabicExamples: [
        { arabic: "ذَهَبَ", transliteration: "", meaning: "Aller (il est allé)" },
        { arabic: "أَكَلَ", transliteration: "", meaning: "Manger (il a mangé)" },
        { arabic: "شَرِبَ", transliteration: "", meaning: "Boire (il a bu)" },
        { arabic: "قَرَأَ", transliteration: "", meaning: "Lire (il a lu)" },
        { arabic: "كَتَبَ", transliteration: "", meaning: "Écrire (il a écrit)" },
      ],
      tip: "Bravo ! Vous connaissez maintenant 25 mots essentiels. Passez aux exercices pour les valider.",
    },
  ],
  qcm: [
    { question: "Quel mot signifie « Père » ?", options: ["أُم", "أَب", "أَخ", "أُخْت"], correctIndex: 1, explanation: "أَب = Père." },
    { question: "Que signifie أُم ?", options: ["Père", "Frère", "Mère", "Sœur"], correctIndex: 2, explanation: "أُم = Mère." },
    { question: "Quel mot signifie « Maison » ?", options: ["بَاب", "بَيْت", "كِتَاب", "مَسْجِد"], correctIndex: 1, explanation: "بَيْت = Maison." },
    { question: "Que signifie يَد ?", options: ["Tête", "Œil", "Main", "Cœur"], correctIndex: 2, explanation: "يَد = Main." },
    { question: "Quel mot signifie « Œil » ?", options: ["أُذُن", "رَأْس", "عَيْن", "قَلْب"], correctIndex: 2, explanation: "عَيْن = Œil." },
    { question: "Que signifie قَلْب ?", options: ["Tête", "Cœur", "Main", "Oreille"], correctIndex: 1, explanation: "قَلْب = Cœur." },
    { question: "Quel mot signifie « Soleil » ?", options: ["قَمَر", "نَار", "شَمْس", "سَمَاء"], correctIndex: 2, explanation: "شَمْس = Soleil." },
    { question: "Que signifie قَمَر ?", options: ["Soleil", "Lune", "Ciel", "Eau"], correctIndex: 1, explanation: "قَمَر = Lune." },
    { question: "Quel mot signifie « Eau » ?", options: ["نَار", "مَاء", "سَمَاء", "شَمْس"], correctIndex: 1, explanation: "مَاء = Eau." },
    { question: "Que signifie سَمَاء ?", options: ["Terre", "Mer", "Ciel", "Nuage"], correctIndex: 2, explanation: "سَمَاء = Ciel." },
    { question: "Quel mot signifie « Livre » ?", options: ["قَلَم", "كِتَاب", "بَاب", "طَعَام"], correctIndex: 1, explanation: "كِتَاب = Livre." },
    { question: "Que signifie مَسْجِد ?", options: ["Maison", "École", "Mosquée", "Marché"], correctIndex: 2, explanation: "مَسْجِد = Mosquée." },
    { question: "Quel verbe signifie « Manger » ?", options: ["شَرِبَ", "أَكَلَ", "ذَهَبَ", "قَرَأَ"], correctIndex: 1, explanation: "أَكَلَ = il a mangé." },
    { question: "Que signifie كَتَبَ ?", options: ["Lire", "Écrire", "Aller", "Boire"], correctIndex: 1, explanation: "كَتَبَ = il a écrit." },
    { question: "Quel verbe signifie « Lire » ?", options: ["كَتَبَ", "قَرَأَ", "ذَهَبَ", "أَكَلَ"], correctIndex: 1, explanation: "قَرَأَ = il a lu. C'est de la même racine que قُرْآن (Coran)." },
  ],
  dictation: [
    { word: "بَاب", transliteration: "", options: ["بَاب", "بَيْت", "بَاتَ", "بَيْن"], correctIndex: 0 },
    { word: "قَلَم", transliteration: "", options: ["قَلَم", "قَلْب", "كَلْب", "قَلَّ"], correctIndex: 0 },
    { word: "قَمَر", transliteration: "", options: ["قَمَر", "قُمْرَة", "أَقْمَار", "قَمْح"], correctIndex: 0 },
    { word: "قَلْب", transliteration: "", options: ["كَلْب", "قَلَم", "قَلْب", "قَالَ"], correctIndex: 2 },
    { word: "مَسْجِد", transliteration: "", options: ["مَسْجِد", "سَجَدَ", "مَسَاجِد", "مُسْجِد"], correctIndex: 0 },
    { word: "كَتَبَ", transliteration: "", options: ["كِتَاب", "كَاتِب", "كَتَبَ", "مَكْتُوب"], correctIndex: 2 },
    { word: "جَلَسَ", transliteration: "", options: ["جَلَسَ", "جَالِس", "جُلُوس", "مَجْلِس"], correctIndex: 0 },
  ],
};

// ─── Leçon 12 : Tâ Marbûta, Tâ Mabsûta et les supports de la Hamza ───
const lesson12: Lesson = {
  id: 11,
  title: "Tâ Marbûta, Tâ Mabsûta et la Hamza",
  subtitle: "Notions fines avant le passage au Niveau 2",
  icon: "✒️",
  theory: [
    {
      title: "La Tâ Marbûta (ة)",
      content: "La Tâ Marbûta (ة) est un « tâ' attaché ». Elle se trouve uniquement à la fin d'un mot et indique souvent le féminin.\n\n• Elle se prononce « t » quand on continue à lire (waṣl), et « h » quand on s'arrête sur le mot (waqf).\n• Elle ne s'écrit qu'à la fin du mot.\n\nExemples :\n• مَدْرَسَةٌ (madrasatun / en pause : madrasah) = une école\n• فَاطِمَةُ = Fâṭima (prénom féminin)\n• جَنَّةٌ = un jardin / Paradis",
      arabicExamples: [
        { arabic: "مَدْرَسَةٌ", transliteration: "madrasatun", meaning: "une école" },
        { arabic: "فَاطِمَةُ", transliteration: "Fâṭima", meaning: "Fâṭima (prénom)" },
        { arabic: "جَنَّةٌ", transliteration: "jannatun", meaning: "un jardin / Paradis" },
        { arabic: "صَلَاةٌ", transliteration: "ṣalâtun", meaning: "prière" },
      ],
      tip: "Astuce : si en s'arrêtant sur le mot on entend un « h », c'est une Tâ Marbûta (ة).",
    },
    {
      title: "La Tâ Mabsûta (ت)",
      content: "La Tâ Mabsûta (ت) est le « tâ' étalé ». Elle se prononce toujours « t », qu'on continue ou qu'on s'arrête sur le mot.\n\n• Elle peut apparaître au début, au milieu ou à la fin d'un mot.\n• À la fin, elle marque souvent le passé féminin des verbes (ex : كَتَبَتْ = elle a écrit).\n\nExemples :\n• بِنْتٌ = une fille\n• كَتَبَتْ = elle a écrit\n• بَيْتٌ = une maison",
      arabicExamples: [
        { arabic: "بِنْتٌ", transliteration: "bint", meaning: "une fille" },
        { arabic: "كَتَبَتْ", transliteration: "katabat", meaning: "elle a écrit" },
        { arabic: "أُخْتٌ", transliteration: "oukht", meaning: "une sœur" },
        { arabic: "وَقْتٌ", transliteration: "waqt", meaning: "un temps" },
      ],
      tip: "Règle clé : ة → souvent féminin du nom ; ت → féminin du verbe au passé ou consonne normale.",
    },
    {
      title: "Les supports de la Hamza (ء)",
      content: "La Hamza (ء) est une consonne à part entière (un coup de glotte). Elle a besoin d'un « siège » qui dépend de la voyelle qui l'entoure :\n\n• ا — Alif comme support (أ avec fatha/damma au-dessus, إ avec kasra au-dessous)\n• و — Wâw comme support (ؤ) : avec damma\n• ي — Yâ' sans points comme support (ئ) : avec kasra\n• ء — Hamza seule, sans support, en milieu/fin de mot\n\nLe choix dépend de la voyelle la plus « forte » : kasra > damma > fatha > soukoun.",
      arabicExamples: [
        { arabic: "أَكَلَ", transliteration: "akala", meaning: "il a mangé (Hamza sur Alif, fatha)" },
        { arabic: "إِيمَانٌ", transliteration: "îmân", meaning: "foi (Hamza sous Alif, kasra)" },
        { arabic: "أُمٌّ", transliteration: "oumm", meaning: "mère (Hamza sur Alif, damma)" },
        { arabic: "سُؤَالٌ", transliteration: "sou'âl", meaning: "question (Hamza sur Wâw)" },
        { arabic: "قَائِمٌ", transliteration: "qâ'im", meaning: "debout (Hamza sur Yâ' sans points)" },
        { arabic: "مَاءٌ", transliteration: "mâ'", meaning: "eau (Hamza seule en fin)" },
      ],
      tip: "À retenir : أ et إ = Alif ; ؤ = Wâw ; ئ = Yâ' sans points ; ء = sans support.",
    },
    {
      title: "Révision avant le Niveau 2",
      content: "Avant de passer au Niveau 2, vérifiez que vous maîtrisez :\n\n✅ Les 28 lettres et leurs 4 formes (au début, au milieu, à la fin, seule)\n✅ Les voyelles courtes (Fatha, Damma, Kasra, Soukoun) et longues (â, û, î)\n✅ Le Tanwîn et la Shadda\n✅ La Tâ Marbûta (ة) et la Tâ Mabsûta (ت)\n✅ Les supports de la Hamza (أ إ ؤ ئ ء)\n✅ La lecture de mots et de phrases simples\n✅ Le vocabulaire essentiel et quelques mots coraniques\n\nSi un point reste flou, revenez sur la leçon correspondante avant l'évaluation finale.",
      tip: "Bravo ! Avec ces notions, vous êtes prêt(e) à aborder la grammaire du Niveau 2.",
    },
  ],
  qcm: [
    { question: "Que représente la lettre ة à la fin d'un mot ?", options: ["Toujours un « h »", "Une Tâ Marbûta, souvent féminin", "Une Hamza", "Un Tanwîn"], correctIndex: 1, explanation: "ة est la Tâ Marbûta : un « tâ' attaché » qui marque souvent le féminin." },
    { question: "Comment se prononce ة quand on s'arrête sur le mot ?", options: ["« t »", "« h »", "« s »", "Muette"], correctIndex: 1, explanation: "À l'arrêt (waqf), la Tâ Marbûta se prononce « h »." },
    { question: "Comment se prononce ة quand on continue la lecture ?", options: ["« t »", "« h »", "« n »", "Elle disparaît"], correctIndex: 0, explanation: "En continuation (waṣl), la Tâ Marbûta se prononce « t »." },
    { question: "Quel mot contient une Tâ Marbûta ?", options: ["بِنْتٌ", "وَقْتٌ", "مَدْرَسَةٌ", "أُخْتٌ"], correctIndex: 2, explanation: "مَدْرَسَةٌ se termine par ة (Tâ Marbûta)." },
    { question: "Quel mot contient une Tâ Mabsûta (ت) ?", options: ["جَنَّةٌ", "بِنْتٌ", "صَلَاةٌ", "فَاطِمَةُ"], correctIndex: 1, explanation: "بِنْتٌ se termine par ت (Tâ Mabsûta) : on entend toujours « t »." },
    { question: "كَتَبَتْ contient à la fin :", options: ["Une Tâ Marbûta (ة)", "Une Tâ Mabsûta (ت)", "Une Hamza (ء)", "Un Alif (ا)"], correctIndex: 1, explanation: "كَتَبَتْ = elle a écrit. Le ت final est une Tâ Mabsûta (marque du passé féminin)." },
    { question: "Quelle est la fonction principale de la Hamza (ء) ?", options: ["Une voyelle longue", "Un coup de glotte (consonne)", "Un signe de doublement", "Une marque du féminin"], correctIndex: 1, explanation: "La Hamza est une consonne : un coup de glotte." },
    { question: "Le support أ porte généralement :", options: ["Une kasra", "Une fatha ou une damma", "Une shadda", "Aucun signe"], correctIndex: 1, explanation: "أ (Hamza sur Alif) porte généralement une fatha ou une damma." },
    { question: "Le support إ (Alif avec Hamza dessous) porte :", options: ["Une fatha", "Une damma", "Une kasra", "Un soukoun"], correctIndex: 2, explanation: "إ porte toujours une kasra (la Hamza est sous l'Alif)." },
    { question: "Sur quel support s'écrit la Hamza dans سُؤَالٌ ?", options: ["Alif (أ)", "Wâw (ؤ)", "Yâ' sans points (ئ)", "Sans support (ء)"], correctIndex: 1, explanation: "Dans سُؤَالٌ, la Hamza est portée par un Wâw : ؤ." },
    { question: "Sur quel support s'écrit la Hamza dans قَائِمٌ ?", options: ["Alif (أ)", "Wâw (ؤ)", "Yâ' sans points (ئ)", "Sans support (ء)"], correctIndex: 2, explanation: "Dans قَائِمٌ, la Hamza est portée par un Yâ' sans points : ئ." },
    { question: "Dans مَاءٌ, la Hamza est :", options: ["Sur Alif", "Sur Wâw", "Sur Yâ'", "Sans support, en fin de mot"], correctIndex: 3, explanation: "À la fin de مَاءٌ, la Hamza est seule, sans support : ء." },
  ],
  dictation: [
    { word: "مَكْتَبَةٌ", transliteration: "maktabatun (une bibliothèque)", options: ["مَكْتَبَتٌ", "مَكْتَبَةٌ", "مَكْتَبَهٌ", "مَكْتَبَاتٌ"], correctIndex: 1 },
    { word: "زَيْتٌ", transliteration: "zayt (huile)", options: ["زَيْةٌ", "زَيْتٌ", "زَيْتُونٌ", "زَيَّتَ"], correctIndex: 1 },
    { word: "فَاطِمَةُ", transliteration: "Fâṭima (prénom)", options: ["فَاطِمَتُ", "فَاطِمَةُ", "فَاطِمَهُ", "فَطِيمَةُ"], correctIndex: 1 },
    { word: "كَتَبَتْ", transliteration: "katabat (elle a écrit)", options: ["كَتَبَةٌ", "كَتَبَتْ", "كَتَبَ", "كَاتِبَةٌ"], correctIndex: 1 },
    { word: "جَنَّةٌ", transliteration: "jannatun (un jardin)", options: ["جَنَّتٌ", "جَنَّةٌ", "جِنَانٌ", "جَنَنٌ"], correctIndex: 1 },
    { word: "أُمٌّ", transliteration: "oumm (mère)", options: ["إُمٌّ", "أُمٌّ", "اُمٌّ", "آمٌّ"], correctIndex: 1 },
    { word: "إِيمَانٌ", transliteration: "îmân (foi)", options: ["أِيمَانٌ", "إِيمَانٌ", "ايمَانٌ", "إٍيمَانٌ"], correctIndex: 1 },
    { word: "سُؤَالٌ", transliteration: "sou'âl (question)", options: ["سُأَالٌ", "سُؤَالٌ", "سُئَالٌ", "سُوَالٌ"], correctIndex: 1 },
    { word: "قَائِمٌ", transliteration: "qâ'im (debout)", options: ["قَأِمٌ", "قَائِمٌ", "قَؤِمٌ", "قَايِمٌ"], correctIndex: 1 },
    { word: "مَاءٌ", transliteration: "mâ' (eau)", options: ["مَأٌ", "مَاءٌ", "مَائٌ", "مَؤٌ"], correctIndex: 1 },
    { word: "صَلَاةٌ", transliteration: "ṣalâtun (prière)", options: ["صَلَاتٌ", "صَلَاةٌ", "صَلَاهٌ", "صَلَوَاتٌ"], correctIndex: 1 },
    { word: "أُخْتٌ", transliteration: "oukht (une sœur)", options: ["أُخْةٌ", "أُخْتٌ", "اُخْتٌ", "أَخْتٌ"], correctIndex: 1 },
  ],
};

export const niveau1Lessons: Lesson[] = [
  lesson1, lesson2, lesson3, lesson4, lesson5,
  lesson6, lesson7, lesson8, lesson9, lesson11, lesson12, lesson10,
];
