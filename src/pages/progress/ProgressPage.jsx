import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Award, 
  Target, 
  Zap, 
  Clock, 
  ChevronRight 
} from 'lucide-react';

// Mock data for the charts
const weeklyActivity = [
  { day: 'Mon', problems: 4 },
  { day: 'Tue', problems: 7 },
  { day: 'Wed', problems: 5 },
  { day: 'Thu', problems: 12 },
  { day: 'Fri', problems: 8 },
  { day: 'Sat', problems: 15 },
  { day: 'Sun', problems: 10 },
];

const skillDistribution = [
  { subject: 'Frontend', score: 85 },
  { subject: 'Backend', score: 60 },
  { subject: 'DSA', score: 75 },
  { subject: 'DBMS', score: 90 },
  { subject: 'OS', score: 50 },
];

const ProgressPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <header>
        <h1 className="text-4xl font-black italic tracking-tighter">PROGRESS ANALYTICS</h1>
        <p className="text-base-content/60 font-medium">Data-driven insights into your placement readiness.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart: Learning Consistency */}
        <div className="lg:col-span-2 card bg-base-100 border border-base-300 shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold flex items-center gap-2">
              <TrendingUp size={18} className="text-primary"/> Weekly Solving Consistency
            </h3>
            <select className="select select-bordered select-xs">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyActivity}>
                <defs>
                  <linearGradient id="colorProg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#570df8" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#570df8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="problems" 
                  stroke="#570df8" 
                  fillOpacity={1} 
                  fill="url(#colorProg)" 
                  strokeWidth={4} 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Milestone Card */}
        <div className="space-y-6">
          <div className="card bg-primary text-primary-content p-6 shadow-xl relative overflow-hidden">
            <Award size={80} className="absolute -right-4 -bottom-4 opacity-20 rotate-12" />
            <div className="relative z-10">
              <p className="text-xs font-black uppercase tracking-widest opacity-70">Current Rank</p>
              <h2 className="text-4xl font-black mt-1 italic">ELITE PREP</h2>
              <div className="divider divider-horizontal opacity-20 my-2"></div>
              <p className="text-sm font-medium">Top 5% of SVSU students this week.</p>
            </div>
          </div>

          <div className="card bg-base-100 border border-base-300 p-6 shadow-sm">
            <h3 className="font-bold text-sm mb-4 flex items-center gap-2">
              <Zap size={16} className="text-warning fill-warning" /> Current Streak
            </h3>
            <div className="flex items-end gap-2">
              <span className="text-5xl font-black">12</span>
              <span className="text-sm font-bold opacity-50 pb-2 uppercase tracking-tighter">Days Straight</span>
            </div>
            <progress className="progress progress-warning w-full mt-4" value="80" max="100"></progress>
            <p className="text-[10px] mt-2 opacity-50 font-bold">2 DAYS UNTIL NEXT BADGE</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skill Mastery Bar Chart */}
        <div className="card bg-base-100 border border-base-300 shadow-sm p-6">
          <h3 className="font-bold mb-6 flex items-center gap-2">
            <Target size={18} className="text-secondary"/> Subject Mastery (%)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillDistribution}>
                <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{fontSize: 11, fontWeight: 700}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {skillDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.score > 70 ? '#570df8' : '#f000b8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Time Spent Breakdown */}
        <div className="card bg-base-100 border border-base-300 shadow-sm p-6">
          <h3 className="font-bold mb-6 flex items-center gap-2">
            <Clock size={18} className="text-accent"/> Preparation Focus
          </h3>
          <div className="space-y-4">
            {[
              { label: 'DSA Solving', time: '14.5 hrs', percent: 65, color: 'progress-primary' },
              { label: 'AI Mock Interviews', time: '4.2 hrs', percent: 20, color: 'progress-secondary' },
              { label: 'Core Subjects (OS/DBMS)', time: '3.1 hrs', percent: 15, color: 'progress-accent' },
            ].map((item, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span>{item.label}</span>
                  <span className="opacity-50">{item.time}</span>
                </div>
                <progress className={`progress ${item.color} w-full`} value={item.percent} max="100"></progress>
              </div>
            ))}
          </div>
          <button className="btn btn-ghost btn-block btn-sm mt-6 gap-2 text-primary">
            Download Detailed Report <ChevronRight size={14}/>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProgressPage;