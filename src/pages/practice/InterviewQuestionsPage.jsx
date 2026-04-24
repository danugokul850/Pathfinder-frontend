import React from 'react';
import QuestionCard from '../../components/questions/QuestionCard';

const InterviewQuestionsPage = () => {
  const questions = [
    {
      title: "Explain Virtual DOM in React.",
      topic: "React",
      difficulty: "Medium",
      answer: "The Virtual DOM is a programming concept where an ideal, or 'virtual', representation of a UI is kept in memory and synced with the 'real' DOM by a library such as ReactDOM. This process is called reconciliation."
    },
    {
      title: "What is the difference between Primary Key and Unique Key?",
      topic: "DBMS",
      difficulty: "Easy",
      answer: "A Primary Key uniquely identifies a record and cannot be NULL. A Unique Key also uniquely identifies a record but can accept one NULL value."
    }
  ];

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-2xl font-black italic">TOP INTERVIEW QUESTIONS</h2>
        <p className="opacity-60 text-sm">Review these core concepts before your next big interview.</p>
      </header>

      <div className="space-y-4">
        {questions.map((q, i) => (
          <QuestionCard key={i} question={q} index={i} />
        ))}
      </div>
    </div>
  );
};

export default InterviewQuestionsPage;