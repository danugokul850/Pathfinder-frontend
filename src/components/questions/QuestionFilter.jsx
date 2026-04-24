import React from 'react';

const QuestionFilter = ({ activeTab, setActiveTab, activeDifficulty, setDifficulty }) => {
  const topics = ['All', 'Arrays', 'Strings', 'DBMS', 'OS', 'React', 'Python'];
  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  return (
    <div className="space-y-6 mb-8 bg-base-100 p-6 rounded-2xl border border-base-300 shadow-sm">
      <div>
        <label className="text-xs uppercase tracking-widest font-bold opacity-50 mb-3 block">Filter by Topic</label>
        <div className="flex flex-wrap gap-2">
          {topics.map(topic => (
            <button
              key={topic}
              onClick={() => setActiveTab(topic)}
              className={`btn btn-sm rounded-full px-5 ${activeTab === topic ? 'btn-primary' : 'btn-ghost bg-base-200'}`}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs uppercase tracking-widest font-bold opacity-50 mb-3 block">Difficulty Level</label>
        <div className="flex gap-2">
          {difficulties.map(level => (
            <button
              key={level}
              onClick={() => setDifficulty(level)}
              className={`btn btn-xs rounded-md ${
                activeDifficulty === level 
                  ? 'btn-neutral' 
                  : 'btn-outline opacity-60'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuestionFilter;