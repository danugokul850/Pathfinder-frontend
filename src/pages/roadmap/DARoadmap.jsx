import React from 'react';
import SkillPath from '../../components/skills/SkillPath';

const daSkills = [
  { id: 1, name: "Advanced SQL", description: "Complex joins, subqueries, and database optimization.", status: "in-progress", progressPercentage: 20 },
  { id: 2, name: "Python for Data Science", description: "Pandas, Numpy, and data cleaning techniques.", status: "locked", progressPercentage: 0 },
  { id: 3, name: "Data Visualization", description: "Mastering Tableau, PowerBI, and storytelling with data.", status: "locked", progressPercentage: 0 }
];

const DARoadmap = () => (
  <div className="space-y-8">
    <div>
      <h1 className="text-4xl font-black italic tracking-tighter text-secondary">DATA ANALYTICS</h1>
      <p className="opacity-60 font-medium">Transform raw data into strategic business insights.</p>
    </div>
    <SkillPath skills={daSkills} onSkillSelect={(id) => console.log(`Selected DA skill ${id}`)} />
  </div>
);

export default DARoadmap;