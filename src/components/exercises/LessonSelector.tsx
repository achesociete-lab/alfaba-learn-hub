import { motion } from "framer-motion";
import { CheckCircle, Lock, ArrowRight, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { Lesson } from "@/data/niveau1-lessons";
import { useIsAdmin } from "@/hooks/use-admin";

interface LessonSelectorProps {
  completedLessons: number[];
  currentLesson: number | null;
  onSelectLesson: (lesson: Lesson) => void;
  lessons: Lesson[];
  maxLessons?: number;
}

const LessonSelector = ({ completedLessons, currentLesson, onSelectLesson, lessons, maxLessons = Infinity }: LessonSelectorProps) => {
  const { isAdmin } = useIsAdmin();
  const navigate = useNavigate();

  return (
    <div className="space-y-3">
      {/* Progress header */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700">Progression</span>
          <span className="text-sm font-black text-emerald-600">{completedLessons.length} / {lessons.length}</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2.5">
          <motion.div
            className="bg-emerald-500 h-2.5 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(completedLessons.length / lessons.length) * 100}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Lesson list */}
      <div className="space-y-2">
        {lessons.map((lesson, idx) => {
          const isCompleted = completedLessons.includes(lesson.id);
          const withinPlan = isAdmin || idx < maxLessons;
          const isUnlocked = isAdmin || (withinPlan && (idx === 0 || completedLessons.includes(lessons[idx - 1].id)));
          const isActive = currentLesson === lesson.id;
          const isFirstLetterLesson = lesson.id > 12 && (idx === 0 || lessons[idx - 1].id <= 12);

          return (
            <div key={lesson.id}>
              {isFirstLetterLesson && (
                <div className="flex items-center gap-3 my-4">
                  <div className="flex-1 h-px bg-gray-200" />
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 shrink-0">
                    <BookOpen className="h-3.5 w-3.5 text-blue-600" />
                    <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Approfondissement</span>
                  </div>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>
              )}
              <motion.button
                key={`btn-${lesson.id}`}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.04 }}
                whileHover={isUnlocked ? { y: -1 } : {}}
                onClick={() => {
                  if (isUnlocked) onSelectLesson(lesson);
                  else if (!withinPlan) navigate("/auth");
                }}
                disabled={!isUnlocked && withinPlan}
                className={`w-full flex items-center gap-4 p-4 rounded-2xl border text-left transition-all ${
                  isActive
                    ? "border-emerald-400 bg-emerald-50 ring-2 ring-emerald-200 shadow-sm"
                    : isCompleted
                    ? "border-emerald-200 bg-white hover:border-emerald-300 hover:shadow-sm"
                    : isUnlocked
                    ? "border-gray-100 bg-white hover:border-emerald-200 hover:shadow-sm cursor-pointer"
                    : "border-gray-100 bg-gray-50 opacity-40 cursor-not-allowed"
                }`}
              >
                <div className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 text-lg ${
                  isCompleted ? "bg-emerald-100" : isUnlocked ? "bg-gray-100" : "bg-gray-100"
                }`}>
                  {isCompleted
                    ? <CheckCircle className="h-5 w-5 text-emerald-600" />
                    : !isUnlocked
                    ? <Lock className="h-4 w-4 text-gray-400" />
                    : <span>{lesson.icon}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">Leçon {lesson.id}</p>
                  <h3 className="text-sm font-bold text-gray-900 leading-tight">{lesson.title}</h3>
                  <p className="text-xs text-gray-400 truncate mt-0.5">{lesson.subtitle}</p>
                </div>
                {isCompleted && <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full shrink-0">✓ Terminé</span>}
                {isUnlocked && !isCompleted && <ArrowRight className="h-4 w-4 text-gray-300 shrink-0" />}
              </motion.button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LessonSelector;
