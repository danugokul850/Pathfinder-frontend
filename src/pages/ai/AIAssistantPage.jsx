import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, Sparkles, Code, FileText, Lightbulb } from 'lucide-react';
import AIChatWidget from '../../components/ai/AIChatWidget'; // Reuse logic if needed, or build custom

const AIAssistantPage = () => {
  const suggestions = [
    { icon: <FileText size={18}/>, text: "Review my resume" },
    { icon: <Code size={18}/>, text: "Explain Time Complexity" },
    { icon: <Lightbulb size={18}/>, text: "Placement strategy for FAANG" },
  ];

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col max-w-5xl mx-auto">
      <header className="mb-6">
        <h1 className="text-3xl font-black italic tracking-tighter flex items-center gap-3">
          AI MENTOR <Sparkles className="text-primary animate-pulse" />
        </h1>
        <p className="opacity-60 font-medium">Your 24/7 personalized placement coach.</p>
      </header>

      <div className="flex-1 bg-base-100 rounded-3xl border border-base-300 shadow-xl overflow-hidden flex flex-col">
        {/* Chat Area - Reusing Widget Logic but styled for Full Page */}
        <div className="flex-1 p-6 overflow-y-auto bg-base-200/20">
          <div className="chat chat-start">
            <div className="chat-image avatar">
              <div className="w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Bot size={20} />
              </div>
            </div>
            <div className="chat-bubble bg-base-100 border border-base-300 text-sm shadow-sm">
              Hello Gokul! I've analyzed your progress in the **Software Engineering** roadmap. 
              Would you like to practice some **React Hooks** questions today, or should I review your latest project code?
            </div>
          </div>
        </div>

        {/* Action Pills */}
        <div className="p-4 flex flex-wrap gap-2 justify-center border-t border-base-300 bg-base-100">
          {suggestions.map((s, i) => (
            <button key={i} className="btn btn-ghost btn-sm bg-base-200 rounded-full gap-2 lowercase italic font-bold">
              {s.icon} {s.text}
            </button>
          ))}
        </div>

        {/* Large Input Area */}
        <div className="p-6 bg-base-100">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Type your question here..." 
              className="input input-bordered w-full h-16 pl-6 pr-16 rounded-2xl focus:border-primary shadow-inner"
            />
            <button className="btn btn-primary absolute right-2 top-2 h-12 w-12 rounded-xl">
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistantPage;