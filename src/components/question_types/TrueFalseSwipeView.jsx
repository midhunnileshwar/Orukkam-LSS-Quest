import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Check, X } from 'lucide-react';

export default function TrueFalseSwipeView({ question, onAnswer, disabled, isEnglish }) {
  const [answered, setAnswered] = useState(null);

  const [left, right] = question.decisions;
  const label = (value) => (isEnglish ? (value ? 'True' : 'False') : value ? 'ശരി' : 'തെറ്റ്');
  const x = useMotionValue(0);

  useEffect(() => {
    setAnswered(null);
    x.set(0);
  }, [question.id, x]);
  const rotate = useTransform(x, [-200, 200], [-20, 20]);
  const background = useTransform(x, [-150, 0, 150], ['#58448f', '#26364b', '#58448f']);

  const handleDecision = (userBool, e) => {
    if (disabled || answered !== null) return;
    setAnswered(userBool);

    const isCorrect = userBool === question.isTrue;
    onAnswer(isCorrect, userBool, e);
  };

  const handleDragEnd = (_, info) => {
    if (disabled || answered !== null) return;
    if (info.offset.x > 100) {
      handleDecision(right);
    } else if (info.offset.x < -100) {
      handleDecision(left);
    }
  };

  return (
    <div className="w-full space-y-5 text-center">
      <div>
        <span className="text-xs font-black uppercase tracking-wider text-cyan-400 bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-800">
          {isEnglish ? 'Swipe or tap your answer' : 'ഉത്തരം തിരഞ്ഞെടുക്കൂ'}
        </span>
      </div>

      {/* Swipeable Statement Card */}
      <motion.div
        style={{ x, rotate, background }}
        drag={disabled || answered !== null ? false : 'x'}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.7}
        onDragEnd={handleDragEnd}
        className="max-w-md mx-auto border-4 border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl relative cursor-grab active:cursor-grabbing select-none backdrop-blur-md"
      >
        {question.speaker && (
          <div className="text-xs font-black uppercase text-amber-400 tracking-wider mb-2">
            🗣️ {question.speaker} says:
          </div>
        )}
        <p className="text-lg sm:text-2xl font-black text-white leading-relaxed">
          {question.statement}
        </p>
        <p className="text-[11px] text-slate-400 mt-4 italic">
          ← {label(left)} · {label(right)} →
        </p>
      </motion.div>

      {/* Big Action Buttons */}
      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-2">
        {question.decisions.map((value) => {
          const Icon = value ? Check : X;
          return (
            <motion.button
              key={String(value)}
              type="button"
              whileTap={{ scale: 0.96 }}
              disabled={disabled || answered !== null}
              onClick={(event) => handleDecision(value, event)}
              className={
                'answer-tile justify-center ' +
                (answered !== value
                  ? 'answer-idle'
                  : value === question.isTrue
                  ? 'answer-correct'
                  : 'answer-wrong')
              }
            >
              <Icon size={22} />
              <span>{label(value)}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
