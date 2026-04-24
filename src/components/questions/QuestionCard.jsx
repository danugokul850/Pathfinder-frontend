import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle, HelpCircle, Award } from 'lucide-react';

const QuestionCard = ({ question, index }) => {
  const [showAnswer, setShowAnswer] = useState(false);

  const difficultyColor = {
    Easy: 'text-success',
    Medium: 'text-warning',
    Hard: 'text-error'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="collapse collapse-arrow bg-base-100 border border-base-300 shadow-sm mb-4 transition-all hover:border-primary/30"
    >
      <input type="checkbox" checked={showAnswer} onChange={() => setShowAnswer(!showAnswer)} /> 
      
      <div className="collapse-title p-5">
        <div className="flex items-start gap-4">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <HelpCircle size={18} />
          </div>
          <div className="pr-8">
            <h3 className="font-bold text-lg leading-tight mb-2">{question.title}</h3>
            <div className="flex gap-3">
              <span className={`text-xs font-bold ${difficultyColor[question.difficulty]}`}>
                {question.difficulty}
              </span>
              <span className="text-xs opacity-50 font-medium italic">#{question.topic}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="collapse-content px-5 pb-5">
        <div className="pt-4 border-t border-base-200">
          <div className="flex items-center gap-2 text-primary mb-3">
            <Award size={16} />
            <span className="text-xs font-black uppercase tracking-tighter">Ideal Solution</span>
          </div>
          <p className="text-base-content/80 leading-relaxed bg-base-200/50 p-4 rounded-xl text-sm italic">
            {question.answer}
          </p>
          
          <div className="mt-4 flex justify-end gap-2">
            <button className="btn btn-ghost btn-xs gap-1">
              <MessageCircle size={14} /> Ask AI Mentor
            </button>
            <button className="btn btn-primary btn-xs">Mark as Mastered</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default QuestionCard;