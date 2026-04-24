import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Zap } from 'lucide-react';

const RecentActivity = ({ activities = [] }) => {
  // Fallback data if none provided
  const displayActivities = activities.length > 0 ? activities : [
    { id: 1, type: 'completed', text: 'Mastered SQL Joins', time: '2 hours ago' },
    { id: 2, type: 'started', text: 'Started Neural Networks Roadmap', time: '5 hours ago' },
    { id: 3, type: 'practice', text: 'Solved 5 DSA Problems (Arrays)', time: 'Yesterday' },
  ];

  const getIcon = (type) => {
    switch(type) {
      case 'completed': return <CheckCircle2 size={16} className="text-success" />;
      case 'started': return <Zap size={16} className="text-primary" />;
      default: return <Clock size={16} className="text-warning" />;
    }
  };

  return (
    <div className="card bg-base-100 border border-base-300 shadow-sm">
      <div className="card-body p-6">
        <h3 className="card-title text-lg font-bold mb-6">Recent Activity</h3>
        
        <div className="space-y-6">
          {displayActivities.map((activity, index) => (
            <motion.div 
              key={activity.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4 items-start relative"
            >
              {/* Timeline Connector */}
              {index !== displayActivities.length - 1 && (
                <div className="absolute left-[15px] top-8 bottom-[-24px] w-[2px] bg-base-300"></div>
              )}
              
              <div className="w-8 h-8 rounded-full bg-base-200 flex items-center justify-center shrink-0 z-10">
                {getIcon(activity.type)}
              </div>
              
              <div className="flex-1">
                <p className="text-sm font-semibold">{activity.text}</p>
                <p className="text-xs opacity-50 mt-1">{activity.time}</p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <button className="btn btn-ghost btn-sm btn-block mt-4 text-primary">
          View All History
        </button>
      </div>
    </div>
  );
};

export default RecentActivity;