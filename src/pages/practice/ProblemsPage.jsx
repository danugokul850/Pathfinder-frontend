import React, { useState } from 'react';
import QuestionFilter from '../../components/questions/QuestionFilter';
import { CheckCircle2, Lock, ExternalLink } from 'lucide-react';

const ProblemsPage = () => {
  const [filter, setFilter] = useState('All');
  
  const mockProblems = [
    { id: 1, title: "Two Sum", difficulty: "Easy", topic: "Arrays", solved: true },
    { id: 2, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", topic: "Strings", solved: false },
    { id: 3, title: "Merge k Sorted Lists", difficulty: "Hard", topic: "Linked List", solved: false },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-black italic">DSA PROBLEMS</h2>
      <QuestionFilter activeTab={filter} setActiveTab={setFilter} />
      
      <div className="overflow-x-auto bg-base-100 rounded-2xl border border-base-300">
        <table className="table table-zebra w-full">
          <thead>
            <tr className="bg-base-200/50">
              <th className="text-xs uppercase opacity-50">Status</th>
              <th className="text-xs uppercase opacity-50">Title</th>
              <th className="text-xs uppercase opacity-50">Topic</th>
              <th className="text-xs uppercase opacity-50">Difficulty</th>
              <th className="text-xs uppercase opacity-50">Action</th>
            </tr>
          </thead>
          <tbody>
            {mockProblems.map((p) => (
              <tr key={p.id} className="hover">
                <td>{p.solved ? <CheckCircle2 size={18} className="text-success" /> : <div className="w-[18px]" />}</td>
                <td className="font-bold">{p.title}</td>
                <td><span className="badge badge-ghost badge-sm">{p.topic}</span></td>
                <td>
                  <span className={`text-xs font-black ${p.difficulty === 'Hard' ? 'text-error' : p.difficulty === 'Medium' ? 'text-warning' : 'text-success'}`}>
                    {p.difficulty}
                  </span>
                </td>
                <td>
                  <button className="btn btn-ghost btn-xs text-primary gap-1">
                    Solve <ExternalLink size={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProblemsPage;