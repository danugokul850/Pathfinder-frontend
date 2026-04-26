import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import SERoadmap from './SERoadmap';
import DARoadmap from './DARoadmap';
import MLRoadmap from './MLRoadmap';
import { ChevronLeft, Info, Code2, Brain, BarChart2 } from 'lucide-react';

const PATHS = [
  { key: 'se', label: 'Software Eng', icon: <Code2 size={15} />, route: '/dashboard/roadmap/se' },
  { key: 'ai-ml', label: 'AI / ML', icon: <Brain size={15} />, route: '/dashboard/roadmap/ai-ml' },
  { key: 'da', label: 'Data Analytics', icon: <BarChart2 size={15} />, route: '/dashboard/roadmap/da' },
];

const RoadmapPage = () => {
  const { path } = useParams();
  const navigate = useNavigate();

  const renderRoadmap = () => {
    switch (path) {
      case 'se': return <SERoadmap />;
      case 'ai-ml': return <MLRoadmap />;
      case 'da': return <DARoadmap />;
      // legacy support
      case 'software-engineering': return <SERoadmap />;
      case 'data-analytics': return <DARoadmap />;
      default: return (
        <div className="text-center py-20 space-y-4">
          <h2 className="text-2xl font-bold">Path not found</h2>
          <p className="opacity-50">Choose a roadmap below to get started.</p>
          <Link to="/dashboard/roadmap/se" className="btn btn-primary mt-4">Start SE Roadmap</Link>
        </div>
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Link to="/dashboard" className="btn btn-ghost btn-sm gap-2 opacity-60 hover:opacity-100 w-fit">
          <ChevronLeft size={16} /> Back to Dashboard
        </Link>
        <div className="badge badge-info gap-2 p-3 font-bold">
          <Info size={14} /> AI-Curated Path
        </div>
      </div>

      {/* Path Switcher */}
      <div className="flex flex-wrap gap-2">
        {PATHS.map((p) => (
          <button
            key={p.key}
            onClick={() => navigate(p.route)}
            className={`btn btn-sm gap-2 ${path === p.key || (path === 'software-engineering' && p.key === 'se') || (path === 'data-analytics' && p.key === 'da') ? 'btn-primary' : 'btn-outline opacity-60 hover:opacity-100'}`}
          >
            {p.icon} {p.label}
          </button>
        ))}
      </div>

      {renderRoadmap()}
    </div>
  );
};

export default RoadmapPage;