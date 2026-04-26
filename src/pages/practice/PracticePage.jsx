import React, { useState } from 'react';
import { ExternalLink, Terminal, MessageSquare, Code2, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const EXTERNAL_PLATFORMS = [
  { name: 'LeetCode', desc: 'Industry standard DSA problems. Best for FAANG prep.', url: 'https://leetcode.com/problemset/', color: 'bg-orange-500', tag: 'DSA', count: '3000+ problems' },
  { name: 'GeeksforGeeks', desc: 'Topic-wise problems + theory. Great for campus placements.', url: 'https://practice.geeksforgeeks.org/explore', color: 'bg-green-600', tag: 'DSA + CS', count: '2000+ problems' },
  { name: 'HackerRank', desc: 'Beginner-friendly with domain-based certifications.', url: 'https://www.hackerrank.com/dashboard', color: 'bg-emerald-500', tag: 'Beginner Friendly', count: '1500+ problems' },
  { name: 'Codeforces', desc: 'Competitive programming contests and problem archive.', url: 'https://codeforces.com/problemset', color: 'bg-blue-600', tag: 'Competitive', count: '8000+ problems' },
  { name: 'InterviewBit', desc: 'Structured interview prep with company-specific tracks.', url: 'https://www.interviewbit.com/practice/', color: 'bg-violet-600', tag: 'Interview Prep', count: '300+ problems' },
  { name: 'Coding Ninjas', desc: 'Hindi + English tutorials with guided problem sets.', url: 'https://www.naukri.com/code360/problems', color: 'bg-red-500', tag: 'Guided', count: '1000+ problems' },
];

const DSA_TOPICS = [
  { topic: 'Arrays', leetcode: 'https://leetcode.com/tag/array/', gfg: 'https://www.geeksforgeeks.org/array-data-structure/' },
  { topic: 'Linked Lists', leetcode: 'https://leetcode.com/tag/linked-list/', gfg: 'https://www.geeksforgeeks.org/data-structures/linked-list/' },
  { topic: 'Trees', leetcode: 'https://leetcode.com/tag/tree/', gfg: 'https://www.geeksforgeeks.org/binary-tree-data-structure/' },
  { topic: 'Dynamic Programming', leetcode: 'https://leetcode.com/tag/dynamic-programming/', gfg: 'https://www.geeksforgeeks.org/dynamic-programming/' },
  { topic: 'Graphs', leetcode: 'https://leetcode.com/tag/graph/', gfg: 'https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/' },
  { topic: 'Sorting', leetcode: 'https://leetcode.com/tag/sorting/', gfg: 'https://www.geeksforgeeks.org/sorting-algorithms/' },
  { topic: 'Binary Search', leetcode: 'https://leetcode.com/tag/binary-search/', gfg: 'https://www.geeksforgeeks.org/binary-search/' },
  { topic: 'Stacks & Queues', leetcode: 'https://leetcode.com/tag/stack/', gfg: 'https://www.geeksforgeeks.org/stack-data-structure/' },
];

const PracticePage = () => {
  const [activeTab, setActiveTab] = useState('platforms');

  return (
    <div className="space-y-8">

      <header>
        <h1 className="text-4xl font-black italic tracking-tighter">PRACTICE LAB</h1>
        <p className="opacity-60 font-medium">Sharpen your skills with real-world challenges across top platforms.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link to="/dashboard/practice/problems">
          <motion.div whileHover={{ y: -4 }} className="card bg-primary text-primary-content shadow-lg p-6 cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-xl"><Terminal size={24} /></div>
              <div>
                <h3 className="text-lg font-black">Coding Problems</h3>
                <p className="text-sm opacity-70">PathFinder curated DSA problems</p>
              </div>
              <ChevronRight size={20} className="ml-auto" />
            </div>
          </motion.div>
        </Link>

        <Link to="/dashboard/practice/interview-questions">
          <motion.div whileHover={{ y: -4 }} className="card bg-secondary text-secondary-content shadow-lg p-6 cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/20 rounded-xl"><MessageSquare size={24} /></div>
              <div>
                <h3 className="text-lg font-black">Interview Questions</h3>
                <p className="text-sm opacity-70">HR + Technical prep</p>
              </div>
              <ChevronRight size={20} className="ml-auto" />
            </div>
          </motion.div>
        </Link>
      </div>

      <div className="tabs tabs-boxed bg-base-200 w-fit">
        <button
          className={`tab font-bold ${activeTab === 'platforms' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('platforms')}
        >
          Platforms
        </button>
        <button
          className={`tab font-bold ${activeTab === 'topics' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('topics')}
        >
          By Topic
        </button>
      </div>

      {activeTab === 'platforms' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {EXTERNAL_PLATFORMS.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="card-body p-6">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-3 h-3 rounded-full ${p.color}`}></div>
                  <h3 className="font-black text-lg">{p.name}</h3>
                  <span className="ml-auto badge badge-neutral text-xs">{p.tag}</span>
                </div>
                <p className="text-sm opacity-60 mb-1">{p.desc}</p>
                <p className="text-xs font-bold text-primary mb-4">{p.count}</p>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-primary btn-sm btn-block gap-2"
                >
                  Open {p.name} <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {activeTab === 'topics' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DSA_TOPICS.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card bg-base-100 border border-base-300 p-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Code2 size={16} className="text-primary" />
                  </div>
                  <span className="font-bold">{t.topic}</span>
                </div>
                <div className="flex gap-2">
                  <a
                    href={t.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-xs bg-orange-500 text-white border-none hover:bg-orange-600 gap-1"
                  >
                    LeetCode <ExternalLink size={10} />
                  </a>
                  <a
                    href={t.gfg}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-xs bg-green-600 text-white border-none hover:bg-green-700 gap-1"
                  >
                    GFG <ExternalLink size={10} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

    </div>
  );
};

export default PracticePage;