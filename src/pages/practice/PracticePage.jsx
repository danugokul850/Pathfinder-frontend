import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, BookOpen, ChevronRight, Terminal, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const PracticePage = () => {
  const modules = [
    {
      title: "Coding Problems",
      desc: "Solve 500+ DSA problems from Arrays to Graphs.",
      path: "/dashboard/practice/problems",
      icon: <Terminal className="text-primary" />,
      stats: "158 Solved"
    },
    {
      title: "Interview Questions",
      desc: "Top HR and Technical questions asked by FAANG companies.",
      path: "/dashboard/practice/interview-questions",
      icon: <MessageSquare className="text-secondary" />,
      stats: "240 Questions"
    }
  ];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-black italic tracking-tighter">PRACTICE LAB</h1>
        <p className="opacity-60 font-medium">Sharpen your skills with real-world technical challenges.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {modules.map((m, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -5 }}
            className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-xl transition-all overflow-hidden"
          >
            <div className="card-body p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="p-4 bg-base-200 rounded-2xl">{m.icon}</div>
                <div className="badge badge-neutral p-3 font-bold">{m.stats}</div>
              </div>
              <h3 className="text-2xl font-black mb-2">{m.title}</h3>
              <p className="text-sm opacity-60 mb-8 leading-relaxed">{m.desc}</p>
              <Link to={m.path} className="btn btn-primary btn-block gap-2">
                Enter Lab <ChevronRight size={18} />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PracticePage;