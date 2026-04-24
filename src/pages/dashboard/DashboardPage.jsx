import React from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  Target, 
  Code2, 
  BrainCircuit, 
  ChevronRight, 
  Trophy 
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import StatsCard from '../../components/dashboard/StatsCard';
import RecentActivity from '../../components/dashboard/RecentActivity';

const DashboardPage = () => {
  const { user } = useAuth();

  // Animation variants for staggered entry
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-8 pb-12"
    >
      {/* Welcome Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black tracking-tight italic flex items-center gap-3">
            WELCOME BACK, <span className="text-primary uppercase">{user?.name || 'Gokul'}</span>
            <Rocket className="text-warning animate-bounce" size={32} />
          </h1>
          <p className="text-base-content/60 font-medium mt-1">
            You're on a <span className="text-secondary font-bold">12-day streak!</span> Keep the momentum going.
          </p>
        </div>
        <div className="flex items-center gap-4 bg-base-100 p-2 rounded-2xl border border-base-300 shadow-sm">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="avatar border-2 border-base-100 rounded-full w-8">
                <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="peer" />
              </div>
            ))}
          </div>
          <span className="text-xs font-bold opacity-70">42 peers online</span>
        </div>
      </header>

      {/* Main Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Overall Progress" 
          value="74%" 
          icon={<Target size={24} />} 
          trend="+5%" 
          description="vs last month" 
          delay={1}
        />
        <StatsCard 
          title="Problems Solved" 
          value="158" 
          icon={<Code2 size={24} />} 
          trend="+12" 
          description="This week" 
          delay={2}
        />
        <StatsCard 
          title="AI Mock Rating" 
          value="8.2" 
          icon={<BrainCircuit size={24} />} 
          trend="+0.4" 
          description="Avg. Performance" 
          delay={3}
        />
        <StatsCard 
          title="Achievements" 
          value="12" 
          icon={<Trophy size={24} />} 
          description="Badges Unlocked" 
          delay={4}
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Recent Activity */}
        <div className="lg:col-span-2 space-y-8">
          <RecentActivity />
          
          {/* Quick Learning Card */}
          <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-xl overflow-hidden group">
            <div className="card-body p-8 relative">
              <div className="relative z-10">
                <h3 className="text-2xl font-black mb-2">Resume Your Path</h3>
                <p className="opacity-80 max-w-sm mb-6">
                  You were last working on <span className="font-bold underline">Binary Search Trees</span>. 
                  Finish the last 2 modules to master this skill.
                </p>
                <button className="btn btn-white gap-2 group-hover:px-8 transition-all">
                  Continue Learning <ChevronRight size={18} />
                </button>
              </div>
              <Code2 size={180} className="absolute -right-10 -bottom-10 opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-700" />
            </div>
          </div>
        </div>

        {/* Right Column: Suggested & Info */}
        <div className="space-y-6">
          <div className="card bg-base-100 border border-base-300 shadow-sm p-6">
            <h3 className="font-bold text-lg mb-4">Recommended for You</h3>
            <div className="space-y-4">
              {[
                { label: 'Mock Interview', time: '45 min', color: 'btn-primary' },
                { label: 'System Design Quiz', time: '15 min', color: 'btn-outline' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-base-200/50 hover:bg-base-200 transition-colors cursor-pointer group">
                  <div>
                    <p className="text-sm font-bold">{item.label}</p>
                    <p className="text-[10px] opacity-50 uppercase font-black tracking-widest">{item.time}</p>
                  </div>
                  <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </div>

          <div className="card bg-neutral text-neutral-content p-6">
            <div className="flex items-center gap-3 mb-3">
              <BrainCircuit className="text-primary" />
              <h3 className="font-black text-sm uppercase tracking-tighter">AI Career Insight</h3>
            </div>
            <p className="text-xs leading-relaxed opacity-80 italic">
              "Based on your recent performance in SQL, you are in the top 15% of candidates for Data Engineering roles at Tier-1 companies."
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardPage;