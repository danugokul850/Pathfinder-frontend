import React from 'react';
import { motion } from 'framer-motion';

const StatsCard = ({ title, value, icon, trend, description, delay = 0 }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.1 }}
      className="card bg-base-100 shadow-sm border border-base-300 overflow-hidden"
    >
      <div className="card-body p-5">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-base-content/60 uppercase tracking-wider">
              {title}
            </p>
            <h2 className="text-3xl font-black mt-1">{value}</h2>
          </div>
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            {icon}
          </div>
        </div>
        
        <div className="mt-4 flex items-center gap-2">
          {trend && (
            <span className={`text-xs font-bold px-2 py-1 rounded-lg ${trend.startsWith('+') ? 'bg-success/10 text-success' : 'bg-error/10 text-error'}`}>
              {trend}
            </span>
          )}
          <span className="text-xs opacity-50 font-medium">{description}</span>
        </div>
      </div>
      
      {/* Subtle bottom accent line */}
      <div className="h-1 w-full bg-primary/10 group-hover:bg-primary transition-colors"></div>
    </motion.div>
  );
};

export default StatsCard;