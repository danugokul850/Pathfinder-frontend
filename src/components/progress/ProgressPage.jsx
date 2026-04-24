import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { TrendingUp, Award, Target, Zap } from 'lucide-react';
import Card from '../../components/common/Card';

const data = [
  { day: 'Mon', progress: 20 }, { day: 'Tue', progress: 45 }, { day: 'Wed', progress: 30 },
  { day: 'Thu', progress: 70 }, { day: 'Fri', progress: 65 }, { day: 'Sat', progress: 85 }, { day: 'Sun', progress: 90 },
];

const ProgressPage = () => {
  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-black italic tracking-tight">ANALYTICS</h1>
        <p className="opacity-60">Visualize your journey to becoming placement-ready.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Growth Chart */}
        <div className="lg:col-span-2 card bg-base-100 border border-base-300 shadow-sm p-6">
          <h3 className="font-bold mb-6 flex items-center gap-2">
            <TrendingUp size={18} className="text-primary"/> Weekly Learning Consistency
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorProg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#570df8" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#570df8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#9ca3af'}} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="progress" stroke="#570df8" fillOpacity={1} fill="url(#colorProg)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats Column */}
        <div className="space-y-4">
          <Card className="bg-primary text-primary-content border-none">
            <Award size={32} className="mb-2 opacity-80" />
            <div className="text-2xl font-black">Level 14</div>
            <p className="text-xs opacity-70 font-bold uppercase tracking-widest">Senior Prep Candidate</p>
          </Card>
          <div className="card bg-base-100 border border-base-300 p-5 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm font-bold opacity-60">Daily Streak</span>
              <Zap size={18} className="text-orange-500 fill-orange-500" />
            </div>
            <div className="text-3xl font-black">12 Days</div>
            <progress className="progress progress-warning w-full mt-4" value="80" max="100"></progress>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressPage;