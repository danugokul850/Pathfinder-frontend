import React from 'react';
import { CheckCircle, Lock, Zap } from 'lucide-react';
import SkillCard from './SkillCard';

const SkillPath = ({ skills = [], onToggleComplete }) => {
  const completed = skills.filter((s) => s.status === 'completed').length;
  const overallPercent = Math.round((completed / skills.length) * 100);

  return (
    <div className="space-y-6">

      {/* Overall Progress Banner */}
      <div className="card bg-base-100 border border-base-300 p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-sm font-bold opacity-50 uppercase tracking-wider">Overall Progress</p>
            <p className="text-2xl font-black">{overallPercent}% Complete</p>
          </div>
          <div className="text-right text-sm font-medium opacity-50">
            <p>{completed} / {skills.length} topics done</p>
          </div>
        </div>
        <progress className="progress progress-primary w-full h-2" value={overallPercent} max="100" />
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical Line */}
        <div className="absolute left-5 md:left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/30 via-primary/60 to-base-300 rounded-full" />

        <div className="space-y-10">
          {skills.map((skill, index) => {
            const isCompleted = skill.status === 'completed';
            const isInProgress = skill.status === 'in-progress';
            const isLocked = skill.status === 'locked';

            return (
              <div key={skill.id || index} className="relative flex items-start gap-6 md:gap-10 pl-1">

                {/* Node */}
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shrink-0 z-10 border-4 shadow-lg transition-all
                  ${isCompleted ? 'bg-success border-success/30 text-success-content' :
                    isInProgress ? 'bg-primary border-primary/30 text-primary-content animate-pulse' :
                    'bg-base-200 border-base-300 text-base-content/30'}`}
                >
                  {isCompleted
                    ? <CheckCircle size={18} />
                    : isInProgress
                    ? <Zap size={18} />
                    : isLocked
                    ? <Lock size={16} />
                    : <span className="font-black text-sm">{index + 1}</span>}
                </div>

                {/* Card */}
                <div className="flex-1 pb-2">
                  <SkillCard
                    skill={skill}
                    index={index}
                    onToggleComplete={onToggleComplete}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SkillPath;