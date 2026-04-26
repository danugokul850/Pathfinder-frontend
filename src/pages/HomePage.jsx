import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Target, Bot } from 'lucide-react';
import Button from '../components/common/Button';
import AIChatWidget from '../components/ai/AIChatWidget';

// At the bottom of your return, before closing tag:
<AIChatWidget />

const HomePage = () => {
  return (
    <div className="bg-base-100 min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="badge badge-primary badge-outline mb-4 p-4 font-bold tracking-widest">
            THE FUTURE OF PLACEMENT PREP
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter">
            Don't just learn. <span className="text-primary italic">Get Placed.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg opacity-70 mb-10">
            PathFinder provides structured roadmaps, AI-powered mock interviews, 
            and real company questions to bridge the gap between college and your dream tech job.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/register"><Button className="btn-lg gap-2">Start Your Path <ArrowRight size={20}/></Button></Link>
            <Link to="/login"><Button variant="outline" className="btn-lg">Sign In</Button></Link>
          </div>
        </motion.div>
      </section>

      {/* Feature Grid */}
      <section className="bg-base-200 py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: <Target className="text-primary"/>, title: "Structured Paths", desc: "No more guessing. Follow step-by-step roadmaps for SE, Data, or ML." },
            { icon: <Bot className="text-secondary"/>, title: "AI Mentorship", desc: "Get instant doubt solving and realistic mock interviews with feedback." },
            { icon: <Zap className="text-warning"/>, title: "Real Questions", desc: "Practice with actual interview questions asked by top tech giants." }
          ].map((f, i) => (
            <div key={i} className="card bg-base-100 p-8 shadow-xl hover:-translate-y-2 transition-transform">
              <div className="w-12 h-12 bg-base-200 rounded-xl flex items-center justify-center mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-sm opacity-60 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;