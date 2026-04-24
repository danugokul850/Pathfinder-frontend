import React from 'react';
import SkillPath from '../../components/skills/SkillPath';

const seSkills = [
  { id: 1, name: "Frontend Fundamentals", description: "Master HTML5, Modern CSS, and ES6+ JavaScript basics.", status: "completed", progressPercentage: 100 },
  { id: 2, name: "React & State Management", description: "Hooks, Context API, and building scalable UI components.", status: "in-progress", progressPercentage: 45 },
  { id: 3, name: "Data Structures & Algorithms", description: "Arrays, Linked Lists, Trees, and competitive programming patterns.", status: "locked", progressPercentage: 0 },
  { id: 4, name: "Backend & System Design", description: "Node.js, Databases, and architecting scalable systems.", status: "locked", progressPercentage: 0 }
];

const SERoadmap = () => (
  <div className="space-y-8">
    <div>
      <h1 className="text-4xl font-black italic tracking-tighter">SOFTWARE ENGINEERING</h1>
      <p className="opacity-60 font-medium">Your journey to becoming a Full-Stack Developer at top tech firms.</p>
    </div>
    <SkillPath skills={seSkills} onSkillSelect={(id) => console.log(`Selected SE skill ${id}`)} />
  </div>
);

export default SERoadmap;