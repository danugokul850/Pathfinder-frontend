import React from 'react';
import { useAuth } from '../../hooks/useAuth';
import StatsCard from '../../components/dashboard/StatsCard';
import RecentActivity from '../../components/dashboard/RecentActivity';
import { Map, Code, Star, Flame, BookOpen, MessageSquare, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const domainLabel = {
  'software-engineering': 'Software Engineering',
  'ai-ml': 'AI / ML',
  'data-analytics': 'Data Analytics',
};

const DashboardPage = () => {
  const { user } = useAuth();

  const firstName = user?.name?.split(' ')[0] || 'There';
  const domain = domainLabel[user?.career?.domain] || 'Software Engineering';
  const streak = user?.stats?.streak ?? 0;
  const totalProblems = user?.stats?.totalProblems ?? 0;
  const totalTopics = user?.stats?.totalTopics ?? 0;
  const totalQuestions = user?.stats?.totalQuestions ?? 0;

  // Derive recent activity from user data
  const recentActivity = [
    ...(user?.problemsSolved?.slice(-2) || []).map((p) => ({
      id: p._id,
      type: 'practice',
      text: `Solved a coding problem`,
      time: new Date(p.solvedAt).toLocaleDateString(),
    })),
    ...(user?.topicsCompleted?.slice(-2) || []).map((t) => ({
      id: t._id,
      type: 'completed',
      text: `Completed a roadmap topic`,
      time: new Date(t.completedAt).toLocaleDateString(),
    })),
    ...(user?.questionsPracticed?.slice(-1) || []).map((q) => ({
      id: q._id,
      type: 'started',
      text: `Practiced an interview question`,
      time: new Date(q.practicedAt).toLocaleDateString(),
    })),
  ].slice(0, 5);

  return (
    <div className="space-y-10">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-4"
      >
        <div>
          <p className="text-sm font-bold text-primary uppercase tracking-widest mb-1">
            Welcome back 👋
          </p>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight">
            {firstName.toUpperCase()}
          </h1>
          <p className="text-base-content/60 font-medium mt-1">
            {domain} path •{' '}
            {user?.career?.experience
              ? user.career.experience.charAt(0).toUpperCase() + user.career.experience.slice(1)
              : 'Beginner'}{' '}
            level
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {streak > 0 && (
            <div className="badge badge-warning text-white font-bold p-3 gap-1">
              <Flame size={14} /> {streak}-day streak
            </div>
          )}
          <div className="badge badge-success text-white font-bold p-3">
            Placement Season: Active
          </div>
        </div>
      </motion.header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Current Path"
          value={domain.split(' ')[0]}
          icon={<Map size={24} />}
          description={user?.career?.path || 'Not set'}
          delay={0}
        />
        <StatsCard
          title="Problems Solved"
          value={totalProblems}
          icon={<Code size={24} />}
          description="Total on PathFinder"
          delay={1}
        />
        <StatsCard
          title="Topics Done"
          value={totalTopics}
          icon={<Star size={24} />}
          description="Roadmap topics completed"
          delay={2}
        />
        <StatsCard
          title="Questions Practiced"
          value={totalQuestions}
          icon={<BookOpen size={24} />}
          description="Interview prep"
          delay={3}
        />
      </div>

      {/* College Info Banner (if filled) */}
      {user?.college?.name && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="alert bg-primary/10 border border-primary/20 text-sm font-medium"
        >
          🎓 {user.college.name} — Year {user.college.year}, {user.college.branch}
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <RecentActivity activities={recentActivity} />
        </div>

        {/* Quick Actions */}
        <div className="card bg-primary text-primary-content shadow-2xl p-8">
          <h3 className="text-xl font-black mb-6">Quick Actions</h3>
          <div className="space-y-3">
            <Link
              to="/dashboard/roadmap/se"
              className="btn btn-block btn-ghost bg-white/10 hover:bg-white/20 justify-between gap-3"
            >
              <span className="flex gap-2 items-center"><Map size={16}/> Resume Roadmap</span>
              <ChevronRight size={16}/>
            </Link>
            <Link
              to="/dashboard/ai-mock"
              className="btn btn-block btn-ghost bg-white/10 hover:bg-white/20 justify-between gap-3"
            >
              <span className="flex gap-2 items-center"><MessageSquare size={16}/> Start Mock Interview</span>
              <ChevronRight size={16}/>
            </Link>
            <Link
              to="/dashboard/practice"
              className="btn btn-block btn-ghost bg-white/10 hover:bg-white/20 justify-between gap-3"
            >
              <span className="flex gap-2 items-center"><Code size={16}/> Practice Problems</span>
              <ChevronRight size={16}/>
            </Link>
          </div>

          {/* Profile completion nudge */}
          {!user?.college?.name && (
            <div className="mt-6 p-4 bg-white/10 rounded-xl text-sm">
              <p className="font-bold mb-1">Complete your profile</p>
              <p className="opacity-70 text-xs mb-3">Add college & career info to unlock personalised roadmaps.</p>
              <Link to="/dashboard/profile" className="btn btn-xs btn-white">Go to Profile</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;