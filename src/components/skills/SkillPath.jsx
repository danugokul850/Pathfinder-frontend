import React from 'react';
import SkillCard from './SkillCard';

const SkillPath = ({ skills = [], onSkillSelect }) => {
  return (
    <div className="relative">
      {/* The Connecting Vertical Line */}
      <div className="absolute left-6 md:left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/20 via-primary/50 to-primary/20 rounded-full"></div>

      <div className="space-y-12">
        {skills.map((skill, index) => (
          <div key={skill.id || index} className="relative flex items-start gap-8 md:gap-12 pl-2">
            
            {/* Timeline Dot/Node */}
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shrink-0 z-10 border-4 border-base-200 transition-all shadow-lg
              ${skill.status === 'completed' ? 'bg-success text-success-content' : 
                skill.status === 'locked' ? 'bg-base-300 text-base-content/30' : 'bg-primary text-primary-content animate-pulse'}`}
            >
              <span className="font-bold text-sm">{index + 1}</span>
            </div>

            {/* The Actual Card */}
            <div className="flex-1">
              <SkillCard 
                skill={skill} 
                index={index} 
                onStart={onSkillSelect} 
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillPath;