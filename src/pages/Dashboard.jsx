import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import StatsCard from '../../components/dashboard/StatsCard';
import RecentActivity from '../../components/dashboard/RecentActivity';
import { Map, Code, Star, Layout } from 'lucide-react';
import { motion } from 'framer-motion';

const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight">DASHBOARD</h1>
          <p className="text-base-content/60 font-medium">Hello, {user?.name}. You are 68% placement ready!</p>
        </div>
        <div className="flex gap-2">
          <div className="badge badge-success text-white font-bold p-3">Placement Season: Active</div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard title="Roadmap" value="SE" icon={<Map size={24}/>} trend="+2 steps" description="Current Path" />
        <StatsCard title="Problems" value="124" icon={<Code size={24}/>} trend="+5" description="Total Solved" />
        <StatsCard title="AI Score" value="8.4" icon={<Star size={24}/>} description="Avg. Mock Rating" />
        <StatsCard title="Rank" value="#42" icon={<Layout size={24}/>} description="College Leaderboard" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        
        {/* Quick Actions Card */}
        <div className="card bg-primary text-primary-content shadow-2xl p-8">
          <h3 className="text-xl font-black mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="btn btn-block btn-ghost bg-white/10 hover:bg-white/20 justify-start gap-3">Resume Roadmap</button>
            <button className="btn btn-block btn-ghost bg-white/10 hover:bg-white/20 justify-start gap-3">Start Mock Interview</button>
            <button className="btn btn-block btn-ghost bg-white/10 hover:bg-white/20 justify-start gap-3">View Saved Problems</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;