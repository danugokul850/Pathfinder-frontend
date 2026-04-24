import React from 'react';
import SkillPath from '../../components/skills/SkillPath';

const mlSkills = [
  { id: 1, name: "Math for ML", description: "Linear Algebra, Calculus, and Probability Theory.", status: "locked", progressPercentage: 0 },
  { id: 2, name: "Supervised Learning", description: "Regression, Classification, and Scikit-Learn.", status: "locked", progressPercentage: 0 },
  { id: 3, name: "Neural Networks", description: "Deep Learning basics with PyTorch and TensorFlow.", status: "locked", progressPercentage: 0 }
];

const MLRoadmap = () => (
  <div className="space-y-8">
    <div>
      <h1 className="text-4xl font-black italic tracking-tighter text-accent">AI & MACHINE LEARNING</h1>
      <p className="opacity-60 font-medium">The frontier of technology. Build the next generation of intelligent systems.</p>
    </div>
    <SkillPath skills={mlSkills} onSkillSelect={(id) => console.log(`Selected ML skill ${id}`)} />
  </div>
);

export default MLRoadmap;