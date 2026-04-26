import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Lock, BookOpen, Clock, ChevronDown, ExternalLink, Youtube, FileText, Globe } from 'lucide-react';

const difficultyColor = {
  Beginner: 'badge-success',
  Intermediate: 'badge-warning',
  Advanced: 'badge-error',
};

const resourceIcon = (type) => {
  if (type === 'youtube') return <Youtube size={13} className="text-red-500" />;
  if (type === 'docs') return <FileText size={13} className="text-blue-500" />;
  return <Globe size={13} className="text-green-500" />;
};

const SkillCard = ({ skill, index, onToggleComplete }) => {
  const [expanded, setExpanded] = useState(false);
  const { name, description, status, progressPercentage, difficulty, estimatedTime, modules, resources } = skill;

  const isLocked = status === 'locked';
  const isCompleted = status === 'completed';
  const isInProgress = status === 'in-progress';

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08 }}
      className={`card bg-base-100 border-2 transition-all duration-300
        ${isLocked ? 'opacity-50 border-base-300' : isCompleted ? 'border-success/40 shadow-md' : 'border-primary/40 shadow-lg hover:shadow-xl hover:border-primary'}`}
    >
      <div className="card-body p-5">

        {/* Top Row */}
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h3 className="text-lg font-black">{name}</h3>
              {isCompleted && <CheckCircle size={18} className="text-success" />}
              {isLocked && <Lock size={15} className="opacity-40" />}
              {difficulty && (
                <span className={`badge badge-sm font-bold ${difficultyColor[difficulty] || 'badge-neutral'}`}>
                  {difficulty}
                </span>
              )}
            </div>
            <p className="text-sm opacity-60 leading-relaxed">{description}</p>
          </div>

          {/* Progress Ring */}
          <div
            className={`radial-progress text-[10px] font-bold shrink-0 ${isCompleted ? 'text-success' : 'text-primary'}`}
            style={{ '--value': progressPercentage, '--size': '3.2rem', '--thickness': '4px' }}
            role="progressbar"
          >
            {progressPercentage}%
          </div>
        </div>

        {/* Meta Row */}
        <div className="flex flex-wrap items-center gap-4 mt-3 text-xs font-medium opacity-50">
          {estimatedTime && (
            <span className="flex items-center gap-1"><Clock size={13} /> {estimatedTime}</span>
          )}
          {modules && (
            <span className="flex items-center gap-1"><BookOpen size={13} /> {modules} Modules</span>
          )}
        </div>

        {/* Progress Bar */}
        {!isLocked && (
          <div className="mt-3">
            <progress
              className={`progress w-full h-1.5 ${isCompleted ? 'progress-success' : 'progress-primary'}`}
              value={progressPercentage}
              max="100"
            />
          </div>
        )}

        {/* Action Row */}
        {!isLocked && (
          <div className="flex items-center justify-between mt-4 gap-2">
            <button
              onClick={() => onToggleComplete && onToggleComplete(skill.id)}
              className={`btn btn-sm gap-2 ${isCompleted ? 'btn-success btn-outline' : 'btn-primary'}`}
            >
              <CheckCircle size={14} />
              {isCompleted ? 'Completed' : isInProgress ? 'Mark Complete' : 'Start'}
            </button>

            {resources && resources.length > 0 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="btn btn-sm btn-ghost gap-1 opacity-60 hover:opacity-100"
              >
                Resources
                <motion.span animate={{ rotate: expanded ? 180 : 0 }}>
                  <ChevronDown size={14} />
                </motion.span>
              </button>
            )}
          </div>
        )}

        {/* Expandable Resources */}
        <AnimatePresence>
          {expanded && resources && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-4 border-t border-base-300 mt-3 space-y-2">
                <p className="text-xs font-bold uppercase opacity-40 tracking-wider mb-2">Learning Resources</p>
                {resources.map((r, i) => (
                  <a
                    key={i}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors group"
                  >
                    {resourceIcon(r.type)}
                    <span className="flex-1">{r.title}</span>
                    <ExternalLink size={12} className="opacity-0 group-hover:opacity-60 transition-opacity" />
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
};

export default SkillCard;