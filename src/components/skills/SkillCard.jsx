import React from 'react';
import { motion } from 'framer-motion';
import { Play, CheckCircle, Lock, BookOpen } from 'lucide-react';

const SkillCard = ({ skill, index, onStart }) => {
  const { name, description, status, progressPercentage } = skill;

  const isLocked = status === 'locked';
  const isCompleted = status === 'completed';

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`card bg-base-100 border-2 transition-all ${isLocked ? 'opacity-60 grayscale' : 'hover:border-primary/50 shadow-md hover:shadow-xl'}`}
    >
      <div className="card-body p-5">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-bold">{name}</h3>
              {isCompleted && <CheckCircle size={18} className="text-success" />}
              {isLocked && <Lock size={16} className="opacity-50" />}
            </div>
            <p className="text-sm opacity-70 line-clamp-2">{description}</p>
          </div>
          
          <div className={`radial-progress text-primary text-[10px] font-bold`} 
               style={{ "--value": progressPercentage, "--size": "3rem", "--thickness": "4px" }} 
               role="progressbar">
            {progressPercentage}%
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-medium opacity-50">
            <BookOpen size={14} />
            <span>4 Modules</span>
          </div>
          
          {!isLocked && (
            <button 
              onClick={() => onStart(skill.id)}
              className={`btn btn-sm ${isCompleted ? 'btn-outline' : 'btn-primary'} gap-2`}
            >
              <Play size={14} fill="currentColor" />
              {isCompleted ? 'Review' : 'Continue'}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default SkillCard;