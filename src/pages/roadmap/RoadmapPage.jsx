import React from 'react';
import { useParams, Link } from 'react-router-dom';
import SERoadmap from './SERoadmap';
import DARoadmap from './DARoadmap';
import MLRoadmap from './MLRoadmap';
import { ChevronLeft, Info } from 'lucide-react';

const RoadmapPage = () => {
  const { path } = useParams();

  const renderRoadmap = () => {
    switch (path) {
      case 'software-engineering': return <SERoadmap />;
      case 'data-analytics': return <DARoadmap />;
      case 'ai-ml': return <MLRoadmap />;
      default: return (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold">Path not found</h2>
          <Link to="/dashboard" className="btn btn-primary mt-4">Back to Dashboard</Link>
        </div>
      );
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/dashboard" className="btn btn-ghost btn-sm gap-2 opacity-60 hover:opacity-100">
          <ChevronLeft size={16} /> Back to Dashboard
        </Link>
        <div className="badge badge-info gap-2 p-3 font-bold">
          <Info size={14} /> AI-Curated Path
        </div>
      </div>
      
      {renderRoadmap()}
    </div>
  );
};

export default RoadmapPage;