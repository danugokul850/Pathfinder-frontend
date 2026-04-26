import React, { useState } from 'react';
import SkillPath from '../../components/skills/SkillPath';

const initialSkills = [
  {
    id: 1,
    name: 'Programming Foundations',
    description: 'Master one language deeply — Python or JavaScript. Understand OOP, recursion, time/space complexity, and problem-solving patterns.',
    status: 'completed',
    progressPercentage: 100,
    difficulty: 'Beginner',
    estimatedTime: '3-4 weeks',
    modules: 6,
    resources: [
      { title: 'CS50 by Harvard (Free)', type: 'youtube', url: 'https://cs50.harvard.edu/x/' },
      { title: 'JavaScript Info (Docs)', type: 'docs', url: 'https://javascript.info/' },
      { title: 'Python for Everybody - Coursera', type: 'article', url: 'https://www.coursera.org/specializations/python' },
    ],
  },
  {
    id: 2,
    name: 'Data Structures & Algorithms',
    description: 'Arrays, Strings, Linked Lists, Stacks, Queues, Trees, Graphs, Heaps, Tries, Sorting, Searching, and Recursion. The core of every FAANG interview.',
    status: 'in-progress',
    progressPercentage: 40,
    difficulty: 'Intermediate',
    estimatedTime: '8-12 weeks',
    modules: 12,
    resources: [
      { title: 'Striver\'s A2Z DSA Sheet', type: 'article', url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/' },
      { title: 'NeetCode 150', type: 'article', url: 'https://neetcode.io/practice' },
      { title: 'Abdul Bari - DSA Playlist', type: 'youtube', url: 'https://www.youtube.com/playlist?list=PLDN4rrl48XKpZkf03iYFl-O29szjTrs_O' },
      { title: 'LeetCode Practice', type: 'article', url: 'https://leetcode.com/problemset/' },
    ],
  },
  {
    id: 3,
    name: 'Frontend Development',
    description: 'HTML5, CSS3, JavaScript DOM, React.js, Hooks, Context API, Tailwind CSS. Build pixel-perfect, responsive UIs that scale.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Intermediate',
    estimatedTime: '6-8 weeks',
    modules: 8,
    resources: [
      { title: 'React Official Docs', type: 'docs', url: 'https://react.dev/' },
      { title: 'Full Modern React - Academind', type: 'youtube', url: 'https://www.youtube.com/c/Academind' },
      { title: 'CSS Tricks', type: 'article', url: 'https://css-tricks.com/' },
    ],
  },
  {
    id: 4,
    name: 'Backend Development',
    description: 'Node.js + Express, REST APIs, Authentication (JWT/OAuth), Middleware, MVC Architecture, and API security best practices.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Intermediate',
    estimatedTime: '6-8 weeks',
    modules: 9,
    resources: [
      { title: 'Node.js Official Docs', type: 'docs', url: 'https://nodejs.org/en/docs' },
      { title: 'The Odin Project - NodeJS', type: 'article', url: 'https://www.theodinproject.com/paths/full-stack-javascript/courses/nodejs' },
      { title: 'Traversy Media - Express Crash Course', type: 'youtube', url: 'https://www.youtube.com/watch?v=L72fhGm1tfE' },
    ],
  },
  {
    id: 5,
    name: 'Databases',
    description: 'SQL (MySQL/PostgreSQL) and NoSQL (MongoDB). Indexing, Transactions, ACID properties, Query optimization, and ORM/ODM tools.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Intermediate',
    estimatedTime: '4-5 weeks',
    modules: 7,
    resources: [
      { title: 'SQLZoo - Interactive SQL', type: 'article', url: 'https://sqlzoo.net/' },
      { title: 'MongoDB University (Free)', type: 'docs', url: 'https://learn.mongodb.com/' },
      { title: 'Hussein Nasser - DB Engineering', type: 'youtube', url: 'https://www.youtube.com/c/HusseinNasser-software-engineering' },
    ],
  },
  {
    id: 6,
    name: 'System Design',
    description: 'Design scalable systems like Netflix, Twitter, Uber. Load balancing, Caching (Redis), Message Queues (Kafka), Microservices, CAP theorem.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Advanced',
    estimatedTime: '6-8 weeks',
    modules: 10,
    resources: [
      { title: 'System Design Primer (GitHub)', type: 'docs', url: 'https://github.com/donnemartin/system-design-primer' },
      { title: 'Gaurav Sen - System Design', type: 'youtube', url: 'https://www.youtube.com/c/GauravSensei' },
      { title: 'ByteByteGo Newsletter', type: 'article', url: 'https://bytebytego.com/' },
    ],
  },
  {
    id: 7,
    name: 'DevOps & Cloud Basics',
    description: 'Git, Docker, CI/CD pipelines, AWS/GCP basics, Linux commands. Understand how code gets from your laptop to production.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Advanced',
    estimatedTime: '4-6 weeks',
    modules: 6,
    resources: [
      { title: 'Docker Official Getting Started', type: 'docs', url: 'https://docs.docker.com/get-started/' },
      { title: 'TechWorld with Nana - DevOps', type: 'youtube', url: 'https://www.youtube.com/c/TechWorldwithNana' },
      { title: 'AWS Free Tier + Training', type: 'article', url: 'https://aws.amazon.com/training/' },
    ],
  },
  {
    id: 8,
    name: 'FAANG Interview Prep',
    description: 'Behavioral interviews (STAR method), mock interviews, resume review, negotiation tactics, and company-specific preparation.',
    status: 'locked',
    progressPercentage: 0,
    difficulty: 'Advanced',
    estimatedTime: '4 weeks',
    modules: 5,
    resources: [
      { title: 'Blind 75 LeetCode List', type: 'article', url: 'https://leetcode.com/discuss/general-discussion/460599/blind-75-leetcode-questions' },
      { title: 'Interviewing.io - Mock Interviews', type: 'article', url: 'https://interviewing.io/' },
      { title: 'Exponent - System Design Interviews', type: 'youtube', url: 'https://www.youtube.com/c/ExponentTV' },
    ],
  },
];

const SERoadmap = () => {
  const [skills, setSkills] = useState(initialSkills);

  const handleToggleComplete = (id) => {
    setSkills((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        const next = s.status === 'completed' ? 'in-progress' : 'completed';
        return { ...s, status: next, progressPercentage: next === 'completed' ? 100 : 50 };
      })
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-3 h-3 rounded-full bg-primary"></div>
          <span className="text-xs font-bold uppercase tracking-widest opacity-50">Roadmap</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter">SOFTWARE ENGINEERING</h1>
        <p className="opacity-60 font-medium mt-2 max-w-xl">
          Your structured path to cracking FAANG. From programming basics to system design — every step you need, in order.
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="badge badge-primary badge-outline font-bold">Full Stack</span>
          <span className="badge badge-neutral badge-outline font-bold">8 Phases</span>
          <span className="badge badge-neutral badge-outline font-bold">~40-50 weeks</span>
        </div>
      </div>

      <SkillPath skills={skills} onToggleComplete={handleToggleComplete} />
    </div>
  );
};

export default SERoadmap;
